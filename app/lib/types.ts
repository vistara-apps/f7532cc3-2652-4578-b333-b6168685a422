export interface MemeCoin {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  volume24h: number;
  marketCap: number;
  sentiment: number;
  imageUrl: string;
  trending: boolean;
}

export interface TrendingAlert {
  id: string;
  memeCoinId: string;
  type: 'priceSpike' | 'sentimentShift' | 'newListing';
  timestamp: Date;
  message: string;
  notificationSent: boolean;
}

export interface User {
  fid: number;
  username: string;
  walletAddress: string;
  displayName: string;
  pfpUrl: string;
  hasOnboardedNotifications: boolean;
}

export interface HODLPledge {
  id: string;
  userId: number;
  memeCoinId: string;
  timestamp: Date;
  sentiment: 'bullish' | 'neutral' | 'bearish';
  castHash?: string;
  gasSponsored: boolean;
}

export interface MemeCoinBadge {
  badgeId: string;
  userId: number;
  memeCoinId: string;
  type: 'earlyBuyer' | 'top100Holder' | 'longTermHODLer';
  mintTimestamp: Date;
  onChainTxHash: string;
}
