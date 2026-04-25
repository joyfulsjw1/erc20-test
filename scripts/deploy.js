const { ethers } = require("hardhat");

async function main() {
  const tokenName = process.env.TOKEN_NAME || "StudyToken";
  const tokenSymbol = process.env.TOKEN_SYMBOL || "STK";
  const initialSupplyInput = process.env.INITIAL_SUPPLY || "1000000";
  const initialSupply = ethers.parseUnits(initialSupplyInput, 18);

  const StudyToken = await ethers.getContractFactory("StudyToken");
  const token = await StudyToken.deploy(tokenName, tokenSymbol, initialSupply);
  await token.waitForDeployment();

  const tokenAddress = await token.getAddress();
  const network = await ethers.provider.getNetwork();
  const deploymentTx = token.deploymentTransaction();

  console.log("Network:", network.name, `(${network.chainId})`);
  console.log("Token name:", tokenName);
  console.log("Token symbol:", tokenSymbol);
  console.log("Initial supply:", initialSupplyInput);
  console.log("StudyToken deployed to:", tokenAddress);

  if (deploymentTx) {
    console.log("Deployment tx hash:", deploymentTx.hash);
    console.log("Waiting for 5 confirmations to make block explorer verification more reliable...");
    await deploymentTx.wait(5);
    console.log("Reached 5 confirmations.");
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
