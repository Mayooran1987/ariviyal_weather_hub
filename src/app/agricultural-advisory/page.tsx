import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import AgriculturalAdvisoryInteractive from './components/AgriculturalAdvisoryInteractive';
import Icon from '@/components/ui/AppIcon';

export const metadata: Metadata = {
  title: 'Agricultural Advisory - Ariviyal Weather Hub',
  description: 'Crop-specific weather guidance, irrigation scheduling, pest alerts, and harvest timing optimization for farmers in Ariviyal Nagar region with hyperlocal weather intelligence.',
};

export default function AgriculturalAdvisoryPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16 px-4 lg:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
                <Icon name="SparklesIcon" size={28} variant="solid" className="text-primary" />
              </div>
              <div>
                <h1 className="text-3xl lg:text-4xl font-headline font-bold text-foreground">
                  Agricultural Advisory
                </h1>
                <p className="text-base text-muted-foreground mt-1">
                  Scientific weather intelligence for optimal crop management
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              <div className="p-4 bg-card rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <Icon name="CloudIcon" size={24} variant="outline" className="text-secondary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Weather Suitability</p>
                    <p className="text-lg font-semibold text-foreground">Excellent</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-card rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <Icon name="BellAlertIcon" size={24} variant="outline" className="text-warning" />
                  <div>
                    <p className="text-xs text-muted-foreground">Active Alerts</p>
                    <p className="text-lg font-semibold text-foreground">3 Warnings</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-card rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <Icon name="CalendarIcon" size={24} variant="outline" className="text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Irrigation Schedule</p>
                    <p className="text-lg font-semibold text-foreground">7 Days</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-card rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <Icon name="ScissorsIcon" size={24} variant="outline" className="text-accent" />
                  <div>
                    <p className="text-xs text-muted-foreground">Harvest Windows</p>
                    <p className="text-lg font-semibold text-foreground">3 Crops</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <AgriculturalAdvisoryInteractive />

          <div className="mt-12 p-6 bg-primary/5 rounded-xl border border-primary/20">
            <div className="flex items-start gap-4">
              <Icon name="InformationCircleIcon" size={24} variant="solid" className="text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  About Agricultural Advisory Service
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  Our agricultural advisory service combines real-time hyperlocal weather data with advanced crop modeling to provide actionable intelligence for farmers. All recommendations are based on scientific analysis of weather patterns, soil conditions, and crop requirements specific to the Ariviyal Nagar region.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Data is updated every 15 minutes from our network of weather stations. For emergency agricultural support or detailed consultation, contact our agricultural extension team at <span className="font-semibold text-primary">agri-support@ariviyal-weather.in</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-card border-t border-border py-8 px-4 lg:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-7 h-7"
                >
                  <path
                    d="M20 8L12 16H16V28H24V16H28L20 8Z"
                    fill="white"
                    opacity="0.9"
                  />
                  <circle cx="20" cy="32" r="2" fill="white" />
                  <path
                    d="M14 12C14 12 16 10 20 10C24 10 26 12 26 12"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Ariviyal Weather Hub</p>
                <p className="text-xs text-muted-foreground">Scientific Weather Intelligence</p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <span>&copy; {new Date().getFullYear()} Ariviyal Weather Hub</span>
              <span>•</span>
              <span>Agricultural Advisory</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}