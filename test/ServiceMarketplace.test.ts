import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { network } from "hardhat";

describe("ServiceMarketplace", async function () {
  const { viem } = await network.connect();

  it("creates a service", async function () {
    const marketplace = await viem.deployContract("ServiceMarketplace");

    await marketplace.write.createService([
      "Logo Design",
      "I will design a logo",
      10000000000000000n,
    ]);

    const service = await marketplace.read.getService([1n]);

    assert.equal(service.title, "Logo Design");
    assert.equal(service.active, true);
  });

  it("updates a service", async function () {
    const marketplace = await viem.deployContract("ServiceMarketplace");

    await marketplace.write.createService([
      "Logo Design",
      "I will design a logo",
      10000000000000000n,
    ]);

    await marketplace.write.updateService([
      1n,
      "Website Design",
      "I will design a website",
      20000000000000000n,
    ]);

    const service = await marketplace.read.getService([1n]);

    assert.equal(service.title, "Website Design");
    assert.equal(service.price, 20000000000000000n);
  });

  it("removes a service", async function () {
    const marketplace = await viem.deployContract("ServiceMarketplace");

    await marketplace.write.createService([
      "Logo Design",
      "I will design a logo",
      10000000000000000n,
    ]);

    await marketplace.write.removeService([1n]);

    const service = await marketplace.read.getService([1n]);

    assert.equal(service.active, false);
  });
});