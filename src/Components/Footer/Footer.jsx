
import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="footer-container">
  
      <div className="first-div">
        <h1 className="footer-heading">
          STAY UPTO DATE ABOUT OUR LATEST OFFERS
        </h1>
        <div className="input-fields">
          <input type="text" placeholder="Enter your email address" />
          <button>Subscribe to Newsletter</button>
        </div>
      </div>
                
                            
      <div className="second-div">
        <h3>Company</h3>
        <ul>
          <li>About</li>
          <li>Careers</li>
          <li>Blog</li>
        </ul>
      </div>

      <div className="third-div">
        <h3>Support</h3>
        <ul>
          <li>Contact</li>
          <li>FAQ</li>
          <li>Shipping & Returns</li>
        </ul>
      </div>
    </div>
  );
};

export default Footer;
