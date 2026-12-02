-- ============================================================
-- Seed réaliste : 4 cours complets avec chapitres et leçons
-- À exécuter APRÈS schema.sql
-- ============================================================

-- ---------- FORMATEURS ----------
INSERT INTO users (id, email, name, role) VALUES
  ('11111111-1111-1111-1111-111111111111', 'marc.dubois@roadrunner.dev', 'Marc Dubois', 'INSTRUCTOR'),
  ('22222222-2222-2222-2222-222222222222', 'lea.martin@roadrunner.dev', 'Léa Martin', 'INSTRUCTOR'),
  ('33333333-3333-3333-3333-333333333333', 'sofia.rossi@roadrunner.dev', 'Sofia Rossi', 'INSTRUCTOR'),
  ('44444444-4444-4444-4444-444444444444', 'yann.lefevre@roadrunner.dev', 'Yann Lefèvre', 'INSTRUCTOR')
ON CONFLICT (id) DO NOTHING;

-- ---------- COURS ----------
INSERT INTO courses (id, instructor_id, title, slug, description, price, thumbnail_url, category, level, is_published) VALUES
  ('aaaaaaaa-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111',
   'Maîtriser Next.js 15 & TypeScript',
   'maitriser-nextjs-15-typescript',
   'Marre des sites lents et complexes ? Passez au niveau supérieur : maîtrisez Next.js 15, l''App Router et Supabase. Quatre chapitres, neuf leçons intensives pour tout comprendre. Du typage TypeScript aux Server Actions, on ne laisse rien au hasard. Le but ? Construire et déployer une marketplace complète, prête pour la production. Un projet concret, guidé par Marc Dubois.',
   49.90, 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
   'Développement', 'INTERMEDIATE', TRUE),

  ('aaaaaaaa-0000-0000-0000-000000000002', '22222222-2222-2222-2222-222222222222',
   'UI/UX Design : Le Guide iOS',
   'ui-ux-design-guide-ios',
   'De la recherche utilisateur au prototype Figma animé : maîtrisez les Human Interface Guidelines et livrez des interfaces mobiles qui convertissent.',
   39.90, 'https://images.unsplash.com/photo-1586717791821-3f43d7876979?w=800&q=80',
   'Design', 'BEGINNER', TRUE),

  ('aaaaaaaa-0000-0000-0000-000000000003', '33333333-3333-3333-3333-333333333333',
   'React avancé : Performance & Architecture',
   'react-avance-performance-architecture',
   'Rendez vos applications React instantanées : mémoïsation, streaming, Server Components, tests de charge et profiling dans le navigateur.',
   59.90, 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&q=80',
   'Développement', 'ADVANCED', TRUE),

  ('aaaaaaaa-0000-0000-0000-000000000004', '44444444-4444-4444-4444-444444444444',
   'PostgreSQL pour développeurs',
   'postgresql-pour-developpeurs',
   'Modélisation, indexation, transactions, requêtes analytiques et Row Level Security : la base de données sans les mauvaises surprises.',
   34.90, 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&q=80',
   'Base de données', 'INTERMEDIATE', TRUE)
ON CONFLICT (id) DO NOTHING;

-- ---------- CHAPITRES ----------
INSERT INTO chapters (id, course_id, title, position) VALUES
  ('bbbbbbbb-0000-0000-0000-000000000101', 'aaaaaaaa-0000-0000-0000-000000000001', 'Mise en place et fondamentaux', 0),
  ('bbbbbbbb-0000-0000-0000-000000000102', 'aaaaaaaa-0000-0000-0000-000000000001', 'App Router en profondeur', 1),
  ('bbbbbbbb-0000-0000-0000-000000000103', 'aaaaaaaa-0000-0000-0000-000000000001', 'Données et authentification', 2),
  ('bbbbbbbb-0000-0000-0000-000000000104', 'aaaaaaaa-0000-0000-0000-000000000001', 'Déploiement et projet final', 3),

  ('bbbbbbbb-0000-0000-0000-000000000201', 'aaaaaaaa-0000-0000-0000-000000000002', 'Search-first, mobile-first', 0),
  ('bbbbbbbb-0000-0000-0000-000000000202', 'aaaaaaaa-0000-0000-0000-000000000002', 'Maquette haute fidélité sur Figma', 1),
  ('bbbbbbbb-0000-0000-0000-000000000203', 'aaaaaaaa-0000-0000-0000-000000000002', 'Prototype et tests utilisateurs', 2),

  ('bbbbbbbb-0000-0000-0000-000000000301', 'aaaaaaaa-0000-0000-0000-000000000003', 'Comprendre le rendu React', 0),
  ('bbbbbbbb-0000-0000-0000-000000000302', 'aaaaaaaa-0000-0000-0000-000000000003', 'Streaming et Server Components', 1),
  ('bbbbbbbb-0000-0000-0000-000000000303', 'aaaaaaaa-0000-0000-0000-000000000003', 'Profiling en conditions réelles', 2),

  ('bbbbbbbb-0000-0000-0000-000000000401', 'aaaaaaaa-0000-0000-0000-000000000004', 'Modélisation relationnelle', 0),
  ('bbbbbbbb-0000-0000-0000-000000000402', 'aaaaaaaa-0000-0000-0000-000000000004', 'Index, plans et performances', 1),
  ('bbbbbbbb-0000-0000-0000-000000000403', 'aaaaaaaa-0000-0000-0000-000000000004', 'Transactions et sécurité', 2)
