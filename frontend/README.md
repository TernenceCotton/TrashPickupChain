# TrashPickupChain Frontend

Privacy-preserving environmental action DApp frontend using FHEVM.

## Setup

```bash
npm install
```

## Development

### Mock Mode (Local Hardhat Node)

1. Start Hardhat node in contracts directory:
```bash
cd ../contracts
npm run node
```

2. Deploy contracts:
```bash
npm run deploy:localhost
```

3. In frontend directory, run:
```bash
npm run dev:mock
```

This will:
- Check if Hardhat node is running
- Generate ABI files
- Start Next.js dev server with mock FHEVM support

### Relayer Mode (Sepolia Testnet)

1. Deploy contracts to Sepolia:
```bash
cd ../contracts
export SEPOLIA_RPC_URL="your_rpc_url"
export PRIVATE_KEY="your_private_key"
npm run deploy:sepolia
```

2. Update contract addresses in `abi/TrashPickupAddresses.ts`

3. In frontend directory, run:
```bash
npm run dev
```

This uses the real Relayer SDK from CDN.

## Build

```bash
npm run build
```

## Features

- 🔐 FHEVM encryption for sensitive data (count, region)
- 📊 Decrypted history visualization with charts
- 🏅 Streak tracking and statistics
- 🌱 Beautiful eco-friendly UI design
- 🔄 Dual mode: Mock (local) and Relayer (testnet)





