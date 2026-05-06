'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface APIDocumentationCardProps {
  className?: string;
}

const APIDocumentationCard = ({ className = '' }: APIDocumentationCardProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [copiedEndpoint, setCopiedEndpoint] = useState<string | null>(null);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const apiEndpoints = [
    {
      method: 'GET',
      endpoint: '/api/v1/historical/temperature',
      description: 'Retrieve historical temperature data',
    },
    {
      method: 'GET',
      endpoint: '/api/v1/historical/rainfall',
      description: 'Access rainfall records and patterns',
    },
    {
      method: 'GET',
      endpoint: '/api/v1/historical/aggregate',
      description: 'Get aggregated multi-parameter data',
    },
  ];

  const handleCopy = (endpoint: string) => {
    if (!isHydrated) return;
    
    navigator.clipboard.writeText(`https://api.ariviyalweather.com${endpoint}`);
    setCopiedEndpoint(endpoint);
    setTimeout(() => setCopiedEndpoint(null), 2000);
  };

  if (!isHydrated) {
    return (
      <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
        <h3 className="text-lg font-headline font-semibold text-foreground mb-4">API Documentation</h3>
        <div className="space-y-3">
          <div className="h-20 bg-muted rounded-md animate-pulse" />
          <div className="h-20 bg-muted rounded-md animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-headline font-semibold text-foreground">API Documentation</h3>
        <Icon name="CodeBracketIcon" size={24} variant="outline" className="text-primary" />
      </div>
      <div className="space-y-3 mb-6">
        {apiEndpoints.map((api, index) => (
          <div key={index} className="p-4 bg-muted rounded-lg">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 bg-success text-success-foreground text-xs font-accent font-medium rounded">
                  {api.method}
                </span>
                <code className="text-sm font-accent text-foreground">{api.endpoint}</code>
              </div>
              <button
                onClick={() => handleCopy(api.endpoint)}
                className="p-1 hover:bg-background rounded transition-colors"
                title="Copy endpoint URL"
              >
                <Icon
                  name={copiedEndpoint === api.endpoint ? 'CheckIcon' : 'ClipboardDocumentIcon'}
                  size={18}
                  variant="outline"
                  className={copiedEndpoint === api.endpoint ? 'text-success' : 'text-muted-foreground'}
                />
              </button>
            </div>
            <p className="text-sm text-muted-foreground">{api.description}</p>
          </div>
        ))}
      </div>
      <div className="p-4 bg-primary bg-opacity-10 border border-primary rounded-lg mb-4">
        <div className="flex items-start gap-3">
          <Icon name="KeyIcon" size={20} variant="outline" className="text-primary mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">API Authentication Required</p>
            <p className="text-xs text-muted-foreground">
              Contact our research team to obtain API credentials for institutional data access.
            </p>
          </div>
        </div>
      </div>
      <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity">
        <Icon name="DocumentTextIcon" size={20} variant="outline" />
        <span>View Complete API Documentation</span>
      </button>
    </div>
  );
};

export default APIDocumentationCard;