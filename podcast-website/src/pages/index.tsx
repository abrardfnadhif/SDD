import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../components/layout/Layout';
import AudioPlayer from '../components/shared/AudioPlayer';
import EpisodeCard from '../components/episodes/EpisodeCard';
import episodes from '../data/episodes';
import podcast from '../data/podcast';
import { getFeaturedEpisode } from '../utils/filters';

const HomePage = () => {
  const [currentEpisode, setCurrentEpisode] = useState<(typeof episodes)[0] | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Get featured episode or latest episode if none is featured
  const featuredEpisode = getFeaturedEpisode(episodes) || episodes[0];

  // Get recent episodes (excluding featured)
  const recentEpisodes = episodes.filter(episode => episode.id !== featuredEpisode.id).slice(0, 3);

  const handlePlayEpisode = (episode: (typeof episodes)[0]) => {
    setCurrentEpisode(episode);
    setIsPlaying(true);
  };

  const handlePlay = () => {
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  const handleEnded = () => {
    setIsPlaying(false);
  };

  return (
    <Layout activePage="home" podcast={podcast}>
      <div className="container">
        <section className="hero">
          <div className="hero-content">
            <h1 className="hero-title">{podcast.title}</h1>
            <p className="hero-description">{podcast.description}</p>

            <div className="subscription-links">
              <a
                href="https://podcasts.apple.com/podcast"
                target="_blank"
                rel="noopener noreferrer"
                className="subscription-button apple"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7.74 4.86c.4-1.17 1.52-2.14 2.8-2.14.13 0 .25.01.37.03.06.01.12.03.18.04.4.11.75.32 1.04.6.07.07.14.16.21.24.06.08.12.17.17.27.09.15.16.32.21.5.05.18.08.37.08.57 0 .2-.03.39-.08.57-.05.18-.12.35-.21.5-.05.1-.11.19-.17.27-.07.08-.14.17-.21.24-.29.28-.64.49-1.04.6-.06.01-.12.03-.18.04-.12.02-.24.03-.37.03-1.28 0-2.4-.97-2.8-2.14-.08-.23-.12-.48-.12-.73 0-.25.04-.5.12-.73zm11.31 10.93c-.18.33-.39.67-.63 1.02-.34.51-.67.93-1.02 1.27-.4.4-.75.67-1.05.8-.42.2-.83.3-1.23.3-.32 0-.65-.06-.99-.18-.33-.12-.65-.28-.95-.48-.3-.19-.57-.38-.79-.56-.33-.26-.68-.39-1.05-.39-.37 0-.72.13-1.05.39-.22.18-.49.37-.79.56-.3.2-.62.36-.95.48-.34.12-.67.18-.99.18-.4 0-.81-.1-1.23-.3-.3-.13-.65-.4-1.05-.8-.35-.34-.68-.76-1.02-1.27-.24-.35-.45-.69-.63-1.02-.31-.58-.52-1.11-.63-1.59-.04-.16-.07-.32-.09-.48-.02-.16-.03-.33-.03-.5 0-.41.08-.82.24-1.21.16-.41.38-.79.67-1.12.28-.33.61-.6.99-.79.38-.2.8-.3 1.25-.3.35 0 .71.06 1.08.18.36.12.69.27.98.45.29.18.55.35.79.51.23.16.46.24.68.24.22 0 .45-.08.68-.24.24-.16.5-.33.79-.51.29-.18.62-.33.98-.45.37-.12.73-.18 1.08-.18.45 0 .87.1 1.25.3.38.19.71.46.99.79.29.33.51.71.67 1.12.16.39.24.8.24 1.21 0 .17-.01.34-.03.5-.02.16-.05.32-.09.48-.11.48-.32 1.01-.63 1.59z" />
                </svg>
                Apple Podcasts
              </a>

              <a
                href="https://open.spotify.com/show"
                target="_blank"
                rel="noopener noreferrer"
                className="subscription-button spotify"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.92 14.5c-.2.3-.6.4-.9.2-2.5-1.5-5.7-1.9-9.4-1-1.4.3-1.6-.6-.4-1 4.1-1 7.5-.5 10.4 1.2.4.2.5.6.3.9zm1.3-2.9c-.3.4-.7.5-1.1.3-2.9-1.7-7.2-2.3-10.6-1.2-.5.1-1-.1-1.2-.5-.1-.5.1-1 .6-1.2 3.9-1.2 8.6-.6 12 1.4.3.2.4.7.3 1.2zm.1-3c-3.4-2-9-2.2-12.3-1.2-.5.2-1.1-.1-1.3-.6-.2-.5.1-1.1.6-1.3 3.7-1.1 9.9-.9 13.8 1.4.5.3.7.9.4 1.4-.3.4-.9.6-1.2.3z" />
                </svg>
                Spotify
              </a>

              <a
                href="https://podcasts.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="subscription-button google"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm0-18c4.411 0 8 3.589 8 8s-3.589 8-8 8-8-3.589-8-8 3.589-8 8-8zm-2 5v6l5-3-5-3z" />
                </svg>
                Google Podcasts
              </a>
            </div>
          </div>

          <div className="hero-image">
            <Image
              src={podcast.coverArt}
              alt={podcast.title}
              width={400}
              height={400}
              priority
              className="cover-art"
            />
          </div>
        </section>

        {currentEpisode && (
          <div className="player-container">
            <AudioPlayer
              episode={currentEpisode}
              isPlaying={isPlaying}
              onPlay={handlePlay}
              onPause={handlePause}
              onEnded={handleEnded}
            />
          </div>
        )}

        <section className="featured-episode">
          <h2 className="section-title">Featured Episode</h2>
          <EpisodeCard episode={featuredEpisode} isFeatured={true} onPlay={handlePlayEpisode} />
        </section>

        <section className="recent-episodes">
          <div className="section-header">
            <h2 className="section-title">Recent Episodes</h2>
            <Link href="/episodes/" className="view-all-link">
              View All Episodes
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
              </svg>
            </Link>
          </div>

          <div className="episodes-grid">
            {recentEpisodes.map(episode => (
              <div key={episode.id} className="episode-item">
                <EpisodeCard episode={episode} onPlay={handlePlayEpisode} />
              </div>
            ))}
          </div>
        </section>

        <section className="about-section">
          <div className="about-content">
            <h2 className="section-title">About the Podcast</h2>
            <p className="about-description">{podcast.longDescription.split('\n\n')[0]}</p>
            <Link href="/about/" className="about-link">
              Learn More About Us
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
              </svg>
            </Link>
          </div>

          <div className="hosts-preview">
            <h3 className="hosts-title">Meet the Hosts</h3>
            <div className="hosts-list">
              {podcast.hosts.map(host => (
                <div key={host.name} className="host-preview">
                  <div className="host-avatar">
                    <Image
                      src={host.avatar}
                      alt={host.name}
                      width={80}
                      height={80}
                      className="avatar-image"
                    />
                  </div>
                  <div className="host-info">
                    <h4 className="host-name">{host.name}</h4>
                    <p className="host-role">{host.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <style jsx>{`
        .hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-xl);
          align-items: center;
          padding: var(--spacing-xl) 0;
          margin-bottom: var(--spacing-xxl);
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }

        .hero-title {
          font-size: 3rem;
          line-height: 1.2;
          margin: 0;
          color: var(--color-primary);
        }

        .hero-description {
          font-size: 1.25rem;
          line-height: 1.5;
          margin: 0 0 var(--spacing-lg);
          color: var(--color-text);
        }

        .subscription-links {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-md);
          margin-top: var(--spacing-md);
        }

        .subscription-button {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          padding: var(--spacing-sm) var(--spacing-md);
          border-radius: var(--border-radius-md);
          font-size: 0.9rem;
          font-weight: var(--font-weight-medium);
          text-decoration: none;
          transition:
            background-color var(--transition-fast),
            color var(--transition-fast);
        }

        .subscription-button svg {
          width: 24px;
          height: 24px;
        }

        .subscription-button.apple {
          background-color: #5a5a5a;
          color: white;
        }

        .subscription-button.apple:hover {
          background-color: #333333;
        }

        .subscription-button.spotify {
          background-color: #1db954;
          color: white;
        }

        .subscription-button.spotify:hover {
          background-color: #1aa34a;
        }

        .subscription-button.google {
          background-color: #4285f4;
          color: white;
        }

        .subscription-button.google:hover {
          background-color: #3367d6;
        }

        .hero-image {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .cover-art {
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-lg);
        }

        .player-container {
          margin-bottom: var(--spacing-xl);
        }

        .featured-episode {
          margin-bottom: var(--spacing-xxl);
        }

        .section-title {
          font-size: 2rem;
          margin-bottom: var(--spacing-lg);
          color: var(--color-text);
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-lg);
        }

        .view-all-link {
          display: flex;
          align-items: center;
          color: var(--color-primary);
          font-weight: var(--font-weight-medium);
          text-decoration: none;
          transition: color var(--transition-fast);
        }

        .view-all-link:hover {
          color: var(--color-primary-dark);
          text-decoration: none;
        }

        .view-all-link svg {
          width: 20px;
          height: 20px;
          margin-left: var(--spacing-xs);
        }

        .recent-episodes {
          margin-bottom: var(--spacing-xxl);
        }

        .episodes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: var(--spacing-lg);
        }

        .about-section {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: var(--spacing-xl);
          padding: var(--spacing-xl);
          background-color: var(--color-surface);
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-sm);
          margin-bottom: var(--spacing-xxl);
        }

        .about-description {
          font-size: 1.1rem;
          line-height: 1.6;
          margin-bottom: var(--spacing-lg);
        }

        .about-link {
          display: inline-flex;
          align-items: center;
          color: var(--color-primary);
          font-weight: var(--font-weight-medium);
          text-decoration: none;
          transition: color var(--transition-fast);
        }

        .about-link:hover {
          color: var(--color-primary-dark);
          text-decoration: none;
        }

        .about-link svg {
          width: 20px;
          height: 20px;
          margin-left: var(--spacing-xs);
        }

        .hosts-title {
          font-size: 1.5rem;
          margin-bottom: var(--spacing-md);
        }

        .hosts-list {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }

        .host-preview {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
        }

        .host-avatar {
          flex-shrink: 0;
        }

        .avatar-image {
          border-radius: 50%;
          object-fit: cover;
        }

        .host-info {
          min-width: 0; /* Allow text to truncate */
        }

        .host-name {
          margin: 0 0 var(--spacing-xs);
          font-size: 1.1rem;
        }

        .host-role {
          margin: 0;
          font-size: 0.9rem;
          color: var(--color-text-light);
        }

        @media (max-width: 992px) {
          .hero {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .hero-content {
            order: 2;
          }

          .hero-image {
            order: 1;
          }

          .subscription-links {
            justify-content: center;
          }

          .about-section {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .episodes-grid {
            grid-template-columns: 1fr;
          }

          .section-header {
            flex-direction: column;
            align-items: flex-start;
            gap: var(--spacing-sm);
          }

          .section-title {
            font-size: 1.75rem;
          }
        }
      `}</style>
    </Layout>
  );
};

export default HomePage;
