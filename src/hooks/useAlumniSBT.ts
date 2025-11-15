import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { ALUMNI_SBT_ADDRESS, ALUMNI_SBT_ABI } from '../lib/contracts';

export function useAlumniSBT() {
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

export function useMintSBT() {
  const { writeContract, hash, isPending, isConfirming, isConfirmed, error } = useAlumniSBT();

  const mint = (alumnusAddress: `0x${string}`) => {
    if (!ALUMNI_SBT_ADDRESS) {
      throw new Error('AlumniSBT address not configured');
    }

    writeContract({
      address: ALUMNI_SBT_ADDRESS,
      abi: ALUMNI_SBT_ABI,
      functionName: 'mint',
      args: [alumnusAddress],
    });
  };

  return {
    mint,
    hash,
    isPending,
    isConfirming,
    isConfirmed,
    error,
  };
}

export function useBurnSBT() {
  const { writeContract, hash, isPending, isConfirming, isConfirmed, error } = useAlumniSBT();

  const burn = (tokenId: bigint) => {
    if (!ALUMNI_SBT_ADDRESS) {
      throw new Error('AlumniSBT address not configured');
    }

    writeContract({
      address: ALUMNI_SBT_ADDRESS,
      abi: ALUMNI_SBT_ABI,
      functionName: 'burn',
      args: [tokenId],
    });
  };

  return {
    burn,
    hash,
    isPending,
    isConfirming,
    isConfirmed,
    error,
  };
}

export function useGetSBTBalance(ownerAddress: `0x${string}` | undefined) {
  return useReadContract({
    address: ALUMNI_SBT_ADDRESS,
    abi: ALUMNI_SBT_ABI,
    functionName: 'balanceOf',
    args: ownerAddress ? [ownerAddress] : undefined,
    query: {
      enabled: !!ownerAddress && !!ALUMNI_SBT_ADDRESS,
    },
  });
}

export function useGetTokenOwner(tokenId: bigint | undefined) {
  return useReadContract({
    address: ALUMNI_SBT_ADDRESS,
    abi: ALUMNI_SBT_ABI,
    functionName: 'ownerOf',
    args: tokenId !== undefined ? [tokenId] : undefined,
    query: {
      enabled: tokenId !== undefined && !!ALUMNI_SBT_ADDRESS,
    },
  });
}

export function useGetTokenURI(tokenId: bigint | undefined) {
  return useReadContract({
    address: ALUMNI_SBT_ADDRESS,
    abi: ALUMNI_SBT_ABI,
    functionName: 'tokenURI',
    args: tokenId !== undefined ? [tokenId] : undefined,
    query: {
      enabled: tokenId !== undefined && !!ALUMNI_SBT_ADDRESS,
    },
  });
}

export function useHasMinted(address: `0x${string}` | undefined) {
  return useReadContract({
    address: ALUMNI_SBT_ADDRESS,
    abi: ALUMNI_SBT_ABI,
    functionName: 'hasMinted',
    args: address ? [address] : undefined,
    query: {
      enabled: !!address && !!ALUMNI_SBT_ADDRESS,
    },
  });
}

export function useGetNextTokenId() {
  return useReadContract({
    address: ALUMNI_SBT_ADDRESS,
    abi: ALUMNI_SBT_ABI,
    functionName: 'nextId',
    query: {
      enabled: !!ALUMNI_SBT_ADDRESS,
    },
  });
}

export function useGetSBTName() {
  return useReadContract({
    address: ALUMNI_SBT_ADDRESS,
    abi: ALUMNI_SBT_ABI,
    functionName: 'name',
    query: {
      enabled: !!ALUMNI_SBT_ADDRESS,
    },
  });
}

export function useGetSBTSymbol() {
  return useReadContract({
    address: ALUMNI_SBT_ADDRESS,
    abi: ALUMNI_SBT_ABI,
    functionName: 'symbol',
    query: {
      enabled: !!ALUMNI_SBT_ADDRESS,
    },
  });
}
