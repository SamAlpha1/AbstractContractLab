import hre from "hardhat";

async function main() {
  const rpcUrl = process.env.ABSTRACT_RPC_URL;
  if (!rpcUrl || !/^https?:\/\//i.test(rpcUrl)) {
    throw new Error("ABSTRACT_RPC_URL must be an explicit HTTP(S) URL; refusing implicit localhost deployment.");
  }

  const privateKey = process.env.PRIVATE_KEY;
  if (!privateKey || !/^0x[0-9a-fA-F]{64}$/.test(privateKey)) {
    throw new Error("PRIVATE_KEY must be a 32-byte 0x-prefixed hexadecimal key.");
  }

  const expectedChainId = Number(process.env.ABSTRACT_CHAIN_ID || 11124);
  if (!Number.isSafeInteger(expectedChainId) || expectedChainId <= 0) {
    throw new Error("ABSTRACT_CHAIN_ID must be a positive safe integer.");
  }

  const initialMessage = process.env.INITIAL_MESSAGE ?? "Hello from AbstractContractLab";
  if (initialMessage.trim().length === 0) {
    throw new Error("INITIAL_MESSAGE must not be empty or whitespace-only.");
  }

  const { ethers } = await hre.network.create();
  const network = await ethers.provider.getNetwork();
  if (Number(network.chainId) !== expectedChainId) {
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
