
export interface User {
  fid: string;
  walletAddress: string;
  betHistory: Bet[];
  winRate: number;
}

export interface Bet {
  betId: string;
  userId: string;
  postId: string;
  platform: 'farcaster' | 'x';
  predictionType: 'over' | 'under' | 'exact';
  predictedValue: number;
  stakeAmount: number;
  settlementTime: Date;
  status: 'pending' | 'resolved' | 'cancelled';
  result?: 'win' | 'loss';
  actualValue?: number;
}

export interface Post {
  postId: string;
  platform: 'farcaster' | 'x';
  url: string;
  authorFid?: string;
  authorHandle: string;
  content: string;
  fetchTimestamp: Date;
  actualImpressions?: number;
  estimatedImpressions?: number;
  engagement?: {
    likes: number;
    reposts: number;
    replies: number;
  };
}

export interface LeaderboardEntry {
  userId: string;
  walletAddress: string;
  totalBets: number;
  winRate: number;
  totalWinnings: number;
  rank: number;
}
