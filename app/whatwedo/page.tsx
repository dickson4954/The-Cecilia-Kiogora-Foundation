import { Metadata } from 'next';
import Whatwedo from '../components/Whatwedo';

export const metadata: Metadata = {
  title: 'What We Do | The Cecilia Kiogora Foundation',
  description: 'Explore the programs and initiatives of The Cecilia Kiogora Foundation including cancer care, education, and community outreach.',
  keywords: ['what we do', 'our programs', 'foundation activities', 'cancer care programs', 'community services'],
  openGraph: {
    title: 'What We Do | The Cecilia Kiogora Foundation',
    description: 'Explore the programs and initiatives of The Cecilia Kiogora Foundation.',
    type: 'website',
  },
};

export default function WhatwedoPage() {
  return <Whatwedo />;
}