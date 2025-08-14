import React from 'react'
import { Button } from '../ui/Button'
import { Card, CardContent } from '../ui/Card'

interface BetAmountInputProps {
  amount: number
  onAmountChange: (amount: number) => void
  maxAmount: number
  disabled?: boolean
}

export const BetAmountInput: React.FC<BetAmountInputProps> = ({
  amount,
  onAmountChange,
  maxAmount,
  disabled = false
}) => {
  const presetAmounts = [10, 25, 50, 100]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0
    if (value <= maxAmount) {
      onAmountChange(value)
    }
  }

  const handlePresetClick = (preset: number) => {
    if (preset <= maxAmount) {
      onAmountChange(preset)
    }
  }

  return (
    <Card>
      <CardContent className="p-4 space-y-4">
        <h4 className="font-medium text-textPrimary">Bet Amount (DYT)</h4>
        
        <div className="space-y-3">
          <input
            type="number"
            value={amount}
            onChange={handleInputChange}
            min="0"
            max={maxAmount}
            step="0.01"
            disabled={disabled}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-50"
            placeholder="Enter bet amount"
          />
          
          <div className="grid grid-cols-4 gap-2">
            {presetAmounts.map((preset) => (
              <Button
                key={preset}
                variant={amount === preset ? "default" : "outline"}
                size="sm"
                onClick={() => handlePresetClick(preset)}
                disabled={disabled || preset > maxAmount}
                className="text-xs"
              >
                {preset}
              </Button>
            ))}
          </div>
          
          <div className="flex justify-between items-center text-xs text-textSecondary">
            <span>Min: 1 DYT</span>
            <span>Max: {maxAmount.toFixed(2)} DYT</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}