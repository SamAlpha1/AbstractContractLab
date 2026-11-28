import hre from "hardhat";
import { loadDeployConfig } from "./deploy-config.js";

async function main() {
  const { rpcUrl, privateKey, expectedChainId, initialMessage } = loadDeployConfig();
  // Hardhat reads the configured network from the same environment values.
  // Keep the validated values explicit to avoid accidental configuration drift.
  process.env.ABSTRACT_RPC_URL = rpcUrl;
  process.env.PRIVATE_KEY = privateKey;

  const { ethers } = await hre.network.create();
  const network = await ethers.provider.getNetwork();
  if (network.chainId !== BigInt(expectedChainId)) {
    throw new Error(
      `RPC chain ID mismatch: expected ${expectedChainId}, received ${network.chainId}.`
    );
  }

  const Factory = await ethers.getContractFactory("MessageStore");
  const contract = await Factory.deploy(initialMessage);
  await contract.waitForDeployment();
  console.log("MessageStore:", await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
