# AbstractContractLab

Minimal Hardhat 3 contract lab for compiling and deploying a simple Solidity contract to an EVM-compatible Abstract RPC.

## Quick start
```bash
npm install
cp .env.example .env
npm run compile
npm run deploy
```

Set `ABSTRACT_RPC_URL`, `ABSTRACT_CHAIN_ID` and `PRIVATE_KEY` in `.env` before deployment. The deploy script refuses to run without an explicit RPC URL and private key, and verifies the RPC chain ID before sending a transaction. Never commit `.env`.

---

## More from SamAlpha1

Before running unfamiliar GitHub or Web3 code, scan the account and its public repositories with **[GitHub Trust Auditor](https://samalpha1.github.io/GitHubTrustAuditor/)**.

Maintained by **[SamAlpha1](https://github.com/SamAlpha1)** · Follow **[@samalpha_ on X](https://x.com/samalpha_)**
