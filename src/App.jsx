import { useState } from 'react'
import connectWallet from './wallet'
import verifySignature from './verifySignature';
import { ethers } from "ethers";
import signMessage from './signMessage';



function App() {
  const [account,setAccount] = useState(null);
  const [isverified,setIsverified] = useState(false);

  return (
    <>
      {(account === null)?
      <button onClick = { async () => {
        setAccount(await connectWallet())
      }}> Connect </button>:<div> wallet: {account} </div>} {/* in order to use ternary operator in jsx we must wrap it inside {} */}

      <button onClick = {async () => {
        const provider = new ethers.BrowserProvider(window.ethereum)
        const signer = await provider.getSigner()
        const signature = await signMessage(signer,"Sign this message to authenticate with MyDApp")
        const result = verifySignature(account, "Sign this message to authenticate with MyDApp", signature)
        setIsverified(result)
        if(result === true)
          {
            alert("wallet is authenticated")
          }else {
            alert("Incorrect wallet")
          }
      }}> Sign Message </button>
    </>
  )
}

export default App
