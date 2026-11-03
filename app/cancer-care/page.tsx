import { Metadata } from 'next';
import CancerCareArticle from '../components/CancerCareArticle';

export const metadata: Metadata = {
  title: 'Cancer Care | The Cecilia Kiogora Foundation',
  description: 'Read our articles and resources about cancer care, support programs, and the work The Cecilia Kiogora Foundation is doing to help cancer patients and families.',
  keywords: ['cancer care', 'cancer support', 'cancer articles', 'cancer resources', 'cancer patients'],
  openGraph: {
    title: 'Cancer Care | The Cecilia Kiogora Foundation',
    description: 'Read our articles and resources about cancer care and support programs.',
    type: 'website',
  },
};

export default function CancerCarePage() {
  return <CancerCareArticle />;
}