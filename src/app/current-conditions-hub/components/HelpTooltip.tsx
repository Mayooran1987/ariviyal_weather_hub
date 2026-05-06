'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface HelpTooltipProps {
  term: string;
  definition: string;
}

export default function HelpTooltip({ term, definition }: HelpTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <button
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-1 text-primary hover:text-primary/80 transition-colors"
        aria-label={`Learn more about ${term}`}
      >
        <span className="text-sm font-medium underline decoration-dotted">{term}</span>
        <Icon name="QuestionMarkCircleIcon" size={16} variant="outline" />
      </button>

      {isOpen && (
        <div className="absolute z-50 bottom-full left-0 mb-2 w-64 p-3 bg-card border border-border rounded-lg shadow-lg">
          <div className="flex items-start gap-2 mb-2">
            <Icon name="InformationCircleIcon" size={18} variant="solid" className="text-secondary flex-shrink-0 mt-0.5" />
            <h5 className="text-sm font-semibold text-foreground">{term}</h5>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">{definition}</p>
          <div className="absolute -bottom-1 left-4 w-2 h-2 bg-card border-r border-b border-border transform rotate-45" />
        </div>
      )}
    </div>
  );
}