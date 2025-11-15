import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { ALUMNI_DAO_ADDRESS, ALUMNI_DAO_ABI, VoteType } from '../lib/contracts';

export function useAlumniDAO() {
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

export function useCreateProposal() {
  const { writeContract, hash, isPending, isConfirming, isConfirmed, error } = useAlumniDAO();

  const createProposal = (uri: string) => {
    if (!ALUMNI_DAO_ADDRESS) {
      throw new Error('AlumniDAO address not configured');
    }

    writeContract({
      address: ALUMNI_DAO_ADDRESS,
      abi: ALUMNI_DAO_ABI,
      functionName: 'createProposal',
      args: [uri],
    });
  };

  return {
    createProposal,
    hash,
    isPending,
    isConfirming,
    isConfirmed,
    error,
  };
}

export function useVoteOnProposal() {
  const { writeContract, hash, isPending, isConfirming, isConfirmed, error } = useAlumniDAO();

  const vote = (proposalId: bigint, voteType: VoteType) => {
    if (!ALUMNI_DAO_ADDRESS) {
      throw new Error('AlumniDAO address not configured');
    }

    writeContract({
      address: ALUMNI_DAO_ADDRESS,
      abi: ALUMNI_DAO_ABI,
      functionName: 'vote',
      args: [proposalId, voteType],
    });
  };

  return {
    vote,
    hash,
    isPending,
    isConfirming,
    isConfirmed,
    error,
  };
}

export function useExecuteProposal() {
  const { writeContract, hash, isPending, isConfirming, isConfirmed, error } = useAlumniDAO();

  const execute = (proposalId: bigint) => {
    if (!ALUMNI_DAO_ADDRESS) {
      throw new Error('AlumniDAO address not configured');
    }

    writeContract({
      address: ALUMNI_DAO_ADDRESS,
      abi: ALUMNI_DAO_ABI,
      functionName: 'execute',
      args: [proposalId],
    });
  };

  return {
    execute,
    hash,
    isPending,
    isConfirming,
    isConfirmed,
    error,
  };
}

export function useGetProposal(proposalId: bigint | undefined) {
  return useReadContract({
    address: ALUMNI_DAO_ADDRESS,
    abi: ALUMNI_DAO_ABI,
    functionName: 'proposals',
    args: proposalId !== undefined ? [proposalId] : undefined,
    query: {
      enabled: proposalId !== undefined && !!ALUMNI_DAO_ADDRESS,
    },
  });
}

export function useGetNextProposalId() {
  return useReadContract({
    address: ALUMNI_DAO_ADDRESS,
    abi: ALUMNI_DAO_ABI,
    functionName: 'nextProposalId',
    query: {
      enabled: !!ALUMNI_DAO_ADDRESS,
    },
  });
}

export function useGetVotingWeight(voterAddress: `0x${string}` | undefined) {
  return useReadContract({
    address: ALUMNI_DAO_ADDRESS,
    abi: ALUMNI_DAO_ABI,
    functionName: 'getWeight',
    args: voterAddress ? [voterAddress] : undefined,
    query: {
      enabled: !!voterAddress && !!ALUMNI_DAO_ADDRESS,
    },
  });
}

export function useGetVoteRecord(proposalId: bigint | undefined, voterAddress: `0x${string}` | undefined) {
  return useReadContract({
    address: ALUMNI_DAO_ADDRESS,
    abi: ALUMNI_DAO_ABI,
    functionName: 'voteRecord',
    args: proposalId !== undefined && voterAddress ? [proposalId, voterAddress] : undefined,
    query: {
      enabled: proposalId !== undefined && !!voterAddress && !!ALUMNI_DAO_ADDRESS,
    },
  });
}

export function useGetConstants() {
  const { data: quorum } = useReadContract({
    address: ALUMNI_DAO_ADDRESS,
    abi: ALUMNI_DAO_ABI,
    functionName: 'QUORUM',
    query: {
      enabled: !!ALUMNI_DAO_ADDRESS,
    },
  });

  const { data: threshold } = useReadContract({
    address: ALUMNI_DAO_ADDRESS,
    abi: ALUMNI_DAO_ABI,
    functionName: 'THRESHOLD',
    query: {
      enabled: !!ALUMNI_DAO_ADDRESS,
    },
  });

  const { data: votingDuration } = useReadContract({
    address: ALUMNI_DAO_ADDRESS,
    abi: ALUMNI_DAO_ABI,
    functionName: 'VOTING_DURATION',
    query: {
      enabled: !!ALUMNI_DAO_ADDRESS,
    },
  });

  return {
    quorum,
    threshold,
    votingDuration,
  };
}
