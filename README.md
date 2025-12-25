🔐 Wallet Authentication DApp (Web3)

A beginner-to-intermediate Web3 wallet authentication dApp built using React and ethers.js v6, demonstrating how to authenticate users by signing and verifying messages using MetaMask.

This project follows real-world Web3 authentication patterns used in production dApps.

🚀 Features

Connect MetaMask wallet

Request user signature

Verify signed message

Recover wallet address from signature

Authenticate wallet ownership without passwords

Built using ethers.js v6 (latest)

🛠 Tech Stack

Frontend: React (Vite)

Web3 Library: ethers.js v6

Wallet: MetaMask

Language: JavaScript

Auth Method: Message signing & signature verification

🧠 How Wallet Authentication Works

User connects their wallet

DApp asks the user to sign a message

Wallet signs the message using the private key

App recovers the address from the signature

If recovered address === connected wallet address → authenticated

✔ No passwords
✔ No private keys exposed
✔ Fully decentralized authentication

📂 Project Structure
src/
│
├── App.jsx               # Main UI & logic
├── wallet.js             # Wallet connection logic
├── signMessage.js        # Message signing logic
├── verifySignature.js    # Signature verification logic
├── main.jsx              # React entry point

▶️ Run Locally
git clone https://github.com/your-username/wallet-auth-dapp.git
cd wallet-auth-dapp
npm install
npm run dev


Open:

http://localhost:5173

⚠️ Requirements

MetaMask installed in browser

Node.js v18+

npm

🎯 Learning Outcomes

Understanding injected providers (window.ethereum)

Using ethers.js v6 correctly

Handling signer vs provider

Message-based authentication

React state management with async Web3 calls

Debugging real-world Web3 issues

📌 Future Improvements

Nonce-based authentication

Backend verification (Node + Express)

JWT session handling

UI-based auth state (no alerts)

Network detection & switching

🧑‍💻 Author

Built with ❤️ while learning Web3 fundamentals.