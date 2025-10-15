'use client';

import { X } from 'lucide-react';

interface SentimentModalProps {
  onClose: () => void;
}

export function SentimentModal({ onClose }: SentimentModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
      <div className="glass-card max-w-4xl w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Sentiment Analysis</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-surface rounded-lg transition-all duration-200"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="space-y-6">
          {/* Sentiment Overview */}
          <div className="grid grid-cols-2 gap-4">
            <div className="metric-card">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-sm text-text-secondary">Bullish</span>
              </div>
              <p className="text-2xl font-bold">12,304</p>
              <p className="text-xs text-text-secondary mt-1">mentions</p>
            </div>
            
            <div className="metric-card">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-danger" />
                <span className="text-sm text-text-secondary">Bearish</span>
              </div>
              <p className="text-2xl font-bold">6,824</p>
              <p className="text-xs text-text-secondary mt-1">mentions</p>
            </div>
          </div>
          
          {/* Chart Placeholder */}
          <div className="glass-card p-6 h-64 flex items-center justify-center">
            <div className="text-center">
              <p className="text-text-secondary mb-2">Sentiment Chart</p>
              <p className="text-sm text-text-secondary">Real-time sentiment data visualization</p>
            </div>
          </div>
          
          {/* Trending Topics */}
          <div>
            <h3 className="font-semibold mb-3">Trending Topics</h3>
            <div className="flex flex-wrap gap-2">
              {['#ToTheMoon', '#HODL', '#DiamondHands', '#Bullish', '#DeFi'].map((tag) => (
                <span key={tag} className="glass-card px-3 py-1 text-sm rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
