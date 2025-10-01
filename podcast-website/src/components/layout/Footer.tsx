import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PodcastInfo } from '../../data/podcast';

interface FooterProps {
  podcast: PodcastInfo;
}

const Footer: React.FC<FooterProps> = ({ podcast }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <Link href="/" className="footer-logo">
              <Image
                src={podcast.coverArt}
                alt={podcast.title}
                width={80}
                height={80}
                className="footer-logo-image"
              />
            </Link>
            <p className="footer-description">{podcast.description}</p>
          </div>

          <div className="footer-links">
            <div className="footer-nav">
              <h3 className="footer-heading">Navigation</h3>
              <ul className="footer-nav-list">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/episodes/">Episodes</Link>
                </li>
                <li>
                  <Link href="/about/">About</Link>
                </li>
                <li>
                  <Link href="/faq/">FAQ</Link>
                </li>
              </ul>
            </div>

            <div className="footer-social">
              <h3 className="footer-heading">Connect</h3>
              <ul className="social-links">
                {Object.entries(podcast.socialLinks).map(([platform, url]) => (
                  <li key={platform}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow on ${platform}`}
                      className="social-link"
                    >
                      {getSocialIcon(platform)}
                      <span>{capitalizeFirstLetter(platform)}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-subscribe">
              <h3 className="footer-heading">Subscribe</h3>
              <ul className="subscribe-links">
                <li>
                  <a
                    href="https://podcasts.apple.com/podcast"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="subscribe-link"
                  >
                    Apple Podcasts
                  </a>
                </li>
                <li>
                  <a
                    href="https://open.spotify.com/show"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="subscribe-link"
                  >
                    Spotify
                  </a>
                </li>
                <li>
                  <a
                    href="https://podcasts.google.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="subscribe-link"
                  >
                    Google Podcasts
                  </a>
                </li>
                <li>
                  <a
                    href="/rss.xml"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="subscribe-link"
                  >
                    RSS Feed
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">{podcast.copyright.replace(/\d{4}/, currentYear.toString())}</p>
          <p className="attribution">
            <a
              href="#"
              onClick={e => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="back-to-top"
              aria-label="Back to top"
            >
              Back to top ↑
            </a>
          </p>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background-color: var(--color-primary-dark);
          color: white;
          padding: var(--spacing-xl) 0;
          margin-top: var(--spacing-xxl);
        }

        .footer-content {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--spacing-xl);
          margin-bottom: var(--spacing-xl);
        }

        .footer-brand {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .footer-logo {
          margin-bottom: var(--spacing-md);
          display: block;
        }

        .footer-logo-image {
          border-radius: 12px;
        }

        .footer-description {
          max-width: 400px;
          margin-bottom: 0;
          color: rgba(255, 255, 255, 0.8);
        }

        .footer-links {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: var(--spacing-lg);
        }

        .footer-heading {
          color: white;
          font-size: 1.1rem;
          margin-bottom: var(--spacing-md);
        }

        .footer-nav-list,
        .social-links,
        .subscribe-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-nav-list li,
        .social-links li,
        .subscribe-links li {
          margin-bottom: var(--spacing-sm);
        }

        .footer-nav-list a,
        .social-link,
        .subscribe-link {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          transition: color var(--transition-fast);
          display: inline-flex;
          align-items: center;
        }

        .footer-nav-list a:hover,
        .social-link:hover,
        .subscribe-link:hover {
          color: white;
          text-decoration: none;
        }

        .social-link svg {
          margin-right: var(--spacing-sm);
          width: 20px;
          height: 20px;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: var(--spacing-lg);
          border-top: 1px solid rgba(255, 255, 255, 0.2);
        }

        .copyright {
          margin: 0;
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.9rem;
        }

        .attribution {
          margin: 0;
        }

        .back-to-top {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          transition: color var(--transition-fast);
        }

        .back-to-top:hover {
          color: white;
          text-decoration: none;
        }

        @media (min-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr 2fr;
          }
        }

        @media (max-width: 576px) {
          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
          }

          .copyright {
            margin-bottom: var(--spacing-sm);
          }
        }
      `}</style>
    </footer>
  );
};

// Helper functions
const capitalizeFirstLetter = (string: string): string => {
  return string.charAt(0).toUpperCase() + string.slice(1);
};

const getSocialIcon = (platform: string): JSX.Element => {
  switch (platform.toLowerCase()) {
    case 'twitter':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case 'email':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm0 22c-5.514 0-10-4.486-10-10s4.486-10 10-10 10 4.486 10 10-4.486 10-10 10zm-2-12c0 .557-.447 1.008-1 1.008s-1-.45-1-1.008c0-.557.447-1.008 1-1.008s1 .452 1 1.008zm0 2h-2v6h2v-6zm3 0h-2v6h2v-2.861c0-1.722 2.002-1.881 2.002 0v2.861h1.998v-3.359c0-3.284-3.128-3.164-4-1.548v-1.093z" />
        </svg>
      );
  }
};

export default Footer;
