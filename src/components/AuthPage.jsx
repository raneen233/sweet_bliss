import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/auth.css";
import cakeBg from "../assets/Triple Chocolate Mousse Cake.jpg"; // you can replace with any image

export default function AuthPage() {
  const [isRegister, setIsRegister] = useState(false);

  return (
    <div className="auth-container">
      {/* ===== Left Side ===== */}
      <div className="auth-image">
        <img src={cakeBg} alt="Sweet Bliss" />
        <div className="overlay">
          <h1>Welcome to <span>Sweet Bliss</span></h1>
          <p>Indulge in sweetness and join our delightful world.</p>
        </div>
      </div>

      {/* ===== Right Side ===== */}
      <div className="auth-form">
        <h2>{isRegister ? "Create Account" : "Welcome Back"}</h2>
        <p className="subtitle">
          {isRegister
            ? "Join Sweet Bliss and enjoy exclusive offers!"
            : "Login to continue your sweet journey."}
        </p>

        <form>
          {isRegister && (
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="Enter your name" />
            </div>
          )}

          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Enter your password" />
          </div>

          {isRegister && (
            <div className="form-group">
              <label>Confirm Password</label>
              <input type="password" placeholder="Re-enter your password" />
            </div>
          )}

          <button type="submit" className="btn-pink w-100 mt-3">
            {isRegister ? "Sign Up" : "Log In"}
          </button>

          <p className="switch-text mt-3">
            {isRegister ? "Already have an account?" : "Don’t have an account?"}{" "}
            <span onClick={() => setIsRegister(!isRegister)}>
              {isRegister ? "Login" : "Register"}
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}
