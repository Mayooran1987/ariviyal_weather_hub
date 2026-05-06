import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Partnership {
  id: string;
  organization: string;
  type: string;
  description: string;
  since: string;
  website: string;
  logo: string;
  alt: string;
}

interface PartnershipCardProps {
  partnership: Partnership;
}

const PartnershipCard = ({ partnership }: PartnershipCardProps) => {
  return (
    <div className="bg-card rounded-xl shadow-md border border-border p-5 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-start gap-4 mb-4">
        <div className="flex-shrink-0 w-20 h-20 bg-muted rounded-lg overflow-hidden flex items-center justify-center p-3">
          <AppImage
            src={partnership.logo}
            alt={partnership.alt}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-headline font-bold text-foreground mb-1">
            {partnership.organization}
          </h3>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-1 bg-secondary/10 text-secondary text-xs font-semibold rounded-full">
              {partnership.type}
            </span>
            <span className="text-xs text-muted-foreground">Since {partnership.since}</span>
          </div>
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-4">{partnership.description}</p>

      <div className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors cursor-pointer">
        <Icon name="GlobeAltIcon" size={16} variant="outline" />
        <span className="font-medium">{partnership.website}</span>
        <Icon name="ArrowTopRightOnSquareIcon" size={14} variant="outline" />
      </div>
    </div>
  );
};

export default PartnershipCard;