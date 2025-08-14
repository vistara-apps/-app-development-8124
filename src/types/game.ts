export interface User {
  farcasterId?: string
  walletAddress: string
  dynastyTokenBalance: number
  winLossRecord: {
    wins: number
    losses: number
  }
}

export interface Bet {
  betId: string
  userId: string
  amount: number
  outcome: string
  payout: number
  timestamp: number
  gameId: string
}

export interface Game {
  gameId: string
  gameType: string
  timestamp: number
  diceRoll1: number
  diceRoll2: number
  winningOutcome: string
  payoutMultiplier: number
}

export interface DynastyToken {
  symbol: string
  name: string
  totalSupply: number
  contractAddress: string
}

export type BetType = 'sum7' | 'sum11' | 'doubles' | 'high' | 'low' | 'snake-eyes'

export interface BetOption {
  id: BetType
  name: string
  description: string
  multiplier: number
  probability: string
}