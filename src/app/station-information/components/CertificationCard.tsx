import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate: string;
  certificateNumber: string;
  status: 'valid' | 'expiring' | 'expired';
  logo: string;
  alt: string;
}

interface CertificationCardProps {
  certification: Certification;
}

const CertificationCard = ({ certification }: CertificationCardProps) => {
  const statusConfig = {
    valid: { color: 'text-success', bg: 'bg-success/10', icon: 'CheckBadgeIcon', label: 'Valid' },
    expiring: { color: 'text-warning', bg: 'bg-warning/10', icon: 'ClockIcon', label: 'Expiring Soon' },
    expired: { color: 'text-error', bg: 'bg-error/10', icon: 'XCircleIcon', label: 'Expired' }
  };

  const config = statusConfig[certification.status];

  return (
    <div className="bg-card rounded-xl shadow-md border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="p-5">
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0 w-16 h-16 bg-muted rounded-lg overflow-hidden flex items-center justify-center p-2">
            <AppImage
              src={certification.logo}
              alt={certification.alt}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-lg font-headline font-bold text-foreground">{certification.name}</h3>
              <div className={`px-3 py-1 ${config.bg} rounded-full flex items-center gap-1.5`}>
                <Icon name={config.icon as any} size={14} variant="solid" className={config.color} />
                <span className={`text-xs font-semibold ${config.color}`}>{config.label}</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">{certification.issuer}</p>
          </div>
        </div>

        <div className="space-y-3 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icon name="DocumentTextIcon" size={16} variant="outline" className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Certificate No.</span>
            </div>
            <span className="text-xs font-medium text-foreground">{certification.certificateNumber}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icon name="CalendarIcon" size={16} variant="outline" className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Issue Date</span>
            </div>
            <span className="text-xs font-medium text-foreground">{certification.issueDate}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icon name="CalendarDaysIcon" size={16} variant="outline" className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Expiry Date</span>
            </div>
            <span className="text-xs font-medium text-foreground">{certification.expiryDate}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificationCard;