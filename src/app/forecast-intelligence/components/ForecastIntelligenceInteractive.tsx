'use client';

import { useState, useEffect } from 'react';
import ForecastCard from './ForecastCard';
import ModelComparisonChart from './ModelComparisonChart';
import AgriculturalAdvisory from './AgriculturalAdvisory';
import ConfidenceIntervalChart from './ConfidenceIntervalChart';
import WeatherAlerts from './WeatherAlerts';
import IrrigationRecommendation from './IrrigationRecommendation';
import Icon from '@/components/ui/AppIcon';

interface ForecastData {
  day: string;
  date: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
  precipitation: number;
  humidity: number;
  windSpeed: number;
  confidence: number;
}

interface ModelData {
  name: string;
  temperature: number;
  precipitation: number;
  accuracy: number;
  color: string;
}

interface CropAdvisory {
  crop: string;
  icon: string;
  status: 'favorable' | 'caution' | 'warning';
  recommendation: string;
  activities: string[];
}

interface IntervalData {
  day: string;
  predicted: number;
  lower: number;
  upper: number;
  confidence: number;
}

interface Alert {
  id: number;
  type: 'warning' | 'watch' | 'advisory';
  title: string;
  description: string;
  validUntil: string;
  severity: 'high' | 'medium' | 'low';
}

interface IrrigationData {
  date: string;
  recommendation: 'irrigate' | 'skip' | 'monitor';
  rainfall: number;
  soilMoisture: number;
  evapotranspiration: number;
  reason: string;
}

