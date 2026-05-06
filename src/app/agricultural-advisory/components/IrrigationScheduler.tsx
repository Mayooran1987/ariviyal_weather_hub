'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface IrrigationSchedule {
  day: string;
  date: string;
  recommendation: 'irrigate' | 'skip' | 'monitor';
  waterAmount: string;
  reason: string;
  soilMoisture: number;
  evapotranspiration: number;
}

interface IrrigationSchedulerProps {
  schedules: IrrigationSchedule[];
}

const IrrigationScheduler = ({ schedules }: IrrigationSchedulerProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-muted rounded w-1/3" />
          <div className="grid grid-cols-7 gap-2">
            {[...Array(7)].map((_, i) => (
              <div key={i} className="h-24 bg-muted rounded" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const recommendationConfig = {
    irrigate: {
      bg: 'bg-secondary/10 border-secondary',
      icon: 'CheckCircleIcon' as const,
      iconColor: 'text-secondary',
      label: 'Irrigate',
    },
    skip: {
      bg: 'bg-muted border-border',
      icon: 'XCircleIcon' as const,
      iconColor: 'text-muted-foreground',
      label: 'Skip',
    },
    monitor: {
      bg: 'bg-warning/10 border-warning',
      icon: 'EyeIcon' as const,
      iconColor: 'text-warning',
      label: 'Monitor',
    },
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-headline font-bold text-foreground mb-1">
            7-Day Irrigation Schedule
          </h3>
          <p className="text-sm text-muted-foreground">
            Smart irrigation recommendations based on weather forecast
          </p>
        </div>
        <Icon name="CalendarIcon" size={32} variant="outline" className="text-primary" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 mb-6">
        {schedules.map((schedule) => {
          const config = recommendationConfig[schedule.recommendation];
          const isSelected = selectedDay === schedule.day;

          return (
            <button
              key={schedule.day}
              onClick={() => setSelectedDay(isSelected ? null : schedule.day)}
              className={`p-4 rounded-lg border-2 transition-all duration-300 ${config.bg} ${
                isSelected ? 'ring-2 ring-primary ring-offset-2' : ''
              }`}
            >
              <div className="text-center">
                <p className="text-xs font-semibold text-muted-foreground mb-1">
                  {schedule.day}
                </p>
                <p className="text-xs text-muted-foreground mb-3">{schedule.date}</p>
                <Icon
                  name={config.icon}
                  size={32}
                  variant="solid"
                  className={`${config.iconColor} mx-auto mb-2`}
                />
                <p className="text-xs font-semibold text-foreground">{config.label}</p>
                {schedule.recommendation === 'irrigate' && (
                  <p className="text-xs text-muted-foreground mt-1">{schedule.waterAmount}</p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {selectedDay && (
        <div className="p-4 bg-muted rounded-lg border border-border">
          {schedules
            .filter((s) => s.day === selectedDay)
            .map((schedule) => (
              <div key={schedule.day}>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-base font-semibold text-foreground">
                    {schedule.day}, {schedule.date}
                  </h4>
                  <span className="text-sm font-semibold text-primary">
                    {recommendationConfig[schedule.recommendation].label}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    <Icon name="BeakerIcon" size={18} variant="outline" className="text-secondary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Soil Moisture</p>
                      <p className="text-sm font-semibold text-foreground">{schedule.soilMoisture}%</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="ArrowTrendingUpIcon" size={18} variant="outline" className="text-accent" />
                    <div>
                      <p className="text-xs text-muted-foreground">ET Rate</p>
                      <p className="text-sm font-semibold text-foreground">{schedule.evapotranspiration}mm</p>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-background rounded-lg">
                  <p className="text-xs font-semibold text-foreground mb-1">Reason</p>
                  <p className="text-sm text-muted-foreground">{schedule.reason}</p>
                </div>

                {schedule.recommendation === 'irrigate' && (
                  <div className="mt-3 p-3 bg-secondary/10 rounded-lg border border-secondary/20">
                    <p className="text-xs font-semibold text-secondary mb-1">Recommended Amount</p>
                    <p className="text-sm text-foreground">{schedule.waterAmount}</p>
                  </div>
                )}
              </div>
            ))}
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-start gap-2">
          <Icon name="InformationCircleIcon" size={18} variant="outline" className="text-primary mt-0.5" />
          <p className="text-xs text-muted-foreground">
            Recommendations are based on real-time weather data, soil moisture levels, and crop water requirements. Adjust based on field observations.
          </p>
        </div>
      </div>
    </div>
  );
};

export default IrrigationScheduler;