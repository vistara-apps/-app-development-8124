import React from 'react'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Crown } from 'lucide-react'

export const GameHeader: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-4 border-b bg-surface">
      <div className="flex items-center space-x-2">
        <Crown className="h-8 w-8 text-accent" />
        <div>
          <h1 className="text-xl font-bold text-textPrimary">DiceRoll Dynasty</h1>
          <p className="text-sm text-textSecondary">Bet on novel dice games, win big on Base</p>
        </div>
      </div>
      
      <ConnectButton />
    </header>
  )
}