import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/design-system.css';
import './ModernNavigation.css';

const ModernNavigation = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Navigation items
  const publicNavItems = [
    { path: '/', label: 'Home', icon: 'home' },
    { path: '/about', label: 'About', icon: 'info-circle' },
    { path: '/blog', label: 'Blog', icon: 'book' },
    { path: '/contact', label: 'Contact', icon: 'envelope' }
  ];

  const adminNavItems = [
    { path: '/admin', label: 'Dashboard', icon: 'tachometer-alt' },
    { path: '/admin/create', label: 'Create Post', icon: 'plus-circle' },
    { path: '/admin/categories', label: 'Categories', icon: 'tags' }
  ];

  useEffect(() => {
    // Handle scroll
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    }

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme ? 'dark' : 'light');
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
  };

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const navItems = isAuthenticated ? [...publicNavItems, ...adminNavItems] : publicNavItems;

  return (
    <>
      <nav className={`modern-nav ${isScrolled ? 'modern-nav--scrolled' : ''}`}>
        <div className="modern-nav__container">
          {/* Logo */}
          <Link to="/" className="modern-nav__logo">
            <div className="modern-nav__logo-icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2"/>
                <path d="M10 16L14 20L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="modern-nav__logo-text gradient-text">Banglay IELTS</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="modern-nav__desktop">
            <ul className="modern-nav__list">
              {navItems.map((item) => (
                <li key={item.path} className="modern-nav__item">
                  <Link
                    to={item.path}
                    className={`modern-nav__link ${location.pathname === item.path ? 'modern-nav__link--active' : ''}`}
                  >
                    <i className={`fas fa-${item.icon} modern-nav__icon`}></i>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Actions */}
            <div className="modern-nav__actions">
              {/* Theme Toggle */}
              <button
                className="modern-nav__theme-toggle"
                onClick={toggleTheme}
                aria-label="Toggle theme"
              >
                <i className={`fas fa-${isDarkMode ? 'sun' : 'moon'}`}></i>
              </button>

              {/* User Menu */}
              {isAuthenticated ? (
                <div className="modern-nav__user">
                  <button className="modern-nav__user-btn">
                    <img
                      src={`https://ui-avatars.com/api/?name=${user?.username}&background=3b82f6&color=fff`}
                      alt={user?.username}
                      className="modern-nav__user-avatar"
                    />
                    <span className="modern-nav__user-name">{user?.username}</span>
                    <i className="fas fa-chevron-down modern-nav__user-arrow"></i>
                  </button>
                  <div className="modern-nav__dropdown">
                    <Link to="/admin/profile" className="modern-nav__dropdown-item">
                      <i className="fas fa-user"></i>
                      <span>Profile</span>
                    </Link>
                    <Link to="/admin/settings" className="modern-nav__dropdown-item">
                      <i className="fas fa-cog"></i>
                      <span>Settings</span>
                    </Link>
                    <hr className="modern-nav__divider" />
                    <button onClick={logout} className="modern-nav__dropdown-item modern-nav__dropdown-item--danger">
                      <i className="fas fa-sign-out-alt"></i>
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              ) : (
                <Link to="/admin/login" className="btn-modern btn-primary-modern">
                  <i className="fas fa-sign-in-alt"></i>
                  <span>Login</span>
                </Link>
              )}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`modern-nav__burger ${isMenuOpen ? 'modern-nav__burger--active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`modern-nav__mobile ${isMenuOpen ? 'modern-nav__mobile--open' : ''}`}>
        <div className="modern-nav__mobile-header">
          <Link to="/" className="modern-nav__logo" onClick={() => setIsMenuOpen(false)}>
            <span className="modern-nav__logo-text gradient-text">Banglay IELTS</span>
          </Link>
          <button
            className="modern-nav__close"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close menu"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="modern-nav__mobile-content">
          {/* Mobile Navigation Links */}
          <ul className="modern-nav__mobile-list">
            {navItems.map((item, index) => (
              <li
                key={item.path}
                className="modern-nav__mobile-item"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Link
                  to={item.path}
                  className={`modern-nav__mobile-link ${location.pathname === item.path ? 'modern-nav__mobile-link--active' : ''}`}
                >
                  <i className={`fas fa-${item.icon} modern-nav__mobile-icon`}></i>
                  <span>{item.label}</span>
                  <i className="fas fa-chevron-right modern-nav__mobile-arrow"></i>
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Actions */}
          <div className="modern-nav__mobile-actions">
            <button
              className="modern-nav__mobile-theme"
              onClick={toggleTheme}
            >
              <i className={`fas fa-${isDarkMode ? 'sun' : 'moon'}`}></i>
              <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
            </button>

            {isAuthenticated ? (
              <>
                <div className="modern-nav__mobile-user">
                  <img
                    src={`https://ui-avatars.com/api/?name=${user?.username}&background=3b82f6&color=fff`}
                    alt={user?.username}
                    className="modern-nav__mobile-avatar"
                  />
                  <div>
                    <p className="modern-nav__mobile-username">{user?.username}</p>
                    <p className="modern-nav__mobile-role">Administrator</p>
                  </div>
                </div>
                <button
                  onClick={logout}
                  className="modern-nav__mobile-logout"
                >
                  <i className="fas fa-sign-out-alt"></i>
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <Link
                to="/admin/login"
                className="btn-modern btn-primary-modern modern-nav__mobile-login"
              >
                <i className="fas fa-sign-in-alt"></i>
                <span>Login to Dashboard</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div
          className="modern-nav__overlay"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </>
  );
};

export default ModernNavigation;