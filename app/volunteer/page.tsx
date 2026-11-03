import { Metadata } from 'next';
import VolunteerClient from './VolunteerClient';

export const metadata: Metadata = {
  title: 'Become a Volunteer | The Cecilia Kiogora Foundation',
  description: 'Join our community of dedicated volunteers making a real difference. Your time and skills can help transform lives and build stronger communities.',
  keywords: ['volunteer', 'volunteer application', 'join our team', 'community service', 'volunteer opportunities'],
  openGraph: {
    title: 'Become a Volunteer | The Cecilia Kiogora Foundation',
    description: 'Join our community of dedicated volunteers making a real difference.',
    type: 'website',
  },
};

export default function VolunteerPage() {
  return <VolunteerClient />;
}
