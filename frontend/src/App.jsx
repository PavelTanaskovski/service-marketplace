import { useEffect, useState } from "react";
import { ethers } from "ethers";
import "./App.css";

const CONTRACT_ADDRESS = "0x5fbdb2315678afecb367f032d93f642f64180aa3";

const ABI = [
  "function createService(string title,string description,uint256 price)",
  "function updateService(uint256 id,string title,string description,uint256 price)",
  "function removeService(uint256 id)",
  "function buyService(uint256 id) payable",
  "function getAllServices() view returns (tuple(uint256 id,address seller,string title,string description,uint256 price,bool active,bool sold,address buyer)[])",
];

function App() {
  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);
  const [services, setServices] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [updatePrices, setUpdatePrices] = useState({});

  async function connectWallet() {
    if (!window.ethereum) {
      alert("Install MetaMask first");
      return;
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    const accounts = await provider.send("eth_requestAccounts", []);
    const signer = await provider.getSigner();

    setAccount(accounts[0]);

    const marketplace = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
    setContract(marketplace);
  }

  async function loadServices() {
    if (!contract) return;

    try {
      const data = await contract.getAllServices();
      setServices(Array.from(data));
    } catch (error) {
      console.error("LOAD SERVICES ERROR:", error);
      alert("Error loading services. Check console.");
    }
  }

  async function createService() {
    if (!contract) return alert("Connect wallet first");
    if (!title || !description || !price) return alert("Fill all fields");

    const tx = await contract.createService(
      title,
      description,
      ethers.parseEther(price)
    );

    await tx.wait();

    setTitle("");
    setDescription("");
    setPrice("");

    await loadServices();
  }

  async function buyService(id, servicePrice) {
    if (!contract) return alert("Connect wallet first");

    const tx = await contract.buyService(id, {
      value: servicePrice,
    });

    await tx.wait();
    await loadServices();
  }

  async function removeService(id) {
    if (!contract) return alert("Connect wallet first");

    const tx = await contract.removeService(id);
    await tx.wait();
    await loadServices();
  }

  async function updateServicePrice(service) {
    if (!contract) return alert("Connect wallet first");

    const newPrice = updatePrices[service.id.toString()];
    if (!newPrice) return alert("Enter new price");

    const tx = await contract.updateService(
      service.id,
      service.title,
      service.description,
      ethers.parseEther(newPrice)
    );

    await tx.wait();

    setUpdatePrices({
      ...updatePrices,
      [service.id.toString()]: "",
    });

    await loadServices();
  }

  useEffect(() => {
    if (contract) loadServices();
  }, [contract]);

  return (
    <div className="container">
      <h1>Decentralized Service Marketplace</h1>

      <button onClick={connectWallet}>
        {account
          ? "Connected: " + account.slice(0, 6) + "..." + account.slice(-4)
          : "Connect Wallet"}
      </button>

      <div className="card">
        <h2>Create Service</h2>

        <input
          placeholder="Service title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Service description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          placeholder="Price in ETH"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button onClick={createService}>Create Service</button>
      </div>

      <div className="card">
        <h2>Services</h2>

        <button onClick={loadServices}>Refresh Services</button>

        {services.length === 0 && <p>No services yet.</p>}

        {services.map((service) => {
          const isSeller =
            account &&
            service.seller.toLowerCase() === account.toLowerCase();

          return (
            <div className="service" key={service.id.toString()}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <p>
                <b>Price:</b> {ethers.formatEther(service.price)} ETH
              </p>

              <p>
                <b>Seller:</b> {service.seller}
              </p>

              <p>
                <b>Status:</b>{" "}
                {service.sold
                  ? "Sold"
                  : service.active
                  ? "Active"
                  : "Inactive"}
              </p>

              {service.buyer !== ethers.ZeroAddress && (
                <p>
                  <b>Buyer:</b> {service.buyer}
                </p>
              )}

              {service.active && !service.sold && !isSeller && (
                <button onClick={() => buyService(service.id, service.price)}>
                  Buy Service
                </button>
              )}

              {service.active && !service.sold && isSeller && (
                <div className="seller-actions">
                  <input
                    placeholder="New price in ETH"
                    value={updatePrices[service.id.toString()] || ""}
                    onChange={(e) =>
                      setUpdatePrices({
                        ...updatePrices,
                        [service.id.toString()]: e.target.value,
                      })
                    }
                  />

                  <button onClick={() => updateServicePrice(service)}>
                    Update Price
                  </button>

                  <button
                    className="danger"
                    onClick={() => removeService(service.id)}
                  >
                    Remove Service
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;