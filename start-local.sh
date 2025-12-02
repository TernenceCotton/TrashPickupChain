#!/bin/bash

echo "🌱 Starting TrashPickupChain Local Development..."
echo ""

# 检查端口占用
if lsof -Pi :8545 -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️  Port 8545 is already in use. Killing existing process..."
    lsof -ti:8545 | xargs kill -9 2>/dev/null
    sleep 2
fi

if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️  Port 3000 is already in use. Killing existing process..."
    lsof -ti:3000 | xargs kill -9 2>/dev/null
    sleep 2
fi

# 启动 Hardhat 节点
echo "📦 Starting Hardhat node..."
cd contracts
npm run node > ../logs/hardhat.log 2>&1 &
HARDHAT_PID=$!
echo "Hardhat node started (PID: $HARDHAT_PID)"
cd ..

# 等待节点启动
echo "⏳ Waiting for Hardhat node to start..."
sleep 8

# 部署合约
echo "🚀 Deploying contracts..."
cd contracts
npx hardhat deploy --network localhost --reset > ../logs/deploy.log 2>&1
DEPLOYED_ADDRESS=$(grep "TrashPickup contract deployed at:" ../logs/deploy.log | tail -1 | awk '{print $NF}')
echo "✅ Contract deployed at: $DEPLOYED_ADDRESS"
cd ..

# 更新合约地址
if [ ! -z "$DEPLOYED_ADDRESS" ]; then
    echo "📝 Updating contract address in frontend..."
    sed -i '' "s/0x[0-9a-fA-F]\{40\}/$DEPLOYED_ADDRESS/g" frontend/abi/TrashPickupAddresses.ts
    sed -i '' "s/0x[0-9a-fA-F]\{40\}/$DEPLOYED_ADDRESS/g" frontend/components/TrashPickupDashboard.tsx
fi

# 启动前端
echo "🌐 Starting frontend..."
cd frontend
npm run dev:mock > ../logs/frontend.log 2>&1 &
FRONTEND_PID=$!
echo "Frontend started (PID: $FRONTEND_PID)"
cd ..

echo ""
echo "✅ All services started!"
echo ""
echo "📊 Services:"
echo "  - Hardhat Node: http://localhost:8545 (PID: $HARDHAT_PID)"
echo "  - Frontend: http://localhost:3000 (PID: $FRONTEND_PID)"
echo "  - Contract: $DEPLOYED_ADDRESS"
echo ""
echo "📝 Logs:"
echo "  - Hardhat: logs/hardhat.log"
echo "  - Deploy: logs/deploy.log"
echo "  - Frontend: logs/frontend.log"
echo ""
echo "🛑 To stop all services, run: ./stop-local.sh"
echo ""





