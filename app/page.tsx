'use client';

import { useState } from 'react';
import { TrendingUp, Bell, Award, TrendingDown } from 'lucide-react';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { MemeCoinCard } from './components/MemeCoinCard';
import { SentimentModal } from './components/SentimentModal';
import { TrendingAlerts } from './components/TrendingAlerts';
import { HODLBadges } from './components/HODLBadges';
import type { MemeCoin } from './lib/types';

const MOCK_COINS: MemeCoin[] = [
  {
    id: '1',
    name: 'Dogecoin',
    symbol: 'DOGE',
    price: 0.08,
    change24h: 5.84,
    volume24h: 1200000000,
    marketCap: 11500000000,
    sentiment: 68,
    imageUrl: '🐕',
    trending: true,
  },
  {
    id: '2',
    name: 'Shiba Inu',
    symbol: 'SHIB',
    price: 0.000009,
    change24h: 3.21,
    volume24h: 450000000,
    marketCap: 5300000000,
    sentiment: 72,
    imageUrl: '🐕',
    trending: true,
  },
  {
    id: '3',
    name: 'Pepe',
    symbol: 'PEPE',
    price: 0.0000012,
    change24h: -2.15,
    volume24h: 320000000,
    marketCap: 504000000,
    sentiment: 45,
    imageUrl: '🐸',
    trending: false,
  },
];

export default function Home() {
  const [selectedCoin, setSelectedCoin] = useState<MemeCoin | null>(null);
  const [showSentiment, setShowSentiment] = useState(false);

  return (
    <main className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl">
                🚀
              </div>
              <div>
                <h1 className="text-xl font-bold">MemeCoin Pulse</h1>
                <p className="text-xs text-text-secondary">Track • Analyze • HODL</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="p-2 glass-card rounded-lg hover:bg-opacity-20 transition-all duration-200">
                <Bell className="w-5 h-5" />
              </button>
              <ConnectWallet />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="metric-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-text-secondary">Trending Coins</span>
              <TrendingUp className="w-4 h-4 text-success" />
            </div>
            <p className="text-3xl font-bold">24</p>
            <p className="text-xs text-success mt-1">+12% from yesterday</p>
          </div>
          
          <div className="metric-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-text-secondary">Avg Sentiment</span>
              <Award className="w-4 h-4 text-primary" />
            </div>
            <p className="text-3xl font-bold">68%</p>
            <p className="text-xs text-primary mt-1">Bullish overall</p>
          </div>
          
          <div className="metric-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-text-secondary">Active Alerts</span>
              <Bell className="w-4 h-4 text-accent" />
            </div>
            <p className="text-3xl font-bold">8</p>
            <p className="text-xs text-accent mt-1">2 new this hour</p>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Coin List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Trending Meme Coins</h2>
              <button 
                onClick={() => setShowSentiment(true)}
                className="btn-secondary text-sm"
              >
                View Sentiment
              </button>
            </div>
            
            <div className="space-y-3">
              {MOCK_COINS.map((coin) => (
                <MemeCoinCard 
                  key={coin.id} 
                  coin={coin}
                  onClick={() => setSelectedCoin(coin)}
                />
              ))}
            </div>
          </div>

          {/* Right Column - Alerts & Badges */}
          <div className="space-y-6">
            <TrendingAlerts />
            <HODLBadges />
          </div>
        </div>
      </section>

      {/* Sentiment Modal */}
      {showSentiment && (
        <SentimentModal onClose={() => setShowSentiment(false)} />
      )}
    </main>
  );
}
