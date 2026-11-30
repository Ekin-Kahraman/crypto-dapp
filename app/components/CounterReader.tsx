'use client';

import { useReadContract } from 'wagmi';
import { counterAddress, counterABI } from '../contracts/contracts';

export function CounterReader() {
    const { data, isPending, error, refetch } = useReadContract({
        address: counterAddress,
        abi: counterABI,
        functionName: 'number',
    });

    if (isPending) return <p>Loading...</p>;
    if (error) return <p className="text-red-500">Error: {error.message}</p>;

    return (
        <div className="my-4">
            <p className="text-lg">
                Counter value: <span className="font-mono">{data?.toString()}</span>
            </p>
            <button
                onClick={() => refetch()}
                className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
            >
                Refresh
            </button>
        </div>
    );
}