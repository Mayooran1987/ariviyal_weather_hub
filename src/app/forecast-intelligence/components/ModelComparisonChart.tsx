import Icon from '@/components/ui/AppIcon';

interface ModelData {
  name: string;
  temperature: number;
  precipitation: number;
  accuracy: number;
  color: string;
}

interface ModelComparisonChartProps {
  models: ModelData[];
}

export default function ModelComparisonChart({ models }: ModelComparisonChartProps) {
  const maxTemp = Math.max(...models.map(m => m.temperature));
  const maxPrecip = Math.max(...models.map(m => m.precipitation));

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center gap-2 mb-6">
        <Icon name="PresentationChartLineIcon" size={24} variant="outline" className="text-primary" />
        <h2 className="text-xl font-headline font-bold text-foreground">Multi-Model Comparison</h2>
      </div>

      <div className="space-y-6">
        {models.map((model, index) => (
          <div key={index} className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${model.color}`} />
                <span className="font-medium text-foreground">{model.name}</span>
              </div>
              <span className="text-sm text-muted-foreground">Accuracy: {model.accuracy}%</span>
            </div>

            <div className="space-y-2">
              <div>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Temperature</span>
                  <span className="font-medium text-foreground">{model.temperature}°C</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${model.color}`}
                    style={{ width: `${(model.temperature / maxTemp) * 100}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Precipitation</span>
                  <span className="font-medium text-foreground">{model.precipitation}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${model.color}`}
                    style={{ width: `${(model.precipitation / maxPrecip) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-muted rounded-lg">
        <div className="flex items-start gap-3">
          <Icon name="InformationCircleIcon" size={20} variant="outline" className="text-primary flex-shrink-0 mt-0.5" />
          <p className="text-sm text-muted-foreground">
            Ensemble forecasting combines multiple weather models to provide more accurate predictions. Higher confidence intervals indicate greater agreement between models.
          </p>
        </div>
      </div>
    </div>
  );
}