import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="app-header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <span className="logo-icon">📝</span>
            <span className="logo-text">ModernBlog</span>
          </Link>
          <nav className="main-nav">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/article/1" className="nav-link">Featured</Link>
            <Link to="/author/101" className="nav-link">Authors</Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;