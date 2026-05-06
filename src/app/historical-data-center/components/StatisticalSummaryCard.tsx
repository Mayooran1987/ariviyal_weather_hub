import Icon from '@/components/ui/AppIcon';

interface StatisticalSummaryCardProps {
  className?: string;
}

interface StatItem {
  label: string;
  value: string;
  unit: string;
  icon: string;
  trend: string;
  trendValue: string;
}

const StatisticalSummaryCard = ({ className = '' }: StatisticalSummaryCardProps) => {
  const stats: StatItem[] = [
    {
      label: 'Average Temperature',
      value: '28.5',
      unit: '°C',
      icon: 'FireIcon',
      trend: 'up',
      trendValue: '+1.2°C from last year',
    },
    {
      label: 'Total Rainfall',
      value: '931.6',
      unit: 'mm',
      icon: 'CloudIcon',
      trend: 'down',
      trendValue: '-45mm from average',
    },
    {
      label: 'Average Humidity',
      value: '72',
      unit: '%',
      icon: 'BeakerIcon',
      trend: 'up',
      trendValue: '+3% from last year',
    },
    {
      label: 'Peak Wind Speed',
      value: '45.8',
      unit: 'km/h',
      icon: 'ArrowTrendingUpIcon',
      trend: 'up',
      trendValue: '+8.2 km/h from average',
    },
  ];

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      <h3 className="text-lg font-headline font-semibold text-foreground mb-4">Statistical Summary</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="p-4 bg-muted rounded-lg">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary rounded-lg">
                  <Icon name={stat.icon as any} size={20} variant="outline" className="text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-headline font-bold text-foreground">
                    {stat.value}
                    <span className="text-sm font-normal text-muted-foreground ml-1">{stat.unit}</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Icon
                name={stat.trend === 'up' ? 'ArrowTrendingUpIcon' : 'ArrowTrendingDownIcon'}
                size={16}
                variant="outline"
                className={stat.trend === 'up' ? 'text-error' : 'text-success'}
              />
              <span className="text-xs text-muted-foreground">{stat.trendValue}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatisticalSummaryCard;