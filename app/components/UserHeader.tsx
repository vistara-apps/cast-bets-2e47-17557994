'use client';

import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { ConnectWalletButton } from './ConnectWalletButton';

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
        <Button
          onClick={onAddFrame}
          variant="outline"
          size="sm"
          className="flex items-center space-x-1"
        >
          <span>+</span>
          <span>Save Frame</span>
        </Button>
      );
    }

    if (frameAdded) {
      return (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center space-x-1 text-sm font-medium text-accent bg-accent/10 px-3 py-1.5 rounded-md"
        >
          <span>✓</span>
          <span>Saved</span>
        </motion.div>
      );
    }

    return null;
  };

  return (
    <header className="flex justify-between items-center mb-6 py-2">
      <motion.div 
        className="flex items-center space-x-3"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-muted rounded-lg flex items-center justify-center shadow-sm">
          <span className="text-white font-bold text-sm">CB</span>
        </div>
        
        <div>
          <h1 className="heading text-primary font-bold">Cast Bets</h1>
          {variant === 'detailed' && (
            <p className="caption text-text-secondary">Predict. Bet. Win.</p>
          )}
        </div>
      </motion.div>

      <motion.div 
        className="flex items-center space-x-3"
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <ConnectWalletButton variant="default" size="default" />
        
        {saveFrameButton()}
      </motion.div>
    </header>
  );
}
