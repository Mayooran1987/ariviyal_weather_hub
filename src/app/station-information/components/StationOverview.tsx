import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface StationData {
  id: string;
  name: string;
  location: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  elevation: string;
  established: string;
  status: 'active' | 'maintenance' | 'offline';
  image: string;
  alt: string;
}

interface StationOverviewProps {
  station: StationData;
}

const StationOverview = ({ station }: StationOverviewProps) => {
  const statusConfig = {
    active: { color: 'bg-success', text: 'Active', icon: 'CheckCircleIcon' },
    maintenance: { color: 'bg-warning', text: 'Maintenance', icon: 'WrenchScrewdriverIcon' },
    offline: { color: 'bg-error', text: 'Offline', icon: 'XCircleIcon' }
  };

  const config = statusConfig[station.status];

  return (
    <div className="bg-card rounded-xl shadow-md overflow-hidden border border-border">
      <div className="relative h-64 overflow-hidden">
        <AppImage
          src={station.image}
          alt={station.alt}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4">
          <div className={`flex items-center gap-2 px-4 py-2 ${config.color} rounded-full`}>
            <Icon name={config.icon as any} size={20} variant="solid" className="text-white" />
            <span className="text-sm font-semibold text-white">{config.text}</span>
          </div>
        </div>
      </div>

      <div className="p-6">
        <h2 className="text-2xl font-headline font-bold text-foreground mb-4">{station.name}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="MapPinIcon" size={20} variant="outline" className="text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Location</p>
              <p className="text-base font-semibold text-foreground">{station.location}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
              <Icon name="GlobeAltIcon" size={20} variant="outline" className="text-secondary" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Coordinates</p>
              <p className="text-base font-semibold text-foreground">
                {station.coordinates.lat}°N, {station.coordinates.lng}°E
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon name="ArrowTrendingUpIcon" size={20} variant="outline" className="text-accent" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Elevation</p>
              <p className="text-base font-semibold text-foreground">{station.elevation}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="CalendarIcon" size={20} variant="outline" className="text-success" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Established</p>
              <p className="text-base font-semibold text-foreground">{station.established}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-border">
          <div className="aspect-video w-full rounded-lg overflow-hidden">
            <iframe
              width="100%"
              height="100%"
              loading="lazy"
              title={station.name}
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${station.coordinates.lat},${station.coordinates.lng}&z=14&output=embed`}
              className="border-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StationOverview;