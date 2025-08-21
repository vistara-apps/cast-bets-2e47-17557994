'use client';

import { useState } from 'react';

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

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg p-6 w-full max-w-md animate-slide-up">
        <div className="flex items-center justify-between mb-4">
          <h3 className="heading">Place Your Bet</h3>
          <button 
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          <div className="p-3 bg-gray-50 rounded-md">
            <div className="caption text-text-secondary mb-1">Betting on</div>
            <div className="body font-medium">{post.author}</div>
            <div className="caption text-text-secondary truncate">{post.content}</div>
            <div className="caption text-primary mt-1">
              Current: {post.currentImpressions.toLocaleString()} impressions
            </div>
          </div>

          <div>
            <label className="caption text-text-secondary mb-2 block">Prediction Type</label>
            <div className="flex space-x-2">
              {['over', 'under'].map((type) => (
                <button
                  key={type}
                  onClick={() => setPredictionType(type as 'over' | 'under')}
                  className={`
                    flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all duration-250
                    ${predictionType === type 
                      ? 'bg-primary text-white' 
                      : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                    }
                  `}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="caption text-text-secondary mb-2 block">
              Target Impressions
            </label>
            <input
              type="number"
              value={targetValue}
              onChange={(e) => setTargetValue(Number(e.target.value))}
              className="input-field w-full"
              placeholder="Enter target impressions"
            />
          </div>

          <div>
            <label className="caption text-text-secondary mb-2 block">
              Stake Amount (USDC)
            </label>
            <input
              type="number"
              value={stakeAmount}
              onChange={(e) => setStakeAmount(Number(e.target.value))}
              className="input-field w-full"
              placeholder="Enter stake amount"
              min="1"
              max="100"
            />
          </div>

          <div className="p-3 bg-primary/5 rounded-md">
            <div className="caption text-text-secondary mb-1">Potential Payout</div>
            <div className="body font-semibold text-primary">
              ${(stakeAmount * 1.8).toFixed(2)} USDC
            </div>
            <div className="caption text-text-secondary">
              Betting {predictionType} {targetValue.toLocaleString()} impressions
            </div>
          </div>

          <div className="flex space-x-3">
            <button 
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button 
              onClick={handleSubmit}
              className="btn-primary flex-1"
            >
              Place Bet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
