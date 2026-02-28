import React from 'react';
import './footer.css';

export default function FooterCard({ title, links, isNewsletter, isBranding, brandDesc }) {
    if (isBranding) {
        return (
            <div className="footer-column branding">
                <h2 className="footer-logo">TREND<span>X</span></h2>
                <p className="footer-description">{brandDesc}</p>
                <div className="social-dots">
                    {/* Social Media Links gaya ng sa real page */}
                    <span className="dot active">f</span>
                    <span className="dot">ig</span>
                    <span className="dot">tw</span>
                    <span className="dot">yt</span>
                </div>
            </div>
        );
    }

    if (isNewsletter) {
        return (
            <div className="footer-column newsletter">
                <h3>NEWSLETTER</h3>
                <p className="newsletter-text">Maging una sa aming mga promos at bagong labas na koleksyon!</p>
                <div className="subscribe-box">
                    <input type="email" placeholder="Enter your email" />
                    <button className="sub-btn">GO</button>
                </div>
                <div className="payment-methods">
                    <p>We Accept:</p>
                    <div className="payment-icons">
                        {/* Placeholder icons para sa Gcash/Visa/Paypal */}
                        <div className="pay-icon">GCash</div>
                        <div className="pay-icon">Visa</div>
                        <div className="pay-icon">PayPal</div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="footer-column">
            <h4 className="footer-title">{title}</h4>
            <ul className="footer-links">
                {links.map((link, idx) => (
                    <li key={idx} className="footer-link-item">
                        <a href={`#${link.replace(/\s+/g, '-').toLowerCase()}`}>{link}</a>
                    </li>
                ))}
            </ul>
        </div>
    );
}