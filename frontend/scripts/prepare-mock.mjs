import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log("Checking if Hardhat node is running...");

try {
  const response = await fetch("http://localhost:8545", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      method: "eth_chainId",
      params: [],
      id: 1,
    }),
  });

  const data = await response.json();
  if (data.result) {
    console.log("✅ Hardhat node is running");
  } else {
    throw new Error("Hardhat node not responding");
  }
} catch (error) {
  console.warn("⚠️  Hardhat node is not running. Please start it with:");
  console.warn("   cd ../contracts && npm run node");
}

console.log("Running genabi...");
try {
  execSync("node scripts/genabi.mjs", { cwd: path.join(__dirname, "..") });
  console.log("✅ ABI generation complete");
} catch (error) {
  console.warn("⚠️  ABI generation failed:", error.message);
}





