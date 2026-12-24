# Haven

Haven is a disaster relief project for CyberLabs Winter of Code 9.0, Blockchain PS 01.

The plan is for organisers to start relief drives with a target and a deadline. Donors would send test ETH to a Solidity contract. After the deadline, the organiser could withdraw if the drive reached its target. Otherwise, each donor could claim their own refund.

**Current progress** — This repo has study notes, a project plan and two small JavaScript exercises. The website, contract and wallet integration aren’t in this repo yet.

**Planned stack** — HTML, CSS, JavaScript, Solidity, ethers.js, MetaMask and Supabase.

- [Grokking Bitcoin, Chapter 1](notes/bitcoin-chapter-1.md) covers payment confirmation and what a bill's hash can prove.
- [Haven plan](notes/haven-plan.md) walks through donations, payouts, the needs board and delivery checks. The bill or photo would go in Supabase Storage. Only its hash would go on-chain.

## Try the exercises

Run these from the repo root with Node.js. They use made-up whole units and a fixed hour. No packages, wallet or funds needed.

```sh
node practice/01-donation-total.js
node practice/02-drive-status.js
```

1. [Donation total](practice/01-donation-total.js) prints `400300` and then `700`. Explain what changed about the input.
2. [Drive status](practice/02-drive-status.js) shows a shortfall of `300`, a missed target and closed donations. Try reaching the target an hour early. Can the organiser withdraw yet?

**AI assistance** — ChatGPT (Codex) drafted these notes, the plan, the exercises and this README update. It also ran the examples. Personal review and independent practice are still pending.
