import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface QuickLink {
  id: number;
  title: string;
  description: string;
  icon: string;
  href: string;
  color: string;
}

const QuickLinks = () => {
  const links: QuickLink[] = [
    {
      id: 1,
      title: 'Current Conditions',
      description: 'Live weather readings and real-time data',
      icon: 'CloudIcon',
      href: '/current-conditions-hub',
      color: 'bg-blue-50 text-blue-600 hover:bg-blue-100'
    },
    {
      id: 2,
      title: 'Historical Data',
      description: 'Explore weather trends and patterns',
      icon: 'ChartBarIcon',
      href: '/historical-data-center',
      color: 'bg-purple-50 text-purple-600 hover:bg-purple-100'
    },
    {
      id: 3,
      title: 'Forecast Intelligence',
      description: 'Multi-day predictions with confidence levels',
      icon: 'CalendarIcon',
      href: '/forecast-intelligence',
      color: 'bg-green-50 text-green-600 hover:bg-green-100'
    },
    {
      id: 4,
      title: 'Station Information',
      description: 'Equipment details and methodology',
      icon: 'InformationCircleIcon',
      href: '/station-information',
      color: 'bg-amber-50 text-amber-600 hover:bg-amber-100'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <h2 className="text-2xl lg:text-3xl font-headline font-bold text-foreground mb-6">
        Quick Access
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {links.map((link) => (
          <Link
            key={link.id}
            href={link.href}
            className="group bg-card rounded-xl p-6 border border-border hover:shadow-lg transition-all duration-300"
          >
            <div className={`w-14 h-14 ${link.color} rounded-xl flex items-center justify-center mb-4 transition-colors duration-300`}>
              <Icon name={link.icon as any} size={28} variant="outline" />
            </div>
            <h3 className="text-lg font-headline font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
              {link.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {link.description}
            </p>
            <div className="flex items-center gap-2 mt-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-sm font-medium">Explore</span>
              <Icon name="ArrowRightIcon" size={16} variant="outline" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickLinks;