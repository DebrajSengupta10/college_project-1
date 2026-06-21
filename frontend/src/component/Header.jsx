import React from 'react'
import './Header.css'
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header className="nav-bar">
            <div className="footer-glow"></div>

            <div className="nav-left">
                <div className="logo-icon">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                </div>
                <div className="brand-name">LaRoja</div>

            </div>

            {/* Right Buttons */}
            <div className="nav-right">
                <Link className="demo-btn" to="/">Home</Link >
                <Link className="signup-btn" to="/sign-up">Sign Up</Link>
                
            </div>
        </header>
    )
}
export default Header;