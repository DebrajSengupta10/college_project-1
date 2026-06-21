import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import "./Login.css";
// import { setLogin } from "../redux/authSlice";

const Login = () => {
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        // Retrieve user data from localStorage
        const userData = JSON.parse(localStorage.getItem("authUser"));

        // Check if user exists and credentials match
        if (!userData) {
            setError("No user found. Please register first.");
            return;
        }

        if (formData.email !== userData.email || formData.password !== userData.password) {
            setError("Invalid email or password");
            return;
        }

        // Successful login
        console.log('Login successful:', formData);
        localStorage.setItem("isLogin", true);
            // dispatch(setLogin());
            navigate("/");
       
    };


    return (
        <div className="auth-container">
            <form className="auth-box" onSubmit={handleSubmit}>
                <h2>Login</h2>

                {error && <div className="error-message">{error}</div>}

                <div className="input-group">
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    /> </div>

                <div className="input-group">
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        minLength="3"
                    /></div>

                <button className="auth-btn">Login</button>

                <p className="auth-switch">
                    Don't have an account? <Link to="/sign-up">sign-up</Link>
                </p>
            </form>

        </div>
    );
};

export default Login;