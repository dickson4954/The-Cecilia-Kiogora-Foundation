
import type { Metadata } from 'next';
import Contact from '../components/Contact';

export const metadata: Metadata = {
  title: 'Contact Us | The Cecilia Kiogora Foundation',
  description:
    'Connect with The Cecilia Kiogora Foundation. Reach out about partnerships, volunteering, donations, cancer care initiatives and community empowerment programmes.',
  openGraph: {
    title: 'Contact Us | The Cecilia Kiogora Foundation',
    description:
      'We would love to hear from you. Contact our foundation about partnerships, volunteering, donations and community programmes.',
    type: 'website',
    siteName: 'The Cecilia Kiogora Foundation',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us | The Cecilia Kiogora Foundation',
    description:
      'Connect with us about partnerships, volunteering, donations and community programmes.',
  },
};

export default function ContactPage() {
  return <Contact />;
}
