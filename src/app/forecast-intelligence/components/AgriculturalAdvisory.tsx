import Icon from '@/components/ui/AppIcon';

interface CropAdvisory {
  crop: string;
  icon: string;
  status: 'favorable' | 'caution' | 'warning';
  recommendation: string;
  activities: string[];
}

interface AgriculturalAdvisoryProps {
  advisories: CropAdvisory[];
}

export default function AgriculturalAdvisory({ advisories }: AgriculturalAdvisoryProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'favorable':
        return 'bg-success/10 text-success border-success/20';
      case 'caution':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'warning':
        return 'bg-error/10 text-error border-error/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'favorable':
        return 'CheckCircleIcon';
      case 'caution':
        return 'ExclamationTriangleIcon';
      case 'warning':
        return 'XCircleIcon';
      default:
        return 'InformationCircleIcon';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center gap-2 mb-6">
        <Icon name="SparklesIcon" size={24} variant="outline" className="text-primary" />
        <h2 className="text-xl font-headline font-bold text-foreground">Agricultural Advisory</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {advisories.map((advisory, index) => (
          <div key={index} className="bg-muted rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Icon name={advisory.icon as any} size={24} variant="outline" className="text-primary" />
                <h3 className="font-semibold text-foreground">{advisory.crop}</h3>
              </div>
              <div className={`flex items-center gap-1 px-3 py-1 rounded-full border ${getStatusColor(advisory.status)}`}>
                <Icon name={getStatusIcon(advisory.status) as any} size={16} variant="solid" />
                <span className="text-xs font-medium capitalize">{advisory.status}</span>
              </div>
            </div>

            <p className="text-sm text-muted-foreground">{advisory.recommendation}</p>

            <div className="space-y-2">
              <p className="text-xs font-medium text-foreground">Recommended Activities:</p>
              <ul className="space-y-1">
                {advisory.activities.map((activity, actIndex) => (
                  <li key={actIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Icon name="CheckIcon" size={16} variant="outline" className="text-primary flex-shrink-0 mt-0.5" />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}