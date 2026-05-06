'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface CropWeatherData {
  id: string;
  cropName: string;
  cropImage: string;
  cropImageAlt: string;
  currentStage: string;
  weatherSuitability: 'excellent' | 'good' | 'moderate' | 'poor';
  temperature: {
    current: number;
    optimal: string;
    status: 'ideal' | 'acceptable' | 'warning';
  };
  rainfall: {
    last7Days: number;
    required: string;
    status: 'sufficient' | 'deficit' | 'excess';
  };
  humidity: {
    current: number;
    optimal: string;
  };
  recommendations: string[];
  alerts: string[];
}

interface CropWeatherCardProps {
  crop: CropWeatherData;
}

const CropWeatherCard = ({ crop }: CropWeatherCardProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
        <div className="animate-pulse">
          <div className="h-48 bg-muted rounded-lg mb-4" />
          <div className="h-6 bg-muted rounded w-3/4 mb-2" />
          <div className="h-4 bg-muted rounded w-1/2" />
        </div>
      </div>
    );
  }

  const suitabilityColors = {
    excellent: 'bg-success text-success-foreground',
    good: 'bg-primary text-primary-foreground',
    moderate: 'bg-warning text-warning-foreground',
    poor: 'bg-error text-error-foreground',
  };

  const statusIcons = {
    ideal: 'CheckCircleIcon',
    acceptable: 'ExclamationCircleIcon',
    warning: 'ExclamationTriangleIcon',
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden">
        <AppImage
          src={crop.cropImage}
          alt={crop.cropImageAlt}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${suitabilityColors[crop.weatherSuitability]}`}>
            {crop.weatherSuitability.charAt(0).toUpperCase() + crop.weatherSuitability.slice(1)}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-headline font-bold text-foreground mb-1">
          {crop.cropName}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          Current Stage: {crop.currentStage}
        </p>

        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div className="flex items-center gap-2">
              <Icon name="FireIcon" size={20} variant="outline" className="text-accent" />
              <span className="text-sm font-medium text-foreground">Temperature</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-foreground">{crop.temperature.current}°C</span>
              <Icon 
                name={statusIcons[crop.temperature.status] as any} 
                size={18} 
                variant="solid"
                className={crop.temperature.status === 'ideal' ? 'text-success' : crop.temperature.status === 'acceptable' ? 'text-warning' : 'text-error'}
              />
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div className="flex items-center gap-2">
              <Icon name="CloudIcon" size={20} variant="outline" className="text-secondary" />
              <span className="text-sm font-medium text-foreground">Rainfall (7d)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-foreground">{crop.rainfall.last7Days}mm</span>
              <Icon 
                name={crop.rainfall.status === 'sufficient' ? 'CheckCircleIcon' : crop.rainfall.status === 'deficit' ? 'ExclamationTriangleIcon' : 'ExclamationCircleIcon'} 
                size={18} 
                variant="solid"
                className={crop.rainfall.status === 'sufficient' ? 'text-success' : 'text-warning'}
              />
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div className="flex items-center gap-2">
              <Icon name="BeakerIcon" size={20} variant="outline" className="text-primary" />
              <span className="text-sm font-medium text-foreground">Humidity</span>
            </div>
            <span className="text-lg font-bold text-foreground">{crop.humidity.current}%</span>
          </div>
        </div>

        {crop.alerts.length > 0 && (
          <div className="mb-4 p-3 bg-warning/10 border border-warning/20 rounded-lg">
            <div className="flex items-start gap-2">
              <Icon name="BellAlertIcon" size={18} variant="solid" className="text-warning mt-0.5" />
              <div className="flex-1">
                <p className="text-xs font-semibold text-warning mb-1">Active Alerts</p>
                {crop.alerts.map((alert, index) => (
                  <p key={index} className="text-xs text-foreground">{alert}</p>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <p className="text-xs font-semibold text-foreground flex items-center gap-2">
            <Icon name="LightBulbIcon" size={16} variant="solid" className="text-accent" />
            Recommendations
          </p>
          <ul className="space-y-1">
            {crop.recommendations.map((rec, index) => (
              <li key={index} className="text-xs text-muted-foreground flex items-start gap-2">
                <Icon name="CheckIcon" size={14} variant="outline" className="text-success mt-0.5 flex-shrink-0" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CropWeatherCard;