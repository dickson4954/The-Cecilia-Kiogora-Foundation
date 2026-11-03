import { Metadata } from 'next';
import Aboutus from '../components/Aboutus';

export const metadata: Metadata = {
  title: 'About Us | The Cecilia Kiogora Foundation',
  description: 'Learn about The Cecilia Kiogora Foundation, our mission, vision, and the story behind our commitment to cancer care, education, and community service.',
  keywords: ['about us', 'our story', 'foundation mission', 'nonprofit organization', 'cancer foundation'],
  openGraph: {
    title: 'About Us | The Cecilia Kiogora Foundation',
    description: 'Learn about our mission and the story behind our commitment to cancer care and community service.',
    type: 'website',
  },
};

export default function AboutusPage() {
  return <Aboutus />;
}