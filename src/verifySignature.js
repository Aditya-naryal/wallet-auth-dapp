import { ethers } from "ethers";

function verifySignature(walletAddress,message ,signature) {
    try {
        const recoverAddress = ethers.verifyMessage(message, signature);
        if (recoverAddress.toLowerCase() === walletAddress.toLowerCase()){
            return true;
        }
        return false;
    }
    catch {
        return false;
    }   
}

export default verifySignature