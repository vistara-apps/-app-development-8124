import { BetOption } from '../types/game'

export const betOptions: BetOption[] = [
  {
    id: 'sum7',
    name: 'Lucky 7',
    description: 'Dice sum equals 7',
    multiplier: 5,
    probability: '16.7%'
  },
  {
    id: 'sum11',
    name: 'Eleven Heaven',
    description: 'Dice sum equals 11',
    multiplier: 15,
    probability: '5.6%'
  },
  {
    id: 'doubles',
    name: 'Double Trouble',
    description: 'Both dice show same number',
    multiplier: 6,
    probability: '16.7%'
  },
  {
    id: 'high',
    name: 'High Roller',
    description: 'Dice sum 8 or higher',
    multiplier: 2,
    probability: '41.7%'
  },
  {
    id: 'low',
    name: 'Low Stakes',
    description: 'Dice sum 6 or lower',
    multiplier: 2,
    probability: '41.7%'
  },
  {
    id: 'snake-eyes',
    name: 'Snake Eyes',
    description: 'Both dice show 1',
    multiplier: 30,
    probability: '2.8%'
  }
]