import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Leaf, Search, Menu, X, ChevronDown } from 'lucide-react';

const Navbar = ({ cartCount, onOpenCart }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  
  // Body scroll lock for mobile menu
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add('body-lock');
    } else {
      document.body.classList.remove('body-lock');
    }
    return () => { document.body.classList.remove('body-lock'); };
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  };
  
  return (
    <nav className="navbar">
      <div className="container navbar-container">
        {/* Brand */}
        <Link to="/" className="navbar-brand" onClick={handleLinkClick}>
          <Leaf color="var(--primary)" size={28} />
          <span className="font-bold">Natura</span>
        </Link>

        {/* Desktop Navbar Content */}
        <div className="navbar-links-desktop">
          <ul className="navbar-nav desktop-only">
            <li className="nav-item">
              <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/products" className={`nav-link ${location.pathname === '/products' ? 'active' : ''}`}>
                Shop
              </Link>
            </li>
            <li className="nav-item dropdown-desktop">
              <button className="nav-link dropdown-toggle" onClick={() => setDropdownOpen(!dropdownOpen)}>
                Categories <ChevronDown size={14} />
              </button>
              {dropdownOpen && (
                <ul className="dropdown-menu-desktop glass">
                  <li><Link to="/products?cat=Energy" className="dropdown-item" onClick={handleLinkClick}>Energy</Link></li>
                  <li><Link to="/products?cat=Detox" className="dropdown-item" onClick={handleLinkClick}>Detox</Link></li>
                  <li><Link to="/products?cat=Tropical" className="dropdown-item" onClick={handleLinkClick}>Tropical</Link></li>
                </ul>
              )}
            </li>
            <li className="nav-item">
              <Link to="/plans" className={`nav-link ${location.pathname === '/plans' ? 'active' : ''}`}>
                Plans
              </Link>
            </li>
          </ul>

          <div className="navbar-actions">
            <form className="navbar-search" onClick={(e) => e.stopPropagation()}>
              <div className="search-input-wrapper">
                <Search size={18} className="search-icon" />
                <input type="search" placeholder="Search..." className="form-control" />
              </div>
            </form>
            
            <button className="cart-toggle-btn" onClick={onOpenCart}>
              <ShoppingBag size={24} />
              {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </button>
          </div>
        </div>

        {/* Mobile View Toggle */}
        <button 
          className="navbar-toggler" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu Overlay */}
        <div className={`navbar-collapse-mobile ${mobileMenuOpen ? 'show' : ''}`}>
          <ul className="mobile-nav-list">
            <li><Link to="/" onClick={handleLinkClick}>Home</Link></li>
            <li><Link to="/products" onClick={handleLinkClick}>Shop</Link></li>
            <li className="mobile-dropdown">
              <div className="mobile-dropdown-header" onClick={() => setDropdownOpen(!dropdownOpen)}>
                Categories <ChevronDown size={18} style={{ transform: dropdownOpen ? 'rotate(180deg)' : 'none' }} />
              </div>
              {dropdownOpen && (
                <div className="mobile-dropdown-items">
                  <Link to="/products?cat=Energy" onClick={handleLinkClick}>Energy</Link>
                  <Link to="/products?cat=Detox" onClick={handleLinkClick}>Detox</Link>
                  <Link to="/products?cat=Tropical" onClick={handleLinkClick}>Tropical</Link>
                </div>
              )}
            </li>
            <li><Link to="/plans" onClick={handleLinkClick}>Plans</Link></li>
          </ul>
          
          <div className="mobile-menu-footer">
            <div className="search-input-wrapper mobile-search">
              <Search size={22} className="search-icon" />
              <input type="search" placeholder="Search juices..." className="form-control" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
