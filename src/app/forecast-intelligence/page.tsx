import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import ForecastIntelligenceInteractive from './components/ForecastIntelligenceInteractive';

export const metadata: Metadata = {
  title: 'Forecast Intelligence - Ariviyal Weather Hub',
  description: 'Access multi-model weather predictions with confidence intervals and agricultural implications. Get crop-specific forecasts, irrigation recommendations, and farming insights based on advanced meteorological analysis.',
};

export default function ForecastIntelligencePage() {
  return (
    <>
      <Header />
      <ForecastIntelligenceInteractive />
    </>
  );
}