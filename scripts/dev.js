const path = require('node:path');
const { spawn } = require('node:child_process');

const projectRoot = path.resolve(__dirname, '..');
const children = [];

async function getHealth(port) {
  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/health`, { signal: AbortSignal.timeout(900) });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

function runNode(args, env = process.env) {
  const child = spawn(process.execPath, args, { cwd: projectRoot, env, stdio: 'inherit', windowsHide: true });
  children.push(child);
  child.once('exit', (code) => {
    if (code && code !== 0) shutdown(code);
  });
  return child;
}

function buildFrontend() {
  return new Promise((resolve, reject) => {
    const vite = path.join(projectRoot, 'node_modules', 'vite', 'bin', 'vite.js');
    const config = path.join(projectRoot, 'vite.config.mjs');
    const child = spawn(process.execPath, [vite, 'build', '--config', config, '--configLoader', 'runner'], {
      cwd: projectRoot,
      env: process.env,
      stdio: 'inherit',
      windowsHide: true,
    });
    child.once('error', reject);
    child.once('exit', (code) => code === 0 ? resolve() : reject(new Error(`O build do front-end encerrou com código ${code}.`)));
  });
}

async function waitForApi(port, child) {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    if (child.exitCode !== null) throw new Error(`A API encerrou antes de responder na porta ${port}. Confira JWT_SECRET e o banco.`);
    if (await getHealth(port)) return;
    await new Promise((resolve) => setTimeout(resolve, 350));
  }
  throw new Error(`A API não respondeu na porta ${port}.`);
}

function shutdown(code = 0) {
  for (const child of children) if (child.exitCode === null) child.kill();
  process.exitCode = code;
}

async function main() {
  console.log('Compilando a interface React para servir junto da API...');
  await buildFrontend();

  const configuredPort = Number(process.env.PORT) || 3000;
  const health = await getHealth(configuredPort);
  let apiPort = configuredPort;

  if (health?.apiVersion === 2) {
    console.log(`API DevAcademy v2 já está ativa na porta ${apiPort}.`);
  } else {
    if (health) {
      apiPort = configuredPort === 3000 ? 3001 : configuredPort + 1;
      console.log(`Detectei uma API antiga na porta ${configuredPort}; vou manter esse processo e iniciar a versão atual na porta ${apiPort}.`);
    }
    const api = runNode(['src/server.js'], { ...process.env, PORT: String(apiPort) });
    await waitForApi(apiPort, api);
  }

  console.log(`Interface React: http://localhost:5173 · API: http://localhost:${apiPort}`);
  runNode([path.join(projectRoot, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--config', path.join(projectRoot, 'vite.config.mjs'), '--configLoader', 'runner', '--host', '127.0.0.1', '--port', '5173', '--strictPort'], {
    ...process.env,
    VITE_API_TARGET: `http://127.0.0.1:${apiPort}`,
  });
}

process.once('SIGINT', () => shutdown(0));
process.once('SIGTERM', () => shutdown(0));
main().catch((error) => {
  console.error(error.message);
  shutdown(1);
});
