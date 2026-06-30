import hre from "hardhat";

async function main() {
  const connection = await hre.network.connect();
  const viem = connection.viem;

  const marketplace = await viem.deployContract("ServiceMarketplace");

  console.log("ServiceMarketplace deployed to:");
  console.log(marketplace.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});