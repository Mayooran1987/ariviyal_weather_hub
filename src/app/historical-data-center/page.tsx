import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import HistoricalDataInteractive from './components/HistoricalDataInteractive';

export const metadata: Metadata = {
  title: 'Historical Data Center - Ariviyal Weather Hub',
  description: 'Access comprehensive weather archives with advanced trend analysis and pattern recognition. Explore historical temperature, rainfall, and meteorological data with powerful visualization and export tools for research and analysis.',
};

export default function HistoricalDataCenterPage() {
  return (
    <>
      <Header />
      <HistoricalDataInteractive />
    </>
  );
}