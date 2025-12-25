async function signMessage(signer, message) {
    if (!signer || message === null || message === ""){
        return null;
    }
    try{
        const signature = await signer.signMessage(message);
        return signature;
    }
    catch {
        return null;
    }    
}

export default signMessage
