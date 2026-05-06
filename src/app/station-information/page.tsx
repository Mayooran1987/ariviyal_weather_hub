import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import StationInformationInteractive from './components/StationInformationInteractive';

export const metadata: Metadata = {
  title: 'Station Information - Ariviyal Weather Hub',
  description: 'Comprehensive information about our meteorological equipment, data collection methodology, quality assurance protocols, certifications, and expansion plans for the Ariviyal Weather Hub station network.',
};

export default function StationInformationPage() {
  return (
    <>
      <Header />
      <StationInformationInteractive />
    </>
  );
}