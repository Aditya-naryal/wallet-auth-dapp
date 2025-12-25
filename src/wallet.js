async function connectWallet() {
    if(window.ethereum){
        try{
            const accounts = await window.ethereum.request({
            method: "eth_requestAccounts"});
            return accounts[0];
        }
        catch(error){
            return null;
        }
    }
    return null;
}

export default connectWallet
