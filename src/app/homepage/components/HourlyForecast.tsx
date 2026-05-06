'use client';

import { useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

interface HourlyData {
  id: number;
  time: string;
  temperature: number;
  condition: string;
  icon: string;
  precipitation: number;
  windSpeed: number;
}

const HourlyForecast = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const hourlyData: HourlyData[] = [
    { id: 1, time: '02:00', temperature: 28, condition: 'Partly Cloudy', icon: 'CloudIcon', precipitation: 10, windSpeed: 12 },
    { id: 2, time: '03:00', temperature: 27, condition: 'Cloudy', icon: 'CloudIcon', precipitation: 15, windSpeed: 13 },
    { id: 3, time: '04:00', temperature: 27, condition: 'Cloudy', icon: 'CloudIcon', precipitation: 20, windSpeed: 14 },
    { id: 4, time: '05:00', temperature: 26, condition: 'Light Rain', icon: 'CloudIcon', precipitation: 40, windSpeed: 15 },
    { id: 5, time: '06:00', temperature: 26, condition: 'Rain', icon: 'CloudIcon', precipitation: 60, windSpeed: 16 },
    { id: 6, time: '07:00', temperature: 27, condition: 'Light Rain', icon: 'CloudIcon', precipitation: 35, windSpeed: 14 },
    { id: 7, time: '08:00', temperature: 28, condition: 'Partly Cloudy', icon: 'CloudIcon', precipitation: 15, windSpeed: 13 },
    { id: 8, time: '09:00', temperature: 29, condition: 'Sunny', icon: 'SunIcon', precipitation: 5, windSpeed: 12 },
    { id: 9, time: '10:00', temperature: 30, condition: 'Sunny', icon: 'SunIcon', precipitation: 0, windSpeed: 11 },
    { id: 10, time: '11:00', temperature: 31, condition: 'Sunny', icon: 'SunIcon', precipitation: 0, windSpeed: 10 },
    { id: 11, time: '12:00', temperature: 32, condition: 'Sunny', icon: 'SunIcon', precipitation: 0, windSpeed: 10 },
    { id: 12, time: '13:00', temperature: 32, condition: 'Partly Cloudy', icon: 'CloudIcon', precipitation: 5, windSpeed: 11 }
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-muted py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl lg:text-3xl font-headline font-bold text-foreground">
            Hourly Forecast
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 bg-card rounded-lg flex items-center justify-center border border-border hover:bg-muted transition-colors duration-300"
              aria-label="Scroll left"
            >
              <Icon name="ChevronLeftIcon" size={20} variant="outline" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 bg-card rounded-lg flex items-center justify-center border border-border hover:bg-muted transition-colors duration-300"
              aria-label="Scroll right"
            >
              <Icon name="ChevronRightIcon" size={20} variant="outline" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {hourlyData.map((hour) => (
            <div
              key={hour.id}
              className="flex-shrink-0 w-32 bg-card rounded-xl p-4 border border-border hover:shadow-md transition-shadow duration-300"
            >
              <p className="text-sm font-medium text-foreground text-center mb-3">{hour.time}</p>
              <div className="flex justify-center mb-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name={hour.icon as any} size={24} variant="outline" className="text-primary" />
                </div>
              </div>
              <p className="text-2xl font-headline font-bold text-foreground text-center mb-2">
                {hour.temperature}°
              </p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Rain</span>
                  <span className="text-foreground font-medium">{hour.precipitation}%</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Wind</span>
                  <span className="text-foreground font-medium">{hour.windSpeed} km/h</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HourlyForecast;