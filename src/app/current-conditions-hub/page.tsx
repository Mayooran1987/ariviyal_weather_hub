import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import CurrentConditionsInteractive from './components/CurrentConditionsInteractive';

export const metadata: Metadata = {
  title: 'Current Conditions Hub - Ariviyal Weather Hub',
  description: 'Live meteorological readings, weather alerts, and real-time atmospheric data from Ariviyal Nagar weather station with transparent quality assurance and scientific accuracy.',
};

export default function CurrentConditionsHubPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-3">Current Weather Conditions</h1>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Real-time meteorological data from our precision weather station in Ariviyal Nagar. All readings are validated, calibrated, and updated every minute to provide you with the most accurate local weather intelligence.
            </p>
          </div>

          <CurrentConditionsInteractive />

          <footer className="mt-16 pt-8 border-t border-border">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3">Data Reliability</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Our weather station uses professional-grade sensors calibrated to WMO standards. All data undergoes automated quality checks and manual validation.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3">Update Frequency</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Live data refreshes every 60 seconds. Historical data is archived every 5 minutes with redundant backup systems ensuring zero data loss.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3">Need Help?</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Questions about data interpretation or sensor specifications? Visit our Station Information page or contact our meteorological team.
                </p>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-border text-center">
              <p className="text-xs text-muted-foreground">
                © {new Date().getFullYear()} Ariviyal Weather Hub. All meteorological data is provided for informational purposes. For critical decisions, consult official meteorological services.
              </p>
            </div>
          </footer>
        </div>
      </main>
    </>
  );
}