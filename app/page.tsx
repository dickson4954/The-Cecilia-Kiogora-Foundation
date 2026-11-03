import { Metadata } from 'next';
import HomePageClient from './HomePageClient';

export const metadata: Metadata = {
  title: 'Home | The Cecilia Kiogora Foundation',
  description: 'The Cecilia Kiogora Foundation is dedicated to making a difference in our community through cancer care, education initiatives, and community outreach programs.',
  keywords: ['Cecilia Kiogora Foundation', 'cancer care', 'community outreach', 'education initiatives', 'charity', 'nonprofit'],
  openGraph: {
    title: 'Home | The Cecilia Kiogora Foundation',
    description: 'Making a difference in our community through cancer care, education initiatives, and community outreach programs.',
    type: 'website',
  },
};

export default function Home() {
  return <HomePageClient />;
}
