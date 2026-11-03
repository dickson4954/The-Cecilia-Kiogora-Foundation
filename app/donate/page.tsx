import { Metadata } from 'next';
import Donate from '../components/Donate';

export const metadata: Metadata = {
  title: 'Donate | The Cecilia Kiogora Foundation',
  description: 'Support our mission by making a donation to The Cecilia Kiogora Foundation. Your contribution helps us provide cancer care, education, and community outreach programs.',
  keywords: ['donate', 'charity donation', 'cancer care donation', 'support foundation', 'nonprofit donation'],
  openGraph: {
    title: 'Donate | The Cecilia Kiogora Foundation',
    description: 'Support our mission by making a donation to The Cecilia Kiogora Foundation.',
    type: 'website',
  },
};

export default function DonatePage() {
  return <Donate />;
}
