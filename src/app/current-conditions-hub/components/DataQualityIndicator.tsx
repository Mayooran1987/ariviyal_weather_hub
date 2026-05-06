interface DataQualityIndicatorProps {
  accuracy: number;
  lastCalibration: string;
  sensorStatus: 'operational' | 'maintenance' | 'offline';
  dataPoints: number;
}

export default function DataQualityIndicator({
  accuracy,
  lastCalibration,
  sensorStatus,
  dataPoints,
}: DataQualityIndicatorProps) {
  const statusConfig = {
    operational: {
      color: 'text-success',
      bg: 'bg-success/10',
      label: 'Operational',
    },
    maintenance: {
      color: 'text-warning',
      bg: 'bg-warning/10',
      label: 'Maintenance',
    },
    offline: {
      color: 'text-error',
      bg: 'bg-error/10',
      label: 'Offline',
    },
  };

  const status = statusConfig[sensorStatus];

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Data Quality Assurance</h3>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Accuracy Rating</span>
          <div className="flex items-center gap-2">
            <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-success transition-all duration-300"
                style={{ width: `${accuracy}%` }}
              />
            </div>
            <span className="text-sm font-semibold text-foreground">{accuracy}%</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Sensor Status</span>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
            {status.label}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Last Calibration</span>
          <span className="text-sm font-medium text-foreground">{lastCalibration}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Data Points (24h)</span>
          <span className="text-sm font-medium text-foreground">{dataPoints.toLocaleString()}</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground leading-relaxed">
          All readings are validated against multiple sensors and cross-referenced with regional meteorological data to ensure accuracy and reliability.
        </p>
      </div>
    </div>
  );
}