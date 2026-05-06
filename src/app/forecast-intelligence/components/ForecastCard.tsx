import Icon from '@/components/ui/AppIcon';

interface ForecastData {
  day: string;
  date: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
  precipitation: number;
  humidity: number;
  windSpeed: number;
  confidence: number;
}

interface ForecastCardProps {
  forecast: ForecastData;
}

export default function ForecastCard({ forecast }: ForecastCardProps) {
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-success';
    if (confidence >= 60) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="font-headline font-semibold text-foreground">{forecast.day}</h3>
          <p className="text-sm text-muted-foreground">{forecast.date}</p>
        </div>
        <Icon name={forecast.icon as any} size={32} variant="outline" className="text-primary" />
      </div>

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Icon name="ArrowUpIcon" size={16} variant="solid" className="text-error" />
          <span className="text-lg font-semibold text-foreground">{forecast.high}°C</span>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="ArrowDownIcon" size={16} variant="solid" className="text-secondary" />
          <span className="text-lg font-semibold text-foreground">{forecast.low}°C</span>
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-3">{forecast.condition}</p>

      <div className="space-y-2 border-t border-border pt-3">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <Icon name="CloudIcon" size={16} variant="outline" className="text-muted-foreground" />
            <span className="text-muted-foreground">Precipitation</span>
          </div>
          <span className="font-medium text-foreground">{forecast.precipitation}%</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <Icon name="BeakerIcon" size={16} variant="outline" className="text-muted-foreground" />
            <span className="text-muted-foreground">Humidity</span>
          </div>
          <span className="font-medium text-foreground">{forecast.humidity}%</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <Icon name="ArrowPathIcon" size={16} variant="outline" className="text-muted-foreground" />
            <span className="text-muted-foreground">Wind Speed</span>
          </div>
          <span className="font-medium text-foreground">{forecast.windSpeed} km/h</span>
        </div>

        <div className="flex items-center justify-between text-sm pt-2 border-t border-border">
          <div className="flex items-center gap-2">
            <Icon name="ChartBarIcon" size={16} variant="outline" className="text-muted-foreground" />
            <span className="text-muted-foreground">Confidence</span>
          </div>
          <span className={`font-semibold ${getConfidenceColor(forecast.confidence)}`}>
            {forecast.confidence}%
          </span>
        </div>
      </div>
    </div>
  );
}