ON CONFLICT (id) DO NOTHING;

-- ---------- LEÇONS ----------
INSERT INTO lessons (chapter_id, title, video_url, duration, position, is_free_preview) VALUES
  -- Next.js 15
  ('bbbbbbbb-0000-0000-0000-000000000101', 'Bienvenue dans le cours', 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4', 240, 0, TRUE),
  ('bbbbbbbb-0000-0000-0000-000000000101', 'Installer Next.js 15 et TypeScript', 'https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_1MB.mp4', 900, 1, FALSE),
  ('bbbbbbbb-0000-0000-0000-000000000101', 'Structure de l''App Router', 'https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_1MB.mp4', 1200, 2, FALSE),
  ('bbbbbbbb-0000-0000-0000-000000000102', 'Server vs Client Components', 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_2MB.mp4', 1500, 0, FALSE),
  ('bbbbbbbb-0000-0000-0000-000000000102', 'Routes dynamiques et layouts imbriqués', 'https://media.w3.org/2010/05/sintel/trailer.mp4', 1320, 1, FALSE),
  ('bbbbbbbb-0000-0000-0000-000000000103', 'Server Actions et mutations', 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', 1680, 0, FALSE),
  ('bbbbbbbb-0000-0000-0000-000000000103', 'Authentification avec Supabase', 'https://download.samplelib.com/mp4/sample-10s.mp4', 1860, 1, FALSE),
  ('bbbbbbbb-0000-0000-0000-000000000104', 'Variable d''environnement et build', 'https://media.w3.org/2010/05/video/movie_300.mp4', 780, 0, FALSE),
  ('bbbbbbbb-0000-0000-0000-000000000104', 'Déployer sur Vercel', 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4', 1020, 1, FALSE),

  -- UI/UX iOS
  ('bbbbbbbb-0000-0000-0000-000000000201', 'Pourquoi le mobile-first', 'https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_1MB.mp4', 600, 0, TRUE),
  ('bbbbbbbb-0000-0000-0000-000000000201', 'Human Interface Guidelines', 'https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_1MB.mp4', 1140, 1, FALSE),
  ('bbbbbbbb-0000-0000-0000-000000000202', 'Grilles et typographie iOS', 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_2MB.mp4', 960, 0, FALSE),
  ('bbbbbbbb-0000-0000-0000-000000000202', 'Composants et Auto Layout', 'https://media.w3.org/2010/05/sintel/trailer.mp4', 1320, 1, FALSE),
  ('bbbbbbbb-0000-0000-0000-000000000203', 'Prototyper les transitions', 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', 1080, 0, FALSE),
  ('bbbbbbbb-0000-0000-0000-000000000203', 'Tester avec de vrais utilisateurs', 'https://download.samplelib.com/mp4/sample-10s.mp4', 1260, 1, FALSE),

  -- React avancé
  ('bbbbbbbb-0000-0000-0000-000000000301', 'Le modèle de rendu expliqué', 'https://media.w3.org/2010/05/video/movie_300.mp4', 1440, 0, TRUE),
  ('bbbbbbbb-0000-0000-0000-000000000301', 'Reconciliation et clés', 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4', 1080, 1, FALSE),
  ('bbbbbbbb-0000-0000-0000-000000000302', 'Suspense et streaming SSR', 'https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_1MB.mp4', 1620, 0, FALSE),
  ('bbbbbbbb-0000-0000-0000-000000000302', 'Cache et revalidation', 'https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_1MB.mp4', 1380, 1, FALSE),
  ('bbbbbbbb-0000-0000-0000-000000000303', 'Profiler dans le navigateur', 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_2MB.mp4', 1500, 0, FALSE),
  ('bbbbbbbb-0000-0000-0000-000000000303', 'Tests de charge et métriques', 'https://media.w3.org/2010/05/sintel/trailer.mp4', 1200, 1, FALSE),

  -- PostgreSQL
  ('bbbbbbbb-0000-0000-0000-000000000401', 'Clés, contraintes et intégrité', 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', 1020, 0, TRUE),
  ('bbbbbbbb-0000-0000-0000-000000000401', 'Normalisation en pratique', 'https://download.samplelib.com/mp4/sample-10s.mp4', 1260, 1, FALSE),
  ('bbbbbbbb-0000-0000-0000-000000000402', 'B-tree, GIN et index partiels', 'https://media.w3.org/2010/05/video/movie_300.mp4', 1440, 0, FALSE),
  ('bbbbbbbb-0000-0000-0000-000000000402', 'Lire un EXPLAIN ANALYZE', 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4', 1320, 1, FALSE),
  ('bbbbbbbb-0000-0000-0000-000000000403', 'Transactions et isolation', 'https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_1MB.mp4', 1080, 0, FALSE),
  ('bbbbbbbb-0000-0000-0000-000000000403', 'Row Level Security', 'https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_1MB.mp4', 1140, 1, FALSE);
