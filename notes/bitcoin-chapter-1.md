# Grokking Bitcoin, Chapter 1

[Kalle Rosenbaum, Introduction to Bitcoin](https://rosenbaum.se/book/grokking-bitcoin-1.html) · AI-assisted draft for review

**What changes when Alice pays Bob 1 BTC?** The network updates a shared record of payments. Alice's wallet manages her keys. It can sign a payment without sharing her private key.

1. Alice signs and sends the transaction.
2. Nodes check the signature and that the funds are unspent. They pass valid transactions along.
3. Nodes may hear about payments in different orders. A miner spends computing power to propose an ordered batch called a block. Other nodes check the block and its proof of work.
4. Bob's wallet can see a pending payment. Its first confirmation comes when it's included in the chain.

**Why wait?** Alice could try to spend those same funds at a shop. That's a double-spend attempt. Only one payment can count in the accepted history.

**Why use Bitcoin?** People can pay across borders without a bank account. Fees can make small payments expensive. The 21 million BTC limit doesn't guarantee a stable price.

## Two links to Haven

- **Donations.** Haven will use Ethereum test ETH. Show a sent transaction as pending. Wait for a successful receipt before reading the new total from the contract.
- **Bills.** Section 1.5.5 describes recording a document's fingerprint to show it existed by a certain time. Haven could record the SHA-256 hash of a bill for 30 blankets. Renaming the file keeps the hash. Editing the quantity changes it.

If the file matches, how would you check that people actually received the blankets?
