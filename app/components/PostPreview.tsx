'use client';

import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { formatNumber, truncateText } from '../lib/utils';
import { motion } from 'framer-motion';

interface PostPreviewProps {
  post: {
    id: string;
    platform: 'farcaster' | 'x';
    author: string;
    content: string;
    timestamp: string;
    currentImpressions: number;
  };
  variant?: 'farcaster' | 'x';
  onBet: () => void;
}

export function PostPreview({ post, variant, onBet }: PostPreviewProps) {
  const platformVariant = variant || post.platform;
  
  // Platform-specific styling
  const platformColors = {
    farcaster: {
      bg: 'bg-purple-600',
      accent: 'border-purple-200 bg-purple-50',
      text: 'text-purple-700'
    },
    x: {
      bg: 'bg-black',
      accent: 'border-gray-200 bg-gray-50',
      text: 'text-gray-700'
    }
  };
  
  const colors = platformColors[platformVariant];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card interactive className="group">
        <div className="flex items-start space-x-3 mb-4">
          <div className={`
            w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-sm
            ${colors.bg}
          `}>
            {platformVariant === 'farcaster' ? 'FC' : 'X'}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <span className="body font-medium">{post.author}</span>
              <span className="caption text-text-secondary">{post.timestamp}</span>
            </div>
            <p className="body text-text-primary mb-3">{truncateText(post.content, 100)}</p>
            
            <div className={`inline-flex items-center px-2 py-1 rounded-md text-xs ${colors.accent} ${colors.text} mb-2`}>
              <span className="font-medium">{formatNumber(post.currentImpressions)}</span>
              <span className="ml-1">impressions</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div>
              <div className="caption text-text-secondary">Predict final impressions</div>
            </div>
          </div>
          
          <Button 
            onClick={onBet}
            variant="default"
            size="default"
            className="group-hover:shadow-md"
          >
            Place Bet
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
