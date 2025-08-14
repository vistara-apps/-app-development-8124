import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatTokenBalance(balance: number): string {
  if (balance >= 1000000) {
    return `${(balance / 1000000).toFixed(1)}M`
  }
  if (balance >= 1000) {
    return `${(balance / 1000).toFixed(1)}K`
  }
  return balance.toFixed(2)
}

export function generateRandomDiceRoll(): [number, number] {
  return [
    Math.floor(Math.random() * 6) + 1,
    Math.floor(Math.random() * 6) + 1
  ]
}

export function calculatePayout(betType: string, betAmount: number, dice: [number, number]): number {
  const [dice1, dice2] = dice
  const sum = dice1 + dice2
  
  switch (betType) {
    case 'sum7':
      return sum === 7 ? betAmount * 5 : 0
    case 'sum11':
      return sum === 11 ? betAmount * 15 : 0
    case 'doubles':
      return dice1 === dice2 ? betAmount * 6 : 0
    case 'high':
      return sum >= 8 ? betAmount * 2 : 0
    case 'low':
      return sum <= 6 ? betAmount * 2 : 0
    case 'snake-eyes':
      return (dice1 === 1 && dice2 === 1) ? betAmount * 30 : 0
    default:
      return 0
  }
}

export function getDynastyTokenReward(betAmount: number, won: boolean): number {
  // Base reward for placing any bet
  let reward = betAmount * 0.01
  
  // Bonus for winning
  if (won) {
    reward += betAmount * 0.05
  }
  
  return Math.floor(reward)
}