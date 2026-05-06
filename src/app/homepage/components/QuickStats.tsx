import Icon from '@/components/ui/AppIcon';

interface StatCard {
  id: number;
  label: string;
  value: string;
  unit: string;
  icon: string;
  trend: string;
  trendValue: string;
  color: string;
}

const QuickStats = () => {
  const stats: StatCard[] = [
    {
      id: 1,
      label: 'Visibility',
      value: '10',
      unit: 'km',
      icon: 'EyeIcon',
      trend: 'stable',
      trendValue: 'Clear',
      color: 'bg-blue-50 text-blue-600'
    },
    {
      id: 2,
      label: 'Dew Point',
      value: '22.3',
      unit: '°C',
      icon: 'CloudIcon',
      trend: 'up',
      trendValue: '+0.5°C',
      color: 'bg-cyan-50 text-cyan-600'
    },
    {
      id: 3,
      label: 'Rainfall Today',
      value: '0',
      unit: 'mm',
      icon: 'CloudIcon',
      trend: 'stable',
      trendValue: 'No rain',
      color: 'bg-indigo-50 text-indigo-600'
    },
    {
      id: 4,
      label: 'Solar Radiation',
      value: '850',
      unit: 'W/m²',
      icon: 'SunIcon',
      trend: 'up',
      trendValue: '+50 W/m²',
      color: 'bg-amber-50 text-amber-600'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="bg-card rounded-xl p-6 border border-border hover:shadow-md transition-shadow duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                <Icon name={stat.icon as any} size={24} variant="outline" />
              </div>
              {stat.trend === 'up' && (
                <Icon name="ArrowTrendingUpIcon" size={16} variant="outline" className="text-success" />
              )}
            </div>
            <p className="text-sm text-muted-foreground font-body mb-2">{stat.label}</p>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-headline font-bold text-foreground">{stat.value}</span>
              <span className="text-sm text-muted-foreground font-body">{stat.unit}</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">{stat.trendValue}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickStats;