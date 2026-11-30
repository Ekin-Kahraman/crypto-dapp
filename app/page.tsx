'use client';

import { usePrivy } from '@privy-io/react-auth';
import { CounterReader } from './components/CounterReader';
import { LoginButton } from './components/LoginButton';
import { CounterWriter } from './components/CounterWriter';

export default function Home() {
    const { ready, authenticated } = usePrivy();

    return (
        <main className="min-h-screen p-8">
            <h1 className="text-2xl font-bold mb-6">My Crypto Dapp</h1>
            <LoginButton />
            {ready && authenticated && (
                <>
                    <CounterReader />
                    <CounterWriter />
                </>
            )}
        </main>
    );
}
