# TrashPickupChain Contracts

Privacy-preserving environmental action DApp using FHEVM v0.9.

## Setup

```bash
npm install
```

## Compile

```bash
npm run compile
```

## Test

```bash
npm run test
```

## Deploy to Localhost

1. Start Hardhat node:
```bash
npm run node
```

2. In another terminal, deploy:
```bash
npm run deploy:localhost
```

## Deploy to Sepolia

Set environment variables:
```bash
export SEPOLIA_RPC_URL="your_rpc_url"
export PRIVATE_KEY="your_private_key"
```

Then deploy:
```bash
npm run deploy:sepolia
```





