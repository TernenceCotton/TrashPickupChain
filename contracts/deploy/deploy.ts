import { DeployFunction } from "hardhat-deploy/types";
import { HardhatRuntimeEnvironment } from "hardhat/types";

const func: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployer } = await hre.getNamedAccounts();
  const { deploy } = hre.deployments;

  console.log("Deploying TrashPickup contract...");
  console.log("Deployer:", deployer);

  const deployedTrashPickup = await deploy("TrashPickup", {
    from: deployer,
    log: true,
    waitConfirmations: 1,
    skipIfAlreadyDeployed: false,
  });

  console.log(`TrashPickup contract deployed at: ${deployedTrashPickup.address}`);
};

export default func;
func.id = "deploy_trashPickup";
func.tags = ["TrashPickup"];

