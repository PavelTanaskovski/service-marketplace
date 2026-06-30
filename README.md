# Decentralized Service Marketplace

## Project Description

Decentralized Service Marketplace is a Web3 decentralized application (dApp) that allows users to create, manage and purchase digital services using Ethereum. The backend logic is implemented with a Solidity smart contract, while the frontend is built with React and communicates with the blockchain through MetaMask using ethers.js.

The project demonstrates the core concepts of Web3 development, including smart contracts, decentralized applications, wallet integration, blockchain transactions and local blockchain deployment using Hardhat.

---

# Technologies

- Solidity
- Hardhat
- TypeScript
- React
- Vite
- ethers.js
- MetaMask
- Ethereum Local Blockchain

---

# Features

### Smart Contract

- Create a new service
- Update service information and price
- Remove a service
- Purchase a service
- Store service data on the blockchain
- Validate transactions
- Access control for service owners
- Event emission

### Frontend

- Connect MetaMask wallet
- Display all services
- Create new services
- Update owned services
- Remove owned services
- Purchase services
- Refresh blockchain data

---

# Security

The smart contract includes several security mechanisms:

- Only the service owner can update a service.
- Only the service owner can remove a service.
- A seller cannot purchase their own service.
- Services cannot be purchased twice.
- Transactions require the exact payment amount.
- Invalid service IDs are rejected.
- Sold services become inactive.
- Input validation is implemented using require statements.

---

# Project Structure

```
service-marketplace/
│
├── contracts/
│   └── ServiceMarketplace.sol
│
├── scripts/
│   └── deploy.ts
│
├── test/
│   └── ServiceMarketplace.test.ts
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── App.jsx
│
├── hardhat.config.ts
├── package.json
└── README.md
```

---

# Installation

Clone the repository:

```bash
git clone <repository-url>
cd service-marketplace
```

Install backend dependencies:

```bash
npm install
```

Install frontend dependencies:

```bash
cd frontend
npm install
cd ..
```

---

# Running the Project

## 1. Start Local Blockchain

```bash
npx hardhat node
```

This starts a local Ethereum blockchain.

---

## 2. Deploy the Smart Contract

Open another terminal:

```bash
npx hardhat run scripts/deploy.ts --network localhost
```

Copy the deployed contract address and paste it into:

```
frontend/src/App.jsx
```

```javascript
const CONTRACT_ADDRESS = "YOUR_DEPLOYED_CONTRACT_ADDRESS";
```

---

## 3. Run the Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Open the application:

```
http://localhost:5173
```

Connect MetaMask using the Hardhat Localhost network.

---

# Demo Workflow

1. Connect MetaMask wallet.
2. Create a new service.
3. Refresh the service list.
4. Update the service price.
5. Remove a service.
6. Purchase a service using another account.

---

# Smart Contract Functions

| Function | Description |
|----------|-------------|
| createService() | Creates a new service |
| updateService() | Updates an existing service |
| removeService() | Removes a service |
| buyService() | Purchases a service |
| getService() | Returns service information |
| getAllServices() | Returns all available services |

---

# Testing

The project includes smart contract tests for:

- Service creation
- Service update
- Service removal

Tests can be executed using:

```bash
npx hardhat test
```

---

# Wallet

MetaMask is used for:

- Wallet authentication
- Transaction signing
- Sending ETH
- Connecting to the blockchain

---

# Architecture

```
React Frontend
        │
        │ ethers.js
        ▼
     MetaMask
        │
        ▼
Hardhat Local Blockchain
        │
        ▼
ServiceMarketplace Smart Contract
```

---

# Author

Pavel Tanaskovski

---

# License

This project was developed for educational purposes as part of the Web 3.0 course.