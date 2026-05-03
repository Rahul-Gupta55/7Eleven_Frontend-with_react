import { useState } from 'react';

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  const handleAccept = () => {
    setIsVisible(false);
  };

  const handleAcceptNecessary = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="cookie-banner">
      <div className="cookie-content">
        <p>
          We use cookies and similar technologies to improve your experience. Some of these cookies are needed for our site to function properly, while others help us tailor the site to you. <a href="#">Consent Management Tool</a>
        </p>
      </div>
      <div className="cookie-actions">
        <button className="btn cookie-btn-text" onClick={handleAcceptNecessary}>Accept Only Necessary Cookies</button>
        <button className="btn btn-white cookie-btn" onClick={handleAccept}>Accept</button>
      </div>
    </div>
  );
};

export default CookieBanner;
