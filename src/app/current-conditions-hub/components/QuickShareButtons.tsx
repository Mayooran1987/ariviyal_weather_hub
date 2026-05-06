'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

export default function QuickShareButtons() {
  const [copied, setCopied] = useState(false);

  const handleShare = (platform: string) => {
    const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
    const shareText = 'Check out the current weather conditions at Ariviyal Weather Hub!';

    const shareUrls: Record<string, string> = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(currentUrl)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + currentUrl)}`,
    };

    if (shareUrls[platform]) {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
  };

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <h4 className="text-sm font-semibold text-foreground mb-3">Share Current Conditions</h4>
      <div className="flex items-center gap-2">
        <button
          onClick={() => handleShare('twitter')}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-secondary/10 hover:bg-secondary/20 text-secondary rounded-lg transition-colors"
          aria-label="Share on Twitter"
        >
          <Icon name="ShareIcon" size={16} variant="outline" />
          <span className="text-sm font-medium">Twitter</span>
        </button>

        <button
          onClick={() => handleShare('facebook')}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-secondary/10 hover:bg-secondary/20 text-secondary rounded-lg transition-colors"
          aria-label="Share on Facebook"
        >
          <Icon name="ShareIcon" size={16} variant="outline" />
          <span className="text-sm font-medium">Facebook</span>
        </button>

        <button
          onClick={() => handleShare('whatsapp')}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-success/10 hover:bg-success/20 text-success rounded-lg transition-colors"
          aria-label="Share on WhatsApp"
        >
          <Icon name="ShareIcon" size={16} variant="outline" />
          <span className="text-sm font-medium">WhatsApp</span>
        </button>

        <button
          onClick={handleCopyLink}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg transition-colors"
          aria-label="Copy link"
        >
          <Icon name={copied ? 'CheckIcon' : 'LinkIcon'} size={16} variant="outline" />
          <span className="text-sm font-medium">{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>
    </div>
  );
}