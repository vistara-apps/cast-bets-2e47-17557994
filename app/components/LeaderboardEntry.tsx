'use client';

interface LeaderboardEntryProps {
  entry: {
    rank: number;
    user: string;
    winRate: number;
    totalBets: number;
    profit: number;
  };
  variant?: 'current' | 'ranked';
}

export function LeaderboardEntry({ entry, variant = 'ranked' }: LeaderboardEntryProps) {
  const isTopThree = entry.rank <= 3;
  
  return (
    <div className={`
      card transition-all duration-250 hover:shadow-lg
      ${variant === 'current' ? 'border-2 border-primary' : ''}
      ${isTopThree ? 'bg-gradient-to-r from-accent/5 to-primary/5' : ''}
    `}>
      <div className="flex items-center space-x-4">
        <div className={`
          w-10 h-10 rounded-full flex items-center justify-center font-bold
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
          <div className="caption text-text-secondary">
            {entry.totalBets} bets • {entry.winRate}% win rate
          </div>
        </div>
        
        <div className="text-right">
          <div className={`body font-semibold ${
            entry.profit > 0 ? 'text-accent' : 'text-red-600'
          }`}>
            {entry.profit > 0 ? '+' : ''}${entry.profit}
          </div>
          <div className="caption text-text-secondary">Profit</div>
        </div>
      </div>
    </div>
  );
}
