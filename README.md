# Sepolia counter

A Next.js app for reading and updating a counter on Ethereum Sepolia.
Privy handles email sign-in and embedded wallets. Wagmi
[reads the counter](app/components/CounterReader.tsx) and
[tracks each write](app/components/CounterWriter.tsx) until confirmation.

## Run locally

Set `NEXT_PUBLIC_PRIVY_APP_ID` in `.env.local` to your Privy app ID.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) and sign in to read the counter.
With Sepolia ETH for gas, choose **Increment** or **Set Number**. Once the
transaction confirms, select **Refresh** to read the new value.
