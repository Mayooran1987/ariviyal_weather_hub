'use client';

import { useState, useEffect } from 'react';
import DateRangePicker from './DateRangePicker';
import DataFilterPanel, { FilterState } from './DataFilterPanel';
import TemperatureTrendChart from './TemperatureTrendChart';
import RainfallPatternChart from './RainfallPatternChart';
import StatisticalSummaryCard from './StatisticalSummaryCard';
import DataExportPanel from './DataExportPanel';
import ResearchPartnershipsCard from './ResearchPartnershipsCard';
import APIDocumentationCard from './APIDocumentationCard';

const HistoricalDataInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [dateRange, setDateRange] = useState({ start: '2025-01-01', end: '2026-01-09' });
  const [filters, setFilters] = useState<FilterState>({
    parameters: ['temperature', 'humidity', 'rainfall'],
    aggregation: 'daily',
    quality: ['verified'],
  });

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleDateRangeChange = (startDate: string, endDate: string) => {
    if (isHydrated) {
      setDateRange({ start: startDate, end: endDate });
    }
  };

  const handleFilterChange = (newFilters: FilterState) => {
    if (isHydrated) {
      setFilters(newFilters);
    }
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-16 px-4 lg:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="h-32 bg-muted rounded-lg animate-pulse mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1 h-96 bg-muted rounded-lg animate-pulse" />
            <div className="lg:col-span-3 space-y-6">
              <div className="h-96 bg-muted rounded-lg animate-pulse" />
              <div className="h-96 bg-muted rounded-lg animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-16 px-4 lg:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl lg:text-4xl font-headline font-bold text-foreground mb-2">
                Historical Data Center
              </h1>
              <p className="text-muted-foreground">
                Comprehensive weather archives with advanced trend analysis and pattern recognition
              </p>
            </div>
            <DateRangePicker onDateRangeChange={handleDateRangeChange} />
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-card border border-border rounded-lg">
              <span className="text-muted-foreground">Date Range:</span>
              <span className="font-medium text-foreground">{dateRange.start} to {dateRange.end}</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-card border border-border rounded-lg">
              <span className="text-muted-foreground">Parameters:</span>
              <span className="font-medium text-foreground">{filters.parameters.length} selected</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-card border border-border rounded-lg">
              <span className="text-muted-foreground">Aggregation:</span>
              <span className="font-medium text-foreground capitalize">{filters.aggregation}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <DataFilterPanel onFilterChange={handleFilterChange} />
            <DataExportPanel />
          </div>

          <div className="lg:col-span-3 space-y-6">
            <StatisticalSummaryCard />
            <TemperatureTrendChart dateRange={dateRange} />
            <RainfallPatternChart />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ResearchPartnershipsCard />
              <APIDocumentationCard />
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-headline font-semibold text-foreground mb-4">
                Data Quality & Methodology
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-success bg-opacity-10 flex items-center justify-center flex-shrink-0">
                    <span className="text-success font-bold">✓</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Verified Data Sources</h4>
                    <p className="text-sm text-muted-foreground">
                      All historical data undergoes rigorous quality assurance protocols and is validated against IMD standards.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary bg-opacity-10 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold">⚡</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Real-Time Calibration</h4>
                    <p className="text-sm text-muted-foreground">
                      Weather station equipment is calibrated monthly to ensure measurement accuracy within ±0.5% tolerance.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary bg-opacity-10 flex items-center justify-center flex-shrink-0">
                    <span className="text-secondary font-bold">📊</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Statistical Validation</h4>
                    <p className="text-sm text-muted-foreground">
                      Advanced statistical methods identify and flag anomalies, ensuring data integrity for research applications.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoricalDataInteractive;