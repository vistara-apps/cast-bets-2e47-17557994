'use client';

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

interface UserHeaderProps {
  frameAdded: boolean;
  onAddFrame: () => void;
  context: any;
  variant?: 'compact' | 'detailed';
}

export function UserHeader({ frameAdded, onAddFrame, context, variant = 'compact' }: UserHeaderProps) {
  const saveFrameButton = () => {
    if (context && !context.client.added) {
      return (
        <button
          onClick={onAddFrame}
          className="btn-secondary text-sm"
        >
          + Save Frame
        </button>
      );
    }

    if (frameAdded) {
      return (
        <div className="flex items-center space-x-1 text-sm font-medium text-accent animate-fade-in">
          <span>✓</span>
          <span>Saved</span>
        </div>
      );
    }

    return null;
  };

  return (
    <header className="flex justify-between items-center mb-6 h-12">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-sm">CB</span>
        </div>
        
        <div>
          <h1 className="heading text-primary">Cast Bets</h1>
          {variant === 'detailed' && (
            <p className="caption text-text-secondary">Predict. Bet. Win.</p>
          )}
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <Wallet className="z-10">
          <ConnectWallet className="btn-primary text-sm">
            <Name className="text-inherit" />
          </ConnectWallet>
          <WalletDropdown>
            <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
              <Avatar />
              <Name />
              <Address />
              <EthBalance />
            </Identity>
            <WalletDropdownDisconnect />
          </WalletDropdown>
        </Wallet>
        
        {saveFrameButton()}
      </div>
    </header>
  );
}
