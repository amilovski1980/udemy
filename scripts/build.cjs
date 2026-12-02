// Lance la commande Next.js avec NODE_ENV=production.
// La machine exporte NODE_ENV=development, ce qui casse le prerender du 404
// (les pages sont alors rendues avec le runtime de dev).
const { spawn } = require('node:child_process');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const next = path.join(root, 'node_modules', 'next', 'dist', 'bin', 'next');

const command = process.argv[2] || 'build';
const args = [next, command, ...process.argv.slice(3)];

const child = spawn(process.execPath, args, {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, NODE_ENV: 'production' },
});

child.on('exit', (code) => process.exit(code ?? 1));
