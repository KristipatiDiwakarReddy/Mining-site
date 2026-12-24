import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { defaultContent as content } from "../content";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/admin");
    } catch (err) {
      setError("Invalid email or password");
      console.error("Firebase Auth Error:", err.code, err.message);
    }
  };

  return (
    <div className="login-bg">
      <div className="login-card">
        <div className="login-logo-wrap">
          <img src={require("../logo.jpg")} alt="GEMS Logo" className="login-logo" />
        </div>
        <span className="login-eyebrow">GEMS Portal</span>
        <h2 className="login-title">{content.login.heading}</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="email"
            placeholder={content.login.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="login-input"
          />
          <input
            type="password"
            placeholder={content.login.passwordPlaceholder}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="login-input"
          />
          <button type="submit" className="login-btn">{content.login.button}</button>
        </form>
        {error && <p className="login-error">{content.login.error}</p>}
      </div>
      <style>{`
        .login-bg {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 110px 16px 60px;
          background: linear-gradient(135deg, #0b2e22 0%, #165a42 52%, #0b2e22 100%);
        }
        .login-card {
          background: #ffffff;
          padding: 2.5rem 2.25rem;
          border-radius: 16px;
          border-top: 4px solid #d4821b;
          box-shadow: 0 20px 50px rgba(7, 30, 22, 0.35);
          width: 100%;
          max-width: 400px;
          text-align: center;
        }
        .login-logo-wrap {
          display: inline-flex;
          padding: 6px 12px;
          border-radius: 10px;
          border: 1px solid #dde2da;
          margin-bottom: 14px;
        }
        .login-logo {
          height: 44px;
          width: auto;
          display: block;
        }
        .login-eyebrow {
          display: block;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #b4690e;
          margin-bottom: 4px;
        }
        .login-title {
          font-family: var(--font-display);
          font-size: 1.55rem;
          font-weight: 800;
          color: #0b2e22;
          margin: 0 0 1.5rem;
        }
        .login-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .login-input {
          padding: 0.8rem 1rem;
          border: 1px solid #c0c8bc;
          border-radius: 10px;
          font-size: 0.96rem;
          font-family: var(--font-body);
          color: #17201d;
          background: #f5f6f3;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
        }
        .login-input:focus {
          border-color: #165a42;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(22, 90, 66, 0.14);
        }
        .login-btn {
          background: #114232;
          color: #ffffff;
          border: none;
          border-radius: 10px;
          padding: 0.85rem 0;
          font-size: 1rem;
          font-family: var(--font-display);
          font-weight: 700;
          cursor: pointer;
          margin-top: 0.25rem;
          transition: background 0.2s, transform 0.15s;
        }
        .login-btn:hover {
          background: #165a42;
          transform: translateY(-1px);
        }
        .login-error {
          color: #9e2a2b;
          background: #fdf2f2;
          border: 1px solid #f5c2c2;
          border-radius: 8px;
          padding: 0.6rem 1rem;
          margin-top: 1rem;
          font-size: 0.9rem;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
};

export default Login;
