import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { TREASURY_MULTISIG_ADDRESS, TREASURY_MULTISIG_ABI } from '../lib/contracts';

export function useTreasuryMultiSig() {
  const { writeContract, data: hash, isPending, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  });

  return {
    writeContract,
    hash,
    isPending,
    isConfirming,
    isConfirmed,
    error,
  };
}

export function useSubmitTransaction() {
  const { writeContract, hash, isPending, isConfirming, isConfirmed, error } = useTreasuryMultiSig();

  const submit = (to: `0x${string}`, value: bigint, data: `0x${string}`) => {
    if (!TREASURY_MULTISIG_ADDRESS) {
      throw new Error('TreasuryMultiSig address not configured');
    }

    writeContract({
      address: TREASURY_MULTISIG_ADDRESS,
      abi: TREASURY_MULTISIG_ABI,
      functionName: 'submit',
      args: [to, value, data],
    });
  };

  return {
    submit,
    hash,
    isPending,
    isConfirming,
    isConfirmed,
    error,
  };
}

export function useApproveTransaction() {
  const { writeContract, hash, isPending, isConfirming, isConfirmed, error } = useTreasuryMultiSig();

  const approve = (txId: bigint) => {
    if (!TREASURY_MULTISIG_ADDRESS) {
      throw new Error('TreasuryMultiSig address not configured');
    }

    writeContract({
      address: TREASURY_MULTISIG_ADDRESS,
      abi: TREASURY_MULTISIG_ABI,
      functionName: 'approveTx',
      args: [txId],
    });
  };

  return {
    approve,
    hash,
    isPending,
    isConfirming,
    isConfirmed,
    error,
  };
}

export function useGetTransaction(txId: bigint | undefined) {
  return useReadContract({
    address: TREASURY_MULTISIG_ADDRESS,
    abi: TREASURY_MULTISIG_ABI,
    functionName: 'transactions',
    args: txId !== undefined ? [txId] : undefined,
    query: {
      enabled: txId !== undefined && !!TREASURY_MULTISIG_ADDRESS,
    },
  });
}

export function useGetApprovalStatus(txId: bigint | undefined, signerAddress: `0x${string}` | undefined) {
  return useReadContract({
    address: TREASURY_MULTISIG_ADDRESS,
    abi: TREASURY_MULTISIG_ABI,
    functionName: 'approved',
    args: txId !== undefined && signerAddress ? [txId, signerAddress] : undefined,
    query: {
      enabled: txId !== undefined && !!signerAddress && !!TREASURY_MULTISIG_ADDRESS,
    },
  });
}

export function useIsSigner(address: `0x${string}` | undefined) {
  return useReadContract({
    address: TREASURY_MULTISIG_ADDRESS,
    abi: TREASURY_MULTISIG_ABI,
    functionName: 'isSigner',
    args: address ? [address] : undefined,
    query: {
      enabled: !!address && !!TREASURY_MULTISIG_ADDRESS,
    },
  });
}

export function useGetSigner(index: bigint | undefined) {
  return useReadContract({
    address: TREASURY_MULTISIG_ADDRESS,
    abi: TREASURY_MULTISIG_ABI,
    functionName: 'signers',
    args: index !== undefined ? [index] : undefined,
    query: {
      enabled: index !== undefined && !!TREASURY_MULTISIG_ADDRESS,
    },
  });
}

export function useGetRequiredApprovals() {
  return useReadContract({
    address: TREASURY_MULTISIG_ADDRESS,
    abi: TREASURY_MULTISIG_ABI,
    functionName: 'REQUIRED',
    query: {
      enabled: !!TREASURY_MULTISIG_ADDRESS,
    },
  });
}
