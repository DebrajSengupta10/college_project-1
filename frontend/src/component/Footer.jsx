import React, { useState } from 'react';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Subscribed with: ${email}`);
      setEmail('');
    }
  };

  return (
    <footer className="footer-wrap">
      <div className="footer-glow"></div>

      <div className="footer-grid">
        {/* Brand Column */}
        <div className="brand-col">
          <a className="brand-logo" href="/">
            <div className="logo-icon">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
            </div>
            <span className="brand-name">Voyagr AI</span>
          </a>
          <p className="brand-tagline">
            Your intelligent travel companion — plan dream trips in seconds with the power of AI.
          </p>
          <div className="newsletter-label">Get travel inspiration</div>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              className="newsletter-input"
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="newsletter-btn" type="submit">Subscribe</button>
          </form>
        </div>

        {/* Explore Column */}
        <div>
          <div className="footer-col-title">Explore</div>
          <ul className="footer-links">
            <li><a href="/plan">Plan a Trip <span className="badge-new">New</span></a></li>
            <li><a href="/destinations">Destinations</a></li>
            <li><a href="/itinerary">Itinerary Builder</a></li>
            <li><a href="/budget">Budget Planner</a></li>
            <li><a href="/guides">Travel Guides</a></li>
          </ul>
        </div>

        {/* Company Column */}
        <div>
          <div className="footer-col-title">Company</div>
          <ul className="footer-links">
            <li><a href="/about">About Us</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/careers">Careers</a></li>
            <li><a href="/press">Press Kit</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>

          <div className="social-section">
            <div className="footer-col-title">Follow Us</div>
            <div className="social-row">
              {/* X (Twitter) */}
              <a className="social-link" href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="X / Twitter">
                <svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </a>
              {/* Instagram */}
              <a className="social-link" href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
              </a>
              {/* LinkedIn */}
              <a className="social-link" href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
              </a>
            </div>
          </div>
        </div>

        {/* App Download Column */}
        <div>
          <div className="footer-col-title">Get the App</div>
          <div className="app-badges">
            <a className="app-badge" href="#" aria-label="Download on the App Store">
              <span className="app-badge-icon">🍎</span>
              <div className="app-badge-text">
                <span className="app-badge-sub">Download on the</span>
                <span className="app-badge-main">App Store</span>
              </div>
            </a>
            <a className="app-badge" href="#" aria-label="Get it on Google Play">
              <span className="app-badge-icon">▶</span>
              <div className="app-badge-text">
                <span className="app-badge-sub">Get it on</span>
                <span className="app-badge-main">Google Play</span>
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      <div className="footer-bottom">
        <p className="copyright">
          © 2026 <span>Voyagr AI</span>. All rights reserved.
        </p>
        <ul className="legal-links">
          <li><a href="/privacy">Privacy Policy</a></li>
          <li><a href="/terms">Terms of Service</a></li>
          <li><a href="/cookies">Cookie Settings</a></li>
        </ul>
        <div className="ai-badge">
          <div className="ai-dot"></div>
          Powered by AI
        </div>
      </div>
    </footer>
  );
}
