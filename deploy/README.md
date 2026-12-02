# Déploiement — academy.rrsolutions.io

Cible : VPS existant qui héberge déjà une autre application. On ajoute
Roadrunner **à côté**, sans rien modifier de l'existant.

| Élément | Valeur |
| --- | --- |
| Domaine | `academy.rrsolutions.io` |
| Port interne | `3100` (loopback uniquement) |
| Conteneur | `roadrunner-academy` |
| Données | `./.data` monté dans le conteneur |

## 1. DNS

Chez le registrar de `rrsolutions.io` :

```
A  academy   <IP du VPS>
```

Vérification : `dig +short academy.rrsolutions.io`.

## 2. Fichier d'environnement

Sur le VPS, dans le dossier du dépôt :

```bash
cp .env.example .env.production
```

Renseigner au minimum :

- `AUTH_SECRET` — `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"`
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`
- `NEXT_PUBLIC_SITE_URL=https://academy.rrsolutions.io`
- Stripe (`STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`) puis `PAYMENTS_DEMO_MODE=false`
- SMTP si les e-mails doivent partir

## 3. Build et démarrage

```bash
docker compose build
docker compose up -d
docker compose logs -f academy
```

Contrôle local sur le VPS : `curl -I http://127.0.0.1:3100/` → `200`.

## 4. nginx

```bash
sudo cp deploy/nginx-academy.rrsolutions.io.conf /etc/nginx/sites-available/academy.rrsolutions.io
sudo ln -s /etc/nginx/sites-available/academy.rrsolutions.io /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d academy.rrsolutions.io
```

L'app existante garde son `server` block et son port : rien n'est réécrit.

## 5. Mise à jour

```bash
git pull
docker compose build
docker compose up -d
```

## Notes

- Le store de démo (`.data/`) reste sur l'hôte : les comptes survivent aux rebuilds.
- `output: 'standalone'` est activé dans `next.config.js` ; le conteneur ne copie
  que le serveur minimal, pas tout `node_modules`.
- Si un reverse proxy existant occupe déjà les ports 80/443, remplacer l'étape 4
  par l'équivalent dans sa configuration (Traefik, Caddy, panneau).
