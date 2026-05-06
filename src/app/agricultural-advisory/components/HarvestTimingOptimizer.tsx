'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface HarvestWindow {
  cropName: string;
  currentMaturity: number;
  optimalHarvestDate: string;
  weatherWindow: {
    start: string;
    end: string;
    conditions: string;
  };
  qualityFactors: {
    name: string;
    status: 'optimal' | 'good' | 'fair';
    value: string;
  }[];
  recommendations: string[];
  riskFactors: string[];
}

interface HarvestTimingOptimizerProps {
  harvestData: HarvestWindow[];
}

const HarvestTimingOptimizer = ({ harvestData }: HarvestTimingOptimizerProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState<string>(harvestData[0]?.cropName || '');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-muted rounded w-1/3" />
          <div className="h-32 bg-muted rounded" />
        </div>
      </div>
    );
  }

  const selectedData = harvestData.find(data => data.cropName === selectedCrop);

  if (!selectedData) return null;

  const statusConfig = {
    optimal: {
      color: 'text-success',
      bg: 'bg-success/10',
      icon: 'CheckCircleIcon' as const,
    },
    good: {
      color: 'text-primary',
      bg: 'bg-primary/10',
      icon: 'CheckIcon' as const,
    },
    fair: {
      color: 'text-warning',
      bg: 'bg-warning/10',
      icon: 'ExclamationCircleIcon' as const,
    },
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-headline font-bold text-foreground mb-1">
            Harvest Timing Optimizer
          </h3>
          <p className="text-sm text-muted-foreground">
            Weather-based harvest window recommendations
          </p>
        </div>
        <Icon name="ScissorsIcon" size={32} variant="outline" className="text-accent" />
      </div>

      <div className="mb-6">
        <label className="text-sm font-semibold text-foreground mb-2 block">Select Crop</label>
        <div className="flex flex-wrap gap-2">
          {harvestData.map((data) => (
            <button
              key={data.cropName}
              onClick={() => setSelectedCrop(data.cropName)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                selectedCrop === data.cropName
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {data.cropName}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold text-foreground">Crop Maturity</p>
              <span className="text-2xl font-bold text-primary">{selectedData.currentMaturity}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
              <div
                className="bg-primary h-full rounded-full transition-all duration-500"
                style={{ width: `${selectedData.currentMaturity}%` }}
              />
            </div>
          </div>

          <div className="p-4 bg-success/10 rounded-lg border border-success/20">
            <div className="flex items-center gap-2 mb-2">
              <Icon name="CalendarDaysIcon" size={20} variant="solid" className="text-success" />
              <p className="text-sm font-semibold text-foreground">Optimal Harvest Date</p>
            </div>
            <p className="text-2xl font-bold text-success">{selectedData.optimalHarvestDate}</p>
          </div>

          <div className="p-4 bg-secondary/10 rounded-lg border border-secondary/20">
            <div className="flex items-center gap-2 mb-3">
              <Icon name="CloudIcon" size={20} variant="solid" className="text-secondary" />
              <p className="text-sm font-semibold text-foreground">Weather Window</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Start:</span>
                <span className="font-semibold text-foreground">{selectedData.weatherWindow.start}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">End:</span>
                <span className="font-semibold text-foreground">{selectedData.weatherWindow.end}</span>
              </div>
              <p className="text-xs text-muted-foreground pt-2 border-t border-border">
                {selectedData.weatherWindow.conditions}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-sm font-semibold text-foreground mb-3">Quality Factors</p>
            <div className="space-y-2">
              {selectedData.qualityFactors.map((factor, index) => {
                const config = statusConfig[factor.status];
                return (
                  <div key={index} className={`p-3 rounded-lg ${config.bg}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Icon name={config.icon} size={16} variant="solid" className={config.color} />
                        <span className="text-sm font-medium text-foreground">{factor.name}</span>
                      </div>
                      <span className={`text-sm font-semibold ${config.color}`}>{factor.value}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <Icon name="LightBulbIcon" size={16} variant="solid" className="text-accent" />
              Recommendations
            </p>
            <ul className="space-y-2">
              {selectedData.recommendations.map((rec, index) => (
                <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                  <Icon name="CheckIcon" size={14} variant="outline" className="text-success mt-0.5 flex-shrink-0" />
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          {selectedData.riskFactors.length > 0 && (
            <div className="p-4 bg-warning/10 rounded-lg border border-warning/20">
              <p className="text-sm font-semibold text-warning mb-2 flex items-center gap-2">
                <Icon name="ExclamationTriangleIcon" size={16} variant="solid" />
                Risk Factors
              </p>
              <ul className="space-y-1">
                {selectedData.riskFactors.map((risk, index) => (
                  <li key={index} className="text-xs text-foreground flex items-start gap-2">
                    <Icon name="ExclamationCircleIcon" size={12} variant="outline" className="text-warning mt-0.5 flex-shrink-0" />
                    <span>{risk}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HarvestTimingOptimizer;