import Icon from '@/components/ui/AppIcon';

interface AlertBannerProps {
  severity: 'critical' | 'warning' | 'info';
  title: string;
  message: string;
  timestamp: string;
  isExpanded: boolean;
  onToggle: () => void;
}

export default function AlertBanner({
  severity,
  title,
  message,
  timestamp,
  isExpanded,
  onToggle,
}: AlertBannerProps) {
  const severityConfig = {
    critical: {
      bg: 'bg-error/10',
      border: 'border-error',
      text: 'text-error',
      icon: 'ExclamationTriangleIcon',
    },
    warning: {
      bg: 'bg-warning/10',
      border: 'border-warning',
      text: 'text-warning',
      icon: 'ExclamationCircleIcon',
    },
    info: {
      bg: 'bg-secondary/10',
      border: 'border-secondary',
      text: 'text-secondary',
      icon: 'InformationCircleIcon',
    },
  };

  const config = severityConfig[severity];

  return (
    <div className={`${config.bg} border-l-4 ${config.border} rounded-lg p-4 mb-4`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1">
          <Icon name={config.icon as any} size={24} variant="solid" className={config.text} />
          <div className="flex-1">
            <h4 className={`font-semibold ${config.text} mb-1`}>{title}</h4>
            <p className="text-sm text-foreground mb-2">{message}</p>
            {isExpanded && (
              <div className="mt-3 pt-3 border-t border-border">
                <p className="text-xs text-muted-foreground mb-2">
                  <strong>Issued:</strong> {timestamp}
                </p>
                <p className="text-xs text-muted-foreground mb-2">
                  <strong>Affected Areas:</strong> Ariviyal Nagar and surrounding regions within 10km radius
                </p>
                <p className="text-xs text-muted-foreground">
                  <strong>Recommended Actions:</strong> Monitor conditions closely and follow safety guidelines
                </p>
              </div>
            )}
          </div>
        </div>
        <button
          onClick={onToggle}
          className={`${config.text} hover:opacity-70 transition-opacity ml-2`}
          aria-label={isExpanded ? 'Collapse alert' : 'Expand alert'}
        >
          <Icon
            name={isExpanded ? 'ChevronUpIcon' : 'ChevronDownIcon'}
            size={20}
            variant="outline"
          />
        </button>
      </div>
    </div>
  );
}