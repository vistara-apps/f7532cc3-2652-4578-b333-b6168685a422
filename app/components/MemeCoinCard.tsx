'use client';

import { TrendingUp, TrendingDown } from 'lucide-react';
import type { MemeCoin } from '../lib/types';

interface MemeCoinCardProps {
  coin: MemeCoin;
  onClick: () => void;
}

export function MemeCoinCard({ coin, onClick }: MemeCoinCardProps) {
  const isPositive = coin.change24h > 0;
  
  return (
    <button
      onClick={onClick}
      className="w-full glass-card p-4 hover:bg-opacity-20 transition-all duration-200 text-left"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-surface flex items-center justify-center text-2xl">
            {coin.imageUrl}
          </div>
          <div>
            <h3 className="font-semibold text-lg">{coin.name}</h3>
            <p className="text-sm text-text-secondary">{coin.symbol}</p>
          </div>
        </div>
        
        <div className="text-right">
          <p className="font-bold text-lg">
            ${coin.price < 0.01 ? coin.price.toFixed(8) : coin.price.toFixed(2)}
          </p>
          <div className={`flex items-center gap-1 text-sm ${isPositive ? 'sentiment-positive' : 'sentiment-negative'}`}>
            {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span>{Math.abs(coin.change24h).toFixed(2)}%</span>
          </div>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-700 flex items-center justify-between text-sm">
        <div>
          <p className="text-text-secondary">Sentiment</p>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-24 h-2 bg-surface rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-danger via-accent to-success"
                style={{ width: `${coin.sentiment}%` }}
              />
            </div>
            <span className="font-semibold">{coin.sentiment}%</span>
          </div>
        </div>
        
        <div className="text-right">
          <p className="text-text-secondary">24h Volume</p>
          <p className="font-semibold mt-1">
            ${(coin.volume24h / 1000000).toFixed(1)}M
          </p>
        </div>
      </div>
    </button>
  );
}
