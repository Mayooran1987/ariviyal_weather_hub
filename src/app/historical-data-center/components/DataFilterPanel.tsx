'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface DataFilterPanelProps {
  onFilterChange: (filters: FilterState) => void;
  className?: string;
}

export interface FilterState {
  parameters: string[];
  aggregation: string;
  quality: string[];
}

const DataFilterPanel = ({ onFilterChange, className = '' }: DataFilterPanelProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  const [filters, setFilters] = useState<FilterState>({
    parameters: ['temperature', 'humidity', 'rainfall'],
    aggregation: 'daily',
    quality: ['verified'],
  });

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const parameters = [
    { id: 'temperature', label: 'Temperature', icon: 'FireIcon' },
    { id: 'humidity', label: 'Humidity', icon: 'BeakerIcon' },
    { id: 'rainfall', label: 'Rainfall', icon: 'CloudIcon' },
    { id: 'wind', label: 'Wind Speed', icon: 'ArrowTrendingUpIcon' },
    { id: 'pressure', label: 'Pressure', icon: 'ArrowsPointingOutIcon' },
    { id: 'solar', label: 'Solar Radiation', icon: 'SunIcon' },
  ];

  const aggregations = [
    { id: 'hourly', label: 'Hourly' },
    { id: 'daily', label: 'Daily' },
    { id: 'weekly', label: 'Weekly' },
    { id: 'monthly', label: 'Monthly' },
  ];

  const qualityLevels = [
    { id: 'verified', label: 'Verified Data' },
    { id: 'raw', label: 'Raw Data' },
    { id: 'estimated', label: 'Estimated Values' },
  ];

  const handleParameterToggle = (parameterId: string) => {
    if (!isHydrated) return;
    
    const newParameters = filters.parameters.includes(parameterId)
      ? filters.parameters.filter(p => p !== parameterId)
      : [...filters.parameters, parameterId];
    
    const newFilters = { ...filters, parameters: newParameters };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleAggregationChange = (aggregation: string) => {
    if (!isHydrated) return;
    
    const newFilters = { ...filters, aggregation };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleQualityToggle = (qualityId: string) => {
    if (!isHydrated) return;
    
    const newQuality = filters.quality.includes(qualityId)
      ? filters.quality.filter(q => q !== qualityId)
      : [...filters.quality, qualityId];
    
    const newFilters = { ...filters, quality: newQuality };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  if (!isHydrated) {
    return (
      <div className={`bg-card border border-border rounded-lg p-4 ${className}`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-headline font-semibold text-foreground">Data Filters</h3>
        </div>
        <div className="space-y-4">
          <div className="h-32 bg-muted rounded-md animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-card border border-border rounded-lg p-4 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-headline font-semibold text-foreground">Data Filters</h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-1 hover:bg-muted rounded-md transition-colors"
        >
          <Icon
            name="ChevronDownIcon"
            size={20}
            variant="outline"
            className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {isExpanded && (
        <div className="space-y-6">
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Parameters</h4>
            <div className="space-y-2">
              {parameters.map((param) => (
                <label
                  key={param.id}
                  className="flex items-center gap-3 p-2 hover:bg-muted rounded-md cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={filters.parameters.includes(param.id)}
                    onChange={() => handleParameterToggle(param.id)}
                    className="w-4 h-4 text-primary border-border rounded focus:ring-2 focus:ring-primary"
                  />
                  <Icon name={param.icon as any} size={18} variant="outline" className="text-muted-foreground" />
                  <span className="text-sm text-foreground">{param.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="border-t border-border pt-4">
            <h4 className="text-sm font-medium text-foreground mb-3">Aggregation</h4>
            <div className="grid grid-cols-2 gap-2">
              {aggregations.map((agg) => (
                <button
                  key={agg.id}
                  onClick={() => handleAggregationChange(agg.id)}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    filters.aggregation === agg.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground hover:bg-primary hover:text-primary-foreground'
                  }`}
                >
                  {agg.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-border pt-4">
            <h4 className="text-sm font-medium text-foreground mb-3">Data Quality</h4>
            <div className="space-y-2">
              {qualityLevels.map((quality) => (
                <label
                  key={quality.id}
                  className="flex items-center gap-3 p-2 hover:bg-muted rounded-md cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={filters.quality.includes(quality.id)}
                    onChange={() => handleQualityToggle(quality.id)}
                    className="w-4 h-4 text-primary border-border rounded focus:ring-2 focus:ring-primary"
                  />
                  <span className="text-sm text-foreground">{quality.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataFilterPanel;