import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { spawn } from 'node:child_process';

const rootDir = resolve(process.cwd());
const envPath = join(rootDir, '.env');
const distDir = join(rootDir, 'dist');

function loadEnv(filePath) {
  try {
    const content = readFileSync(filePath, 'utf8');
    for (const rawLine of content.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;
      const idx = line.indexOf('=');
      if (idx === -1) continue;
      const key = line.slice(0, idx).trim();
      const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
      if (!process.env[key]) process.env[key] = val;
    }
  } catch {
    // .env absent, rely on process.env
  }
}

function collectFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      results.push(...collectFiles(fullPath));
    } else if (stat.isFile()) {
      results.push(fullPath);
    }
  }
  return results;
}

function uploadFile(localPath, remoteUrl, credentials) {
  return new Promise((resolvePromise, rejectPromise) => {
    const curlBin = process.platform === 'win32' ? 'curl.exe' : 'curl';
    const args = [
      '-sS',
      '--show-error',
      '--ftp-create-dirs',
      '-T',
      localPath,
      '--user',
      credentials,
      remoteUrl,
    ];
    const child = spawn(curlBin, args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let stderr = '';
    child.stderr.on('data', (chunk) => {
      stderr += chunk.toString();
    });
    child.on('error', rejectPromise);
    child.on('close', (code) => {
      if (code === 0) resolvePromise();
      else rejectPromise(new Error(`curl exited with code ${code}: ${stderr.trim()}`));
    });
  });
}

async function main() {
  loadEnv(envPath);

  const host = process.env.FTP_HOST;
  const user = process.env.FTP_USER;
  const password = process.env.FTP_PASSWORD;
  const remoteDir = (process.env.FTP_REMOTE_DIR || 'www').replace(/^\/+|\/+$/g, '');

  if (!host || !user || !password) {
    console.error('Erreur : FTP_HOST, FTP_USER et FTP_PASSWORD doivent être définis dans .env');
    process.exit(1);
  }

  const files = collectFiles(distDir);
  if (files.length === 0) {
    console.error('Erreur : aucun fichier trouvé dans dist/. Lancez "npm run build" d\'abord.');
    process.exit(1);
  }

  console.log(`Déploiement de ${files.length} fichiers vers ftp://${host}/${remoteDir}/ ...`);

  const credentials = `${user}:${password}`;
  const concurrency = 5;
  let index = 0;
  let uploaded = 0;
  const errors = [];

  async function worker() {
    while (index < files.length) {
      const current = files[index++];
      const rel = relative(distDir, current).split('\\').join('/');
      const encodedRel = rel.split('/').map(encodeURIComponent).join('/');
      const remoteUrl = `ftp://${host}/${remoteDir}/${encodedRel}`;
      try {
        await uploadFile(current, remoteUrl, credentials);
        uploaded++;
        if (uploaded % 10 === 0 || uploaded === files.length) {
          console.log(`  [${uploaded}/${files.length}] ${rel}`);
        }
      } catch (err) {
        errors.push({ file: rel, error: err.message });
        console.error(`  [ERREUR] ${rel}: ${err.message}`);
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  if (errors.length > 0) {
    console.error(`\nDéploiement terminé avec ${errors.length} erreur(s).`);
    process.exit(1);
  }

  console.log(`\nDéploiement FTP réussi (${uploaded} fichiers envoyés dans /${remoteDir}/).`);
}

main();
