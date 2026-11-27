import hre from "hardhat";

async function main() {
  if (!process.env.ABSTRACT_RPC_URL) {
    throw new Error("ABSTRACT_RPC_URL must be set explicitly; refusing implicit localhost deployment.");
  }
  if (!process.env.PRIVATE_KEY) {
    throw new Error("PRIVATE_KEY is required for deployment.");
  }

  const expectedChainId = Number(process.env.ABSTRACT_CHAIN_ID || 11124);
  if (!Number.isSafeInteger(expectedChainId) || expectedChainId <= 0) {
    throw new Error("ABSTRACT_CHAIN_ID must be a positive safe integer.");
  }

  const { ethers } = await hre.network.create();
  const network = await ethers.provider.getNetwork();
  if (Number(network.chainId) !== expectedChainId) {
    throw new Error(
      `RPC chain ID mismatch: expected ${expectedChainId}, received ${network.chainId}.`
    );
  }

  const initialMessage = process.env.INITIAL_MESSAGE || "Hello from AbstractContractLab";
  const Factory = await ethers.getContractFactory("MessageStore");
  const contract = await Factory.deploy(initialMessage);
  await contract.waitForDeployment();
  console.log("MessageStore:", await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
