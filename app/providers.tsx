'use client';

import { PrivyProvider } from '@privy-io/react-auth';
import { WagmiProvider } from '@privy-io/wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { sepolia } from 'wagmi/chains';
import { config } from './wagmi';

const queryClient = new QueryClient();

const privyAppId: string = process.env.NEXT_PUBLIC_PRIVY_APP_ID ?? '';
if (!privyAppId) {
    throw new Error('NEXT_PUBLIC_PRIVY_APP_ID is not set in .env.local');
}

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <PrivyProvider
            appId={privyAppId}
            config={{
                loginMethods: ['email'],
                embeddedWallets: {
                    ethereum: { createOnLogin: 'users-without-wallets' },
                },
                defaultChain: sepolia,
                supportedChains: [sepolia],
                appearance: {
                    theme: 'light',
                },
            }}
        >
            <QueryClientProvider client={queryClient}>
                <WagmiProvider config={config}>{children}</WagmiProvider>
            </QueryClientProvider>
        </PrivyProvider>
    );
}
