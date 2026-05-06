'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface DateRangePickerProps {
  onDateRangeChange: (startDate: string, endDate: string) => void;
  className?: string;
}

const DateRangePicker = ({ onDateRangeChange, className = '' }: DateRangePickerProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [startDate, setStartDate] = useState('2025-01-01');
  const [endDate, setEndDate] = useState('2026-01-09');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleApply = () => {
    if (isHydrated) {
      onDateRangeChange(startDate, endDate);
      setIsOpen(false);
    }
  };

  const quickRanges = [
    { label: 'Last 7 Days', days: 7 },
    { label: 'Last 30 Days', days: 30 },
    { label: 'Last 90 Days', days: 90 },
    { label: 'Last Year', days: 365 },
  ];

  const handleQuickRange = (days: number) => {
    if (!isHydrated) return;
    
    const end = new Date('2026-01-09');
    const start = new Date(end);
    start.setDate(start.getDate() - days);
    
    const formattedStart = start.toISOString().split('T')[0];
    const formattedEnd = end.toISOString().split('T')[0];
    
    setStartDate(formattedStart);
    setEndDate(formattedEnd);
    onDateRangeChange(formattedStart, formattedEnd);
    setIsOpen(false);
  };

  if (!isHydrated) {
    return (
      <div className={`relative ${className}`}>
        <button className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg text-sm font-medium text-foreground">
          <Icon name="CalendarIcon" size={18} variant="outline" />
          <span>Select Date Range</span>
        </button>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg text-sm font-medium text-foreground hover:bg-muted transition-colors"
      >
        <Icon name="CalendarIcon" size={18} variant="outline" />
        <span>{startDate} to {endDate}</span>
        <Icon name="ChevronDownIcon" size={16} variant="outline" className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-full mt-2 w-80 bg-card border border-border rounded-lg shadow-lg z-50 p-4">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  max={endDate}
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  min={startDate}
                  max="2026-01-09"
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-xs font-medium text-muted-foreground mb-2">Quick Ranges</p>
                <div className="grid grid-cols-2 gap-2">
                  {quickRanges.map((range) => (
                    <button
                      key={range.label}
                      onClick={() => handleQuickRange(range.days)}
                      className="px-3 py-2 bg-muted text-sm font-medium text-foreground rounded-md hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={handleApply}
                className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Apply Date Range
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DateRangePicker;