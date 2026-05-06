import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface DailyForecast {
  id: number;
  day: string;
  date: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
  precipitation: number;
  humidity: number;
}

const WeeklyForecast = () => {
  const weeklyData: DailyForecast[] = [
    { id: 1, day: 'Today', date: 'Jan 09', high: 32, low: 26, condition: 'Partly Cloudy', icon: 'CloudIcon', precipitation: 20, humidity: 72 },
    { id: 2, day: 'Friday', date: 'Jan 10', high: 31, low: 25, condition: 'Light Rain', icon: 'CloudIcon', precipitation: 45, humidity: 78 },
    { id: 3, day: 'Saturday', date: 'Jan 11', high: 30, low: 24, condition: 'Rain', icon: 'CloudIcon', precipitation: 70, humidity: 82 },
    { id: 4, day: 'Sunday', date: 'Jan 12', high: 29, low: 24, condition: 'Cloudy', icon: 'CloudIcon', precipitation: 30, humidity: 75 },
    { id: 5, day: 'Monday', date: 'Jan 13', high: 31, low: 25, condition: 'Partly Cloudy', icon: 'CloudIcon', precipitation: 15, humidity: 70 },
    { id: 6, day: 'Tuesday', date: 'Jan 14', high: 32, low: 26, condition: 'Sunny', icon: 'SunIcon', precipitation: 5, humidity: 65 },
    { id: 7, day: 'Wednesday', date: 'Jan 15', high: 33, low: 27, condition: 'Sunny', icon: 'SunIcon', precipitation: 0, humidity: 60 }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl lg:text-3xl font-headline font-bold text-foreground">
          7-Day Forecast
        </h2>
        <Link
          href="/forecast-intelligence"
          className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-300"
        >
          <span>View Detailed Forecast</span>
          <Icon name="ArrowRightIcon" size={16} variant="outline" />
        </Link>
      </div>

      <div className="grid gap-4">
        {weeklyData.map((day) => (
          <div
            key={day.id}
            className="bg-card rounded-xl p-6 border border-border hover:shadow-md transition-shadow duration-300"
          >
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 items-center">
              <div className="lg:col-span-2">
                <p className="text-lg font-headline font-bold text-foreground">{day.day}</p>
                <p className="text-sm text-muted-foreground">{day.date}</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name={day.icon as any} size={24} variant="outline" className="text-primary" />
                </div>
                <p className="text-sm text-foreground hidden lg:block">{day.condition}</p>
              </div>

              <div className="flex items-center gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">High</p>
                  <p className="text-2xl font-headline font-bold text-foreground">{day.high}°</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Low</p>
                  <p className="text-2xl font-headline font-bold text-muted-foreground">{day.low}°</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Icon name="CloudIcon" size={16} variant="outline" className="text-muted-foreground" />
                <span className="text-sm text-foreground">{day.precipitation}%</span>
              </div>

              <div className="flex items-center gap-2">
                <Icon name="BeakerIcon" size={16} variant="outline" className="text-muted-foreground" />
                <span className="text-sm text-foreground">{day.humidity}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeeklyForecast;