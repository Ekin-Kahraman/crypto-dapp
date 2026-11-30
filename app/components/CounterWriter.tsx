'use client';

import { useState } from 'react';
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { counterAddress, counterABI } from '../contracts/contracts';

export function CounterWriter() {
    const [value, setValue] = useState('');

    const { writeContract, data: hash, isPending: isWriting, error: writeError } = useWriteContract();
    const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({ hash });

    const handleSetNumber = () => {
        if (!value) return;
        writeContract({
            address: counterAddress,
            abi: counterABI,
            functionName: 'setNumber',
            args: [BigInt(value)],
        });
    };

    const handleIncrement = () => {
        writeContract({
            address: counterAddress,
            abi: counterABI,
            functionName: 'increment',
        });
    };

    return (
        <div className="my-4">
            <div className="flex gap-2 mb-4">
                <input
                    type="number"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="New value"
                    className="px-3 py-2 border rounded"
                />
                <button
                    onClick={handleSetNumber}
                    disabled={isWriting || isConfirming}
                    className="px-4 py-2 bg-green-500 text-white rounded disabled:opacity-50"
                >
                    Set Number
                </button>
            </div>

            <button
                onClick={handleIncrement}
                disabled={isWriting || isConfirming}
                className="px-4 py-2 bg-purple-500 text-white rounded disabled:opacity-50"
            >
                Increment
            </button>

            {isWriting && <p className="mt-2 text-blue-500">Awaiting wallet confirmation...</p>}
            {isConfirming && <p className="mt-2 text-yellow-500">Transaction pending...</p>}
            {isConfirmed && <p className="mt-2 text-green-600">Transaction confirmed!</p>}
            {writeError && <p className="mt-2 text-red-500">Error: {writeError.message}</p>}
        </div>
    );
}