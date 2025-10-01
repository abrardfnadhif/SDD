import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Episode } from '../../data/episodes';
import { formatDate, formatDuration } from '../../utils/formatters';

interface EpisodeCardProps {
  episode: Episode;
  isFeatured?: boolean;
  onPlay: (episode: Episode) => void;
}

const EpisodeCard: React.FC<EpisodeCardProps> = ({
  episode,
  isFeatured = false,
  onPlay,
}: EpisodeCardProps) => {
  const handlePlay = (e: React.MouseEvent) => {
    e.preventDefault();
    onPlay(episode);
  };

  return (
    <div className={`episode-card ${isFeatured ? 'featured' : ''}`}>
      <div className="episode-image">
        <Image
          src={episode.coverImage}
          alt={`Cover image for ${episode.title}`}
          width={isFeatured ? 400 : 200}
          height={isFeatured ? 400 : 200}
          className="cover-image"
        />
        <button
          className="play-button"
          onClick={handlePlay}
          aria-label={`Play episode: ${episode.title}`}
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      </div>

      <div className="episode-content">
        <div className="episode-meta">
          <span className="episode-number">Episode {episode.episodeNumber}</span>
          <span className="episode-date">{formatDate(episode.publicationDate)}</span>
        </div>

        <h3 className="episode-title">
          <Link href={`/episodes/${episode.slug}/`}>{episode.title}</Link>
        </h3>

        <p className="episode-description">
          {isFeatured ? episode.description : truncateDescription(episode.description)}
        </p>

        <div className="episode-footer">
          <span className="episode-duration">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
              <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
            </svg>
            {formatDuration(episode.duration)}
          </span>

          {episode.category && <span className="episode-category">{episode.category}</span>}

          {!isFeatured && (
            <Link href={`/episodes/${episode.slug}/`} className="episode-link">
              View Details
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
              </svg>
            </Link>
          )}
        </div>
      </div>

      <style jsx>{`
        .episode-card {
          display: flex;
          flex-direction: column;
          background-color: var(--color-surface);
          border-radius: var(--border-radius-md);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          transition:
            transform var(--transition-normal),
            box-shadow var(--transition-normal);
        }

        .episode-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
        }

        .episode-card.featured {
          flex-direction: ${isFeatured ? 'row' : 'column'};
          box-shadow: var(--shadow-md);
        }

        .episode-image {
          position: relative;
          width: 100%;
          height: ${isFeatured ? 'auto' : '200px'};
          overflow: hidden;
        }

        .featured .episode-image {
          flex: 0 0 ${isFeatured ? '400px' : '100%'};
          max-width: ${isFeatured ? '400px' : '100%'};
        }

        .cover-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-normal);
        }

        .episode-card:hover .cover-image {
          transform: scale(1.05);
        }

        .play-button {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: ${isFeatured ? '80px' : '60px'};
          height: ${isFeatured ? '80px' : '60px'};
          background-color: var(--color-primary);
          border: none;
          border-radius: 50%;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          opacity: 0.9;
          transition:
            opacity var(--transition-fast),
            transform var(--transition-fast);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
        }

        .play-button svg {
          width: ${isFeatured ? '40px' : '30px'};
          height: ${isFeatured ? '40px' : '30px'};
          margin-left: 4px; /* Optical centering for play icon */
        }

        .play-button:hover {
          opacity: 1;
          transform: translate(-50%, -50%) scale(1.1);
        }

        .episode-content {
          padding: var(--spacing-md);
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .featured .episode-content {
          padding: ${isFeatured ? 'var(--spacing-lg)' : 'var(--spacing-md)'};
        }

        .episode-meta {
          display: flex;
          justify-content: space-between;
          margin-bottom: var(--spacing-sm);
          font-size: 0.875rem;
          color: var(--color-text-light);
        }

        .episode-title {
          margin-top: 0;
          margin-bottom: var(--spacing-sm);
          font-size: ${isFeatured ? '1.75rem' : '1.25rem'};
          line-height: 1.3;
        }

        .episode-title a {
          color: var(--color-text);
          text-decoration: none;
          transition: color var(--transition-fast);
        }

        .episode-title a:hover {
          color: var(--color-primary);
          text-decoration: none;
        }

        .episode-description {
          margin-bottom: var(--spacing-md);
          color: var(--color-text);
          flex: 1;
          line-height: 1.5;
        }

        .featured .episode-description {
          font-size: ${isFeatured ? '1.1rem' : '1rem'};
        }

        .episode-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: auto;
          font-size: 0.875rem;
        }

        .episode-duration {
          display: flex;
          align-items: center;
          color: var(--color-text-light);
        }

        .episode-duration svg {
          width: 16px;
          height: 16px;
          margin-right: 4px;
        }

        .episode-category {
          background-color: var(--color-primary-light);
          color: white;
          padding: 4px 8px;
          border-radius: var(--border-radius-sm);
          font-size: 0.75rem;
          font-weight: var(--font-weight-medium);
        }

        .episode-link {
          display: flex;
          align-items: center;
          color: var(--color-primary);
          font-weight: var(--font-weight-medium);
          text-decoration: none;
          transition: color var(--transition-fast);
        }

        .episode-link:hover {
          color: var(--color-primary-dark);
          text-decoration: none;
        }

        .episode-link svg {
          width: 16px;
          height: 16px;
          margin-left: 4px;
        }

        @media (max-width: 768px) {
          .episode-card.featured {
            flex-direction: column;
          }

          .featured .episode-image {
            flex: 0 0 100%;
            max-width: 100%;
            height: 250px;
          }

          .episode-title {
            font-size: ${isFeatured ? '1.5rem' : '1.25rem'};
          }

          .featured .episode-description {
            font-size: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

// Helper function to truncate description
const truncateDescription = (description: string, maxLength = 120): string => {
  if (description.length <= maxLength) return description;
  return description.slice(0, maxLength) + '...';
};

export default EpisodeCard;
