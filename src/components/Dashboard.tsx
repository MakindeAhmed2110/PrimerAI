import { useState } from "react";
import { useWeb3AuthDisconnect, useWeb3AuthUser } from "@web3auth/modal/react";
import { useSolanaWallet } from "@web3auth/modal/react/solana";
import { Balance } from "./getBalance";
import { AIChat } from "./chat";


export function Dashboard() {
  const { disconnect, loading: disconnectLoading, error: disconnectError } = useWeb3AuthDisconnect();
  const { userInfo } = useWeb3AuthUser();
  const { accounts, connection } = useSolanaWallet();
  const [activeSection, setActiveSection] = useState<'chat' | 'profile' | 'history'>('chat');

  const chatHistory = [
    { id: 1, date: "2024-01-15", message: "Created a cyberpunk NFT collection with 10 unique pieces" },
    { id: 2, date: "2024-01-14", message: "Generated an abstract art NFT with neon colors" },
    { id: 3, date: "2024-01-13", message: "Minted a futuristic robot character NFT" },
    { id: 4, date: "2024-01-12", message: "Created a space-themed NFT collection" },
    { id: 5, date: "2024-01-11", message: "Generated a fantasy creature NFT with magical effects" }
  ];

  return (
    <div className="dashboard">
      {/* Top Navigation */}
      <nav className="top-navbar">
        <div className="nav-brand">
          <div className="logo">
            <div className="logo-icon">
              <div className="server-icon"></div>
            </div>
            <span className="logo-text">Primer</span>
          </div>
        </div>
        <div className="nav-actions">
          <button onClick={() => disconnect()} className="logout-btn" disabled={disconnectLoading}>
            {disconnectLoading ? 'Disconnecting...' : 'Logout'}
          </button>
          {disconnectError && <div className="error">{disconnectError.message}</div>}
        </div>
      </nav>

      <div className="dashboard-layout">
        {/* Sidebar Navigation */}
        <aside className="sidebar">
          <div className="sidebar-content">
            <div className="sidebar-section">
              <h3 className="sidebar-title">Navigation</h3>
              <nav className="sidebar-nav">
                <button 
                  className={`nav-item ${activeSection === 'chat' ? 'active' : ''}`}
                  onClick={() => setActiveSection('chat')}
                >
                  <span className="nav-icon">🤖</span>
                  <span className="nav-text">Primer AI</span>
                </button>
                <button 
                  className={`nav-item ${activeSection === 'profile' ? 'active' : ''}`}
                  onClick={() => setActiveSection('profile')}
                >
                  <span className="nav-icon">👤</span>
                  <span className="nav-text">Profile</span>
                </button>
                <button 
                  className={`nav-item ${activeSection === 'history' ? 'active' : ''}`}
                  onClick={() => setActiveSection('history')}
                >
                  <span className="nav-icon">📜</span>
                  <span className="nav-text">History</span>
                </button>
              </nav>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="main-content">
          {activeSection === 'chat' && (
            <div className="chat-interface">
              <AIChat />
            </div>
          )}

          {activeSection === 'profile' && (
            <div className="profile-section">
              <div className="profile-header">
                <h2 className="profile-title">User Profile</h2>
                <p className="profile-subtitle">Your account and wallet information</p>
              </div>

              <div className="profile-content">
                <div className="profile-card">
                  <div className="card-header">
                    <h3>Wallet Information</h3>
                  </div>
                  <div className="card-content">
                    <div className="info-item">
                      <span className="info-label">Wallet Address</span>
                      <span className="info-value">{accounts?.[0]}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Network</span>
                      <span className="info-value">Solana Devnet</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Balance</span>
                      <span className="info-value">
                        <Balance />
                      </span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Account Type</span>
                      <span className="info-value">Web3Auth</span>
                    </div>
                  </div>
                </div>

                <div className="profile-card">
                  <div className="card-header">
                    <h3>Account Statistics</h3>
                  </div>
                  <div className="card-content">
                    <div className="stats-grid">
                      <div className="stat-item">
                        <span className="stat-number">12</span>
                        <span className="stat-label">NFTs Created</span>
                      </div>
                      <div className="stat-item">
                        <span className="stat-number">3</span>
                        <span className="stat-label">Collections</span>
                      </div>
                      <div className="stat-item">
                        <span className="stat-number">5.2</span>
                        <span className="stat-label">SOL Spent</span>
                      </div>
                      <div className="stat-item">
                        <span className="stat-number">28</span>
                        <span className="stat-label">Days Active</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'history' && (
            <div className="history-section">
              <div className="history-header">
                <h2 className="history-title">History</h2>
                <p className="history-subtitle">Your previous interactions with Primer AI</p>
              </div>

              <div className="history-content">
                <div className="history-list">
                  {chatHistory.map((chat) => (
                    <div key={chat.id} className="history-item">
                      <div className="history-date">
                        {new Date(chat.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                      <div className="history-message">
                        {chat.message}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
