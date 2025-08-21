'use client';

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
} from '@coinbase/onchainkit/minikit';
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from '@coinbase/onchainkit/identity';
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from '@coinbase/onchainkit/wallet';
import { useEffect, useState, useCallback } from 'react';
import { AppShell } from './components/AppShell';
import { BetCard } from './components/BetCard';
import { PostPreview } from './components/PostPreview';
import { PredictionInput } from './components/PredictionInput';
import { UserHeader } from './components/UserHeader';
import { LeaderboardEntry } from './components/LeaderboardEntry';

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  const [activeTab, setActiveTab] = useState('bet');
  const [selectedPost, setSelectedPost] = useState(null);
  const [showPrediction, setShowPrediction] = useState(false);

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = useCallback(async () => {
    const frameAdded = await addFrame();
    setFrameAdded(Boolean(frameAdded));
  }, [addFrame]);

  const mockPosts = [
    {
      id: '1',
      platform: 'farcaster',
      author: 'dwr.eth',
      content: 'Building the future of social media on Base 🔵',
      timestamp: '2h ago',
      currentImpressions: 1250,
    },
    {
      id: '2',
      platform: 'x',
      author: '@elonmusk',
      content: 'Mars needs memes',
      timestamp: '4h ago',
      currentImpressions: 45000,
    },
  ];

  const mockBets = [
    {
      id: '1',
      postId: '1',
      predictionType: 'over',
      predictedValue: 2000,
      stakeAmount: 10,
      status: 'active',
      timeLeft: '22h',
    },
    {
      id: '2',
      postId: '2',
      predictionType: 'under',
      predictedValue: 50000,
      stakeAmount: 25,
      status: 'resolved',
      result: 'won',
      payout: 45,
    },
  ];

  const mockLeaderboard = [
    { rank: 1, user: 'alice.eth', winRate: 78, totalBets: 45, profit: 234 },
    { rank: 2, user: 'bob.base', winRate: 72, totalBets: 38, profit: 189 },
    { rank: 3, user: 'charlie.fc', winRate: 69, totalBets: 52, profit: 156 },
  ];

  return (
    <AppShell>
      <div className="w-full max-w-md mx-auto px-4 py-3">
        <UserHeader 
          frameAdded={frameAdded}
          onAddFrame={handleAddFrame}
          context={context}
        />

        <main className="flex-1 space-y-6">
          {/* Tab Navigation */}
          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
            {['bet', 'my-bets', 'leaderboard'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all duration-250 ${
                  activeTab === tab
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {tab === 'bet' && 'Place Bets'}
                {tab === 'my-bets' && 'My Bets'}
                {tab === 'leaderboard' && 'Leaderboard'}
              </button>
            ))}
          </div>

          {/* Content */}
          {activeTab === 'bet' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="heading">Trending Posts</h2>
                <button className="caption text-primary">View All</button>
              </div>
              
              {mockPosts.map((post) => (
                <PostPreview
                  key={post.id}
                  post={post}
                  onBet={() => {
                    setSelectedPost(post);
                    setShowPrediction(true);
                  }}
                />
              ))}

              {showPrediction && selectedPost && (
                <PredictionInput
                  post={selectedPost}
                  onClose={() => {
                    setShowPrediction(false);
                    setSelectedPost(null);
                  }}
                  onSubmit={(prediction) => {
                    console.log('Bet placed:', prediction);
                    setShowPrediction(false);
                    setSelectedPost(null);
                  }}
                />
              )}
            </div>
          )}

          {activeTab === 'my-bets' && (
            <div className="space-y-4">
              <h2 className="heading">My Bets</h2>
              {mockBets.map((bet) => (
                <BetCard key={bet.id} bet={bet} />
              ))}
            </div>
          )}

          {activeTab === 'leaderboard' && (
            <div className="space-y-4">
              <h2 className="heading">Top Predictors</h2>
              {mockLeaderboard.map((entry) => (
                <LeaderboardEntry key={entry.rank} entry={entry} />
              ))}
            </div>
          )}
        </main>

        <footer className="mt-6 pt-4 flex justify-center">
          <button
            className="caption text-text-secondary hover:text-primary transition-colors"
            onClick={() => openUrl('https://base.org/builders/minikit')}
          >
            Built on Base with MiniKit
          </button>
        </footer>
      </div>
    </AppShell>
  );
}
