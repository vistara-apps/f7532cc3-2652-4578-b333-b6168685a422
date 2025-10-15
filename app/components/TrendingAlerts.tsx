'use client';

import { Bell, TrendingUp } from 'lucide-react';

export function TrendingAlerts() {
  const alerts = [
    { id: 1, coin: 'PEPE', message: 'Price spike +30%', value: '$124.8M', color: 'bg-purple-500' },
    { id: 2, coin: 'DOGE', message: 'Sentiment turning bullish', value: '$1.2B', color: 'bg-blue-500' },
    { id: 3, coin: 'SHIB', message: 'Volume surge detected', value: '$298.4M', color: 'bg-orange-500' },
    { id: 4, coin: 'FLOKI', message: 'New whale activity', value: '$89.6M', color: 'bg-cyan-500' },
  ];

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-lg">Trending Alerts</h3>
        <button className="text-sm text-primary hover:underline">
          View All
        </button>
      </div>
      
      <div className="space-y-3">
        {alerts.map((alert) => (
          <div key={alert.id} className={`p-4 rounded-lg ${alert.color} bg-opacity-10 border border-opacity-20`}>
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-lg ${alert.color} bg-opacity-20 flex items-center justify-center flex-shrink-0`}>
                <Bell className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold">{alert.coin}</span>
                  <TrendingUp className="w-4 h-4 text-success" />
                </div>
                <p className="text-sm text-text-secondary">{alert.message}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-sm">{alert.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
