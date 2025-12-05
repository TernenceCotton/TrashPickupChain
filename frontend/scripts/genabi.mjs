import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const contractsDir = path.join(__dirname, "../../contracts/deployments");
const abiDir = path.join(__dirname, "../abi");

if (!fs.existsSync(abiDir)) {
  fs.mkdirSync(abiDir, { recursive: true });
}

function findDeployments() {
  const deployments = {};
  const networks = fs.readdirSync(contractsDir);

  for (const network of networks) {
    const networkPath = path.join(contractsDir, network);
    if (!fs.statSync(networkPath).isDirectory()) continue;

    const files = fs.readdirSync(networkPath);
    for (const file of files) {
      if (file === "TrashPickup.json") {
        const deploymentPath = path.join(networkPath, file);
        const deployment = JSON.parse(
          fs.readFileSync(deploymentPath, "utf-8")
        );

        if (!deployments[network]) {
          deployments[network] = {};
        }

        deployments[network] = {
          address: deployment.address,
          chainId: deployment.chainId || getChainId(network),
          chainName: network,
        };
      }
    }
  }

  return deployments;
}

function getChainId(network) {
  const chainIds = {
    localhost: 31337,
    sepolia: 11155111,
  };
  return chainIds[network] || 0;
}

const deployments = findDeployments();

// Generate addresses file
const addressesContent = `export const TrashPickupAddresses = ${JSON.stringify(
  deployments,
  null,
  2
)} as const;
`;

fs.writeFileSync(
  path.join(abiDir, "TrashPickupAddresses.ts"),
  addressesContent
);

console.log("✅ Generated TrashPickupAddresses.ts");





