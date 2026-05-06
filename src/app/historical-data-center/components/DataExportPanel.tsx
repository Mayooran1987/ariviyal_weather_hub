'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface DataExportPanelProps {
  className?: string;
}

const DataExportPanel = ({ className = '' }: DataExportPanelProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState('csv');
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const exportFormats = [
    { id: 'csv', label: 'CSV', icon: 'DocumentTextIcon', description: 'Comma-separated values for spreadsheets' },
    { id: 'json', label: 'JSON', icon: 'CodeBracketIcon', description: 'JavaScript Object Notation for APIs' },
    { id: 'xml', label: 'XML', icon: 'DocumentIcon', description: 'Extensible Markup Language' },
    { id: 'excel', label: 'Excel', icon: 'TableCellsIcon', description: 'Microsoft Excel workbook format' },
  ];

  const handleExport = () => {
    if (!isHydrated) return;
    
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert(`Data exported successfully as ${selectedFormat.toUpperCase()} format!`);
    }, 2000);
  };

  if (!isHydrated) {
    return (
      <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
        <h3 className="text-lg font-headline font-semibold text-foreground mb-4">Export Data</h3>
        <div className="space-y-3">
          <div className="h-16 bg-muted rounded-md animate-pulse" />
          <div className="h-16 bg-muted rounded-md animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      <h3 className="text-lg font-headline font-semibold text-foreground mb-4">Export Data</h3>
      <div className="space-y-3 mb-6">
        {exportFormats.map((format) => (
          <label
            key={format.id}
            className={`flex items-start gap-3 p-4 border rounded-lg cursor-pointer transition-all ${
              selectedFormat === format.id
                ? 'border-primary bg-primary bg-opacity-5' :'border-border hover:border-primary hover:bg-muted'
            }`}
          >
            <input
              type="radio"
              name="exportFormat"
              value={format.id}
              checked={selectedFormat === format.id}
              onChange={(e) => setSelectedFormat(e.target.value)}
              className="mt-1 w-4 h-4 text-primary border-border focus:ring-2 focus:ring-primary"
            />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Icon name={format.icon as any} size={18} variant="outline" className="text-primary" />
                <span className="font-medium text-foreground">{format.label}</span>
              </div>
              <p className="text-xs text-muted-foreground">{format.description}</p>
            </div>
          </label>
        ))}
      </div>
      <button
        onClick={handleExport}
        disabled={isExporting}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isExporting ? (
          <>
            <Icon name="ArrowPathIcon" size={20} variant="outline" className="animate-spin" />
            <span>Exporting...</span>
          </>
        ) : (
          <>
            <Icon name="ArrowDownTrayIcon" size={20} variant="outline" />
            <span>Export Selected Data</span>
          </>
        )}
      </button>
      <div className="mt-4 p-3 bg-muted rounded-lg">
        <div className="flex items-start gap-2">
          <Icon name="InformationCircleIcon" size={18} variant="outline" className="text-primary mt-0.5" />
          <p className="text-xs text-muted-foreground">
            Exported data includes all selected parameters within the chosen date range. Large datasets may take longer to process.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DataExportPanel;