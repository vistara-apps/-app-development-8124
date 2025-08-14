import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { TrendingUp, TrendingDown, Target } from 'lucide-react'

interface GameStatsProps {
  winLossRecord: {
    wins: number
    losses: number
  }
  totalEarnings: number
  gamesPlayed: number
}

export const GameStats: React.FC<GameStatsProps> = ({
  winLossRecord,
  totalEarnings,
  gamesPlayed
}) => {
  const winRate = gamesPlayed > 0 ? (winLossRecord.wins / gamesPlayed) * 100 : 0

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Your Dynasty Stats</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <TrendingUp className="h-4 w-4 text-green-500" />
            </div>
            <p className="text-lg font-semibold text-green-600">{winLossRecord.wins}</p>
            <p className="text-xs text-textSecondary">Wins</p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <TrendingDown className="h-4 w-4 text-red-500" />
            </div>
            <p className="text-lg font-semibold text-red-600">{winLossRecord.losses}</p>
            <p className="text-xs text-textSecondary">Losses</p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Target className="h-4 w-4 text-primary" />
            </div>
            <p className="text-lg font-semibold text-primary">{winRate.toFixed(1)}%</p>
            <p className="text-xs text-textSecondary">Win Rate</p>
          </div>
        </div>
        
        <div className="pt-2 border-t">
          <div className="flex justify-between items-center">
            <span className="text-sm text-textSecondary">Total Earnings</span>
            <span className="font-semibold text-textPrimary">{totalEarnings.toFixed(2)} DYT</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}