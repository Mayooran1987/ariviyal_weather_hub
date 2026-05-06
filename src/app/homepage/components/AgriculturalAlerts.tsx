import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface Alert {
  id: number;
  type: 'warning' | 'info' | 'success';
  title: string;
  description: string;
  icon: string;
  timestamp: string;
  actionLabel: string;
}

const AgriculturalAlerts = () => {
  const alerts: Alert[] = [
    {
      id: 1,
      type: 'warning',
      title: 'Heavy Rainfall Expected',
      description: 'Moderate to heavy rainfall predicted for next 48 hours. Consider postponing irrigation and field activities.',
      icon: 'ExclamationTriangleIcon',
      timestamp: '2 hours ago',
      actionLabel: 'View Details'
    },
    {
      id: 2,
      type: 'info',
      title: 'Optimal Planting Conditions',
      description: 'Soil moisture levels are ideal for rice transplantation. Temperature and humidity conditions favorable.',
      icon: 'InformationCircleIcon',
      timestamp: '5 hours ago',
      actionLabel: 'Learn More'
    },
    {
      id: 3,
      type: 'success',
      title: 'Pest Risk Low',
      description: 'Current weather conditions indicate low risk for common crop pests. Continue regular monitoring.',
      icon: 'CheckCircleIcon',
      timestamp: '1 day ago',
      actionLabel: 'View Report'
    }
  ];

  const getAlertStyles = (type: string) => {
    switch (type) {
      case 'warning':
        return 'bg-warning/10 border-warning/30 text-warning';
      case 'info':
        return 'bg-secondary/10 border-secondary/30 text-secondary';
      case 'success':
        return 'bg-success/10 border-success/30 text-success';
      default:
        return 'bg-muted border-border text-foreground';
    }
  };

  return (
    <div className="bg-muted py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl lg:text-3xl font-headline font-bold text-foreground">
              Agricultural Alerts
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Weather-based farming recommendations for Ariviyal Nagar region
            </p>
          </div>
          <Link
            href="/agricultural-advisory"
            className="hidden lg:flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-300"
          >
            <span>View All Advisories</span>
            <Icon name="ArrowRightIcon" size={16} variant="outline" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`bg-card rounded-xl p-6 border-2 ${getAlertStyles(alert.type)} hover:shadow-md transition-shadow duration-300`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-12 h-12 ${getAlertStyles(alert.type)} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <Icon name={alert.icon as any} size={24} variant="solid" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-headline font-bold text-foreground mb-1">
                    {alert.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">{alert.timestamp}</p>
                </div>
              </div>

              <p className="text-sm text-foreground mb-4 leading-relaxed">
                {alert.description}
              </p>

              <button className="w-full py-2 px-4 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors duration-300">
                {alert.actionLabel}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-6 lg:hidden">
          <Link
            href="/agricultural-advisory"
            className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-card border border-border rounded-lg text-sm font-medium text-primary hover:bg-muted transition-colors duration-300"
          >
            <span>View All Advisories</span>
            <Icon name="ArrowRightIcon" size={16} variant="outline" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AgriculturalAlerts;