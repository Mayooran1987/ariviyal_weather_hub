interface LiveDataCardProps {
  title: string;
  value: string;
  unit: string;
  icon: string;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: string;
  lastUpdated: string;
  quality: 'excellent' | 'good' | 'fair';
  description: string;
}

export default function LiveDataCard({
  title,
  value,
  unit,
  icon,
  trend,
  trendValue,
  lastUpdated,
  quality,
  description,
}: LiveDataCardProps) {
  const qualityColors = {
    excellent: 'bg-success/10 text-success',
    good: 'bg-primary/10 text-primary',
    fair: 'bg-warning/10 text-warning',
  };

  const trendIcons = {
    up: '↑',
    down: '↓',
    stable: '→',
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-2xl">
            {icon}
          </div>
          <div>
            <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-bold text-foreground">{value}</span>
              <span className="text-lg text-muted-foreground">{unit}</span>
            </div>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${qualityColors[quality]}`}>
          {quality.charAt(0).toUpperCase() + quality.slice(1)}
        </div>
      </div>

      {trend && trendValue && (
        <div className="flex items-center gap-2 mb-3">
          <span className={`text-sm font-medium ${trend === 'up' ? 'text-error' : trend === 'down' ? 'text-success' : 'text-muted-foreground'}`}>
            {trendIcons[trend]} {trendValue}
          </span>
          <span className="text-xs text-muted-foreground">from last hour</span>
        </div>
      )}

      <p className="text-sm text-muted-foreground mb-3">{description}</p>

      <div className="flex items-center justify-between pt-3 border-t border-border">
        <span className="text-xs text-muted-foreground">Last updated: {lastUpdated}</span>
        <button className="text-xs text-primary hover:text-primary/80 font-medium transition-colors">
          View Details
        </button>
      </div>
    </div>
  );
}