import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Equipment {
  id: string;
  name: string;
  category: string;
  manufacturer: string;
  model: string;
  accuracy: string;
  range: string;
  calibrationDate: string;
  nextCalibration: string;
  status: 'operational' | 'calibration' | 'maintenance';
  image: string;
  alt: string;
}

interface EquipmentCardProps {
  equipment: Equipment;
}

const EquipmentCard = ({ equipment }: EquipmentCardProps) => {
  const statusConfig = {
    operational: { color: 'text-success', bg: 'bg-success/10', label: 'Operational' },
    calibration: { color: 'text-warning', bg: 'bg-warning/10', label: 'Calibration Due' },
    maintenance: { color: 'text-error', bg: 'bg-error/10', label: 'Under Maintenance' }
  };

  const config = statusConfig[equipment.status];

  return (
    <div className="bg-card rounded-xl shadow-md overflow-hidden border border-border hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden bg-muted">
        <AppImage
          src={equipment.image}
          alt={equipment.alt}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full">
            {equipment.category}
          </span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-headline font-bold text-foreground">{equipment.name}</h3>
          <div className={`px-3 py-1 ${config.bg} rounded-full`}>
            <span className={`text-xs font-semibold ${config.color}`}>{config.label}</span>
          </div>
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-2">
            <Icon name="BuildingOffice2Icon" size={16} variant="outline" className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Manufacturer:</span>
            <span className="text-sm font-medium text-foreground">{equipment.manufacturer}</span>
          </div>

          <div className="flex items-center gap-2">
            <Icon name="CubeIcon" size={16} variant="outline" className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Model:</span>
            <span className="text-sm font-medium text-foreground">{equipment.model}</span>
          </div>

          <div className="flex items-center gap-2">
            <Icon name="ChartBarIcon" size={16} variant="outline" className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Accuracy:</span>
            <span className="text-sm font-medium text-foreground">{equipment.accuracy}</span>
          </div>

          <div className="flex items-center gap-2">
            <Icon name="ArrowsRightLeftIcon" size={16} variant="outline" className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Range:</span>
            <span className="text-sm font-medium text-foreground">{equipment.range}</span>
          </div>
        </div>

        <div className="pt-4 border-t border-border space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Last Calibration:</span>
            <span className="text-xs font-medium text-foreground">{equipment.calibrationDate}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Next Calibration:</span>
            <span className="text-xs font-medium text-foreground">{equipment.nextCalibration}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EquipmentCard;