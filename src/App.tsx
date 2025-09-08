import "./App.css";
import { useWeb3AuthConnect, useWeb3AuthDisconnect, useWeb3AuthUser} from "@web3auth/modal/react";
import { WALLET_CONNECTORS } from "@web3auth/modal";
import { useSolanaWallet } from "@web3auth/modal/react/solana";
import { SignTransaction } from "./components/signTransaction";
import { Balance } from "./components/getBalance";
import { SendVersionedTransaction } from "./components/sendVersionedTransaction";
import { SignMessage } from "./components/signMessage";
import { SwitchChain } from "./components/switchNetwork";
import { Dashboard } from "./components/Dashboard";
import { AIChat } from "./components/chat";
function App() {
  const { connect, isConnected, connectorName, loading: connectLoading, error: connectError } = useWeb3AuthConnect();
  const { disconnect, loading: disconnectLoading, error: disconnectError } = useWeb3AuthDisconnect();
  const { userInfo } = useWeb3AuthUser();
  const { accounts } = useSolanaWallet();

  function uiConsole(...args: any[]): void {
    const el = document.querySelector("#console>p");
    if (el) {
      el.innerHTML = JSON.stringify(args || {}, null, 2);
      console.log(...args);
    }
  }

  const loggedInView = (
    <div>
      <div className="header-bar">
        <div className="header-info">
          <h2>Connected to {connectorName}</h2>
          <div className="wallet-address">{accounts?.[0]}</div>
        </div>
        <div className="header-actions">
          <button onClick={() => uiConsole(userInfo)} className="header-btn">
            User Info
          </button>
          <button onClick={() => disconnect()} className="header-btn logout">
            Log Out
          </button>
          {disconnectLoading && <div className="loading">Disconnecting...</div>}
          {disconnectError && <div className="error">{disconnectError.message}</div>}
        </div>
      </div>
      <AIChat />
    </div>
  );

  const unloggedInView = (
    <div className="landing-page">
      <nav className="navbar">
        <div className="nav-brand">
          <div className="logo">
            <div className="logo-icon">
              <div className="server-icon"></div>
            </div>
            <span className="logo-text">Primer</span>
          </div>
        </div>
        <div className="nav-actions">
          <button onClick={() => connect()} className="launch-app-btn" disabled={connectLoading}>
            {connectLoading ? 'Connecting...' : 'Launch App'}
          </button>
          {connectError && <div className="error">{connectError.message}</div>}
        </div>
      </nav>

      <main className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-line">Automate your</span>
            <span className="hero-line gradient-text">onchain activities</span>
            <span className="hero-line">on Solana</span>
          </h1>
          <p className="hero-description">
            Transform complex blockchain operations into simple conversations. 
            Deploy smart contracts, manage DeFi positions, execute trades, and orchestrate 
            multi-step workflows using natural language commands.
          </p>
          <p className="hero-subtitle">
            Live on Solana
          </p>
          <div className="hero-actions">
            <button onClick={() => connect()} className="launch-app-btn primary" disabled={connectLoading}>
              {connectLoading ? 'Connecting...' : 'Start Automating'}
            </button>
            <button className="support-chat-btn">
              <span className="chat-icon">💬</span>
              Support Chat
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="globe-container">
            <div className="globe">
              <div className="globe-grid"></div>
              <div className="orbit-ring ring-1"></div>
              <div className="orbit-ring ring-2"></div>
              <div className="orbit-ring ring-3"></div>
              <div className="data-points">
                <div className="data-point point-1"></div>
                <div className="data-point point-2"></div>
                <div className="data-point point-3"></div>
                <div className="data-point point-4"></div>
                <div className="data-point point-5"></div>
                <div className="data-point point-6"></div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <section className="features-section">
        <div className="features-container">
          <h2 className="features-title">Powerful Automation Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3 className="feature-title">Natural Language Commands</h3>
              <p className="feature-description">
                Execute complex blockchain operations using simple, conversational commands. 
                No coding required.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3 className="feature-title">Instant Execution</h3>
              <p className="feature-description">
                Deploy contracts, execute trades, and manage positions in seconds. 
                Lightning-fast Solana transactions.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔗</div>
              <h3 className="feature-title">Multi-Step Workflows</h3>
              <p className="feature-description">
                Orchestrate complex sequences of operations with a single command. 
                Chain multiple actions seamlessly.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3 className="feature-title">Secure & Reliable</h3>
              <p className="feature-description">
                Built on Web3Auth for secure wallet management. 
                All transactions are transparent and verifiable.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3 className="feature-title">DeFi Automation</h3>
              <p className="feature-description">
                Automate yield farming, liquidity provision, and portfolio management 
                with intelligent strategies.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3 className="feature-title">Smart Contract Deployment</h3>
              <p className="feature-description">
                Deploy and manage smart contracts without writing a single line of code. 
                AI handles the complexity.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-number">10K+</div>
            <div className="stat-label">Operations Automated</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">500+</div>
            <div className="stat-label">Active Users</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">$2.5M+</div>
            <div className="stat-label">Volume Processed</div>
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <div className="app">
      {isConnected ? <Dashboard /> : unloggedInView}
    </div>
  );
}

export default App;
