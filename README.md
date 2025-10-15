# MemeCoin Pulse

Track trending meme coins, sentiment, and earn HODL badges on Base.

## Features

- 🚀 Real-time meme coin trend alerts
- 📊 Social sentiment analysis
- 🏆 On-chain HODL badges
- 🎯 Frame-based engagement
- 💎 Gasless transactions via Paymaster

## Tech Stack

- Next.js 15 with App Router
- React 19
- OnchainKit for Base integration
- Farcaster Frame SDK
- Tailwind CSS
- TypeScript

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key from Coinbase Developer Platform
- `NEXT_PUBLIC_BASE_RPC_URL`: Base RPC endpoint
- `NEXT_PUBLIC_BASE_CHAIN_ID`: Base chain ID (8453 for mainnet)

## Base Mini App Integration

This app is built as a Farcaster Mini App with full Base blockchain integration:

- Wallet connection via OnchainKit
- Gasless transactions via Paymaster
- On-chain badge minting
- Frame-based social engagement
- Real-time notifications

## License

MIT
