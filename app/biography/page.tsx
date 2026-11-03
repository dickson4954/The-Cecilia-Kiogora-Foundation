import { Metadata } from 'next';
import Biography from '../components/Biography';

export const metadata: Metadata = {
  title: 'Biography | The Cecilia Kiogora Foundation',
  description: 'Read the inspiring biography of Cecilia Kiogora and learn about her journey and dedication to serving the community through cancer care and education.',
  keywords: ['biography', 'Cecilia Kiogora', 'founder story', 'inspiring story', 'foundation founder'],
  openGraph: {
    title: 'Biography | The Cecilia Kiogora Foundation',
    description: 'Read the inspiring biography of Cecilia Kiogora and her journey.',
    type: 'website',
  },
};

export default function BiographyPage() {
  return <Biography />;
}