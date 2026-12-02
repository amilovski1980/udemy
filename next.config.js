/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build autonome pour le conteneur : .next/standalone contient le serveur
  // Node minimal (sans node_modules complet).
  output: 'standalone',
};

module.exports = nextConfig;
