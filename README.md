# TrashPickupChain 🌱

Privacy-preserving environmental action DApp using FHEVM v0.9.

## Project Structure

```
action/
├── contracts/          # Hardhat project with FHEVM contracts
└── frontend/          # Next.js frontend with FHEVM integration
```

## Quick Start

### 1. Setup Contracts

```bash
cd contracts
npm install
npm run compile
```

### 2. Start Local Hardhat Node (Mock Mode)

```bash
cd contracts
npm run node
```

In another terminal:
```bash
cd contracts
npm run deploy:localhost
```

### 3. Setup Frontend

```bash
cd frontend
npm install
```

### 4. Run Frontend (Mock Mode)

```bash
cd frontend
npm run dev:mock
```

This will:
- Check if Hardhat node is running
- Generate ABI files from deployments
- Start Next.js with mock FHEVM support

### 5. Run Frontend (Sepolia Testnet)

First, deploy to Sepolia:
```bash
cd contracts
export SEPOLIA_RPC_URL="your_rpc_url"
export PRIVATE_KEY="your_private_key"
npm run deploy:sepolia
```

Update contract addresses in `frontend/abi/TrashPickupAddresses.ts`, then:

```bash
cd frontend
npm run dev
```

## Features

- 🔐 **FHEVM Encryption**: Sensitive data (count, region) encrypted on-chain
- 📊 **Privacy-Preserving Stats**: Decrypt your own data locally
- 🏅 **Streak Tracking**: Track consecutive days of environmental action
- 🌱 **Beautiful UI**: Eco-friendly design with Tailwind CSS
- 🔄 **Dual Mode**: Mock (local) and Relayer (testnet) support

## Technology Stack

### Contracts
- Solidity ^0.8.24
- FHEVM v0.9 (@fhevm/solidity ^0.9.1)
- Hardhat with @fhevm/hardhat-plugin

### Frontend
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Recharts
- Ethers.js v6
- @fhevm/mock-utils (local)
- @zama-fhe/relayer-sdk (testnet)

## Contract Features

- `submitPickup()`: Submit encrypted trash pickup record
- `getEncryptedLogs()`: Get user's encrypted logs
- `getUserStats()`: Get plain statistics (streak, total)
- `canSubmit()`: Check 24-hour cooldown
- ACL authorization for decryption

## Frontend Features

- Wallet connection (MetaMask)
- FHEVM instance management (mock/relayer)
- Encrypted data submission
- Local decryption of user data
- History visualization with charts
- Statistics dashboard

## Development Notes

- Mock mode uses `@fhevm/mock-utils@0.3.0-1` for local development
- Relayer mode uses `@zama-fhe/relayer-sdk@^0.3.0-5` from CDN
- Contract addresses must be updated after deployment
- WASM files are loaded from CDN (relayer mode)

## License

MIT





