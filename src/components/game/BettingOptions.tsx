import React from 'react'
import { Button } from '../ui/Button'
import { Card, CardContent } from '../ui/Card'
import { betOptions } from '../../data/betOptions'
import { BetType } from '../../types/game'
import { cn } from '../../lib/utils'

interface BettingOptionsProps {
  selectedBet: BetType | null
  onBetSelect: (betType: BetType) => void
  variant?: 'single' | 'multi'
  disabled?: boolean
}

export const BettingOptions: React.FC<BettingOptionsProps> = ({
  selectedBet,
  onBetSelect,
  variant = 'single',
  disabled = false
}) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Choose Your Bet</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {betOptions.map((option) => (
          <Card
            key={option.id}
            className={cn(
              "cursor-pointer transition-all hover:shadow-lg",
              selectedBet === option.id && "ring-2 ring-primary bg-primary/5",
              disabled && "opacity-50 cursor-not-allowed"
            )}
            onClick={() => !disabled && onBetSelect(option.id)}
          >
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-textPrimary">{option.name}</h4>
                <span className="text-sm font-bold text-accent">{option.multiplier}x</span>
              </div>
              
              <p className="text-sm text-textSecondary mb-2">{option.description}</p>
              
              <div className="flex justify-between items-center">
                <span className="text-xs text-textSecondary">Win chance: {option.probability}</span>
                {selectedBet === option.id && (
                  <div className="w-2 h-2 bg-primary rounded-full" />
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}