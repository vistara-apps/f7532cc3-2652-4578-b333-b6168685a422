export function formatPrice(price: number): string {
  if (price < 0.01) {
    return `$${price.toFixed(8)}`;
  }
  return `$${price.toFixed(2)}`;
}

export function formatVolume(volume: number): string {
  if (volume >= 1000000000) {
    return `$${(volume / 1000000000).toFixed(2)}B`;
  }
  if (volume >= 1000000) {
    return `$${(volume / 1000000).toFixed(2)}M`;
  }
  return `$${(volume / 1000).toFixed(2)}K`;
}

export function formatPercentage(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

export function getSentimentColor(sentiment: number): string {
  if (sentiment >= 70) return 'text-success';
  if (sentiment >= 40) return 'text-accent';
  return 'text-danger';
}

export function getSentimentLabel(sentiment: number): string {
  if (sentiment >= 70) return 'Bullish';
  if (sentiment >= 40) return 'Neutral';
  return 'Bearish';
}
