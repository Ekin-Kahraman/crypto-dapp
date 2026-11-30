export const counterAddress = '0x473e46a1c11836EA23d4e6c0998c63525Fc828C6' as const;

export const counterABI = [
    {
        type: 'function',
        name: 'number',
        inputs: [],
        outputs: [{ type: 'uint256' }],
        stateMutability: 'view',
    },
    {
        type: 'function',
        name: 'setNumber',
        inputs: [{ name: 'newNumber', type: 'uint256' }],
        outputs: [],
        stateMutability: 'nonpayable',
    },
    {
        type: 'function',
        name: 'increment',
        inputs: [],
        outputs: [],
        stateMutability: 'nonpayable',
    },
] as const;