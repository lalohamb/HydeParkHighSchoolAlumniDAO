// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

/**
 * @title TreasuryMultiSig
 * @dev 3-of-7 multisig wallet for Hyde Park Alumni DAO.
 */
contract TreasuryMultiSig {
    address[] public signers;
    uint256 public constant REQUIRED = 3;

    struct Tx {
        address to;
        uint256 value;
        bytes data;
        bool executed;
        uint256 approvals;
    }

    mapping(uint256 => mapping(address => bool)) public approved;
    Tx[] public transactions;

    modifier onlySigner() {
        require(isSigner(msg.sender), "Not a signer");
        _;
    }

    constructor(address[] memory _signers) {
        require(_signers.length == 7, "Must be 7 signers");
        signers = _signers;
    }

    function isSigner(address a) public view returns (bool) {
        for (uint i; i < signers.length; i++) {
            if (signers[i] == a) return true;
        }
        return false;
    }

    function submit(address to, uint256 value, bytes calldata data) 
        external 
        onlySigner 
        returns (uint256)
    {
        transactions.push(Tx({
            to: to,
            value: value,
            data: data,
            executed: false,
            approvals: 0
        }));
        return transactions.length - 1;
    }

    function approveTx(uint256 txId) external onlySigner {
        Tx storage t = transactions[txId];
        require(!t.executed, "Already executed");
        require(!approved[txId][msg.sender], "Already approved");

        approved[txId][msg.sender] = true;
        t.approvals++;

        if (t.approvals >= REQUIRED) {
            _execute(txId);
        }
    }

    function _execute(uint256 txId) internal {
        Tx storage t = transactions[txId];
        require(!t.executed, "Executed");

        t.executed = true;

        (bool ok, ) = t.to.call{value: t.value}(t.data);
        require(ok, "Execution failed");
    }

    receive() external payable {}
}
