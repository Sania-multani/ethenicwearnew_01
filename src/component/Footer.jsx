import React from 'react'

const Footer = () => {
  return (
    <>
    
    
<footer className="footer">
      <div className="footer-container">

        {/* Branding & Description */}
        <div className="footer-section">
        <img src="assets/images/logo.png" className="img-fluid"></img>
          <p>Graceful ethnic wear that blends tradition with style. Explore our timeless collections curated for every occasion.</p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/collections">Collections</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/faq">FAQs</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: mail@axepertexhibits.com</p>
          <p>Phone: +91 11-43220041/35503501</p>
          <p>Address: KD-3, Pitampura, New Delhi-110034</p>
        </div>

        {/* Social Media */}
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer">Pinterest</a>
          </div>
        </div>

      </div>

      {/* Bottom Text */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()}Design by Axepert Exhibits Pvt. Ltd.</p>
      </div>
    </footer>
    </>
  )
}

export default Footer