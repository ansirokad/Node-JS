import { useState } from "react";
import { Link } from "react-router-dom";
import { FaCheck } from "react-icons/fa";
import "../components/ui/Account.css";

export default function Account() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Sign in:", { email, password });
    // Ahiya login no logic (API call) muko
  };

  return (
    <main className="account-page container-fluid px-3 px-lg-4 pb-5">
      <h1 className="account-title">ACCOUNT</h1>

      <div className="row g-4">
        {/* Left: New here? */}
        <div className="col-12 col-lg-6">
          <div className="account-box">
            <p className="account-small">New here?</p>
            <h2 className="account-heading">Registration is free and easy!</h2>

            <ul className="list-unstyled account-list">
              <li><FaCheck /> Faster checkout</li>
              <li><FaCheck /> Save multiple shipping addresses</li>
              <li><FaCheck /> View and track orders and more</li>
            </ul>

            <Link to="/register" className="btn account-btn">
              CREATE AN ACCOUNT
            </Link>
          </div>
        </div>

        {/* Right: Already registered? */}
        <div className="col-12 col-lg-6">
          <div className="account-box">
            <p className="account-small">Already registered?</p>

            <form onSubmit={handleSubmit}>
              <label htmlFor="email" className="account-label">Email address</label>
              <input
                id="email"
                type="email"
                className="account-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label htmlFor="password" className="account-label">Password</label>
              <input
                id="password"
                type="password"
                className="account-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <div className="d-flex align-items-center gap-4 mt-4">
                <button type="submit" className="btn account-btn">SIGN IN</button>
                <Link to="/forgot-password" className="account-forgot">
                  Forgot your password?
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}