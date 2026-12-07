import { useState } from "react";
import "./App.css";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ["http", "localhost:8080"].join("://");

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [username, setUsername] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  const [isSignup, setIsSignup] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [userId, setUserId] = useState(null);
  const [balance, setBalance] = useState(0);

  const [message, setMessage] = useState("");

  const [showSendMoney, setShowSendMoney] = useState(false);
  const [receiverId, setReceiverId] = useState("");
  const [sendAmount, setSendAmount] = useState("");

  const [showHistory, setShowHistory] = useState(false);
  const [transactions, setTransactions] = useState([]);

  // ADD MONEY MODAL
  const [showAddMoney, setShowAddMoney] = useState(false);
  const [addAmount, setAddAmount] = useState("");
  const [addingMoney, setAddingMoney] = useState(false);
  const [addMoneyMessage, setAddMoneyMessage] = useState("");
  const [addMoneySuccess, setAddMoneySuccess] = useState(false);

  async function getWallet(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/wallet/${id}`);
      if (response.ok) {
        const walletBalance = await response.json();
        setBalance(walletBalance);
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function handleLogin(event) {
    event.preventDefault();

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const result = await response.text();

      if (response.ok) {
        const id = Number(result);
        setUserId(id);
        await getWallet(id);
        setIsLoggedIn(true);
        setMessage("");
      } else {
        setMessage(result);
      }
    } catch (error) {
      console.error(error);
      setMessage("Cannot connect to backend");
    }
  }

  async function handleSignup(event) {
    event.preventDefault();

    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          email: signupEmail,
          password: signupPassword
        })
      });

      const result = await response.text();
      setMessage(result);

      if (response.ok) {
        setUsername("");
        setSignupEmail("");
        setSignupPassword("");
      }
    } catch (error) {
      console.error(error);
      setMessage("Cannot connect to backend");
    }
  }

  function openAddMoneyModal() {
    setAddAmount("");
    setAddMoneyMessage("");
    setAddMoneySuccess(false);
    setShowAddMoney(true);
  }

  function closeAddMoneyModal() {
    if (!addingMoney) {
      setShowAddMoney(false);
      setAddAmount("");
      setAddMoneyMessage("");
      setAddMoneySuccess(false);
    }
  }

  async function handleAddMoney(event) {
    event.preventDefault();

    const numericAmount = Number(addAmount);

    if (isNaN(numericAmount) || numericAmount <= 0) {
      setAddMoneySuccess(false);
      setAddMoneyMessage("Please enter a valid amount.");
      return;
    }

    if (numericAmount > 1000000) {
      setAddMoneySuccess(false);
      setAddMoneyMessage("Maximum amount is ₹10,00,000.");
      return;
    }

    setAddingMoney(true);
    setAddMoneyMessage("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/wallet/add/${userId}/${numericAmount}`,
        { method: "POST" }
      );

      const result = await response.text();

      if (response.ok) {
        const newBalance = Number(result);
        setBalance(newBalance);
        setAddMoneySuccess(true);
        setAddMoneyMessage(
          `₹${numericAmount.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })} has been added to your wallet.`
        );
        setAddAmount("");

        setTimeout(() => {
          setShowAddMoney(false);
          setAddMoneyMessage("");
          setAddMoneySuccess(false);
        }, 1200);
      } else {
        setAddMoneySuccess(false);
        setAddMoneyMessage("Failed to add money. Please try again.");
      }
    } catch (error) {
      console.error(error);
      setAddMoneySuccess(false);
      setAddMoneyMessage("Cannot connect to backend.");
    } finally {
      setAddingMoney(false);
    }
  }

  async function handleSendMoney(event) {
    event.preventDefault();

    const receiver = Number(receiverId);
    const amount = Number(sendAmount);

    if (isNaN(receiver) || receiver <= 0) {
      alert("Please enter a valid receiver ID");
      return;
    }

    if (isNaN(amount) || amount <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    if (receiver === userId) {
      alert("You cannot send money to yourself");
      return;
    }

    if (amount > balance) {
      alert("Insufficient wallet balance");
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/wallet/send/${userId}/${receiver}/${amount}`,
        { method: "POST" }
      );

      const result = await response.text();

      if (response.ok) {
        alert("Money sent successfully");
        await getWallet(userId);
        setReceiverId("");
        setSendAmount("");
        setShowSendMoney(false);
      } else {
        alert(result || "Money transfer failed");
      }
    } catch (error) {
      console.error(error);
      alert("Cannot connect to backend");
    }
  }

  async function handleTransactionHistory() {
    try {
      const response = await fetch(
        `${API_BASE_URL}/transaction/${userId}`
      );

      if (response.ok) {
        const data = await response.json();
        setTransactions(data);
        setShowHistory(true);
        setShowSendMoney(false);
      } else {
        alert("Failed to load transaction history");
      }
    } catch (error) {
      console.error(error);
      alert("Cannot connect to backend");
    }
  }

  function handleLogout() {
    setIsLoggedIn(false);
    setUserId(null);
    setBalance(0);
    setShowHistory(false);
    setShowSendMoney(false);
    setShowAddMoney(false);
  }

  if (isLoggedIn) {
    return (
      <div className="dashboard-page">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-icon">₿</div>
            <span>CryptoVault</span>
          </div>

          <nav className="sidebar-nav">
            <button className="nav-item active">
              <span>▣</span>
              Dashboard
            </button>

            <button className="nav-item" onClick={handleTransactionHistory}>
              <span>↔</span>
              Transactions
            </button>
          </nav>

          <div className="sidebar-bottom">
            <div className="user-mini">
              <div className="avatar">U</div>
              <div>
                <strong>User {userId}</strong>
                <small>Wallet Account</small>
              </div>
            </div>

            <button className="logout-button" onClick={handleLogout}>
              ↪ Logout
            </button>
          </div>
        </aside>

        <main className="main-content">
          <header className="topbar">
            <div>
              <h1>Dashboard</h1>
              <p>Manage your wallet and transactions</p>
            </div>

            <div className="status-badge">
              <span></span>
              Wallet Active
            </div>
          </header>

          <section className="balance-card">
            <div className="balance-content">
              <div>
                <p className="balance-label">TOTAL BALANCE</p>
                <h2>
                  ₹{" "}
                  {balance.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
                </h2>
                <p className="balance-subtitle">
                  Available wallet balance
                </p>
              </div>

              <div className="wallet-symbol">₿</div>
            </div>
          </section>

          {!showSendMoney && !showHistory && (
            <>
              <div className="section-title">
                <div>
                  <h2>Quick Actions</h2>
                  <p>Manage your wallet</p>
                </div>
              </div>

              <div className="action-grid">
                <button className="action-card" onClick={openAddMoneyModal}>
                  <div className="action-icon add-icon">+</div>
                  <div>
                    <h3>Add Money</h3>
                    <p>Add funds to your wallet</p>
                  </div>
                  <span className="arrow">→</span>
                </button>

                <button
                  className="action-card"
                  onClick={() => {
                    setShowSendMoney(true);
                    setShowHistory(false);
                  }}
                >
                  <div className="action-icon send-icon">↑</div>
                  <div>
                    <h3>Send Money</h3>
                    <p>Transfer funds securely</p>
                  </div>
                  <span className="arrow">→</span>
                </button>

                <button
                  className="action-card"
                  onClick={handleTransactionHistory}
                >
                  <div className="action-icon history-icon">↔</div>
                  <div>
                    <h3>Transactions</h3>
                    <p>View transaction history</p>
                  </div>
                  <span className="arrow">→</span>
                </button>
              </div>
            </>
          )}

          {showSendMoney && (
            <section className="panel">
              <div className="panel-header">
                <div>
                  <h2>Send Money</h2>
                  <p>Transfer funds to another wallet</p>
                </div>

                <button
                  className="close-button"
                  onClick={() => setShowSendMoney(false)}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSendMoney}>
                <div className="input-group">
                  <label>Receiver User ID</label>
                  <input
                    type="number"
                    value={receiverId}
                    onChange={(event) => setReceiverId(event.target.value)}
                    placeholder="Enter receiver ID"
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Amount</label>
                  <div className="amount-input">
                    <span>₹</span>
                    <input
                      type="number"
                      step="0.01"
                      value={sendAmount}
                      onChange={(event) => setSendAmount(event.target.value)}
                      placeholder="0.00"
                      required
                    />
                  </div>
                </div>

                <div className="available-balance">
                  Available balance: ₹ {balance.toFixed(2)}
                </div>

                <button className="submit-button" type="submit">
                  Send Money
                </button>
              </form>
            </section>
          )}

          {showHistory && (
            <section className="panel">
              <div className="panel-header">
                <div>
                  <h2>Transaction History</h2>
                  <p>Your recent wallet activity</p>
                </div>

                <button
                  className="close-button"
                  onClick={() => setShowHistory(false)}
                >
                  ×
                </button>
              </div>

              {transactions.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">↔</div>
                  <h3>No transactions yet</h3>
                  <p>Your wallet activity will appear here.</p>
                </div>
              ) : (
                <div className="transactions-list">
                  {transactions.map((transaction) => {
                    const isSent =
                      transaction.type === "SEND" &&
                      transaction.senderId === userId;

                    return (
                      <div key={transaction.id} className="transaction-row">
                        <div
                          className={
                            isSent
                              ? "transaction-icon sent"
                              : "transaction-icon received"
                          }
                        >
                          {isSent ? "↑" : "↓"}
                        </div>

                        <div className="transaction-info">
                          <strong>
                            {transaction.type === "ADD"
                              ? "Money Added"
                              : isSent
                              ? "Money Sent"
                              : "Money Received"}
                          </strong>

                          <span>
                            {transaction.type === "ADD"
                              ? "Added to your wallet"
                              : isSent
                              ? `Sent to User ${transaction.receiverId}`
                              : `Received from User ${transaction.senderId}`}
                          </span>
                        </div>

                        <div className="transaction-right">
                          <strong
                            className={
                              isSent
                                ? "amount-negative"
                                : "amount-positive"
                            }
                          >
                            {isSent ? "-" : "+"}₹
                            {transaction.amount.toFixed(2)}
                          </strong>

                          <span>
                            {new Date(
                              transaction.timestamp
                            ).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}
        </main>

        {showAddMoney && (
          <div className="modal-overlay" onClick={closeAddMoneyModal}>
            <div
              className="add-money-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="modal-top">
                <div className="modal-money-icon">₹</div>

                <button
                  className="modal-close"
                  onClick={closeAddMoneyModal}
                  disabled={addingMoney}
                >
                  ×
                </button>
              </div>

              <div className="modal-heading">
                <h2>Add Money</h2>
                <p>Add funds securely to your CryptoVault wallet.</p>
              </div>

              <div className="modal-balance">
                <span>Current balance</span>
                <strong>
                  ₹{" "}
                  {balance.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
                </strong>
              </div>

              <form onSubmit={handleAddMoney}>
                <label className="modal-label">Select amount</label>

                <div className="preset-grid">
                  {[500, 1000, 2000, 5000].map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      className={
                        Number(addAmount) === amount
                          ? "preset-button selected"
                          : "preset-button"
                      }
                      onClick={() => {
                        setAddAmount(String(amount));
                        setAddMoneyMessage("");
                        setAddMoneySuccess(false);
                      }}
                    >
                      ₹{amount.toLocaleString("en-IN")}
                    </button>
                  ))}
                </div>

                <label className="modal-label">Custom amount</label>

                <div className="modal-amount-input">
                  <span>₹</span>
                  <input
                    type="number"
                    min="1"
                    max="1000000"
                    step="0.01"
                    value={addAmount}
                    onChange={(event) => {
                      setAddAmount(event.target.value);
                      setAddMoneyMessage("");
                      setAddMoneySuccess(false);
                    }}
                    placeholder="Enter amount"
                    autoFocus
                  />
                </div>

                {addMoneyMessage && (
                  <div
                    className={
                      addMoneySuccess
                        ? "modal-message success"
                        : "modal-message error"
                    }
                  >
                    <span>{addMoneySuccess ? "✓" : "!"}</span>
                    {addMoneyMessage}
                  </div>
                )}

                <button
                  className="modal-add-button"
                  type="submit"
                  disabled={addingMoney}
                >
                  {addingMoney ? (
                    <>
                      <span className="spinner"></span>
                      Adding Money...
                    </>
                  ) : (
                    "Add Money"
                  )}
                </button>

                <p className="modal-security">
                  🔒 Your wallet balance is updated securely.
                </p>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-brand">
          <div className="brand-icon">₿</div>
          <span>CryptoVault</span>
        </div>

        <div className="auth-hero">
          <h1>
            Your money.
            <br />
            <span>Your control.</span>
          </h1>

          <p>
            A simple and secure digital wallet for managing your funds.
          </p>

          <div className="feature-list">
            <div>
              <span>✓</span>
              Secure password encryption
            </div>
            <div>
              <span>✓</span>
              Fast wallet transfers
            </div>
            <div>
              <span>✓</span>
              Complete transaction history
            </div>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          {isSignup ? (
            <>
              <div className="auth-heading">
                <h2>Create your account</h2>
                <p>Start managing your wallet today.</p>
              </div>

              <form onSubmit={handleSignup}>
                <div className="input-group">
                  <label>Username</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    placeholder="Enter username"
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={signupEmail}
                    onChange={(event) => setSignupEmail(event.target.value)}
                    placeholder="Enter email"
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Password</label>
                  <input
                    type="password"
                    value={signupPassword}
                    onChange={(event) =>
                      setSignupPassword(event.target.value)
                    }
                    placeholder="Create a password"
                    required
                  />
          <p className="password-hint">
            Password must contain 8–100 characters.
          </p>
                </div>

                <button className="submit-button" type="submit">
                  Create Account
                </button>
              </form>

              <p className="message">{message}</p>

              <button
                className="switch-button"
                onClick={() => {
                  setIsSignup(false);
                  setMessage("");
                }}
              >
                Already have an account? <strong>Login</strong>
              </button>
            </>
          ) : (
            <>
              <div className="auth-heading">
                <h2>Welcome back</h2>
                <p>Sign in to access your wallet.</p>
              </div>

              <form onSubmit={handleLogin}>
                <div className="input-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    required
                  />
                </div>

                <button className="submit-button" type="submit">
                  Login
                </button>
              </form>

              <p className="message">{message}</p>

              <button
                className="switch-button"
                onClick={() => {
                  setIsSignup(true);
                  setMessage("");
                }}
              >
                Don't have an account? <strong>Sign up</strong>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
