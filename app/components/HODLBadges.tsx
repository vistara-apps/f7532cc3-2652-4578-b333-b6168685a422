'use client';

import { Award, Lock } from 'lucide-react';

export function HODLBadges() {
  const badges = [
    { id: 1, name: 'Early Bird', description: 'First 100 holders', unlocked: true, rarity: 'Rare' },
    { id: 2, name: 'Diamond Hands', description: 'HODL for 30+ days', unlocked: true, rarity: 'Epic' },
    { id: 3, name: 'Whale Status', description: 'Top 10 holder', unlocked: false, rarity: 'Legendary' },
    { id: 4, name: 'Community Leader', description: '100+ pledges', unlocked: false, rarity: 'Rare' },
  ];

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-lg">HODL Badges</h3>
        <button className="text-sm text-primary hover:underline">
          View All
        </button>
      </div>
      
      <div className="space-y-3">
        {badges.map((badge) => (
          <div 
            key={badge.id} 
            className={`p-4 rounded-lg border ${
              badge.unlocked 
                ? 'bg-primary bg-opacity-10 border-primary border-opacity-30' 
                : 'bg-surface border-gray-700 opacity-60'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                badge.unlocked ? 'bg-primary bg-opacity-20' : 'bg-surface'
              }`}>
                {badge.unlocked ? (
                  <Award className="w-6 h-6 text-primary" />
                ) : (
                  <Lock className="w-6 h-6 text-text-secondary" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold">{badge.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    badge.rarity === 'Legendary' ? 'bg-accent text-white' :
                    badge.rarity === 'Epic' ? 'bg-purple-500 text-white' :
                    'bg-primary text-white'
                  }`}>
                    {badge.rarity}
                  </span>
                </div>
                <p className="text-sm text-text-secondary">{badge.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-4 btn-primary">
        Mint New Badge
      </button>
    </div>
  );
}
