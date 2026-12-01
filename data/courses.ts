export interface Course {
  id: string;
  title: string;
  instructor: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  description: string;
}

export const courses: Course[] = [
  { 
    id: '1', 
    title: 'Mastering React 19 & Next.js 15', 
    instructor: 'John Doe', 
    price: 89.99, 
    rating: 4.8, 
    reviews: 1250, 
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80', 
    category: 'Développement',
    description: 'Apprenez les dernières nouveautés de React 19 et Next.js 15 pour créer des applications ultra-performantes.'
  },
  { 
    id: '2', 
    title: 'Fullstack TypeScript Bootcamp', 
    instructor: 'Jane Smith', 
    price: 74.99, 
    rating: 4.7, 
    reviews: 890, 
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80', 
    category: 'Développement',
    description: 'Devenez un expert TypeScript et maîtrisez tout l\'écosystème Fullstack moderne.'
  },
  { 
    id: '3', 
    title: 'UI/UX Design with Figma', 
    instructor: 'Alex Lee', 
    price: 49.99, 
    rating: 4.9, 
    reviews: 2100, 
    image: 'https://images.unsplash.com/photo-1586717791821-3f43d7876979?w=800&q=80', 
    category: 'Design',
    description: 'Créez des interfaces époustouflantes et intuitives en utilisant Figma et les principes du design iOS.'
  },
  { 
    id: '4', 
    title: 'Digital Marketing Mastery', 
    instructor: 'Sarah Connor', 
    price: 59.99, 
    rating: 4.5, 
    reviews: 560, 
    image: 'https://images.unsplash.com/photo-1460925895917-afbe65ae8364?w=800&q=80', 
    category: 'Marketing',
    description: 'Boostez votre visibilité en ligne grâce aux stratégies de marketing digital les plus efficaces.'
  },
  { 
    id: '5', 
    title: 'Python for Data Science', 
    instructor: 'Mike Ross', 
    price: 69.99, 
    rating: 4.6, 
    reviews: 1100, 
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80', 
    category: 'Data',
    description: 'Maîtrisez Python et les bibliothèques Pandas, NumPy et Matplotlib pour l\'analyse de données.'
  },
  { 
    id: '6', 
    title: 'iOS App Development with Swift', 
    instructor: 'Steve Woz', 
    price: 99.99, 
    rating: 4.9, 
    reviews: 3400, 
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e11?w=800&q=80', 
    category: 'Développement',
    description: 'Créez vos propres applications iPhone et iPad en utilisant Swift et SwiftUI.'
  },
];
}