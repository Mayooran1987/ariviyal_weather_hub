'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface TimelineEvent {
  id: string;
  phase: string;
  title: string;
  description: string;
  date: string;
  status: 'completed' | 'in-progress' | 'planned';
  milestones: string[];
}

interface ExpansionTimelineProps {
  events: TimelineEvent[];
}

const ExpansionTimeline = ({ events }: ExpansionTimelineProps) => {
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);

  const statusConfig = {
    completed: { color: 'bg-success', icon: 'CheckCircleIcon', label: 'Completed' },
    'in-progress': { color: 'bg-warning', icon: 'ClockIcon', label: 'In Progress' },
    planned: { color: 'bg-secondary', icon: 'CalendarIcon', label: 'Planned' }
  };

  const toggleEvent = (eventId: string) => {
    setExpandedEvent(expandedEvent === eventId ? null : eventId);
  };

  return (
    <div className="bg-card rounded-xl shadow-md border border-border p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
          <Icon name="RocketLaunchIcon" size={24} variant="outline" className="text-accent" />
        </div>
        <div>
          <h2 className="text-2xl font-headline font-bold text-foreground">Expansion Timeline</h2>
          <p className="text-sm text-muted-foreground">Future station locations and development phases</p>
        </div>
      </div>

      <div className="space-y-4">
        {events.map((event, index) => {
          const config = statusConfig[event.status];
          const isExpanded = expandedEvent === event.id;

          return (
            <div key={event.id} className="relative">
              {index !== events.length - 1 && (
                <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-border" />
              )}

              <div className="flex gap-4">
                <div className={`flex-shrink-0 w-12 h-12 ${config.color} rounded-full flex items-center justify-center relative z-10`}>
                  <Icon name={config.icon as any} size={24} variant="solid" className="text-white" />
                </div>

                <div className="flex-1">
                  <button
                    onClick={() => toggleEvent(event.id)}
                    className="w-full text-left bg-muted rounded-lg p-4 hover:bg-muted/80 transition-colors duration-300"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                            {event.phase}
                          </span>
                          <span className="text-xs text-muted-foreground">{event.date}</span>
                        </div>
                        <h3 className="text-lg font-headline font-bold text-foreground">{event.title}</h3>
                      </div>
                      <Icon
                        name="ChevronDownIcon"
                        size={20}
                        variant="outline"
                        className={`text-muted-foreground transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                      />
                    </div>

                    <p className="text-sm text-muted-foreground">{event.description}</p>
                  </button>

                  {isExpanded && (
                    <div className="mt-3 ml-4 p-4 bg-card rounded-lg border border-border">
                      <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                        <Icon name="ListBulletIcon" size={16} variant="outline" />
                        Key Milestones
                      </h4>
                      <ul className="space-y-2">
                        {event.milestones.map((milestone, mIndex) => (
                          <li key={mIndex} className="flex items-start gap-2 text-sm text-foreground">
                            <Icon name="CheckIcon" size={16} variant="outline" className="text-success flex-shrink-0 mt-0.5" />
                            <span>{milestone}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ExpansionTimeline;