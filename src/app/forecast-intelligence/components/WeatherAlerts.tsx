'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Alert {
  id: number;
  type: 'warning' | 'watch' | 'advisory';
  title: string;
  description: string;
  validUntil: string;
  severity: 'high' | 'medium' | 'low';
}

interface WeatherAlertsProps {
  alerts: Alert[];
}

export default function WeatherAlerts({ alerts }: WeatherAlertsProps) {
  const [expandedAlert, setExpandedAlert] = useState<number | null>(null);

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'warning':
        return 'bg-error/10 border-error text-error';
      case 'watch':
        return 'bg-warning/10 border-warning text-warning';
      case 'advisory':
        return 'bg-secondary/10 border-secondary text-secondary';
      default:
        return 'bg-muted border-border text-muted-foreground';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return 'ExclamationTriangleIcon';
      case 'watch':
        return 'EyeIcon';
      case 'advisory':
        return 'InformationCircleIcon';
      default:
        return 'BellIcon';
    }
  };

  const toggleAlert = (id: number) => {
    setExpandedAlert(expandedAlert === id ? null : id);
  };

  if (alerts.length === 0) {
    return (
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center gap-2 mb-4">
          <Icon name="BellIcon" size={24} variant="outline" className="text-primary" />
          <h2 className="text-xl font-headline font-bold text-foreground">Weather Alerts</h2>
        </div>
        <div className="flex items-center justify-center py-8">
          <div className="text-center">
            <Icon name="CheckCircleIcon" size={48} variant="outline" className="text-success mx-auto mb-3" />
            <p className="text-muted-foreground">No active weather alerts for your region</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="BellIcon" size={24} variant="outline" className="text-primary" />
        <h2 className="text-xl font-headline font-bold text-foreground">Weather Alerts</h2>
        <span className="ml-auto bg-error text-white text-xs font-semibold px-2 py-1 rounded-full">
          {alerts.length}
        </span>
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`border rounded-lg overflow-hidden transition-all duration-300 ${getAlertColor(alert.type)}`}
          >
            <button
              onClick={() => toggleAlert(alert.id)}
              className="w-full p-4 flex items-center justify-between hover:opacity-80 transition-opacity"
            >
              <div className="flex items-center gap-3">
                <Icon name={getAlertIcon(alert.type) as any} size={24} variant="solid" />
                <div className="text-left">
                  <h3 className="font-semibold capitalize">{alert.type}</h3>
                  <p className="text-sm opacity-90">{alert.title}</p>
                </div>
              </div>
              <Icon
                name="ChevronDownIcon"
                size={20}
                variant="outline"
                className={`transition-transform duration-300 ${expandedAlert === alert.id ? 'rotate-180' : ''}`}
              />
            </button>

            {expandedAlert === alert.id && (
              <div className="px-4 pb-4 space-y-3 border-t border-current/20">
                <p className="text-sm pt-3">{alert.description}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="opacity-80">Valid Until: {alert.validUntil}</span>
                  <span className="font-semibold capitalize">Severity: {alert.severity}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}