export default function ForecastIntelligenceInteractive() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedView, setSelectedView] = useState<'7day' | '14day'>('7day');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const sevenDayForecast: ForecastData[] = [
    {
      day: 'Monday',
      date: '13 Jan',
      high: 32,
      low: 24,
      condition: 'Partly Cloudy',
      icon: 'CloudIcon',
      precipitation: 20,
      humidity: 65,
      windSpeed: 12,
      confidence: 85,
    },
    {
      day: 'Tuesday',
      date: '14 Jan',
      high: 30,
      low: 23,
      condition: 'Light Rain',
      icon: 'CloudIcon',
      precipitation: 60,
      humidity: 75,
      windSpeed: 15,
      confidence: 78,
    },
    {
      day: 'Wednesday',
      date: '15 Jan',
      high: 28,
      low: 22,
      condition: 'Moderate Rain',
      icon: 'CloudIcon',
      precipitation: 80,
      humidity: 82,
      windSpeed: 18,
      confidence: 82,
    },
    {
      day: 'Thursday',
      date: '16 Jan',
      high: 29,
      low: 23,
      condition: 'Cloudy',
      icon: 'CloudIcon',
      precipitation: 40,
      humidity: 70,
      windSpeed: 14,
      confidence: 80,
    },
    {
      day: 'Friday',
      date: '17 Jan',
      high: 31,
      low: 24,
      condition: 'Partly Sunny',
      icon: 'SunIcon',
      precipitation: 15,
      humidity: 62,
      windSpeed: 10,
      confidence: 88,
    },
    {
      day: 'Saturday',
      date: '18 Jan',
      high: 33,
      low: 25,
      condition: 'Sunny',
      icon: 'SunIcon',
      precipitation: 5,
      humidity: 58,
      windSpeed: 8,
      confidence: 90,
    },
    {
      day: 'Sunday',
      date: '19 Jan',
      high: 34,
      low: 26,
      condition: 'Clear Sky',
      icon: 'SunIcon',
      precipitation: 0,
      humidity: 55,
      windSpeed: 7,
      confidence: 92,
    },
  ];

  const fourteenDayForecast: ForecastData[] = [
    ...sevenDayForecast,
    {
      day: 'Monday',
      date: '20 Jan',
      high: 32,
      low: 25,
      condition: 'Partly Cloudy',
      icon: 'CloudIcon',
      precipitation: 25,
      humidity: 63,
      windSpeed: 11,
      confidence: 75,
    },
    {
      day: 'Tuesday',
      date: '21 Jan',
      high: 31,
      low: 24,
      condition: 'Cloudy',
      icon: 'CloudIcon',
      precipitation: 35,
      humidity: 68,
      windSpeed: 13,
      confidence: 72,
    },
    {
      day: 'Wednesday',
      date: '22 Jan',
      high: 30,
      low: 23,
      condition: 'Light Rain',
      icon: 'CloudIcon',
      precipitation: 55,
      humidity: 73,
      windSpeed: 16,
      confidence: 70,
    },
    {
      day: 'Thursday',
      date: '23 Jan',
      high: 29,
      low: 22,
      condition: 'Rain Showers',
      icon: 'CloudIcon',
      precipitation: 70,
      humidity: 78,
      windSpeed: 17,
      confidence: 68,
    },
    {
      day: 'Friday',
      date: '24 Jan',
      high: 28,
      low: 22,
      condition: 'Moderate Rain',
      icon: 'CloudIcon',
      precipitation: 75,
      humidity: 80,
      windSpeed: 19,
      confidence: 65,
    },
    {
      day: 'Saturday',
      date: '25 Jan',
      high: 30,
      low: 23,
      condition: 'Partly Cloudy',
      icon: 'CloudIcon',
      precipitation: 30,
      humidity: 67,
      windSpeed: 12,
      confidence: 70,
    },
    {
      day: 'Sunday',
      date: '26 Jan',
      high: 32,
      low: 24,
      condition: 'Sunny',
      icon: 'SunIcon',
      precipitation: 10,
      humidity: 60,
      windSpeed: 9,
      confidence: 75,
    },
  ];

  const modelData: ModelData[] = [
    {
      name: 'GFS Model',
      temperature: 31,
      precipitation: 45,
      accuracy: 85,
      color: 'bg-primary',
    },
    {
      name: 'ECMWF Model',
      temperature: 30,
      precipitation: 52,
      accuracy: 88,
      color: 'bg-secondary',
    },
    {
      name: 'NAM Model',
      temperature: 32,
      precipitation: 38,
      accuracy: 82,
      color: 'bg-accent',
    },
    {
      name: 'Ensemble Average',
      temperature: 31,
      precipitation: 45,
      accuracy: 90,
      color: 'bg-success',
    },
  ];

  const cropAdvisories: CropAdvisory[] = [
    {
      crop: 'Rice',
      icon: 'SparklesIcon',
      status: 'favorable',
      recommendation: 'Excellent conditions for transplanting. Soil moisture levels are optimal.',
      activities: [
        'Proceed with transplanting operations',
        'Apply basal fertilizer as per soil test',
        'Ensure proper field leveling',
      ],
    },
    {
      crop: 'Cotton',
      icon: 'CloudIcon',
      status: 'caution',
      recommendation: 'Moderate rainfall expected. Monitor for pest activity and fungal diseases.',
      activities: [
        'Delay pesticide application until after rain',
        'Check for bollworm infestation',
        'Ensure proper drainage in fields',
      ],
    },
    {
      crop: 'Sugarcane',
      icon: 'SunIcon',
      status: 'favorable',
      recommendation: 'Good weather for growth phase. Maintain irrigation schedule.',
      activities: [
        'Continue regular irrigation',
        'Apply top dressing of nitrogen',
        'Monitor for red rot disease',
      ],
    },
    {
      crop: 'Vegetables',
      icon: 'BeakerIcon',
      status: 'warning',
      recommendation: 'Heavy rainfall predicted. Take protective measures against waterlogging.',
      activities: [
        'Improve field drainage systems',
        'Harvest mature crops before rain',
        'Apply fungicide preventively',
      ],
    },
  ];

  const intervalData: IntervalData[] = [
    { day: 'Mon', predicted: 32, lower: 30, upper: 34, confidence: 85 },
    { day: 'Tue', predicted: 30, lower: 28, upper: 32, confidence: 78 },
    { day: 'Wed', predicted: 28, lower: 26, upper: 30, confidence: 82 },
    { day: 'Thu', predicted: 29, lower: 27, upper: 31, confidence: 80 },
    { day: 'Fri', predicted: 31, lower: 29, upper: 33, confidence: 88 },
    { day: 'Sat', predicted: 33, lower: 31, upper: 35, confidence: 90 },
    { day: 'Sun', predicted: 34, lower: 32, upper: 36, confidence: 92 },
  ];

  const alerts: Alert[] = [
    {
      id: 1,
      type: 'warning',
      title: 'Heavy Rainfall Warning',
      description: 'Heavy to very heavy rainfall expected in the region. Farmers are advised to postpone field operations and ensure proper drainage. Risk of waterlogging in low-lying areas. Take necessary precautions for standing crops.',
      validUntil: '15 Jan 2026, 18:00',
      severity: 'high',
    },
    {
      id: 2,
      type: 'advisory',
      title: 'Pest Management Advisory',
      description: 'Current weather conditions are favorable for pest multiplication. Monitor crops regularly for early signs of infestation. Apply recommended pesticides during dry weather windows.',
      validUntil: '20 Jan 2026, 12:00',
      severity: 'medium',
    },
  ];

  const irrigationData: IrrigationData[] = [
    {
      date: 'Monday, 13 Jan',
      recommendation: 'skip',
      rainfall: 15,
      soilMoisture: 78,
      evapotranspiration: 4.2,
      reason: 'Recent rainfall has maintained adequate soil moisture. Skip irrigation to conserve water and prevent waterlogging.',
    },
    {
      date: 'Tuesday, 14 Jan',
      recommendation: 'monitor',
      rainfall: 8,
      soilMoisture: 65,
      evapotranspiration: 5.1,
      reason: 'Soil moisture is at moderate levels. Monitor field conditions and irrigate only if moisture drops below 60%.',
    },
    {
      date: 'Wednesday, 15 Jan',
      recommendation: 'skip',
      rainfall: 25,
      soilMoisture: 82,
      evapotranspiration: 3.8,
      reason: 'Heavy rainfall expected. Soil moisture will be replenished naturally. Ensure proper drainage instead.',
    },
    {
      date: 'Thursday, 16 Jan',
      recommendation: 'monitor',
      rainfall: 5,
      soilMoisture: 68,
      evapotranspiration: 4.5,
      reason: 'Light rainfall may not be sufficient. Monitor soil moisture and prepare for irrigation if needed by Friday.',
    },
    {
      date: 'Friday, 17 Jan',
      recommendation: 'irrigate',
      rainfall: 0,
      soilMoisture: 52,
      evapotranspiration: 6.2,
      reason: 'Soil moisture has dropped below optimal levels. Irrigate to maintain crop health and prevent stress.',
    },
  ];

  const currentForecast = selectedView === '7day' ? sevenDayForecast : fourteenDayForecast;

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background pt-20 pb-8 px-4 lg:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-12 bg-muted rounded w-1/3" />
            <div className="h-64 bg-muted rounded" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-64 bg-muted rounded" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20 pb-8 px-4 lg:px-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl lg:text-4xl font-headline font-bold text-foreground mb-2">
              Forecast Intelligence
            </h1>
            <p className="text-muted-foreground">
              Multi-model predictions with confidence intervals and agricultural insights
            </p>
          </div>

          <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
            <button
              onClick={() => setSelectedView('7day')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                selectedView === '7day' ?'bg-primary text-white shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              7-Day Forecast
            </button>
            <button
              onClick={() => setSelectedView('14day')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                selectedView === '14day' ?'bg-primary text-white shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              14-Day Forecast
            </button>
          </div>
        </div>

        <WeatherAlerts alerts={alerts} />

        <div>
          <div className="flex items-center gap-2 mb-4">
            <Icon name="CalendarIcon" size={24} variant="outline" className="text-primary" />
            <h2 className="text-2xl font-headline font-bold text-foreground">
              {selectedView === '7day' ? '7-Day' : '14-Day'} Weather Forecast
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {currentForecast.map((forecast, index) => (
              <ForecastCard key={index} forecast={forecast} />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ModelComparisonChart models={modelData} />
          <ConfidenceIntervalChart data={intervalData} />
        </div>

        <AgriculturalAdvisory advisories={cropAdvisories} />

        <IrrigationRecommendation data={irrigationData} />

        <div className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-center gap-2 mb-4">
            <Icon name="AcademicCapIcon" size={24} variant="outline" className="text-primary" />
            <h2 className="text-xl font-headline font-bold text-foreground">Understanding Forecast Confidence</h2>
          </div>
          <div className="space-y-4">
            <p className="text-muted-foreground">
              Our forecast intelligence system combines multiple weather models to provide the most accurate predictions possible. Here's what you need to know:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-muted rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Icon name="CheckCircleIcon" size={20} variant="solid" className="text-success" />
                  <h3 className="font-semibold text-foreground">High Confidence (80%+)</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Multiple models agree. Predictions are highly reliable for planning agricultural activities.
                </p>
              </div>
              <div className="bg-muted rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Icon name="ExclamationTriangleIcon" size={20} variant="solid" className="text-warning" />
                  <h3 className="font-semibold text-foreground">Medium Confidence (60-79%)</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Some model variation. Monitor updates regularly and prepare contingency plans.
                </p>
              </div>
              <div className="bg-muted rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Icon name="XCircleIcon" size={20} variant="solid" className="text-error" />
                  <h3 className="font-semibold text-foreground">Low Confidence (&lt;60%)</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Significant model disagreement. Exercise caution and check forecasts frequently.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}