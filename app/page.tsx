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
          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 shadow-sm">
            {['bet', 'my-bets', 'leaderboard'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all duration-250 ${
                  activeTab === tab
                    ? 'bg-white text-primary shadow-sm font-semibold'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {tab === 'bet' && '🎯 Place Bets'}
                {tab === 'my-bets' && '🎲 My Bets'}
                {tab === 'leaderboard' && '🏆 Leaderboard'}
              </button>
            ))}
          </div>

          {/* Content */}
          {activeTab === 'bet' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="heading font-bold">Trending Posts</h2>
                <button className="text-sm font-medium text-primary hover:text-primary-muted transition-colors flex items-center">
                  View All
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              
              <div className="space-y-4">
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
              </div>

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
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="heading font-bold">My Bets</h2>
                <div className="flex space-x-2">
                  <button className="text-sm font-medium text-primary bg-primary/5 px-3 py-1 rounded-full">Active</button>
                  <button className="text-sm font-medium text-text-secondary px-3 py-1 rounded-full">Resolved</button>
                </div>
              </div>
              <div className="space-y-4">
                {mockBets.map((bet) => (
                  <BetCard key={bet.id} bet={bet} onClick={() => console.log('Bet clicked:', bet.id)} />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'leaderboard' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="heading font-bold">Top Predictors</h2>
                <div className="flex items-center text-sm text-text-secondary">
                  <span className="mr-2">This week</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <div className="space-y-3">
                {mockLeaderboard.map((entry) => (
                  <LeaderboardEntry key={entry.rank} entry={entry} onClick={() => console.log('User profile:', entry.user)} />
                ))}
              </div>
            </div>
          )}
        </main>

        <footer className="mt-8 pt-4 border-t border-gray-100 flex justify-center">
          <button
            className="caption text-text-secondary hover:text-primary transition-colors flex items-center"
            onClick={() => openUrl('https://base.org/builders/minikit')}
          >
            <span className="mr-1.5">Built on</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-1">
              <path d="M12 1L22.5 18H1.5L12 1Z" fill="currentColor"/>
            </svg>
            <span className="font-medium">Base</span>
            <span className="mx-1">with</span>
            <span className="font-medium">MiniKit</span>
          </button>
        </footer>
      </div>
    </AppShell>
  );
}
