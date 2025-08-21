'use client';

import { Card } from './ui/Card';
import { formatCurrency } from '../lib/utils';
import { motion } from 'framer-motion';

interface LeaderboardEntryProps {
  entry: {
    rank: number;
    user: string;
    winRate: number;
    totalBets: number;
    profit: number;
  };
  variant?: 'current' | 'ranked';
  onClick?: () => void;
}

export function LeaderboardEntry({ entry, variant = 'ranked', onClick }: LeaderboardEntryProps) {
  const isTopThree = entry.rank <= 3;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: entry.rank * 0.05 }}
    >
      <Card 
        variant={isTopThree ? 'accent' : 'default'}
        interactive={!!onClick}
        className={`
          ${variant === 'current' ? 'border-2 border-primary' : ''}
        `}
        onClick={onClick}
      >
        <div className="flex items-center space-x-4">
          <div className={`
            w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-sm
            ${isTopThree ? 'bg-gradient-to-r from-accent to-primary text-white' : 'bg-gray-100 text-text-secondary'}
          `}>
            {entry.rank <= 3 ? (
              <span>{['🥇', '🥈', '🥉'][entry.rank - 1]}</span>
            ) : (
              <span>#{entry.rank}</span>
            )}
          </div>
          
          <div className="flex-1">
            <div className="body font-semibold">{entry.user}</div>
            <div className="flex items-center caption text-text-secondary">
              <span>{entry.totalBets} bets</span>
              <span className="mx-1.5">•</span>
              <span className={`font-medium ${entry.winRate > 50 ? 'text-accent' : ''}`}>
                {entry.winRate}% win rate
              </span>
            </div>
          </div>
          
          <div className="text-right">
            <div className={`body font-semibold ${
              entry.profit > 0 ? 'text-accent' : 'text-red-600'
            }`}>
              {entry.profit > 0 ? '+' : ''}{formatCurrency(entry.profit)}
            </div>
            <div className="caption text-text-secondary">Profit</div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
