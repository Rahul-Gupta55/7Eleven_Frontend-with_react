import { useNavigate } from 'react-router-dom';

const PromoCard = ({ description, buttonText, imageUrl, linkTo }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (linkTo) {
      navigate(linkTo);
    }
  };

  return (
    <div className="promo-card">
      <img src={imageUrl} alt="Promo" className="promo-img" />
      <div className="promo-info">
        <p>{description}</p>
        <button className="btn btn-white promo-card-btn" onClick={handleClick}>{buttonText}</button>
      </div>
    </div>
  );
};

export default PromoCard;
