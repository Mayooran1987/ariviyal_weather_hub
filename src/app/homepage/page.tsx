import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import WeatherHero from './components/WeatherHero';
import QuickStats from './components/QuickStats';
import HourlyForecast from './components/HourlyForecast';
import WeeklyForecast from './components/WeeklyForecast';
import AgriculturalAlerts from './components/AgriculturalAlerts';
import QuickLinks from './components/QuickLinks';
import DataVisualization from './components/DataVisualization';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: 'Homepage - Ariviyal Weather Hub',
  description: 'Real-time hyperlocal weather intelligence for Ariviyal Nagar region. Access live weather data, forecasts, agricultural advisories, and historical climate trends from our scientific weather station.',
};

export default function Homepage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <WeatherHero />
        <QuickStats />
        <HourlyForecast />
        <WeeklyForecast />
        <AgriculturalAlerts />
        <DataVisualization />
        <QuickLinks />
      </main>

      <Footer />
    </div>
  );
}