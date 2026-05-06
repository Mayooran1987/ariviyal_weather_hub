'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface PestDiseaseData {
  id: string;
  name: string;
  type: 'pest' | 'disease';
  severity: 'low' | 'medium' | 'high' | 'critical';
  affectedCrops: string[];
  riskLevel: number;
  weatherConditions: string;
  symptoms: string[];
  preventiveMeasures: string[];
  image: string;
  imageAlt: string;
  lastUpdated: string;
}

interface PestDiseaseAlertProps {
  alerts: PestDiseaseData[];
}

const PestDiseaseAlert = ({ alerts }: PestDiseaseAlertProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'pest' | 'disease'>('all');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-muted rounded w-1/3" />
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-24 bg-muted rounded" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const severityConfig = {
    low: {
      bg: 'bg-success/10 border-success/20',
      text: 'text-success',
      icon: 'InformationCircleIcon' as const,
      label: 'Low Risk',
    },
    medium: {
      bg: 'bg-warning/10 border-warning/20',
      text: 'text-warning',
      icon: 'ExclamationCircleIcon' as const,
      label: 'Medium Risk',
    },
    high: {
      bg: 'bg-accent/10 border-accent/20',
      text: 'text-accent',
      icon: 'ExclamationTriangleIcon' as const,
      label: 'High Risk',
    },
    critical: {
      bg: 'bg-error/10 border-error/20',
      text: 'text-error',
      icon: 'ShieldExclamationIcon' as const,
      label: 'Critical',
    },
  };

  const filteredAlerts = filterType === 'all' 
    ? alerts 
    : alerts.filter(alert => alert.type === filterType);

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-headline font-bold text-foreground mb-1">
            Pest & Disease Alerts
          </h3>
          <p className="text-sm text-muted-foreground">
            Weather-based risk assessment for your crops
          </p>
        </div>
        <Icon name="BugAntIcon" size={32} variant="outline" className="text-error" />
      </div>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setFilterType('all')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
            filterType === 'all' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
          }`}
        >
          All Alerts
        </button>
        <button
          onClick={() => setFilterType('pest')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
            filterType === 'pest' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
          }`}
        >
          Pests
        </button>
        <button
          onClick={() => setFilterType('disease')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
            filterType === 'disease' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
          }`}
        >
          Diseases
        </button>
      </div>

      <div className="space-y-4">
        {filteredAlerts.map((alert) => {
          const config = severityConfig[alert.severity];
          const isExpanded = selectedAlert === alert.id;

          return (
            <div
              key={alert.id}
              className={`border-2 rounded-lg overflow-hidden transition-all duration-300 ${config.bg}`}
            >
              <button
                onClick={() => setSelectedAlert(isExpanded ? null : alert.id)}
                className="w-full p-4 flex items-center justify-between hover:bg-background/50 transition-colors duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                    <AppImage
                      src={alert.image}
                      alt={alert.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-base font-semibold text-foreground">{alert.name}</h4>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${config.text} bg-background`}>
                        {alert.type.charAt(0).toUpperCase() + alert.type.slice(1)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Icon name={config.icon} size={16} variant="solid" className={config.text} />
                      <span className={`text-sm font-medium ${config.text}`}>{config.label}</span>
                      <span className="text-xs text-muted-foreground">• Risk: {alert.riskLevel}%</span>
                    </div>
                  </div>
                </div>
                <Icon
                  name="ChevronDownIcon"
                  size={20}
                  variant="outline"
                  className={`text-foreground transition-transform duration-300 ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isExpanded && (
                <div className="px-4 pb-4 space-y-4 border-t border-border/50">
                  <div className="pt-4">
                    <p className="text-xs font-semibold text-foreground mb-2">Affected Crops</p>
                    <div className="flex flex-wrap gap-2">
                      {alert.affectedCrops.map((crop, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-background rounded-full text-xs font-medium text-foreground"
                        >
                          {crop}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-foreground mb-2">Weather Conditions</p>
                    <p className="text-sm text-muted-foreground">{alert.weatherConditions}</p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-foreground mb-2">Symptoms to Watch</p>
                    <ul className="space-y-1">
                      {alert.symptoms.map((symptom, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                          <Icon name="CheckIcon" size={14} variant="outline" className="text-primary mt-0.5 flex-shrink-0" />
                          <span>{symptom}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-foreground mb-2">Preventive Measures</p>
                    <ul className="space-y-1">
                      {alert.preventiveMeasures.map((measure, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                          <Icon name="ShieldCheckIcon" size={14} variant="outline" className="text-success mt-0.5 flex-shrink-0" />
                          <span>{measure}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs text-muted-foreground">
                    <span>Last updated: {alert.lastUpdated}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredAlerts.length === 0 && (
        <div className="text-center py-12">
          <Icon name="CheckCircleIcon" size={48} variant="outline" className="text-success mx-auto mb-3" />
          <p className="text-base font-semibold text-foreground mb-1">No Active Alerts</p>
          <p className="text-sm text-muted-foreground">
            Current weather conditions show low risk for {filterType === 'all' ? 'pests and diseases' : filterType}
          </p>
        </div>
      )}
    </div>
  );
};

export default PestDiseaseAlert;