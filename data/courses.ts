export interface Course {
  id: string;
  title: string;
  instructor: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
}

export const courses: Course[] = [
  { id: '1', title: 'Mastering React 19 & Next.js 15', instructor: 'John Doe', price: 89.99, rating: 4.8, reviews: 1250, image: 'https://picsum.photos/seed/react/300/200', category: 'Development' },
  { id: '2', title: 'Fullstack TypeScript Bootcamp', instructor: 'Jane Smith', price: 74.99, rating: 4.7, reviews: 890, image: 'https://picsum.photos/seed/ts/300/200', category: 'Development' },
  { id: '3', title: 'UI/UX Design with Figma', instructor: 'Alex Lee', price: 49.99, rating: 4.9, reviews: 2100, image: 'https://picsum.photos/seed/figma/300/200', category: 'Design' },
  { id: '4', title: 'Digital Marketing Mastery', instructor: 'Sarah Connor', price: 59.99, rating: 4.5, reviews: 560, image: 'https://picsum.photos/seed/marketing/300/200', category: 'Marketing' },
];
