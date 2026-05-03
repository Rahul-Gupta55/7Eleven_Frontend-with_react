import Hero from '../components/Hero';
import PromoCard from '../components/PromoCard';
import heroImg from '../Photos/5.png';
import promo1 from '../Photos/2.png';
import promo2 from '../Photos/3.png';
import promo3 from '../Photos/4.png';
import inside1 from '../Photos/6.jpeg';
import inside2 from '../Photos/7.jpeg';
import inside3 from '../Photos/8.jpeg';
import inside4 from '../Photos/9.jpeg';
import collectionImg from '../Photos/10.png';
import collectionLogo from '../Photos/1a.png';

const Home = () => {
  return (
    <div>
      <Hero
        title={<>A Lil’ Savory,<br />A Lil’ Sweet</>}
        subtitle="The Waffle Sandwich brings the best of both worlds. Make it yours for $4."
        ctaText="Find a Store"
        imageUrl={promo1}
      />

      <div className="promo-grid">
        <PromoCard
          description="Get $7 OFF your first 7NOW® Delivery order** with code: 711TREAT"
          buttonText="Sign Up Now"
          imageUrl={promo2}
          linkTo="/signin"
        />
        <PromoCard
          description="Get the 7-Eleven app and reap the rewards."
          buttonText="Get the App"
          imageUrl={promo3}
          linkTo="/signin"
        />
      </div>

      <div className="mountain-dew-promo">
        <img src={heroImg} alt="Mountain Dew Promotion" className="mountain-dew-img" />
        <div className="mountain-dew-content">
          <h2 className="mountain-dew-title">
            <span style={{ color: '#FFEB3B' }}>BUY DEW® (20 oz) WITH</span><br />
            <span style={{ color: '#FFF' }}>7REWARDS®</span><br />
            <span style={{ color: '#FFF' }}>TO ENTER FOR A CHANCE TO</span><br />
            <span style={{ color: '#FFEB3B' }}>WIN A BRONCO®</span>
          </h2>
          <button className="mountain-dew-btn">Learn More</button>
        </div>
      </div>

      <div className="inside-section">
        <div className="inside-header">
          <h2>Inside 7-Eleven</h2>
          <a href="https://www.7-eleven.com/blog" target="_blank" rel="noopener noreferrer" className="view-all-link">View All</a>
        </div>
        <div className="inside-grid">
          <div className="inside-card">
            <img src={inside1} alt="What Is Espresso?" />
            <h3>What Is Espresso?</h3>
            <a href="https://www.7-eleven.com/blog/food-and-drink/what-is-espresso-and-which-coffee-drinks-is-it-found-in" target="_blank" rel="noopener noreferrer">Read More</a>
          </div>
          <div className="inside-card">
            <img src={inside2} alt="Taste The Difference" />
            <h3>Taste The Difference: The Different Types of Coffee Beans and Roasts</h3>
            <a href="https://www.7-eleven.com/blog/food-and-drink/taste-the-difference-the-different-types-of-coffee-beans-and-roasts" target="_blank" rel="noopener noreferrer">Read More</a>
          </div>
          <div className="inside-card">
            <img src={inside3} alt="What is A Latte?" />
            <h3>What is A Latte? Enjoy One Today!</h3>
            <a href="https://www.7-eleven.com/blog/food-and-drink/what-is-a-latte-enjoy-one-today" target="_blank" rel="noopener noreferrer">Read More</a>
          </div>
          <div className="inside-card">
            <img src={inside4} alt="The Pumpkin Somethin'" />
            <h3>The Pumpkin Somethin'</h3>
            <a href="https://www.7-eleven.com/blog/food-drink/pumpkin-somethin" target="_blank" rel="noopener noreferrer">Read More</a>
          </div>
        </div>
      </div>

      <div className="collection-promo">
        <img src={collectionImg} alt="7Collection Promo" className="collection-img" />
        <div className="collection-content">
          <img src={collectionLogo} alt="7Collection Logo" className="collection-logo" />
          <a href="https://7collection.com/" target="_blank" rel="noopener noreferrer">
            <button className="collection-btn">Shop Now</button>
          </a>
        </div>
      </div>

    </div>
  );
};

export default Home;
