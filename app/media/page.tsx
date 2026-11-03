import { Metadata } from 'next';
import MediaClient from './MediaClient';

export const metadata: Metadata = {
  title: 'Media Gallery | The Cecilia Kiogora Foundation',
  description: 'Browse our media gallery featuring photos and videos of The Cecilia Kiogora Foundation\'s work in cancer care, education, and community outreach across Kenya.',
  keywords: ['media gallery', 'photos', 'videos', 'foundation images', 'community work photos'],
  openGraph: {
    title: 'Media Gallery | The Cecilia Kiogora Foundation',
    description: 'Browse our media gallery featuring photos and videos of our work.',
    type: 'website',
  },
};

export default function MediaPage() {
  return <MediaClient />;
}
