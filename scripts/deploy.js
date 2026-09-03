import hre from "hardhat";

async function main() {
  const { ethers } = await hre.network.create();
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
