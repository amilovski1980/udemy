// Lance le serveur dev, exécute les vérifications, puis l'arrête.
import { spawn } from 'child_process';

const PORT = 3111;
const base = `http://localhost:${PORT}`;

const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'dev', '-p', String(PORT)], {
  stdio: ['ignore', 'pipe', 'pipe'],
});

let log = '';
server.stdout.on('data', (d) => (log += d.toString()));
server.stderr.on('data', (d) => (log += d.toString()));

const waitReady = async () => {
  for (let i = 0; i < 90; i += 1) {
    try {
      const res = await fetch(base + '/login');
      if (res.ok) return true;
    } catch {
      /* pas encore prêt */
    }
    await new Promise((r) => setTimeout(r, 1000));
  }
  return false;
};

const post = (path, body, cookie) =>
  fetch(base + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(cookie ? { cookie } : {}) },
    body: JSON.stringify(body),
    redirect: 'manual',
  });

async function run() {
  if (!(await waitReady())) {
    console.error('Serveur non prêt.\n' + log);
    process.exitCode = 1;
    return;
  }

  const login = await post('/api/auth/login', {
    email: 'admin@roadrunner.fr',
    password: 'Roadrunner2026!',
  });
  const cookie = (login.headers.get('set-cookie') ?? '').split(';')[0];
  console.log('login admin ->', login.status, cookie ? '(cookie ok)' : '(pas de cookie)');

  const cfg = await fetch(base + '/api/config', { headers: { cookie } });
  console.log('GET /api/config admin ->', cfg.status, JSON.stringify(await cfg.json()));

  const cfgAnon = await fetch(base + '/api/config');
  console.log('GET /api/config anonyme ->', cfgAnon.status, JSON.stringify(await cfgAnon.json()));

  const checkout = await post('/api/checkout', { courseIds: ['c1'] }, cookie);
  console.log('POST /api/checkout sans Stripe ->', checkout.status, await checkout.text());

  const hook = await post('/api/webhook/stripe', {});
  console.log('POST /api/webhook/stripe sans secret ->', hook.status, await hook.text());

  const enroll = await post('/api/enroll', { courseIds: ['c1'] }, cookie);
  console.log('POST /api/enroll démo ->', enroll.status, await enroll.text());

  const learn = await fetch(base + '/learn/devenir-developpeur-web', { headers: { cookie } });
  const html = await learn.text();
  console.log('GET /learn avec achat ->', learn.status, 'vidéos servies:', /storage\.googleapis\.com/.test(html));

  const anonLearn = await fetch(base + '/learn/devenir-developpeur-web');
  const anonHtml = await anonLearn.text();
  console.log('GET /learn anonyme ->', anonLearn.status, 'vidéos servies:', /storage\.googleapis\.com/.test(anonHtml));
}

run()
  .catch((e) => {
    console.error('ERREUR', e.message);
    process.exitCode = 1;
  })
  .finally(() => {
    server.kill();
  });
