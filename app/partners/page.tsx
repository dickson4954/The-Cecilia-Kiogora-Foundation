import { Metadata } from 'next';
import PartnersClient from './PartnersClient';

export const metadata: Metadata = {
  title: 'Become a Partner | The Cecilia Kiogora Foundation',
  description: 'Partner with The Cecilia Kiogora Foundation to support our mission of empowering communities through education, healthcare, and spiritual growth.',
  keywords: ['partner with us', 'partnership', 'corporate partnership', 'foundation partnership', 'collaboration'],
  openGraph: {
    title: 'Become a Partner | The Cecilia Kiogora Foundation',
    description: 'Partner with us to support our mission of empowering communities.',
    type: 'website',
  },
};

export default function PartnersPage() {
  return <PartnersClient />;
}
