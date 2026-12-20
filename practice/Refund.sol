// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

// Deliberately faulty training fixture. Internal units only.
// One fictional order. No real asset transfers.
contract Refund {
    uint256 public paid = 10;
    uint256 public returned;

    function refund(uint256 units) external {
        require(units > 0 && units <= paid, "bad amount");
        returned += units;
    }
}
