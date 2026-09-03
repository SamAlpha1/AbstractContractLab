# AbstractContractLab

Minimal Hardhat 3 contract lab for compiling and deploying a simple Solidity contract to an EVM-compatible Abstract RPC.

## Quick start
```bash
npm install
cp .env.example .env
npm run compile
npm run deploy
```

Set `ABSTRACT_RPC_URL`, `ABSTRACT_CHAIN_ID` and `PRIVATE_KEY` in `.env` before deployment. Never commit `.env`.
