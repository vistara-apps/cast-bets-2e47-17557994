
import { Bet, Post, LeaderboardEntry } from '../types';

export const mockPosts: Post[] = [
  {
    postId: '1',
    platform: 'farcaster',
    url: 'https://warpcast.com/dwr.eth/0x1234',
    authorHandle: 'dwr.eth',
    content: 'Building the future of social protocols 🚀',
    fetchTimestamp: new Date(),
    estimatedImpressions: 15000,
    engagement: {
      likes: 234,
      reposts: 45,
      replies: 67,
    },
  },
  {
    postId: '2',
    platform: 'x',
    url: 'https://x.com/VitalikButerin/status/1234567890',
    authorHandle: 'VitalikButerin',
    content: 'Ethereum scaling solutions are reaching new milestones',
    fetchTimestamp: new Date(),
    estimatedImpressions: 50000,
    engagement: {
      likes: 1200,
      reposts: 340,
      replies: 150,
    },
  },
  {
    postId: '3',
    platform: 'farcaster',
    url: 'https://warpcast.com/jessepollak/0x5678',
    authorHandle: 'jessepollak',
    content: 'Base is becoming the home for the next billion users',
    fetchTimestamp: new Date(),
    estimatedImpressions: 25000,
    engagement: {
      likes: 567,
      reposts: 123,
      replies: 89,
    },
  },
];

export const mockBets: Bet[] = [
  {
    betId: '1',
    userId: 'user1',
    postId: '1',
    platform: 'farcaster',
    predictionType: 'over',
    predictedValue: 20000,
    stakeAmount: 10,
    settlementTime: new Date(Date.now() + 24 * 60 * 60 * 1000),
    status: 'pending',
  },
  {
    betId: '2',
    userId: 'user1',
    postId: '2',
    platform: 'x',
    predictionType: 'under',
    predictedValue: 45000,
    stakeAmount: 25,
    settlementTime: new Date(Date.now() + 12 * 60 * 60 * 1000),
    status: 'pending',
  },
];

export const mockLeaderboard: LeaderboardEntry[] = [
  {
    userId: 'user1',
    walletAddress: '0x1234...5678',
    totalBets: 15,
    winRate: 73.3,
    totalWinnings: 245.50,
    rank: 1,
  },
  {
    userId: 'user2',
    walletAddress: '0xabcd...efgh',
    totalBets: 12,
    winRate: 66.7,
    totalWinnings: 189.25,
    rank: 2,
  },
  {
    userId: 'user3',
    walletAddress: '0x9876...4321',
    totalBets: 20,
    winRate: 60.0,
    totalWinnings: 156.75,
    rank: 3,
  },
];
