// Ждём, пока DOM полностью загрузится
window.addEventListener("DOMContentLoaded", () => {

    const contractAddress = "0xa0F548A39471F7EB676CDEcf76DB3AED96356B30";

    const contractABI = [
        {
            "inputs": [{"internalType": "uint8","name":"userChoice","type":"uint8"}],
            "name":"play",
            "outputs":[{"internalType":"string","name":"","type":"string"}],
            "stateMutability":"view",
            "type":"function"
        }
    ];

    let provider;
    let signer;
    let userAddress;
    let contract;

    const connectButton = document.getElementById("connectButton");

    // Подключаем контракт
    async function connectContract() {
        if (signer) {
            contract = new ethers.Contract(contractAddress, contractABI, signer);
            console.log("Contract connected!");
        }
    }

    // Функция игры
    window.play = async function(userChoice) {
        if (!contract) {
            alert("Connect wallet first!");
            return;
        }

        const resultText = document.getElementById("resultText");
        resultText.innerText = "Waiting for blockchain...";

        try {
            const result = await contract.play(userChoice);
            resultText.innerText = "Result: " + result;
            console.log("Result from contract:", result);
        } catch (error) {
            console.error(error);
            resultText.innerText = "Error calling contract.";
        }
    }

    // Подключаем кошелёк
    connectButton.addEventListener("click", async () => {
        if (window.ethereum) {
            try {
                await window.ethereum.request({ method: "eth_requestAccounts" });
                provider = new ethers.providers.Web3Provider(window.ethereum);
                signer = provider.getSigner();
                userAddress = await signer.getAddress();
                connectButton.innerText = "Connected: " + userAddress.slice(0,6) + "..." + userAddress.slice(-4);
                connectButton.disabled = true;

                console.log("Wallet connected:", userAddress);
                await connectContract();
            } catch (error) {
                console.error("User rejected connection:", error);
            }
        } else {
            alert("Please install MetaMask!");
        }
    });

});
