import React from 'react'
import { Coins } from 'lucide-react'
import { Card, CardContent } from '../ui/Card'
import { formatTokenBalance } from '../../lib/utils'

interface TokenDisplayProps {
  dynastyTokens: number
  currentBet: number
}

export const TokenDisplay: React.FC<TokenDisplayProps> = ({ dynastyTokens, currentBet }) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <Card>
        <CardContent className="flex items-center space-x-2 p-4">
          <Coins className="h-5 w-5 text-accent" />
          <div>
            <p className="text-sm font-medium text-textSecondary">DYT Balance</p>
            <p className="text-lg font-semibold">{formatTokenBalance(dynastyTokens)}</p>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="flex items-center space-x-2 p-4">
          <div className="h-5 w-5 rounded-full bg-primary" />
          <div>
            <p className="text-sm font-medium text-textSecondary">Current Bet</p>
            <p className="text-lg font-semibold">{currentBet.toFixed(2)} DYT</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}