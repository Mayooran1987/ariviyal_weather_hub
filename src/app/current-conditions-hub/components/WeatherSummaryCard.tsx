import AppImage from '@/components/ui/AppImage';

interface WeatherSummaryCardProps {
  temperature: string;
  condition: string;
  feelsLike: string;
  humidity: string;
  windSpeed: string;
  pressure: string;
  visibility: string;
  uvIndex: string;
  imageUrl: string;
  imageAlt: string;
}

export default function WeatherSummaryCard({
  temperature,
  condition,
  feelsLike,
  humidity,
  windSpeed,
  pressure,
  visibility,
  uvIndex,
  imageUrl,
  imageAlt,
}: WeatherSummaryCardProps) {
  return (
    <div className="bg-gradient-to-br from-primary to-primary/80 rounded-xl overflow-hidden shadow-lg">
      <div className="relative h-64 overflow-hidden">
        <AppImage
          src={imageUrl}
          alt={imageAlt}
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-6xl font-bold">{temperature}</span>
            <span className="text-3xl">°C</span>
          </div>
          <p className="text-xl font-medium mb-1">{condition}</p>
          <p className="text-sm opacity-90">Feels like {feelsLike}°C</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 p-6 bg-card">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center text-xl">
            💧
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Humidity</p>
            <p className="text-lg font-semibold text-foreground">{humidity}%</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center text-xl">
            🌬️
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Wind Speed</p>
            <p className="text-lg font-semibold text-foreground">{windSpeed} km/h</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center text-xl">
            🔽
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Pressure</p>
            <p className="text-lg font-semibold text-foreground">{pressure} hPa</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center text-xl">
            👁️
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Visibility</p>
            <p className="text-lg font-semibold text-foreground">{visibility} km</p>
          </div>
        </div>

        <div className="flex items-center gap-3 col-span-2">
          <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center text-xl">
            ☀️
          </div>
          <div>
            <p className="text-xs text-muted-foreground">UV Index</p>
            <p className="text-lg font-semibold text-foreground">{uvIndex} - Moderate</p>
          </div>
        </div>
      </div>
    </div>
  );
}