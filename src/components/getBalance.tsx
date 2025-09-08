import { useSolanaWallet } from "@web3auth/modal/react/solana";
import {
  LAMPORTS_PER_SOL,
  PublicKey,
  Connection,
} from "@solana/web3.js";
import { useEffect, useState } from "react";

export function Balance() {
  const { accounts, connection } = useSolanaWallet();
  const [balance, setBalance] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBalance = async () => {
    if (accounts && accounts.length > 0) {
      try {
        setIsLoading(true);
        setError(null);
        
        console.log("=== BALANCE DEBUG INFO ===");
        console.log("Accounts:", accounts);
        console.log("Account[0]:", accounts[0]);
        
        // Create a direct connection to Solana devnet
        const devnetConnection = new Connection("https://api.devnet.solana.com", "confirmed");
        const publicKey = new PublicKey(accounts[0]);
        
        console.log("PublicKey created:", publicKey.toString());
        console.log("Using devnet connection:", devnetConnection.rpcEndpoint);
        
        // Test connection first
        const version = await devnetConnection.getVersion();
        console.log("Solana version:", version);
        
        const balance = await devnetConnection.getBalance(publicKey);
        console.log("Balance fetched:", balance, "lamports");
        console.log("Balance in SOL:", balance / LAMPORTS_PER_SOL);
        
        // Also try to get account info
        const accountInfo = await devnetConnection.getAccountInfo(publicKey);
        console.log("Account info:", accountInfo);
        
        setBalance(balance);
        console.log("=== END DEBUG INFO ===");
      } catch (err) {
        console.error("Error fetching balance:", err);
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setIsLoading(false);
      }
    } else {
      console.log("No accounts available");
    }
  };

  useEffect(() => {
    fetchBalance();
  }, [connection, accounts]);

  return (
    <div>
      <h2>Balance</h2>
      <div>
        {balance !== null ? `${balance / LAMPORTS_PER_SOL} SOL` : "No balance data"} 
      </div>
      {isLoading && <span className="loading">Loading...</span>}
      {error && <span className="error">Error: {error}</span>}
      <button onClick={fetchBalance} type="submit" className="card">
          Fetch Balance
      </button>
      
      {/* Debug info */}
      {accounts && accounts.length > 0 && (
        <div style={{ marginTop: '1rem', fontSize: '0.8rem', color: '#666' }}>
          <div>Wallet: {accounts[0]}</div>
          <div>Network: Solana Devnet</div>
          <div>Check your balance on: <a href={`https://explorer.solana.com/address/${accounts[0]}?cluster=devnet`} target="_blank" rel="noopener noreferrer">Solana Explorer</a></div>
        </div>
      )}
    </div>
  )
}