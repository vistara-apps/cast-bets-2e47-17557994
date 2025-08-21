'use client';

import { Button } from './ui/Button';
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from '@coinbase/onchainkit/wallet';
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from '@coinbase/onchainkit/identity';

interface ConnectWalletButtonProps {
  variant?: 'default' | 'outline' | 'accent';
  size?: 'default' | 'sm' | 'lg';
  fullWidth?: boolean;
}

export function ConnectWalletButton({ 
  variant = 'default',
  size = 'default',
  fullWidth = false
}: ConnectWalletButtonProps) {
  return (
    <Wallet className="z-10">
      <ConnectWallet>
        <Button 
          variant={variant as any} 
          size={size as any}
          fullWidth={fullWidth}
          className="flex items-center space-x-1"
        >
          <svg 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="mr-1.5"
          >
            <path d="M21 18V19C21 20.1 20.1 21 19 21H5C3.89 21 3 20.1 3 19V5C3 3.9 3.89 3 5 3H19C20.1 3 21 3.9 21 5V6H12C10.89 6 10 6.9 10 8V16C10 17.1 10.89 18 12 18H21ZM12 16H22V8H12V16ZM16 13.5C15.17 13.5 14.5 12.83 14.5 12C14.5 11.17 15.17 10.5 16 10.5C16.83 10.5 17.5 11.17 17.5 12C17.5 12.83 16.83 13.5 16 13.5Z" 
            fill="currentColor" 
          />
          </svg>
          <Name className="text-inherit" />
        </Button>
      </ConnectWallet>
      <WalletDropdown>
        <div className="p-4 border-b border-gray-100">
          <Identity hasCopyAddressOnClick>
            <div className="flex items-center space-x-3 mb-3">
              <Avatar className="h-12 w-12 rounded-full border border-gray-100 shadow-sm" />
              <div>
                <Name className="text-lg font-semibold" />
                <Address className="text-sm text-text-secondary" />
              </div>
            </div>
            <div className="bg-gray-50 rounded-md p-3 mt-2">
              <div className="text-xs text-text-secondary mb-1">Balance</div>
              <EthBalance className="text-base font-medium text-primary" />
            </div>
          </Identity>
        </div>
        <div className="p-2">
          <WalletDropdownDisconnect className="w-full text-center py-2 text-sm font-medium text-red-500 hover:bg-red-50 rounded-md transition-colors" />
        </div>
      </WalletDropdown>
    </Wallet>
  );
}
