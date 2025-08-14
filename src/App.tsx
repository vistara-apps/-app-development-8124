import React, { useState, useEffect } from 'react'
import { useAccount } from 'wagmi'
import { GameHeader } from './components/game/GameHeader'
import { TokenDisplay } from './components/game/TokenDisplay'
import { DiceBoard } from './components/game/DiceBoard'
import { BettingOptions } from './components/game/BettingOptions'
import { BetAmountInput } from './components/game/BetAmountInput'
import { GameStats } from './components/game/GameStats'
import { NotificationBanner } from './components/game/NotificationBanner'
import { Button } from './components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/Card'
import { usePaymentContext } from './hooks/usePaymentContext'
import { generateRandomDiceRoll, calculatePayout, getDynastyTokenReward } from './lib/utils'
import { BetType, User, Game, Bet } from './types/game'

function App() {
  const { address, isConnected } = useAccount()
  const { createSession } = usePaymentContext()
  
  // Game state
  const [user, setUser] = useState<User>({
    walletAddress: '',
    dynastyTokenBalance: 1000, // Starting balance
    winLossRecord: { wins: 0, losses: 0 }
  })
  
  const [currentDice, setCurrentDice] = useState<[number, number]>([1, 1])
  const [selectedBet, setSelectedBet] = useState<BetType | null>(null)
  const [betAmount, setBetAmount] = useState(10)
  const [isRolling, setIsRolling] = useState(false)
  const [lastGameResult, setLastGameResult] = useState<{
    won: boolean
    payout: number
    tokensEarned: number
  } | null>(null)
  const [gameHistory, setGameHistory] = useState<Game[]>([])
  const [notification, setNotification] = useState<{
    variant: 'info' | 'success' | 'warning'
    title: string
    message: string
  } | null>(null)
  const [paid, setPaid] = useState(false)

  // Update user wallet address when connected
  useEffect(() => {
    if (address) {
      setUser(prev => ({ ...prev, walletAddress: address }))
    }
  }, [address])

  // Show notification helper
  const showNotification = (variant: 'info' | 'success' | 'warning', title: string, message: string) => {
    setNotification({ variant, title, message })
    setTimeout(() => setNotification(null), 5000)
  }

  // Handle payment for premium features
  const handlePayment = async () => {
    try {
      await createSession("$2")
      setPaid(true)
      showNotification('success', 'Payment Successful', 'You now have access to premium betting features!')
    } catch (error) {
      showNotification('warning', 'Payment Failed', 'Please try again or check your wallet connection.')
    }
  }

  // Handle dice roll and betting logic
  const handleRoll = async () => {
    if (!selectedBet || betAmount <= 0 || betAmount > user.dynastyTokenBalance) {
      showNotification('warning', 'Invalid Bet', 'Please select a bet type and valid amount.')
      return
    }

    setIsRolling(true)
    setLastGameResult(null)

    // Deduct bet amount immediately
    setUser(prev => ({
      ...prev,
      dynastyTokenBalance: prev.dynastyTokenBalance - betAmount
    }))

    // Simulate rolling animation
    const rollDuration = 1000
    const rollInterval = setInterval(() => {
      setCurrentDice(generateRandomDiceRoll())
    }, 100)

    setTimeout(() => {
      clearInterval(rollInterval)
      
      // Final dice roll
      const finalDice = generateRandomDiceRoll()
      setCurrentDice(finalDice)
      setIsRolling(false)

      // Calculate results
      const payout = calculatePayout(selectedBet, betAmount, finalDice)
      const won = payout > 0
      const tokensEarned = getDynastyTokenReward(betAmount, won)

      // Update user stats
      setUser(prev => ({
        ...prev,
        dynastyTokenBalance: prev.dynastyTokenBalance + payout + tokensEarned,
        winLossRecord: {
          wins: prev.winLossRecord.wins + (won ? 1 : 0),
          losses: prev.winLossRecord.losses + (won ? 0 : 1)
        }
      }))

      // Create game record
      const game: Game = {
        gameId: Date.now().toString(),
        gameType: 'dice-roll',
        timestamp: Date.now(),
        diceRoll1: finalDice[0],
        diceRoll2: finalDice[1],
        winningOutcome: selectedBet,
        payoutMultiplier: payout / betAmount || 0
      }

      setGameHistory(prev => [game, ...prev.slice(0, 9)]) // Keep last 10 games
      setLastGameResult({ won, payout, tokensEarned })

      // Show result notification
      if (won) {
        showNotification('success', 'You Won!', 
          `Congratulations! You won ${payout.toFixed(2)} DYT and earned ${tokensEarned} bonus tokens!`)
      } else {
        showNotification('info', 'Better Luck Next Time', 
          `You earned ${tokensEarned} DYT for playing. Try again!`)
      }

      // Reset bet selection
      setSelectedBet(null)
    }, rollDuration)
  }

  const totalEarnings = gameHistory.reduce((sum, game) => 
    sum + (game.payoutMultiplier * betAmount), 0
  )

  const gamesPlayed = user.winLossRecord.wins + user.winLossRecord.losses

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-bg">
        <GameHeader />
        <div className="max-w-screen-sm mx-auto px-4 py-8">
          <Card>
            <CardHeader>
              <CardTitle>Welcome to DiceRoll Dynasty</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-textSecondary">
                Connect your wallet to start playing the most exciting dice game on Base!
              </p>
              <div className="space-y-2 text-sm text-textSecondary">
                <p>🎲 Novel dice game mechanics</p>
                <p>💰 Instant on-chain payouts</p>
                <p>🏆 Earn Dynasty Tokens (DYT)</p>
                <p>⚡ Built on Base for fast, cheap transactions</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg">
      <GameHeader />
      
      <div className="max-w-screen-sm mx-auto px-4 py-6 space-y-6">
        {/* Notification */}
        {notification && (
          <NotificationBanner
            variant={notification.variant}
            title={notification.title}
            message={notification.message}
            onClose={() => setNotification(null)}
          />
        )}

        {/* Token Display */}
        <TokenDisplay
          dynastyTokens={user.dynastyTokenBalance}
          currentBet={betAmount}
        />

        {/* Game Stats */}
        <GameStats
          winLossRecord={user.winLossRecord}
          totalEarnings={totalEarnings}
          gamesPlayed={gamesPlayed}
        />

        {/* Dice Board */}
        <Card>
          <CardContent className="p-0">
            <DiceBoard
              dice={currentDice}
              isRolling={isRolling}
              variant={lastGameResult?.won ? 'result' : 'active'}
            />
          </CardContent>
        </Card>

        {/* Betting Interface */}
        <div className="space-y-4">
          <BettingOptions
            selectedBet={selectedBet}
            onBetSelect={setSelectedBet}
            disabled={isRolling}
          />

          <BetAmountInput
            amount={betAmount}
            onAmountChange={setBetAmount}
            maxAmount={user.dynastyTokenBalance}
            disabled={isRolling}
          />

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={handleRoll}
              disabled={!selectedBet || betAmount <= 0 || betAmount > user.dynastyTokenBalance || isRolling}
              className="w-full h-12 text-lg font-semibold"
              size="lg"
            >
              {isRolling ? 'Rolling...' : 'Roll the Dice! 🎲'}
            </Button>

            {!paid && (
              <Card className="border-accent/20 bg-accent/5">
                <CardContent className="p-4 text-center space-y-3">
                  <p className="text-sm text-textSecondary">
                    Unlock premium betting features with higher multipliers!
                  </p>
                  <Button
                    onClick={handlePayment}
                    variant="outline"
                    className="border-accent text-accent hover:bg-accent hover:text-white"
                  >
                    Upgrade for $2 💎
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Game Result */}
        {lastGameResult && (
          <Card className={`border-2 ${lastGameResult.won ? 'border-green-200 bg-green-50' : 'border-blue-200 bg-blue-50'}`}>
            <CardContent className="p-4 text-center">
              <h3 className={`text-lg font-semibold mb-2 ${lastGameResult.won ? 'text-green-600' : 'text-blue-600'}`}>
                {lastGameResult.won ? '🎉 You Won!' : '🎯 Keep Playing!'}
              </h3>
              <div className="space-y-1 text-sm">
                <p>Payout: <span className="font-semibold">{lastGameResult.payout.toFixed(2)} DYT</span></p>
                <p>Bonus Tokens: <span className="font-semibold">+{lastGameResult.tokensEarned} DYT</span></p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recent Games */}
        {gameHistory.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Games</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {gameHistory.slice(0, 5).map((game) => (
                <div key={game.gameId} className="flex justify-between items-center text-sm py-2 border-b last:border-b-0">
                  <span className="text-textSecondary">
                    Dice: {game.diceRoll1}-{game.diceRoll2} (Sum: {game.diceRoll1 + game.diceRoll2})
                  </span>
                  <span className={`font-semibold ${game.payoutMultiplier > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {game.payoutMultiplier > 0 ? `+${(game.payoutMultiplier * betAmount).toFixed(2)}` : '0'} DYT
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

export default App