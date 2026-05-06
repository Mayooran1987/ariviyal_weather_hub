import Icon from '@/components/ui/AppIcon';

interface IntervalData {
  day: string;
  predicted: number;
  lower: number;
  upper: number;
  confidence: number;
}

interface ConfidenceIntervalChartProps {
  data: IntervalData[];
}

export default function ConfidenceIntervalChart({ data }: ConfidenceIntervalChartProps) {
  const maxTemp = Math.max(...data.map(d => d.upper));
  const minTemp = Math.min(...data.map(d => d.lower));
  const range = maxTemp - minTemp;

  const getYPosition = (temp: number) => {
    return ((maxTemp - temp) / range) * 100;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center gap-2 mb-6">
        <Icon name="ChartBarIcon" size={24} variant="outline" className="text-primary" />
        <h2 className="text-xl font-headline font-bold text-foreground">Temperature Confidence Intervals</h2>
      </div>

      <div className="relative h-64 mb-4">
        <div className="absolute inset-0 flex items-end justify-around">
          {data.map((item, index) => {
            const predictedPos = getYPosition(item.predicted);
            const upperPos = getYPosition(item.upper);
            const lowerPos = getYPosition(item.lower);
            const intervalHeight = lowerPos - upperPos;

            return (
              <div key={index} className="flex flex-col items-center w-full max-w-[80px]">
                <div className="relative w-full h-64">
                  <div
                    className="absolute w-full bg-primary/20 rounded"
                    style={{
                      top: `${upperPos}%`,
                      height: `${intervalHeight}%`,
                    }}
                  />
                  <div
                    className="absolute left-1/2 transform -translate-x-1/2 w-3 h-3 bg-primary rounded-full border-2 border-card"
                    style={{ top: `${predictedPos}%` }}
                  />
                  <div
                    className="absolute left-0 right-0 h-0.5 bg-primary/40"
                    style={{ top: `${upperPos}%` }}
                  />
                  <div
                    className="absolute left-0 right-0 h-0.5 bg-primary/40"
                    style={{ top: `${lowerPos}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-around border-t border-border pt-4">
        {data.map((item, index) => (
          <div key={index} className="text-center">
            <p className="text-xs font-medium text-foreground mb-1">{item.day}</p>
            <p className="text-sm text-muted-foreground">{item.predicted}°C</p>
            <p className="text-xs text-muted-foreground">±{((item.upper - item.lower) / 2).toFixed(1)}°</p>
            <p className="text-xs font-medium text-primary mt-1">{item.confidence}%</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-primary rounded-full" />
          <span className="text-sm text-muted-foreground">Predicted</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-3 bg-primary/20 rounded" />
          <span className="text-sm text-muted-foreground">Confidence Range</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-0.5 bg-primary/40" />
          <span className="text-sm text-muted-foreground">Upper/Lower Bounds</span>
        </div>
      </div>
    </div>
  );
}