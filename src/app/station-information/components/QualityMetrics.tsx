import Icon from '@/components/ui/AppIcon';

interface Metric {
  id: string;
  label: string;
  value: string;
  target: string;
  status: 'excellent' | 'good' | 'fair';
  icon: string;
}

interface QualityMetricsProps {
  metrics: Metric[];
}

const QualityMetrics = ({ metrics }: QualityMetricsProps) => {
  const statusConfig = {
    excellent: { color: 'text-success', bg: 'bg-success', label: 'Excellent' },
    good: { color: 'text-secondary', bg: 'bg-secondary', label: 'Good' },
    fair: { color: 'text-warning', bg: 'bg-warning', label: 'Fair' }
  };

  return (
    <div className="bg-card rounded-xl shadow-md border border-border p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
          <Icon name="ShieldCheckIcon" size={24} variant="outline" className="text-success" />
        </div>
        <div>
          <h2 className="text-2xl font-headline font-bold text-foreground">Data Quality Metrics</h2>
          <p className="text-sm text-muted-foreground">Real-time accuracy and reliability indicators</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {metrics.map((metric) => {
          const config = statusConfig[metric.status];
          
          return (
            <div key={metric.id} className="bg-muted rounded-lg p-5 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 bg-card rounded-lg flex items-center justify-center">
                  <Icon name={metric.icon as any} size={20} variant="outline" className="text-primary" />
                </div>
                <div className={`px-2 py-1 ${config.bg}/10 rounded-full`}>
                  <span className={`text-xs font-semibold ${config.color}`}>{config.label}</span>
                </div>
              </div>

              <h3 className="text-sm font-medium text-muted-foreground mb-2">{metric.label}</h3>
              
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-3xl font-headline font-bold text-foreground">{metric.value}</span>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Icon name="FlagIcon" size={14} variant="outline" />
                <span>Target: {metric.target}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
        <div className="flex items-start gap-3">
          <Icon name="InformationCircleIcon" size={20} variant="outline" className="text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">Quality Assurance Protocol</p>
            <p className="text-xs text-muted-foreground">
              All metrics are calculated using WMO (World Meteorological Organization) standards. Data undergoes automated quality checks every 5 minutes and manual validation daily. Equipment calibration follows ISO 17025 accredited procedures.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QualityMetrics;