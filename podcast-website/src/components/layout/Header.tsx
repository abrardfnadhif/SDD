import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PodcastInfo } from '../../data/podcast';

interface HeaderProps {
  activePage: 'home' | 'episodes' | 'about' | 'faq';
  podcast: PodcastInfo;
}

const Header: React.FC<HeaderProps> = ({ activePage, podcast }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link href="/" className="logo">
            <span className="sr-only">{podcast.title} - Home</span>
            <Image
              src={podcast.coverArt}
              alt={podcast.title}
              width={50}
              height={50}
              className="logo-image"
            />
            <span className="logo-text">{podcast.title}</span>
          </Link>

          {/* Skip to content link for accessibility */}
          <a href="#main-content" className="skip-to-content">
            Skip to content
          </a>

          {/* Mobile menu button */}
          <button
            className="mobile-menu-button"
            onClick={toggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="main-navigation"
          >
            <span className="sr-only">{mobileMenuOpen ? 'Close menu' : 'Open menu'}</span>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <path
                  d="M18 6L6 18M6 6L18 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <path
                  d="M4 6H20M4 12H20M4 18H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </svg>
          </button>

          {/* Navigation */}
          <nav
            id="main-navigation"
            className={`main-nav ${mobileMenuOpen ? 'mobile-open' : ''}`}
            aria-label="Main navigation"
          >
            <ul className="nav-list">
              <li className="nav-item">
                <Link
                  href="/"
                  className={`nav-link ${activePage === 'home' ? 'active' : ''}`}
                  aria-current={activePage === 'home' ? 'page' : undefined}
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/episodes/"
                  className={`nav-link ${activePage === 'episodes' ? 'active' : ''}`}
                  aria-current={activePage === 'episodes' ? 'page' : undefined}
                >
                  Episodes
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/about/"
                  className={`nav-link ${activePage === 'about' ? 'active' : ''}`}
                  aria-current={activePage === 'about' ? 'page' : undefined}
                >
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/faq/"
                  className={`nav-link ${activePage === 'faq' ? 'active' : ''}`}
                  aria-current={activePage === 'faq' ? 'page' : undefined}
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <style jsx>{`
        .header {
          background-color: var(--color-surface);
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          position: sticky;
          top: 0;
          z-index: 100;
          height: var(--header-height);
          display: flex;
          align-items: center;
        }

        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }

        .logo {
          display: flex;
          align-items: center;
          text-decoration: none;
          color: var(--color-text);
        }

        .logo-image {
          border-radius: 8px;
          margin-right: 12px;
        }

        .logo-text {
          font-size: 1.25rem;
          font-weight: var(--font-weight-bold);
          font-family: var(--font-family-heading);
        }

        .main-nav {
          display: flex;
        }

        .nav-list {
          display: flex;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-item {
          margin-left: var(--spacing-md);
        }

        .nav-link {
          color: var(--color-text);
          text-decoration: none;
          font-weight: var(--font-weight-medium);
          padding: var(--spacing-sm) var(--spacing-md);
          border-radius: var(--border-radius-sm);
          transition: all var(--transition-fast);
        }

        .nav-link:hover {
          background-color: rgba(0, 0, 0, 0.05);
          text-decoration: none;
        }

        .nav-link.active {
          color: var(--color-primary);
          font-weight: var(--font-weight-bold);
        }

        .mobile-menu-button {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: var(--spacing-sm);
          color: var(--color-text);
        }

        @media (max-width: 768px) {
          .mobile-menu-button {
            display: block;
          }

          .main-nav {
            position: absolute;
            top: var(--header-height);
            left: 0;
            right: 0;
            background-color: var(--color-surface);
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            padding: var(--spacing-md);
            display: none;
          }

          .main-nav.mobile-open {
            display: block;
          }

          .nav-list {
            flex-direction: column;
          }

          .nav-item {
            margin: 0;
            margin-bottom: var(--spacing-md);
          }

          .nav-item:last-child {
            margin-bottom: 0;
          }

          .nav-link {
            display: block;
            padding: var(--spacing-md);
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
