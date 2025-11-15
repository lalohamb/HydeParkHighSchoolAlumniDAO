import AlumniDAOAbi from '../../contracts/abis/AlumniDAO.json';
import AlumniSBTAbi from '../../contracts/abis/AlumniSBT.json';
import TreasuryMultiSigAbi from '../../contracts/abis/TreasuryMultiSig.json';

export const ALUMNI_DAO_ADDRESS = import.meta.env.VITE_ALUMNI_DAO_ADDRESS as `0x${string}` | undefined;
export const ALUMNI_SBT_ADDRESS = import.meta.env.VITE_ALUMNI_SBT_ADDRESS as `0x${string}` | undefined;
export const TREASURY_MULTISIG_ADDRESS = import.meta.env.VITE_TREASURY_MULTISIG_ADDRESS as `0x${string}` | undefined;

export const ALUMNI_DAO_ABI = AlumniDAOAbi;
export const ALUMNI_SBT_ABI = AlumniSBTAbi;
export const TREASURY_MULTISIG_ABI = TreasuryMultiSigAbi;

export enum VoteType {
  No = 0,
  Yes = 1,
  Abstain = 2,
}

export enum Tier {
  None = 0,
  Bronze = 1,
  Silver = 2,
  Gold = 3,
}
