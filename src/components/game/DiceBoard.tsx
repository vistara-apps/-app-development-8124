import React from 'react'
import { cn } from '../../lib/utils'

interface DiceBoardProps {
  dice: [number, number]
  isRolling: boolean
  variant?: 'active' | 'result'
}

const DiceFace: React.FC<{ value: number; isRolling: boolean }> = ({ value, isRolling }) => {
  const getDots = (num: number) => {
    const positions = {
      1: ['center'],
      2: ['top-left', 'bottom-right'],
      3: ['top-left', 'center', 'bottom-right'],
      4: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
      5: ['top-left', 'top-right', 'center', 'bottom-left', 'bottom-right'],
      6: ['top-left', 'top-right', 'middle-left', 'middle-right', 'bottom-left', 'bottom-right']
    }
    
    return positions[num as keyof typeof positions] || []
  }

  const dotPositions = {
    'top-left': 'top-1 left-1',
    'top-right': 'top-1 right-1',
    'middle-left': 'top-1/2 left-1 -translate-y-1/2',
    'middle-right': 'top-1/2 right-1 -translate-y-1/2',
    'center': 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
    'bottom-left': 'bottom-1 left-1',
    'bottom-right': 'bottom-1 right-1'
  }

  return (
    <div className={cn(
      "relative w-16 h-16 bg-surface border-2 border-gray-300 rounded-lg shadow-lg",
      isRolling && "animate-dice-roll"
    )}>
      {getDots(value).map((position, index) => (
        <div
          key={index}
          className={cn(
            "absolute w-2 h-2 bg-textPrimary rounded-full",
            dotPositions[position as keyof typeof dotPositions]
          )}
        />
      ))}
    </div>
  )
}

export const DiceBoard: React.FC<DiceBoardProps> = ({ dice, isRolling, variant = 'active' }) => {
  const [dice1, dice2] = dice
  const sum = dice1 + dice2

  return (
    <div className={cn(
      "flex flex-col items-center space-y-4 p-6 rounded-lg",
      variant === 'result' && "bg-green-50 border border-green-200"
    )}>
      <div className="flex space-x-4">
        <DiceFace value={dice1} isRolling={isRolling} />
        <DiceFace value={dice2} isRolling={isRolling} />
      </div>
      
      <div className="text-center">
        <p className="text-sm text-textSecondary">Total</p>
        <p className={cn(
          "text-3xl font-bold",
          variant === 'result' && "text-green-600 animate-pulse-win"
        )}>
          {sum}
        </p>
      </div>
    </div>
  )
}