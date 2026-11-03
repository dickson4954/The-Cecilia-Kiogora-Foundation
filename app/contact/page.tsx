import { Metadata } from 'next';
import Contact from '../components/Contact';

export const metadata: Metadata = {
  title: 'Contact Us | The Cecilia Kiogora Foundation',
  description: 'Get in touch with The Cecilia Kiogora Foundation. Contact us for partnerships, volunteering, donations, or any inquiries about our cancer care and community programs.',
  keywords: ['contact us', 'get in touch', 'contact foundation', 'volunteer inquiry', 'partnership inquiry'],
  openGraph: {
    title: 'Contact Us | The Cecilia Kiogora Foundation',
    description: 'Get in touch with us for partnerships, volunteering, or any inquiries.',
    type: 'website',
  },
};

export default function ContactPage() {
  return <Contact />;
}