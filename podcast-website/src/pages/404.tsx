import React from 'react';
import Link from 'next/link';
import Layout from '../components/layout/Layout';
import podcast from '../data/podcast';

const Custom404 = () => {
  return (
    <Layout
      activePage="home"
      podcast={podcast}
      title="Page Not Found"
      description="The page you're looking for doesn't exist."
    >
      <div className="container">
        <div className="error-container">
          <div className="error-content">
            <h1 className="error-code">404</h1>
            <h2 className="error-title">Page Not Found</h2>
            <p className="error-message">
              {`Oops! The page you're looking for doesn't exist or has been moved.`}
            </p>

            <div className="error-actions">
              <Link href="/" className="home-button">
                Back to Home
              </Link>

              <Link href="/episodes/" className="episodes-button">
                Browse Episodes
              </Link>
            </div>
          </div>

          <div className="error-image">
            <svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle
                cx="250"
                cy="250"
                r="200"
                fill="var(--color-primary-light)"
                fillOpacity="0.2"
              />
              <path
                d="M316.5 184.5C316.5 206.5 298.5 224.5 276.5 224.5C254.5 224.5 236.5 206.5 236.5 184.5C236.5 162.5 254.5 144.5 276.5 144.5C298.5 144.5 316.5 162.5 316.5 184.5Z"
                stroke="var(--color-primary)"
                strokeWidth="8"
              />
              <path
                d="M236.5 184.5C236.5 206.5 218.5 224.5 196.5 224.5C174.5 224.5 156.5 206.5 156.5 184.5C156.5 162.5 174.5 144.5 196.5 144.5C218.5 144.5 236.5 162.5 236.5 184.5Z"
                stroke="var(--color-primary)"
                strokeWidth="8"
              />
              <path
                d="M156.5 184.5V304.5"
                stroke="var(--color-primary)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M316.5 184.5V304.5"
                stroke="var(--color-primary)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M156.5 244.5H316.5"
                stroke="var(--color-primary)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M156.5 304.5H316.5"
                stroke="var(--color-primary)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M196.5 244.5V304.5"
                stroke="var(--color-primary)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M236.5 244.5V304.5"
                stroke="var(--color-primary)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M276.5 244.5V304.5"
                stroke="var(--color-primary)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M196.5 344.5C196.5 344.5 196.5 384.5 236.5 384.5C276.5 384.5 276.5 344.5 276.5 344.5"
                stroke="var(--color-primary)"
                strokeWidth="8"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        <div className="suggestions">
          <h3 className="suggestions-title">You might be interested in:</h3>
          <ul className="suggestions-list">
            <li>
              <Link href="/" className="suggestion-link">
                Home Page
              </Link>
            </li>
            <li>
              <Link href="/episodes/" className="suggestion-link">
                All Episodes
              </Link>
            </li>
            <li>
              <Link href="/about/" className="suggestion-link">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/faq/" className="suggestion-link">
                FAQ
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <style jsx>{`
        .error-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-xl);
          align-items: center;
          padding: var(--spacing-xxl) 0;
        }

        .error-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .error-code {
          font-size: 6rem;
          font-weight: var(--font-weight-bold);
          margin: 0;
          line-height: 1;
          color: var(--color-primary);
        }

        .error-title {
          font-size: 2.5rem;
          margin: var(--spacing-md) 0;
        }

        .error-message {
          font-size: 1.2rem;
          margin-bottom: var(--spacing-lg);
          color: var(--color-text-light);
        }

        .error-actions {
          display: flex;
          gap: var(--spacing-md);
          margin-top: var(--spacing-md);
        }

        .home-button {
          display: inline-block;
          background-color: var(--color-primary);
          color: white;
          padding: var(--spacing-md) var(--spacing-lg);
          border-radius: var(--border-radius-md);
          text-decoration: none;
          font-weight: var(--font-weight-medium);
          transition: background-color var(--transition-fast);
        }

        .home-button:hover {
          background-color: var(--color-primary-dark);
          text-decoration: none;
        }

        .episodes-button {
          display: inline-block;
          background-color: transparent;
          color: var(--color-primary);
          padding: var(--spacing-md) var(--spacing-lg);
          border-radius: var(--border-radius-md);
          text-decoration: none;
          font-weight: var(--font-weight-medium);
          border: 1px solid var(--color-primary);
          transition:
            background-color var(--transition-fast),
            color var(--transition-fast);
        }

        .episodes-button:hover {
          background-color: var(--color-primary);
          color: white;
          text-decoration: none;
        }

        .error-image {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .error-image svg {
          width: 100%;
          max-width: 400px;
          height: auto;
        }

        .suggestions {
          margin: var(--spacing-xl) 0 var(--spacing-xxl);
          text-align: center;
        }

        .suggestions-title {
          font-size: 1.5rem;
          margin-bottom: var(--spacing-md);
        }

        .suggestions-list {
          display: flex;
          justify-content: center;
          gap: var(--spacing-xl);
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .suggestion-link {
          color: var(--color-primary);
          text-decoration: none;
          font-weight: var(--font-weight-medium);
          transition: color var(--transition-fast);
        }

        .suggestion-link:hover {
          color: var(--color-primary-dark);
          text-decoration: underline;
        }

        @media (max-width: 992px) {
          .error-container {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .error-content {
            align-items: center;
            order: 2;
          }

          .error-image {
            order: 1;
          }

          .error-image svg {
            max-width: 300px;
          }
        }

        @media (max-width: 768px) {
          .error-code {
            font-size: 4rem;
          }

          .error-title {
            font-size: 2rem;
          }

          .error-actions {
            flex-direction: column;
            width: 100%;
          }

          .home-button,
          .episodes-button {
            width: 100%;
            text-align: center;
          }

          .suggestions-list {
            flex-direction: column;
            gap: var(--spacing-md);
          }
        }
      `}</style>
    </Layout>
  );
};

export default Custom404;
