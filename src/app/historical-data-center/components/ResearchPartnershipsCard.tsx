import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface ResearchPartnershipsCardProps {
  className?: string;
}

interface Partner {
  name: string;
  type: string;
  logo: string;
  alt: string;
  description: string;
}

const ResearchPartnershipsCard = ({ className = '' }: ResearchPartnershipsCardProps) => {
  const partners: Partner[] = [
  {
    name: 'Indian Meteorological Department',
    type: 'Government Agency',
    logo: "https://images.unsplash.com/photo-1684470197091-974e151390ad",
    alt: 'Modern government building with glass facade and Indian flag',
    description: 'Official weather data validation and quality assurance partnership'
  },
  {
    name: 'Tamil Nadu Agricultural University',
    type: 'Academic Institution',
    logo: "https://images.unsplash.com/photo-1551099778-0deca534ac5c",
    alt: 'University campus with red brick buildings and green lawns',
    description: 'Collaborative research on climate impact on regional agriculture'
  },
  {
    name: 'National Institute of Technology',
    type: 'Research Institute',
    logo: "https://images.unsplash.com/photo-1582939224887-986825635643",
    alt: 'Modern lecture hall with rows of blue chairs and projection screen',
    description: 'Advanced meteorological modeling and data analytics collaboration'
  }];


  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-headline font-semibold text-foreground">Research Partnerships</h3>
        <Icon name="AcademicCapIcon" size={24} variant="outline" className="text-primary" />
      </div>
      <div className="space-y-4">
        {partners.map((partner, index) =>
        <div key={index} className="flex items-start gap-4 p-4 bg-muted rounded-lg hover:bg-primary hover:bg-opacity-5 transition-colors">
            <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-background">
              <AppImage
              src={partner.logo}
              alt={partner.alt}
              className="w-full h-full object-cover" />

            </div>
            <div className="flex-1">
              <h4 className="font-headline font-semibold text-foreground mb-1">{partner.name}</h4>
              <p className="text-xs text-primary font-medium mb-2">{partner.type}</p>
              <p className="text-sm text-muted-foreground">{partner.description}</p>
            </div>
          </div>
        )}
      </div>
      <button className="w-full mt-6 flex items-center justify-center gap-2 px-4 py-3 border border-primary text-primary rounded-lg font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
        <Icon name="PlusIcon" size={20} variant="outline" />
        <span>Explore Partnership Opportunities</span>
      </button>
    </div>);

};

export default ResearchPartnershipsCard;