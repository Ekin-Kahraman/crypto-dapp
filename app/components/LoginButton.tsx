'use client';

import { usePrivy } from '@privy-io/react-auth';
import { useAccount } from 'wagmi';

export function LoginButton() {
    const { ready, authenticated, login, logout } = usePrivy();
    const { address } = useAccount();

    if (!ready) return <p>Loading...</p>;

    if (!authenticated) {
        return (
            <button onClick={login} className="px-4 py-2 bg-blue-500 text-white rounded">
                Log in
            </button>
        );
    }

    return (
        <div className="flex items-center gap-2">
            <span className="font-mono">{address ?? 'No wallet connected'}</span>
            <button onClick={logout} className="px-4 py-2 bg-gray-500 text-white rounded">
                Log out
            </button>
        </div>
    );
}
