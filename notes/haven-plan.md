# Haven plan

AI-assisted draft for review. [CyberLabs PS 01](https://www.youtube.com/watch?v=146_tz6gcz8&t=7421s) · Testnets only

## What goes where?

| Part | Job |
| --- | --- |
| HTML, CSS and JavaScript | Show drive cards, a donation form, the needs board and a file checker. |
| Supabase | Auth handles sign-up and login for organisers, donors and volunteers. Postgres holds drive details and needs. Storage holds images and bills. |
| ethers.js and MetaMask | Use ethers.js to read the contract. Ask MetaMask to sign transactions. Connecting a wallet is separate from logging in. |
| Solidity contract | Hold test ETH, track each donor's share per drive, enforce payout rules and record delivery hashes. |

## One flood relief drive

1. **Create.** The organiser signs in and connects a wallet. The contract records the organiser's address, target and deadline. Use the new drive ID to save the title, area, category, description and image links in Supabase.
2. **Donate.** A donor picks a drive and approves an amount in the wallet. Before the deadline, the contract adds a positive donation to both the drive total and that wallet's contribution. Refresh the total after a successful receipt. A cancelled request adds nothing.
3. **Claim.** At the deadline, donations close. No money moves automatically. The contract checks the time, amount raised and caller when someone requests a payout.

For a target of 1 test ETH, try these cases after closing.

| Dev gives | Mira gives | Who can claim? |
| --- | --- | --- |
| 0.4 | 0.6 | Only the organiser can withdraw the full 1 test ETH, once. |
| 0.4 | 0.3 | Dev can reclaim 0.4 and Mira 0.3, once each. |

Separate claims mean one failed transfer doesn't block other donors. After Dev's refund, his claim drops to zero. The drive still raised 0.7 in total.

**Open question.** Should a drive accept the full donation if it takes the total from 0.9 to 1.1? The practice example assumes yes.

## From a request to a delivery

- The organiser lists 30 blankets, urgency, pickup point and status. Keep the board in Supabase so marking a need fulfilled takes no blockchain transaction.
- The organiser saves a bill or photo in Storage and records its SHA-256 hash under a unique delivery ID in the contract. Keep the entry pending until the transaction succeeds.
- Anyone can enter the ID and select a file. The browser hashes the file locally and compares it with the on-chain value. Show a match, a mismatch or an unknown ID. A match alone can't confirm delivery.

**Build order.** Start with two practice cards. Add 400 to one and check that the other stays unchanged. Next, test both payout cases, a repeat claim and a withdrawal by the wrong wallet. Then try verifying an original bill and an edited copy.
