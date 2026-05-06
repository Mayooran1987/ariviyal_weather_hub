import Icon from '@/components/ui/AppIcon';

interface IrrigationData {
  date: string;
  recommendation: 'irrigate' | 'skip' | 'monitor';
  rainfall: number;
  soilMoisture: number;
  evapotranspiration: number;
  reason: string;
}

interface IrrigationRecommendationProps {
  data: IrrigationData[];
}

export default function IrrigationRecommendation({ data }: IrrigationRecommendationProps) {
  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation) {
      case 'irrigate':
        return 'bg-primary text-white';
      case 'skip':
        return 'bg-success text-white';
      case 'monitor':
        return 'bg-warning text-white';
      default:
        return 'bg-muted text-foreground';
    }
  };

  const getRecommendationIcon = (recommendation: string) => {
    switch (recommendation) {
      case 'irrigate':
        return 'BeakerIcon';
      case 'skip':
        return 'XMarkIcon';
      case 'monitor':
        return 'EyeIcon';
      default:
        return 'QuestionMarkCircleIcon';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center gap-2 mb-6">
        <Icon name="BeakerIcon" size={24} variant="outline" className="text-primary" />
        <h2 className="text-xl font-headline font-bold text-foreground">Irrigation Recommendations</h2>
      </div>

      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index} className="bg-muted rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium text-foreground">{item.date}</span>
              <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${getRecommendationColor(item.recommendation)}`}>
                <Icon name={getRecommendationIcon(item.recommendation) as any} size={16} variant="solid" />
                <span className="text-sm font-semibold capitalize">{item.recommendation}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-3">
              <div className="text-center">
                <p className="text-xs text-muted-foreground mb-1">Rainfall</p>
                <p className="text-sm font-semibold text-foreground">{item.rainfall} mm</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground mb-1">Soil Moisture</p>
                <p className="text-sm font-semibold text-foreground">{item.soilMoisture}%</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground mb-1">ET Rate</p>
                <p className="text-sm font-semibold text-foreground">{item.evapotranspiration} mm</p>
              </div>
            </div>

            <div className="flex items-start gap-2 p-3 bg-card rounded border border-border">
              <Icon name="InformationCircleIcon" size={16} variant="outline" className="text-primary flex-shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground">{item.reason}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-primary/10 rounded-lg border border-primary/20">
        <div className="flex items-start gap-3">
          <Icon name="LightBulbIcon" size={20} variant="solid" className="text-primary flex-shrink-0 mt-0.5" />
          <div className="space-y-2">
            <p className="text-sm font-semibold text-foreground">Smart Irrigation Tips</p>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Icon name="CheckIcon" size={16} variant="outline" className="text-primary flex-shrink-0 mt-0.5" />
                <span>Irrigate early morning or late evening to minimize evaporation</span>
              </li>
              <li className="flex items-start gap-2">
                <Icon name="CheckIcon" size={16} variant="outline" className="text-primary flex-shrink-0 mt-0.5" />
                <span>Monitor soil moisture levels before each irrigation cycle</span>
              </li>
              <li className="flex items-start gap-2">
                <Icon name="CheckIcon" size={16} variant="outline" className="text-primary flex-shrink-0 mt-0.5" />
                <span>Adjust irrigation based on upcoming rainfall predictions</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}