import { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../Photos/1.svg';

const menus = {
  food: [
    ['Bakery', 'Fresh & Chilled', 'Snacks'],
    ['Pizza', 'Hot Foods', 'Roller Grill'],
    ['Candy', 'Ice Cream']
  ],
  drinks: [
    ['Coffee', 'Big Gulp®', 'Slurpee®', 'Bottled Water'],
    ['Energy Drinks', 'Energy Shots', 'Sports Drinks', 'Cold Pressed Juices'],
    ['Bottled Tea', 'Beer', 'Wine']
  ],
  rewards: [
    ['Membership', 'Mobile Checkout'],
    ['7-Eleven Wallet', '7-Eleven Gold Pass™'],
    ['Fuel Savings', 'Community Discounts']
  ]
};

const Header = () => {
  const [activeMenu, setActiveMenu] = useState(null);

  const handleMenuClick = (menu, e) => {
    e.preventDefault();
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  return (
    <header className="header" onMouseLeave={() => setActiveMenu(null)}>
      <div className="header-inner">
        <div className="header-logo">
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <img src={logo} alt="7-Eleven" style={{ height: '30px' }} />
            <span>7-Eleven</span>
          </Link>
        </div>
        <nav className="nav-links">
          <div className="nav-item" onMouseEnter={() => setActiveMenu('food')}>
            <a
              href="#"
              onClick={(e) => handleMenuClick('food', e)}
              onFocus={() => setActiveMenu('food')}
              className={activeMenu === 'food' ? 'active' : ''}
            >Food</a>
          </div>
          <div className="nav-item" onMouseEnter={() => setActiveMenu('drinks')}>
            <a
              href="#"
              onClick={(e) => handleMenuClick('drinks', e)}
              onFocus={() => setActiveMenu('drinks')}
              className={activeMenu === 'drinks' ? 'active' : ''}
            >Drinks</a>
          </div>
          <div className="nav-item" onMouseEnter={() => setActiveMenu('rewards')}>
            <a
              href="#"
              onClick={(e) => handleMenuClick('rewards', e)}
              onFocus={() => setActiveMenu('rewards')}
              className={activeMenu === 'rewards' ? 'active' : ''}
            >7REWARDS®</a>
          </div>
          <div className="nav-item">
            <a href="https://www.7now.com/home?utm_source=7-eleven.com&utm_medium=referral&utm_campaign=delivery_2021" target="_blank" rel="noopener noreferrer">Order 7NOW® Delivery</a>
          </div>
          <div className="nav-item">
            <a href="https://7collection.com/" target="_blank" rel="noopener noreferrer">Shop 7Collection®</a>
          </div>
        </nav>
        <div className="header-actions">
          <a href="https://www.7-eleven.com/locator" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>Find a Store</a>
          <Link to="/signin" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>Sign In</Link>
        </div>
      </div>

      {activeMenu && (
        <div className="mega-menu">
          <div className="mega-menu-grid">
            {menus[activeMenu].map((col, idx) => (
              <div key={idx} className="mega-menu-col">
                {col.map((item, i) => (
                  <Link
                    key={i}
                    to={`/${activeMenu}/${item.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    onClick={() => setActiveMenu(null)}
                    className="mega-menu-item"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
