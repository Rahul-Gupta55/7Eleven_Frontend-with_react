import { Link } from 'react-router-dom';
import StoreLocatorBanner from './StoreLocatorBanner';
import footerLogo from '../Photos/1.svg';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-social-banner">
        <h2>LET'S SOCIALIZE</h2>
        <div className="social-icons-wrapper">
          <a href="https://www.instagram.com/7eleven/" target="_blank" rel="noopener noreferrer" className="social-item">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.25a1.25 1.25 0 1 0-2.5 0 1.25 1.25 0 0 0 2.5 0zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/></svg>
            <span>Instagram</span>
          </a>
          <div className="social-divider"></div>
          <a href="https://x.com/7Eleven" target="_blank" rel="noopener noreferrer" className="social-item">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>
            <span>Twitter</span>
          </a>
          <div className="social-divider"></div>
          <a href="https://www.facebook.com/7Eleven" target="_blank" rel="noopener noreferrer" className="social-item">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M15.12 5.324h3.14V.128A41.792 41.792 0 0 0 13.684 0c-4.526 0-7.625 2.76-7.625 7.844v4.5H1.472v5.61h4.587v14.04h5.8V17.953h4.634l.736-5.61h-5.37v-3.921c0-1.624.45-2.73 2.775-2.73H15.12Z"/></svg>
            <span>Facebook</span>
          </a>
          <div className="social-divider"></div>
          <a href="https://www.youtube.com/shorts/t-2EFPwnyMM" target="_blank" rel="noopener noreferrer" className="social-item">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.377.55a3.016 3.016 0 0 0-2.122 2.136C0 8.07 0 12 0 12s0 3.93.501 5.814a3.016 3.016 0 0 0 2.122 2.136c1.872.55 9.377.55 9.377.55s7.505 0 9.377-.55a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            <span>Youtube</span>
          </a>
          <div className="social-divider"></div>
          <a href="https://www.tiktok.com/in/about" target="_blank" rel="noopener noreferrer" className="social-item">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/></svg>
            <span>Tiktok</span>
          </a>
        </div>
        <div className="hiring-banner">
          We're Hiring! <span className="hiring-text">Employees can save 15¢/gal.</span> <a href="https://careers.7-eleven.com/?utm_source=7E&utm_medium=highlight&utm_campaign=summercareers" target="_blank" rel="noopener noreferrer">Apply Now</a>
        </div>
      </div>
      <div className="home-legal-text">
        <p>*Valid thru 04/30/2026. Consumer pays applicable sales tax. Available while supplies last. Offer good at participating 7-Eleven/Speedway stores.</p>
        <p>**Valid thru 12/31/26. Applicable for new 7NOW® customers, on products from 7-Eleven only, with minimum $7 basket. Offer cannot be combined with any other basket discounts. 7-Eleven reserves the right to cancel or modify at any time. Consumer will pay taxes and applicable fees for delivery. Limited Delivery Area. See 7NOW App for Full Terms. ©2026 7-Eleven, Inc. All rights reserved.</p>
      </div>
      <StoreLocatorBanner />
      <div className="footer-links">
        <div className="footer-links-col">
          <h4>Get To Know Us</h4>
          <ul>
            <li><a href="https://www.7-eleven.com/about" target="_blank" rel="noopener noreferrer">About 7-Eleven</a></li>
            <li><a href="https://www.7-eleven.com/blog" target="_blank" rel="noopener noreferrer">Blog</a></li>
            <li><a href="https://careers.7-eleven.com/" target="_blank" rel="noopener noreferrer">Careers</a></li>
            <li><a href="https://www.7-eleven.com/newsroom" target="_blank" rel="noopener noreferrer">Newsroom</a></li>
          </ul>
        </div>
        <div className="footer-links-col">
          <h4>Franchise Info</h4>
          <ul>
            <li><a href="https://www.7-eleven.com/franchising" target="_blank" rel="noopener noreferrer">Our Business Model</a></li>
            <li><a href="https://www.7-eleven.com/franchising" target="_blank" rel="noopener noreferrer">Franchise Process</a></li>
            <li><a href="https://www.7-eleven.com/franchising" target="_blank" rel="noopener noreferrer">Franchising for Veterans</a></li>
          </ul>
        </div>
        <div className="footer-links-col">
          <h4>How Can We Help?</h4>
          <ul>
            <li><a href="https://www.7-eleven.com/contact" target="_blank" rel="noopener noreferrer">Contact Us</a></li>
            <li><a href="https://www.7-eleven.com/contact" target="_blank" rel="noopener noreferrer">Feedback</a></li>
            <li><a href="https://www.7-eleven.com/vendors" target="_blank" rel="noopener noreferrer">New Vendor Information</a></li>
            <li><a href="https://www.7-eleven.com/vendors" target="_blank" rel="noopener noreferrer">Vendor Guidelines</a></li>
            <li><a href="https://www.7-eleven.com/financial-services" target="_blank" rel="noopener noreferrer">Financial Services</a></li>
            <li><a href="https://www.7-eleven.com/fuel" target="_blank" rel="noopener noreferrer">Business Fuel Cards</a></li>
          </ul>
        </div>
        <div className="footer-links-col">
          <h4>Download</h4>
          <ul>
            <li><a href="https://www.7-eleven.com/app" target="_blank" rel="noopener noreferrer">7-Eleven App</a></li>
            <li><a href="https://www.7-eleven.com/7now" target="_blank" rel="noopener noreferrer">7NOW Delivery App</a></li>
            <li><a href="https://www.7-eleven.com/7charge" target="_blank" rel="noopener noreferrer">7Charge App</a></li>
          </ul>
        </div>
        <div className="footer-logo-col">
          <Link to="/" aria-label="7-Eleven home">
            <img src={footerLogo} alt="" className="footer-logo-img" width={160} height={80} />
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-bottom-top">
          <nav className="footer-pipe-nav" aria-label="Legal and policies">
            <div className="footer-pipe-row">
              <a href="https://www.7-eleven.com/terms-of-use" target="_blank" rel="noopener noreferrer">Terms &amp; Conditions</a>
              <span className="footer-pipe" aria-hidden>|</span>
              <a href="https://www.7-eleven.com/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Notice</a>
              <span className="footer-pipe" aria-hidden>|</span>
              <a href="https://www.7-eleven.com/faq" target="_blank" rel="noopener noreferrer">FAQs</a>
              <span className="footer-pipe" aria-hidden>|</span>
              <a href="https://www.7-eleven.com/privacy-policy#california" target="_blank" rel="noopener noreferrer">California Privacy</a>
              <span className="footer-pipe" aria-hidden>|</span>
              <a href="https://www.7-eleven.com/privacy-policy" target="_blank" rel="noopener noreferrer">Your Privacy Choices</a>
              <span className="footer-pipe" aria-hidden>|</span>
              <a href="https://www.7-eleven.com/california-transparency-act" target="_blank" rel="noopener noreferrer">California Transparency in Supply Chains Act</a>
              <span className="footer-pipe" aria-hidden>|</span>
              <a href="https://www.7-eleven.com/california-cleaning-products-right-to-know" target="_blank" rel="noopener noreferrer">CA Cleaning Products Right to Know</a>
            </div>
            <div className="footer-pipe-row">
              <a href="https://www.7-eleven.com/do-not-sell-my-info" target="_blank" rel="noopener noreferrer">Do Not Sell or Share My Information</a>
              <span className="footer-pipe" aria-hidden>|</span>
              <a href="https://www.7-eleven.com/accessibility" target="_blank" rel="noopener noreferrer">Site Accessibility Statement</a>
              <span className="footer-pipe" aria-hidden>|</span>
              <a href="https://www.7-eleven.com/ab-1305" target="_blank" rel="noopener noreferrer">California Assembly Bill 1305</a>
            </div>
          </nav>
          <div className="footer-mini-social" aria-label="Social media">
            <a href="https://www.facebook.com/7Eleven" target="_blank" rel="noopener noreferrer" className="footer-mini-social-btn" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M15.12 5.324h3.14V.128A41.792 41.792 0 0 0 13.684 0c-4.526 0-7.625 2.76-7.625 7.844v4.5H1.472v5.61h4.587v14.04h5.8V17.953h4.634l.736-5.61h-5.37v-3.921c0-1.624.45-2.73 2.775-2.73H15.12Z"/></svg>
            </a>
            <a href="https://www.instagram.com/7eleven/" target="_blank" rel="noopener noreferrer" className="footer-mini-social-btn" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.25a1.25 1.25 0 1 0-2.5 0 1.25 1.25 0 0 0 2.5 0zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/></svg>
            </a>
            <a href="https://x.com/7Eleven" target="_blank" rel="noopener noreferrer" className="footer-mini-social-btn" aria-label="X">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>
            </a>
            <a href="https://www.youtube.com/user/7Eleven" target="_blank" rel="noopener noreferrer" className="footer-mini-social-btn" aria-label="YouTube">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.377.55a3.016 3.016 0 0 0-2.122 2.136C0 8.07 0 12 0 12s0 3.93.501 5.814a3.016 3.016 0 0 0 2.122 2.136c1.872.55 9.377.55 9.377.55s7.505 0 9.377-.55a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
          </div>
        </div>
        <p className="footer-trademark">
          &copy;{new Date().getFullYear()} 7-ELEVEN, Inc. All rights reserved. 7-ELEVEN, 7NOW, 7Rewards, Brainfreeze, Big Bite, Big Gulp, Slurpee and the Tri-Stripe Design are registered trademarks of 7-ELEVEN.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
