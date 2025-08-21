'use client';

import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { formatNumber, formatCurrency } from '../lib/utils';
import { motion } from 'framer-motion';

interface BetCardProps {
  bet: {
    id: string;
    postId: string;
    predictionType: string;
    predictedValue: number;
    stakeAmount: number;
    status: 'active' | 'resolved' | 'loading';
    timeLeft?: string;
    result?: 'won' | 'lost';
    payout?: number;
  };
  variant?: 'active' | 'resolved' | 'loading';
  onClick?: () => void;
}

export function BetCard({ bet, variant, onClick }: BetCardProps) {
  const cardVariant = variant || bet.status;
  
  // Determine card status based on bet status and result
  let cardStatus = 'default';
  if (cardVariant === 'active') cardStatus = 'info';
  if (cardVariant === 'resolved' && bet.result === 'won') cardStatus = 'success';
  if (cardVariant === 'resolved' && bet.result === 'lost') cardStatus = 'error';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card 
        status={cardStatus as any}
        interactive={!!onClick}
        className={`
          ${cardVariant === 'loading' ? 'animate-pulse' : ''}
        `}
        onClick={onClick}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className={`
              px-2 py-1 rounded-full text-xs font-medium
              ${cardVariant === 'active' ? 'bg-primary/10 text-primary' : ''}
              ${cardVariant === 'resolved' && bet.result === 'won' ? 'bg-accent/10 text-accent' : ''}
              ${cardVariant === 'resolved' && bet.result === 'lost' ? 'bg-red-50 text-red-600' : ''}
            `}>
              {bet.predictionType.toUpperCase()} {formatNumber(bet.predictedValue)}
            </span>
          </div>
          
          <div className="text-right">
            {cardVariant === 'active' && (
              <div className="caption text-text-secondary">{bet.timeLeft} left</div>
            )}
            {cardVariant === 'resolved' && (
              <div className={`caption font-medium ${
                bet.result === 'won' ? 'text-accent' : 'text-red-600'
              }`}>
                {bet.result === 'won' ? `+${formatCurrency(bet.payout || 0)}` : `-${formatCurrency(bet.stakeAmount)}`}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="body font-medium">Post #{bet.postId}</div>
            <div className="caption text-text-secondary">Stake: {formatCurrency(bet.stakeAmount)}</div>
          </div>
          
          {cardVariant === 'active' && (
            <Button variant="outline" size="sm">
              View Details
            </Button>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
