import Icon from '@/components/ui/AppIcon';

interface MethodologyItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  steps: string[];
}

interface MethodologySectionProps {
  methodologies: MethodologyItem[];
}

const MethodologySection = ({ methodologies }: MethodologySectionProps) => {
  return (
    <div className="bg-card rounded-xl shadow-md border border-border p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="BeakerIcon" size={24} variant="outline" className="text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-headline font-bold text-foreground">Data Collection Methodology</h2>
          <p className="text-sm text-muted-foreground">Scientific procedures and quality control protocols</p>
        </div>
      </div>

      <div className="space-y-6">
        {methodologies.map((methodology, index) => (
          <div key={methodology.id} className="relative">
            {index !== methodologies.length - 1 && (
              <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-border" />
            )}
            
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center relative z-10">
                <Icon name={methodology.icon as any} size={24} variant="outline" className="text-secondary" />
              </div>

              <div className="flex-1">
                <h3 className="text-lg font-headline font-bold text-foreground mb-2">
                  {methodology.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{methodology.description}</p>

                <div className="bg-muted rounded-lg p-4">
                  <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Icon name="ListBulletIcon" size={16} variant="outline" />
                    Procedure Steps
                  </h4>
                  <ol className="space-y-2">
                    {methodology.steps.map((step, stepIndex) => (
                      <li key={stepIndex} className="flex gap-3 text-sm text-foreground">
                        <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-semibold">
                          {stepIndex + 1}
                        </span>
                        <span className="pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MethodologySection;