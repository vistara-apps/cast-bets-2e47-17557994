'use client';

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

  return (
    <div className="card hover:shadow-lg transition-all duration-250 cursor-pointer group">
      <div className="flex items-start space-x-3 mb-3">
        <div className={`
          w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold
          ${platformVariant === 'farcaster' ? 'bg-purple-600' : 'bg-black'}
        `}>
          {platformVariant === 'farcaster' ? 'FC' : 'X'}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <span className="body font-medium">{post.author}</span>
            <span className="caption text-text-secondary">{post.timestamp}</span>
          </div>
          <p className="body text-text-primary mb-3">{post.content}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div>
            <div className="caption text-text-secondary">Current Impressions</div>
            <div className="body font-semibold">{post.currentImpressions.toLocaleString()}</div>
          </div>
        </div>
        
        <button 
          onClick={onBet}
          className="btn-primary group-hover:shadow-md transition-all duration-250"
        >
          Place Bet
        </button>
      </div>
    </div>
  );
}
