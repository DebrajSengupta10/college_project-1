import React, { useState } from "react";
import "./SignUp.css";
import { Link, useNavigate } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem("authUser", JSON.stringify(form));
    navigate("/login");
  };

  return (
    <div className="auth-container">

      <form className="auth-box" onSubmit={handleSubmit}>
        <h2>Sign Up</h2>

        <div className="input-group">
          <input
            type="text"
            value={form.name}
            required
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <label>Full Name</label>
        </div>

        <div className="input-group">
          <input
            type="email"
            value={form.email}
            required
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <label>Email</label>
        </div>

        <div className="input-group">
          <input
            type="password"
            value={form.password}
            required
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <label>Password</label>
        </div>

        <button className="auth-btn">Sign Up</button>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>

    </div>
  );
};
export default SignUp