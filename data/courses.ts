// Catalogue v1 — miroir exact de database/schema.sql + database/seed.sql.
// Les identifiants sont ceux du seed SQL pour que le passage à Supabase soit direct.

export type CourseLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';

export interface Lesson {
  id: string;
  chapterId: string;
  title: string;
  /** Renseigné même pour les leçons payantes : le serveur le masque avant envoi. */
  videoUrl: string;
  /** Durée en secondes. */
  duration: number;
  position: number;
  isFreePreview: boolean;
}

export interface Chapter {
  id: string;
  courseId: string;
  title: string;
  position: number;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  instructorId: string;
  instructor: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  level: CourseLevel;
  isPublished: boolean;
  chapters: Chapter[];
}

export const LEVEL_LABELS: Record<CourseLevel, string> = {
  BEGINNER: 'Débutant',
  INTERMEDIATE: 'Intermédiaire',
  ADVANCED: 'Avancé',
};

// Vidéos de démonstration libres de droits (CC / domaine public).
// L'ancien bucket gtv-videos-bucket renvoie 403 : ces sources sont servies
// en 200 avec un content-type video/mp4.
const DEMO_VIDEOS: Record<string, string> = {
  ForBiggerBlazes: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4',
  ForBiggerEscapes: 'https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_1MB.mp4',
  ForBiggerJoyrides: 'https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_1MB.mp4',
  ForBiggerMeltdowns: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_2MB.mp4',
  ForBiggerFun: 'https://media.w3.org/2010/05/video/movie_300.mp4',
  Sintel: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
  TearsOfSteel: 'https://download.samplelib.com/mp4/sample-10s.mp4',
  SubaruOutbackOnStreetAndDirt: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
};

export const FALLBACK_VIDEO = 'https://media.w3.org/2010/05/sintel/trailer.mp4';

const lesson = (
  chapterId: string,
  id: string,
  title: string,
  file: string,
  duration: number,
  position: number,
  isFreePreview = false
): Lesson => ({
  id,
  chapterId,
  title,
  videoUrl: DEMO_VIDEOS[file] ?? FALLBACK_VIDEO,
  duration,
  position,
  isFreePreview,
});

