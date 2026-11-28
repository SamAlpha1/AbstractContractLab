import test from "node:test";
import assert from "node:assert/strict";
import { loadDeployConfig } from "../scripts/deploy-config.js";

const validEnv = {
  ABSTRACT_RPC_URL: "https://rpc.abstract.xyz",
  ABSTRACT_CHAIN_ID: "11124",
  PRIVATE_KEY: `0x${"a".repeat(64)}`,
  INITIAL_MESSAGE: "Hello from tests"
};

test("loads valid deployment settings and applies safe defaults", () => {
  const config = loadDeployConfig({ ...validEnv, ABSTRACT_CHAIN_ID: undefined, INITIAL_MESSAGE: undefined });
  assert.equal(config.rpcUrl, validEnv.ABSTRACT_RPC_URL);
  assert.equal(config.expectedChainId, 11124);
  assert.equal(config.initialMessage, "Hello from AbstractContractLab");
});

test("preserves an explicitly supplied initial message", () => {
  assert.equal(loadDeployConfig(validEnv).initialMessage, "Hello from tests");
});

for (const rpcUrl of [
  "",
  " https://rpc.abstract.xyz",
  "https://rpc.abstract.xyz/path with space",
  "ftp://rpc.abstract.xyz",
  "https://user:pass@rpc.abstract.xyz",
  "https://rpc.abstract.xyz/#fragment",
  "https://rpc.abstract.xyz:99999"
]) {
  test(`rejects unsafe RPC URL: ${rpcUrl || "<empty>"}`, () => {
    assert.throws(() => loadDeployConfig({ ...validEnv, ABSTRACT_RPC_URL: rpcUrl }), /ABSTRACT_RPC_URL/);
  });
}

for (const chainId of ["0", "-1", "1.5", "1e3", "0x2b74", "9007199254740992", "abc"]) {
  test(`rejects invalid chain ID: ${chainId}`, () => {
    assert.throws(() => loadDeployConfig({ ...validEnv, ABSTRACT_CHAIN_ID: chainId }), /ABSTRACT_CHAIN_ID/);
  });
}

test("rejects malformed private keys", () => {
  assert.throws(() => loadDeployConfig({ ...validEnv, PRIVATE_KEY: "0x1234" }), /PRIVATE_KEY/);
});

test("rejects an empty initial message", () => {
  assert.throws(() => loadDeployConfig({ ...validEnv, INITIAL_MESSAGE: "   " }), /INITIAL_MESSAGE/);
});
