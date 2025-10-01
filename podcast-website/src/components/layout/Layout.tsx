import React from 'react';
import Head from 'next/head';
import Header from './Header';
import Footer from './Footer';
import { PodcastInfo } from '../../data/podcast';

interface LayoutProps {
  children: React.ReactNode;
  activePage: 'home' | 'episodes' | 'about' | 'faq';
  podcast: PodcastInfo;
  title?: string;
  description?: string;
  ogImage?: string;
}

const Layout: React.FC<LayoutProps> = ({
  children,
  activePage,
  podcast,
  title,
  description,
  ogImage,
}) => {
  const pageTitle = title ? `${title} | ${podcast.title}` : podcast.title;
  const pageDescription = description || podcast.description;
  const pageImage = ogImage || podcast.coverArt;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />

        {/* Open Graph / Social Media Meta Tags */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={pageImage} />
        <meta property="og:site_name" content={podcast.title} />

        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={pageImage} />
      </Head>

      <div className="site-container">
        <Header activePage={activePage} podcast={podcast} />

        <main id="main-content" className="main-content">
          {children}
        </main>

        <Footer podcast={podcast} />
      </div>

      <style jsx>{`
        .site-container {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }

        .main-content {
          flex: 1;
          padding: var(--spacing-lg) 0;
        }

        @media (max-width: 768px) {
          .main-content {
            padding: var(--spacing-md) 0;
          }
        }
      `}</style>
    </>
  );
};

export default Layout;
