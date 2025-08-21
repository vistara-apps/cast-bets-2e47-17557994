'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Card } from './ui/Card';
import { formatNumber, formatCurrency } from '../lib/utils';

interface PredictionInputProps {
  post: {
    id: string;
    platform: string;
    author: string;
    content: string;
    currentImpressions: number;
  };
  variant?: 'overUnder' | 'exact';
  onClose: () => void;
  onSubmit: (prediction: any) => void;
}

export function PredictionInput({ post, variant = 'overUnder', onClose, onSubmit }: PredictionInputProps) {
  const [predictionType, setPredictionType] = useState<'over' | 'under'>('over');
  const [targetValue, setTargetValue] = useState(post.currentImpressions * 2);
  const [stakeAmount, setStakeAmount] = useState(10);

  const handleSubmit = () => {
    onSubmit({
      postId: post.id,
      predictionType,
      targetValue,
      stakeAmount,
    });
  };

  // Calculate potential payout with a multiplier based on how close to current impressions
  const calculatePayout = () => {
    const ratio = targetValue / post.currentImpressions;
    let multiplier = 1.8;
    
    // Adjust multiplier based on how "risky" the bet is
    if (predictionType === 'over') {
      if (ratio > 3) multiplier = 2.2;
      else if (ratio < 1.5) multiplier = 1.5;
    } else {
      if (ratio < 0.5) multiplier = 2.2;
      else if (ratio > 0.8) multiplier = 1.5;
    }
    
    return stakeAmount * multiplier;
  };

  return (
    <AnimatePresence>
      <motion.div 
        className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div 
          className="bg-surface rounded-lg p-6 w-full max-w-md"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="heading">Place Your Bet</h3>
            <Button 
              onClick={onClose}
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full"
            >
              ✕
            </Button>
          </div>

          <div className="space-y-5">
            <Card variant="ghost" className="p-4">
              <div className="caption text-text-secondary mb-1">Betting on</div>
              <div className="body font-medium">{post.author}</div>
              <div className="caption text-text-secondary truncate">{post.content}</div>
              <div className="flex items-center mt-2 text-primary">
                <div className="caption font-medium">
                  Current: {formatNumber(post.currentImpressions)} impressions
                </div>
              </div>
            </Card>

            <div>
              <label className="text-sm font-medium text-text-primary mb-2 block">Prediction Type</label>
              <div className="flex space-x-2">
                {['over', 'under'].map((type) => (
                  <Button
                    key={type}
                    onClick={() => setPredictionType(type as 'over' | 'under')}
                    variant={predictionType === type ? 'default' : 'outline'}
                    className="flex-1"
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-text-primary mb-2 block">
                Target Impressions
              </label>
              <Input
                type="number"
                value={targetValue}
                onChange={(e) => setTargetValue(Number(e.target.value))}
                placeholder="Enter target impressions"
              />
              <div className="mt-1 flex justify-between text-xs text-text-secondary">
                <span>Min: {formatNumber(post.currentImpressions * 0.5)}</span>
                <span>Max: {formatNumber(post.currentImpressions * 5)}</span>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-text-primary mb-2 block">
                Stake Amount (USDC)
              </label>
              <Input
                type="number"
                value={stakeAmount}
                onChange={(e) => setStakeAmount(Number(e.target.value))}
                placeholder="Enter stake amount"
                min="1"
                max="100"
              />
              <div className="mt-1 flex justify-between text-xs text-text-secondary">
                <span>Min: $1</span>
                <span>Max: $100</span>
              </div>
            </div>

            <Card variant="accent" className="p-4">
              <div className="caption text-text-secondary mb-1">Potential Payout</div>
              <div className="body font-semibold text-primary">
                {formatCurrency(calculatePayout())} USDC
              </div>
              <div className="caption text-text-secondary mt-1">
                Betting {predictionType} {formatNumber(targetValue)} impressions
              </div>
            </Card>

            <div className="flex space-x-3 pt-2">
              <Button 
                onClick={onClose}
                variant="outline"
                fullWidth
              >
                Cancel
              </Button>
              <Button 
                onClick={handleSubmit}
                variant="default"
                fullWidth
              >
                Place Bet
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
