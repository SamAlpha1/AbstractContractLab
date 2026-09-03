// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

contract MessageStore {
    string private message;
    address public immutable owner;

    event MessageUpdated(string previousMessage, string newMessage);

    constructor(string memory initialMessage) {
        owner = msg.sender;
        message = initialMessage;
    }

    function setMessage(string calldata nextMessage) external {
        require(msg.sender == owner, "only owner");
        string memory previous = message;
        message = nextMessage;
        emit MessageUpdated(previous, nextMessage);
    }

    function getMessage() external view returns (string memory) {
        return message;
    }
}
