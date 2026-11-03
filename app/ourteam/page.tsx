import { Metadata } from 'next';
import Ourteam from '../components/Ourteam';

export const metadata: Metadata = {
  title: 'Our Team | The Cecilia Kiogora Foundation',
  description: 'Meet the dedicated team behind The Cecilia Kiogora Foundation who work tirelessly to make a difference in cancer care, education, and community service.',
  keywords: ['our team', 'team members', 'foundation staff', 'leadership', 'who we are'],
  openGraph: {
    title: 'Our Team | The Cecilia Kiogora Foundation',
    description: 'Meet the dedicated team behind The Cecilia Kiogora Foundation.',
    type: 'website',
  },
};

export default function OurteamPage() {
  return <Ourteam />;
}