export const courses: Course[] = [
  {
    id: 'aaaaaaaa-0000-0000-0000-000000000001',
    instructorId: '11111111-1111-1111-1111-111111111111',
    instructor: 'Marc Dubois',
    title: 'Maîtriser Next.js 15 & TypeScript',
    slug: 'maitriser-nextjs-15-typescript',
    description:
      "Marre des sites lents et complexes ? Passez au niveau supérieur : maîtrisez Next.js 15, l'App Router et Supabase. Quatre chapitres, neuf leçons intensives pour tout comprendre. Du typage TypeScript aux Server Actions, on ne laisse rien au hasard. Le but ? Construire et déployer une marketplace complète, prête pour la production. Un projet concret, guidé par Marc Dubois.",
    price: 49.9,
    rating: 4.9,
    reviews: 1842,
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    category: 'Développement',
    level: 'INTERMEDIATE',
    isPublished: true,
    chapters: [
      {
        id: 'bbbbbbbb-0000-0000-0000-000000000101',
        courseId: 'aaaaaaaa-0000-0000-0000-000000000001',
        title: 'Mise en place et fondamentaux',
        position: 0,
        lessons: [
          lesson('bbbbbbbb-0000-0000-0000-000000000101', 'cccccccc-0001-0101-0000-000000000001', 'Bienvenue dans le cours', 'ForBiggerBlazes', 240, 0, true),
          lesson('bbbbbbbb-0000-0000-0000-000000000101', 'cccccccc-0001-0101-0000-000000000002', 'Installer Next.js 15 et TypeScript', 'ForBiggerEscapes', 900, 1),
          lesson('bbbbbbbb-0000-0000-0000-000000000101', 'cccccccc-0001-0101-0000-000000000003', "Structure de l'App Router", 'ForBiggerJoyrides', 1200, 2),
        ],
      },
      {
        id: 'bbbbbbbb-0000-0000-0000-000000000102',
        courseId: 'aaaaaaaa-0000-0000-0000-000000000001',
        title: 'App Router en profondeur',
        position: 1,
        lessons: [
          lesson('bbbbbbbb-0000-0000-0000-000000000102', 'cccccccc-0001-0102-0000-000000000001', 'Server vs Client Components', 'ForBiggerMeltdowns', 1500, 0),
          lesson('bbbbbbbb-0000-0000-0000-000000000102', 'cccccccc-0001-0102-0000-000000000002', 'Routes dynamiques et layouts imbriqués', 'Sintel', 1320, 1),
        ],
      },
      {
        id: 'bbbbbbbb-0000-0000-0000-000000000103',
        courseId: 'aaaaaaaa-0000-0000-0000-000000000001',
        title: 'Données et authentification',
        position: 2,
        lessons: [
          lesson('bbbbbbbb-0000-0000-0000-000000000103', 'cccccccc-0001-0103-0000-000000000001', 'Server Actions et mutations', 'SubaruOutbackOnStreetAndDirt', 1680, 0),
          lesson('bbbbbbbb-0000-0000-0000-000000000103', 'cccccccc-0001-0103-0000-000000000002', 'Authentification avec Supabase', 'TearsOfSteel', 1860, 1),
        ],
      },
      {
        id: 'bbbbbbbb-0000-0000-0000-000000000104',
        courseId: 'aaaaaaaa-0000-0000-0000-000000000001',
        title: 'Déploiement et projet final',
        position: 3,
        lessons: [
          lesson('bbbbbbbb-0000-0000-0000-000000000104', 'cccccccc-0001-0104-0000-000000000001', "Variables d'environnement et build", 'ForBiggerFun', 780, 0),
          lesson('bbbbbbbb-0000-0000-0000-000000000104', 'cccccccc-0001-0104-0000-000000000002', 'Déployer sur Vercel', 'ForBiggerBlazes', 1020, 1),
        ],
      },
    ],
  },
  {
    id: 'aaaaaaaa-0000-0000-0000-000000000002',
    instructorId: '22222222-2222-2222-2222-222222222222',
    instructor: 'Léa Martin',
    title: 'UI/UX Design : Le Guide iOS',
    slug: 'ui-ux-design-guide-ios',
    description:
      "De la recherche utilisateur au prototype Figma animé : maîtrisez les Human Interface Guidelines et livrez des interfaces mobiles qui convertissent.",
    price: 39.9,
    rating: 4.8,
    reviews: 2310,
    image: 'https://images.unsplash.com/photo-1586717791821-3f43d7876979?w=800&q=80',
    category: 'Design',
    level: 'BEGINNER',
    isPublished: true,
    chapters: [
      {
        id: 'bbbbbbbb-0000-0000-0000-000000000201',
        courseId: 'aaaaaaaa-0000-0000-0000-000000000002',
        title: 'Search-first, mobile-first',
        position: 0,
        lessons: [
          lesson('bbbbbbbb-0000-0000-0000-000000000201', 'cccccccc-0002-0201-0000-000000000001', 'Pourquoi le mobile-first', 'ForBiggerEscapes', 600, 0, true),
          lesson('bbbbbbbb-0000-0000-0000-000000000201', 'cccccccc-0002-0201-0000-000000000002', 'Human Interface Guidelines', 'ForBiggerJoyrides', 1140, 1),
        ],
      },
      {
        id: 'bbbbbbbb-0000-0000-0000-000000000202',
        courseId: 'aaaaaaaa-0000-0000-0000-000000000002',
        title: 'Maquette haute fidélité sur Figma',
        position: 1,
        lessons: [
          lesson('bbbbbbbb-0000-0000-0000-000000000202', 'cccccccc-0002-0202-0000-000000000001', 'Grilles et typographie iOS', 'ForBiggerMeltdowns', 960, 0),
          lesson('bbbbbbbb-0000-0000-0000-000000000202', 'cccccccc-0002-0202-0000-000000000002', 'Composants et Auto Layout', 'Sintel', 1320, 1),
        ],
      },
      {
        id: 'bbbbbbbb-0000-0000-0000-000000000203',
        courseId: 'aaaaaaaa-0000-0000-0000-000000000002',
        title: 'Prototype et tests utilisateurs',
        position: 2,
        lessons: [
          lesson('bbbbbbbb-0000-0000-0000-000000000203', 'cccccccc-0002-0203-0000-000000000001', 'Prototyper les transitions', 'SubaruOutbackOnStreetAndDirt', 1080, 0),
          lesson('bbbbbbbb-0000-0000-0000-000000000203', 'cccccccc-0002-0203-0000-000000000002', 'Tester avec de vrais utilisateurs', 'TearsOfSteel', 1260, 1),
        ],
      },
    ],
  },
  {
    id: 'aaaaaaaa-0000-0000-0000-000000000003',
    instructorId: '33333333-3333-3333-3333-333333333333',
    instructor: 'Sofia Rossi',
    title: 'React avancé : Performance & Architecture',
    slug: 'react-avance-performance-architecture',
    description:
      'Rendez vos applications React instantanées : mémoïsation, streaming, Server Components, tests de charge et profiling dans le navigateur.',
    price: 59.9,
    rating: 4.9,
    reviews: 987,
    image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&q=80',
    category: 'Développement',
    level: 'ADVANCED',
    isPublished: true,
    chapters: [
      {
        id: 'bbbbbbbb-0000-0000-0000-000000000301',
        courseId: 'aaaaaaaa-0000-0000-0000-000000000003',
        title: 'Comprendre le rendu React',
        position: 0,
        lessons: [
          lesson('bbbbbbbb-0000-0000-0000-000000000301', 'cccccccc-0003-0301-0000-000000000001', 'Le modèle de rendu expliqué', 'ForBiggerFun', 1440, 0, true),
          lesson('bbbbbbbb-0000-0000-0000-000000000301', 'cccccccc-0003-0301-0000-000000000002', 'Reconciliation et clés', 'ForBiggerBlazes', 1080, 1),
        ],
      },
      {
        id: 'bbbbbbbb-0000-0000-0000-000000000302',
        courseId: 'aaaaaaaa-0000-0000-0000-000000000003',
        title: 'Streaming et Server Components',
        position: 1,
        lessons: [
          lesson('bbbbbbbb-0000-0000-0000-000000000302', 'cccccccc-0003-0302-0000-000000000001', 'Suspense et streaming SSR', 'ForBiggerEscapes', 1620, 0),
          lesson('bbbbbbbb-0000-0000-0000-000000000302', 'cccccccc-0003-0302-0000-000000000002', 'Cache et revalidation', 'ForBiggerJoyrides', 1380, 1),
        ],
      },
      {
        id: 'bbbbbbbb-0000-0000-0000-000000000303',
        courseId: 'aaaaaaaa-0000-0000-0000-000000000003',
        title: 'Profiling en conditions réelles',
        position: 2,
        lessons: [
          lesson('bbbbbbbb-0000-0000-0000-000000000303', 'cccccccc-0003-0303-0000-000000000001', 'Profiler dans le navigateur', 'ForBiggerMeltdowns', 1500, 0),
          lesson('bbbbbbbb-0000-0000-0000-000000000303', 'cccccccc-0003-0303-0000-000000000002', 'Tests de charge et métriques', 'Sintel', 1200, 1),
        ],
      },
    ],
  },
  {
    id: 'aaaaaaaa-0000-0000-0000-000000000004',
    instructorId: '44444444-4444-4444-4444-444444444444',
    instructor: 'Yann Lefèvre',
    title: 'PostgreSQL pour développeurs',
    slug: 'postgresql-pour-developpeurs',
    description:
      'Modélisation, indexation, transactions, requêtes analytiques et Row Level Security : la base de données sans les mauvaises surprises.',
    price: 34.9,
    rating: 4.7,
    reviews: 654,
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&q=80',
    category: 'Base de données',
    level: 'INTERMEDIATE',
    isPublished: true,
    chapters: [
      {
        id: 'bbbbbbbb-0000-0000-0000-000000000401',
        courseId: 'aaaaaaaa-0000-0000-0000-000000000004',
        title: 'Modélisation relationnelle',
        position: 0,
        lessons: [
          lesson('bbbbbbbb-0000-0000-0000-000000000401', 'cccccccc-0004-0401-0000-000000000001', 'Clés, contraintes et intégrité', 'SubaruOutbackOnStreetAndDirt', 1020, 0, true),
          lesson('bbbbbbbb-0000-0000-0000-000000000401', 'cccccccc-0004-0401-0000-000000000002', 'Normalisation en pratique', 'TearsOfSteel', 1260, 1),
        ],
      },
      {
        id: 'bbbbbbbb-0000-0000-0000-000000000402',
        courseId: 'aaaaaaaa-0000-0000-0000-000000000004',
        title: 'Index, plans et performances',
        position: 1,
        lessons: [
          lesson('bbbbbbbb-0000-0000-0000-000000000402', 'cccccccc-0004-0402-0000-000000000001', 'B-tree, GIN et index partiels', 'ForBiggerFun', 1440, 0),
          lesson('bbbbbbbb-0000-0000-0000-000000000402', 'cccccccc-0004-0402-0000-000000000002', 'Lire un EXPLAIN ANALYZE', 'ForBiggerBlazes', 1320, 1),
        ],
      },
      {
        id: 'bbbbbbbb-0000-0000-0000-000000000403',
        courseId: 'aaaaaaaa-0000-0000-0000-000000000004',
        title: 'Transactions et sécurité',
        position: 2,
        lessons: [
          lesson('bbbbbbbb-0000-0000-0000-000000000403', 'cccccccc-0004-0403-0000-000000000001', 'Transactions et isolation', 'ForBiggerEscapes', 1080, 0),
          lesson('bbbbbbbb-0000-0000-0000-000000000403', 'cccccccc-0004-0403-0000-000000000002', 'Row Level Security', 'ForBiggerJoyrides', 1140, 1),
        ],
      },
    ],
  },
];

export const categories = Array.from(new Set(courses.map((c) => c.category))).sort();
export const levels = Array.from(new Set(courses.map((c) => c.level)));

export function getCourse(idOrSlug: string): Course | undefined {
  return courses.find((c) => c.id === idOrSlug || c.slug === idOrSlug);
}

export function allLessons(course: Course): Lesson[] {
  return [...course.chapters]
    .sort((a, b) => a.position - b.position)
    .flatMap((ch) => [...ch.lessons].sort((a, b) => a.position - b.position));
}

export function courseDuration(course: Course): number {
  return allLessons(course).reduce((total, l) => total + l.duration, 0);
}

export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.round((seconds % 3600) / 60);
  return h > 0 ? `${h} h ${m.toString().padStart(2, '0')}` : `${m} min`;
}
