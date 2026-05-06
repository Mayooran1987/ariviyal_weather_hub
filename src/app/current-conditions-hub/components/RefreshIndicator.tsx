'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

export default function RefreshIndicator() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [lastRefresh, setLastRefresh] = useState<string>('');
  const [nextRefresh, setNextRefresh] = useState<number>(60);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    const now = new Date();
    setLastRefresh(now?.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));

    const interval = setInterval(() => {
      setNextRefresh((prev) => {
        if (prev <= 1) {
          const refreshTime = new Date();
          setLastRefresh(refreshTime?.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
          return 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isHydrated]);

  if (!isHydrated) {
    return (
      <div className="flex items-center gap-3 px-4 py-3 bg-muted rounded-lg">
        <div className="w-2 h-2 bg-success rounded-full" />
        <div className="flex-1">
          <p className="text-sm font-medium text-foreground">Live Data Feed</p>
          <p className="text-xs text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-muted rounded-lg">
      <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
      <div className="flex-1">
        <p className="text-sm font-medium text-foreground">Live Data Feed</p>
        <p className="text-xs text-muted-foreground">
          Last updated: {lastRefresh} • Next refresh in {nextRefresh}s
        </p>
      </div>
      <button
        className="p-2 hover:bg-background rounded-lg transition-colors"
        aria-label="Refresh data"
      >
        <Icon name="ArrowPathIcon" size={18} variant="outline" className="text-primary" />
      </button>
    </div>
  );
}