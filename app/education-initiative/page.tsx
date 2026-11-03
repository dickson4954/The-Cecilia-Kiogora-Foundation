import { Metadata } from 'next';
import EducationInitiativeArticle from '../components/EducationInitiativeArticle';

export const metadata: Metadata = {
  title: 'Education Initiative | The Cecilia Kiogora Foundation',
  description: 'Learn about our education initiatives designed to provide educational opportunities and resources to empower individuals and communities.',
  keywords: ['education initiative', 'educational programs', 'learning opportunities', 'scholarships', 'education support'],
  openGraph: {
    title: 'Education Initiative | The Cecilia Kiogora Foundation',
    description: 'Learn about our education initiatives designed to provide educational opportunities.',
    type: 'website',
  },
};

export default function EducationInitiativePage() {
  return <EducationInitiativeArticle />;
}