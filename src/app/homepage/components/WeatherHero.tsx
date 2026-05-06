'use client';

import { useEffect, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface WeatherData {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  windDirection: string;
  pressure: number;
  visibility: number;
  uvIndex: number;
  condition: string;
  icon: string;
  lastUpdated: string;
}

const WeatherHero = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    setIsHydrated(true);
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-IN', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const mockWeatherData: WeatherData = {
    temperature: 28.5,
    feelsLike: 31.2,
    humidity: 72,
    windSpeed: 12.5,
    windDirection: 'NE',
    pressure: 1013,
    visibility: 10,
    uvIndex: 7,
    condition: 'Partly Cloudy',
    icon: 'CloudIcon',
    lastUpdated: '5 minutes ago'
  };

  return (
    <div className="relative bg-gradient-to-br from-primary via-primary/90 to-secondary overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="text-white space-y-6">
            <div className="space-y-2">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-headline font-bold leading-tight">
                Ariviyal Nagar
              </h1>
              <p className="text-lg lg:text-xl text-white/90 font-body">
                Real-time Hyperlocal Weather Intelligence
              </p>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-7xl lg:text-8xl font-headline font-bold">
                {mockWeatherData.temperature}°
              </span>
              <span className="text-3xl lg:text-4xl font-body text-white/80">C</span>
            </div>

            <div className="flex items-center gap-4 text-white/90">
              <Icon name={mockWeatherData.icon as any} size={32} variant="outline" />
              <div>
                <p className="text-xl font-medium">{mockWeatherData.condition}</p>
                <p className="text-sm">Feels like {mockWeatherData.feelsLike}°C</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-white/80">
              <Icon name="ClockIcon" size={16} variant="outline" />
              <span>
                {isHydrated ? currentTime : '--:--'} • Updated {mockWeatherData.lastUpdated}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <Icon name="BeakerIcon" size={20} variant="outline" className="text-white" />
                </div>
                <span className="text-sm text-white/80 font-body">Humidity</span>
              </div>
              <p className="text-3xl font-headline font-bold text-white">{mockWeatherData.humidity}%</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <Icon name="ArrowTrendingUpIcon" size={20} variant="outline" className="text-white" />
                </div>
                <span className="text-sm text-white/80 font-body">Wind Speed</span>
              </div>
              <p className="text-3xl font-headline font-bold text-white">{mockWeatherData.windSpeed} km/h</p>
              <p className="text-xs text-white/70 mt-1">{mockWeatherData.windDirection}</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <Icon name="ArrowDownCircleIcon" size={20} variant="outline" className="text-white" />
                </div>
                <span className="text-sm text-white/80 font-body">Pressure</span>
              </div>
              <p className="text-3xl font-headline font-bold text-white">{mockWeatherData.pressure} mb</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <Icon name="SunIcon" size={20} variant="outline" className="text-white" />
                </div>
                <span className="text-sm text-white/80 font-body">UV Index</span>
              </div>
              <p className="text-3xl font-headline font-bold text-white">{mockWeatherData.uvIndex}</p>
              <p className="text-xs text-white/70 mt-1">High</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherHero;