# AbstractContractLab

[![CI](https://github.com/SamAlpha1/AbstractContractLab/actions/workflows/ci.yml/badge.svg)](https://github.com/SamAlpha1/AbstractContractLab/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A minimal Hardhat 3 lab for compiling and deploying a Solidity message store to an EVM-compatible Abstract network. Deployment is guarded by local configuration validation and a live chain-ID check before any transaction is sent.

## What it demonstrates

- Solidity contract compilation with an optimized Solidity 0.8.26 build
- Owner-restricted state updates and an emitted `MessageUpdated` event
- Explicit RPC, private-key, chain-ID, and initial-message validation
- Chain-ID verification against the connected RPC before deployment
- Automated regression tests for malformed deployment configuration

## Quick start

```bash
npm install
cp .env.example .env
npm run compile
npm test
```

Set the following values in `.env` before deployment:

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `ABSTRACT_RPC_URL` | Yes | — | Explicit HTTP(S) RPC endpoint; whitespace, embedded credentials, and fragments are rejected |
| `ABSTRACT_CHAIN_ID` | No | `11124` | Expected decimal chain ID; must be a positive safe integer |
| `PRIVATE_KEY` | Yes | — | 32-byte hex private key used by the deployer |
| `INITIAL_MESSAGE` | No | `Hello from AbstractContractLab` | Initial on-chain message |

Then deploy:

```bash
npm run deploy
```

The deploy command validates all settings before creating a network connection, then checks the RPC's reported chain ID against `ABSTRACT_CHAIN_ID`. A mismatch aborts before contract deployment.

**Security:** use a dedicated testnet wallet with minimal funds. Never commit `.env`, paste private keys into issues, or use a mainnet wallet for experiments. A successful compile or configuration test does not constitute a security audit.

## Contract behavior

`MessageStore` stores an initial string and exposes:

- `getMessage()` — read the current message
- `setMessage(string)` — update the message; only the deployer/owner may call it
- `MessageUpdated(previousMessage, newMessage)` — emitted after a successful update

The contract intentionally remains small so the deployment and ownership flow is easy to inspect.

## Development checks

```bash
npm test                 # deployment configuration regression tests
npm run compile          # compile Solidity contracts
node --check scripts/deploy.js
```

CI runs the configuration tests, production dependency audit, JavaScript syntax checks, and contract compilation on pushes and pull requests. The full development dependency audit is reported separately because toolchain advisories may require compatible upstream upgrades.

## More from SamAlpha1

Before running unfamiliar GitHub or Web3 code, scan the account and its public repositories with **[GitHub Trust Auditor](https://samalpha1.github.io/GitHubTrustAuditor/)**.

Maintained by **[SamAlpha1](https://github.com/SamAlpha1)** · Follow **[@samalpha_ on X](https://x.com/samalpha_)**
