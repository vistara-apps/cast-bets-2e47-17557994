'use client';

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
}

export function BetCard({ bet, variant }: BetCardProps) {
  const cardVariant = variant || bet.status;

  return (
    <div className={`
      card transition-all duration-250 hover:shadow-lg
      ${cardVariant === 'active' ? 'border-l-4 border-l-primary' : ''}
      ${cardVariant === 'resolved' && bet.result === 'won' ? 'border-l-4 border-l-accent' : ''}
      ${cardVariant === 'resolved' && bet.result === 'lost' ? 'border-l-4 border-l-red-400' : ''}
      ${cardVariant === 'loading' ? 'animate-pulse' : ''}
    `}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className={`
            px-2 py-1 rounded-full text-xs font-medium
            ${cardVariant === 'active' ? 'bg-primary/10 text-primary' : ''}
            ${cardVariant === 'resolved' && bet.result === 'won' ? 'bg-accent/10 text-accent' : ''}
            ${cardVariant === 'resolved' && bet.result === 'lost' ? 'bg-red-50 text-red-600' : ''}
          `}>
            {bet.predictionType.toUpperCase()} {bet.predictedValue.toLocaleString()}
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
              {bet.result === 'won' ? `+$${bet.payout}` : `-$${bet.stakeAmount}`}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <div className="body font-medium">Post #{bet.postId}</div>
          <div className="caption text-text-secondary">Stake: ${bet.stakeAmount}</div>
        </div>
        
        {cardVariant === 'active' && (
          <button className="btn-secondary text-sm">
            View Details
          </button>
        )}
      </div>
    </div>
  );
}
