#!/bin/bash

echo "🛑 Stopping TrashPickupChain services..."

# 停止 Hardhat 节点
if lsof -Pi :8545 -sTCP:LISTEN -t >/dev/null ; then
    echo "Stopping Hardhat node..."
    lsof -ti:8545 | xargs kill -9 2>/dev/null
    echo "✅ Hardhat node stopped"
else
    echo "ℹ️  Hardhat node is not running"
fi

# 停止前端
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null ; then
    echo "Stopping frontend server..."
    lsof -ti:3000 | xargs kill -9 2>/dev/null
    echo "✅ Frontend server stopped"
else
    echo "ℹ️  Frontend server is not running"
fi

echo ""
echo "✅ All services stopped"





