import { useNavigate } from 'react-router-dom';

const Hero = ({ title, subtitle, ctaText, imageUrl }) => {
  const navigate = useNavigate();
  return (
    <div className="hero-container">
      <div className="hero-inner">
        <div className="hero-left">
          <h1 className="hero-title">{title}</h1>
          <p className="hero-subtitle">{subtitle}</p>
          <button className="btn hero-btn btn-white" onClick={() => window.open('https://www.7-eleven.com/locator', '_blank')}>{ctaText}</button>
        </div>
        <div className="hero-right">
          {imageUrl && <img src={imageUrl} alt="Hero Banner" className="hero-image" />}
        </div>
      </div>
    </div>
  );
};

export default Hero;
