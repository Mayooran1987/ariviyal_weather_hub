'use client';

import { useState, useEffect } from 'react';
import LiveDataCard from './LiveDataCard';
import AlertBanner from './AlertBanner';
import WeatherSummaryCard from './WeatherSummaryCard';
import DataQualityIndicator from './DataQualityIndicator';
import QuickShareButtons from './QuickShareButtons';
import RefreshIndicator from './RefreshIndicator';
import HelpTooltip from './HelpTooltip';

interface Alert {
  id: number;
  severity: 'critical' | 'warning' | 'info';
  title: string;
  message: string;
  timestamp: string;
}

interface LiveData {
  title: string;
  value: string;
  unit: string;
  icon: string;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: string;
  lastUpdated: string;
  quality: 'excellent' | 'good' | 'fair';
  description: string;
}

export default function CurrentConditionsInteractive() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [expandedAlerts, setExpandedAlerts] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const alerts: Alert[] = [
    {
      id: 1,
      severity: 'warning',
      title: 'High Temperature Advisory',
      message: 'Temperature expected to reach 38°C by afternoon. Stay hydrated and avoid prolonged sun exposure.',
      timestamp: '09 Jan 2026, 08:30 AM',
    },
    {
      id: 2,
      severity: 'info',
      title: 'Wind Speed Increase',
      message: 'Wind speeds may increase to 25 km/h in the evening. Secure loose outdoor items.',
      timestamp: '09 Jan 2026, 07:15 AM',
    },
  ];

  const liveDataCards: LiveData[] = [
    {
      title: 'Temperature',
      value: '32.5',
      unit: '°C',
      icon: '🌡️',
      trend: 'up',
      trendValue: '+2.3°C',
      lastUpdated: '1:51 PM',
      quality: 'excellent',
      description: 'Current ambient air temperature measured at 2 meters above ground level.',
    },
    {
      title: 'Humidity',
      value: '68',
      unit: '%',
      icon: '💧',
      trend: 'down',
      trendValue: '-5%',
      lastUpdated: '1:51 PM',
      quality: 'excellent',
      description: 'Relative humidity indicating moisture content in the air.',
    },
    {
      title: 'Wind Speed',
      value: '12.8',
      unit: 'km/h',
      icon: '🌬️',
      trend: 'stable',
      trendValue: '±0.5 km/h',
      lastUpdated: '1:51 PM',
      quality: 'good',
      description: 'Average wind speed over the last 10 minutes from northwest direction.',
    },
    {
      title: 'Rainfall',
      value: '0.0',
      unit: 'mm',
      icon: '🌧️',
      trend: 'stable',
      trendValue: '0 mm',
      lastUpdated: '1:51 PM',
      quality: 'excellent',
      description: 'Cumulative precipitation recorded in the last hour.',
    },
    {
      title: 'Atmospheric Pressure',
      value: '1013.2',
      unit: 'hPa',
      icon: '🔽',
      trend: 'up',
      trendValue: '+1.5 hPa',
      lastUpdated: '1:51 PM',
      quality: 'excellent',
      description: 'Barometric pressure at sea level indicating weather system stability.',
    },
    {
      title: 'Solar Radiation',
      value: '850',
      unit: 'W/m²',
      icon: '☀️',
      trend: 'up',
      trendValue: '+120 W/m²',
      lastUpdated: '1:51 PM',
      quality: 'good',
      description: 'Incoming solar energy measured for agricultural and energy applications.',
    },
  ];

  const toggleAlert = (id: number) => {
    setExpandedAlerts((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-muted rounded w-1/3" />
            <div className="h-64 bg-muted rounded" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-48 bg-muted rounded" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <RefreshIndicator />

      {alerts.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Active Weather Alerts</h2>
          {alerts.map((alert) => (
            <AlertBanner
              key={alert.id}
              severity={alert.severity}
              title={alert.title}
              message={alert.message}
              timestamp={alert.timestamp}
              isExpanded={expandedAlerts[alert.id] || false}
              onToggle={() => toggleAlert(alert.id)}
            />
          ))}
        </section>
      )}

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <WeatherSummaryCard
            temperature="32.5"
            condition="Partly Cloudy"
            feelsLike="35.2"
            humidity="68"
            windSpeed="12.8"
            pressure="1013.2"
            visibility="10"
            uvIndex="6"
            imageUrl="https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg"
            imageAlt="Partly cloudy sky with white cumulus clouds scattered across bright blue sky over green agricultural fields"
          />
        </div>
        <div className="space-y-6">
          <DataQualityIndicator
            accuracy={98.5}
            lastCalibration="05 Jan 2026"
            sensorStatus="operational"
            dataPoints={1440}
          />
          <QuickShareButtons />
        </div>
      </section>

      <section>
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold text-foreground">Live Meteorological Data</h2>
          <HelpTooltip
            term="Data Interpretation"
            definition="All measurements are taken at standard meteorological heights and intervals. Quality indicators show sensor accuracy and data reliability. Trend arrows indicate changes from the previous hour."
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {liveDataCards.map((data, index) => (
            <LiveDataCard key={index} {...data} />
          ))}
        </div>
      </section>

      <section className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Understanding Weather Parameters</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
              <span>🌡️</span>
              <HelpTooltip
                term="Temperature"
                definition="Measured in degrees Celsius at 2 meters above ground level using precision thermistors with ±0.2°C accuracy."
              />
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Ambient air temperature affects crop growth, evapotranspiration rates, and pest activity patterns.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
              <span>💧</span>
              <HelpTooltip
                term="Relative Humidity"
                definition="Percentage of moisture in the air relative to maximum capacity at current temperature, measured using capacitive sensors."
              />
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Critical for disease prediction, irrigation scheduling, and understanding plant water stress conditions.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
              <span>🌬️</span>
              <HelpTooltip
                term="Wind Speed"
                definition="Average wind velocity over 10-minute intervals measured by anemometer at 10 meters height."
              />
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Influences evaporation rates, pollination success, and mechanical stress on crops and structures.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
              <span>🌧️</span>
              <HelpTooltip
                term="Precipitation"
                definition="Rainfall measured using tipping bucket rain gauge with 0.2mm resolution, calibrated monthly."
              />
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Essential for irrigation planning, flood risk assessment, and water resource management decisions.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}