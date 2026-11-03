import { Metadata } from 'next';
import CommunityOutreachArticle from '../components/CommunityOutreachArticle';

export const metadata: Metadata = {
  title: 'Community Outreach | The Cecilia Kiogora Foundation',
  description: 'Discover our community outreach programs that support and empower local communities through various initiatives and support services.',
  keywords: ['community outreach', 'community programs', 'social impact', 'community support', 'outreach initiatives'],
  openGraph: {
    title: 'Community Outreach | The Cecilia Kiogora Foundation',
    description: 'Discover our community outreach programs that support and empower local communities.',
    type: 'website',
  },
};

export default function CommunityOutreachPage() {
  return <CommunityOutreachArticle />;
}