import React from 'react';
import Image from 'next/image';
import { Episode } from '../../data/episodes';
import { formatDate, formatDurationLong } from '../../utils/formatters';

interface EpisodeDetailProps {
  episode: Episode;
  onPlay: (episode: Episode) => void;
  onShare: (episode: Episode, platform: string) => void;
}

const EpisodeDetail: React.FC<EpisodeDetailProps> = ({
  episode,
  onPlay,
  onShare,
}: EpisodeDetailProps) => {
  const handlePlay = () => {
    onPlay(episode);
  };

  const handleShare = (platform: string) => {
    onShare(episode, platform);
  };

  return (
    <div className="episode-detail">
      <div className="episode-header">
        <div className="episode-cover">
          <Image
            src={episode.coverImage}
            alt={`Cover image for ${episode.title}`}
            width={400}
            height={400}
            className="cover-image"
          />
        </div>

        <div className="episode-info">
          <div className="episode-meta">
            <span className="episode-number">Episode {episode.episodeNumber}</span>
            {episode.season && <span className="episode-season">Season {episode.season}</span>}
            <span className="episode-date">{formatDate(episode.publicationDate)}</span>
          </div>

          <h1 className="episode-title">{episode.title}</h1>

          <p className="episode-description">{episode.description}</p>

          <div className="episode-stats">
            <div className="stat">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
                <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
              </svg>
              <span>{formatDurationLong(episode.duration)}</span>
            </div>

            <div className="stat">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
              </svg>
              <span>{episode.category}</span>
            </div>

            {episode.tags && episode.tags.length > 0 && (
              <div className="episode-tags">
                {episode.tags.map(tag => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="episode-actions">
            <button
              className="play-button"
              onClick={handlePlay}
              aria-label={`Play episode: ${episode.title}`}
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
              Play Episode
            </button>

            <div className="share-buttons">
              <button
                className="share-button"
                onClick={() => handleShare('twitter')}
                aria-label="Share on Twitter"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                </svg>
              </button>

              <button
                className="share-button"
                onClick={() => handleShare('facebook')}
                aria-label="Share on Facebook"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                </svg>
              </button>

              <button
                className="share-button"
                onClick={() => handleShare('linkedin')}
                aria-label="Share on LinkedIn"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </button>

              <button
                className="share-button"
                onClick={() => handleShare('copy')}
                aria-label="Copy link"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="episode-content">
        {episode.longDescription && (
          <div className="episode-long-description">
            {episode.longDescription.split('\n\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        )}

        {episode.showNotes && (
          <div className="episode-show-notes">
            <h2>Show Notes</h2>
            <div
              className="show-notes-content"
              dangerouslySetInnerHTML={{ __html: markdownToHtml(episode.showNotes) }}
            />
          </div>
        )}

        {episode.guests && episode.guests.length > 0 && (
          <div className="episode-guests">
            <h2>Guests</h2>
            <ul className="guests-list">
              {episode.guests.map(guest => (
                <li key={guest} className="guest-item">
                  {guest}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <style jsx>{`
        .episode-detail {
          margin-bottom: var(--spacing-xxl);
        }

        .episode-header {
          display: grid;
          grid-template-columns: 400px 1fr;
          gap: var(--spacing-xl);
          margin-bottom: var(--spacing-xl);
        }

        .episode-cover {
          border-radius: var(--border-radius-md);
          overflow: hidden;
          box-shadow: var(--shadow-md);
        }

        .cover-image {
          width: 100%;
          height: auto;
          display: block;
        }

        .episode-info {
          display: flex;
          flex-direction: column;
        }

        .episode-meta {
          display: flex;
          gap: var(--spacing-md);
          margin-bottom: var(--spacing-sm);
          font-size: 0.9rem;
          color: var(--color-text-light);
        }

        .episode-title {
          font-size: 2.5rem;
          margin-top: 0;
          margin-bottom: var(--spacing-md);
          line-height: 1.2;
        }

        .episode-description {
          font-size: 1.2rem;
          margin-bottom: var(--spacing-lg);
          line-height: 1.5;
        }

        .episode-stats {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-md);
          margin-bottom: var(--spacing-lg);
        }

        .stat {
          display: flex;
          align-items: center;
          gap: var(--spacing-xs);
          color: var(--color-text-light);
          font-size: 0.9rem;
        }

        .stat svg {
          width: 18px;
          height: 18px;
        }

        .episode-tags {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-xs);
        }

        .tag {
          background-color: var(--color-primary-light);
          color: white;
          padding: 4px 8px;
          border-radius: var(--border-radius-sm);
          font-size: 0.8rem;
        }

        .episode-actions {
          display: flex;
          align-items: center;
          gap: var(--spacing-lg);
          margin-top: auto;
          padding-top: var(--spacing-lg);
        }

        .play-button {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          background-color: var(--color-primary);
          color: white;
          border: none;
          border-radius: var(--border-radius-md);
          padding: var(--spacing-md) var(--spacing-lg);
          font-size: 1rem;
          font-weight: var(--font-weight-medium);
          cursor: pointer;
          transition: background-color var(--transition-fast);
        }

        .play-button:hover {
          background-color: var(--color-primary-dark);
        }

        .play-button svg {
          width: 24px;
          height: 24px;
        }

        .share-buttons {
          display: flex;
          gap: var(--spacing-sm);
        }

        .share-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: var(--color-surface);
          border: 1px solid var(--color-border);
          color: var(--color-text);
          cursor: pointer;
          transition:
            background-color var(--transition-fast),
            color var(--transition-fast);
        }

        .share-button:hover {
          background-color: var(--color-primary);
          color: white;
          border-color: var(--color-primary);
        }

        .share-button svg {
          width: 20px;
          height: 20px;
        }

        .episode-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .episode-long-description {
          font-size: 1.1rem;
          line-height: 1.7;
          margin-bottom: var(--spacing-xl);
        }

        .episode-long-description p {
          margin-bottom: var(--spacing-md);
        }

        .episode-show-notes {
          margin-bottom: var(--spacing-xl);
        }

        .episode-show-notes h2 {
          font-size: 1.5rem;
          margin-bottom: var(--spacing-md);
        }

        .show-notes-content {
          line-height: 1.6;
        }

        .show-notes-content h2 {
          font-size: 1.3rem;
          margin-top: var(--spacing-lg);
          margin-bottom: var(--spacing-sm);
        }

        .show-notes-content h3 {
          font-size: 1.1rem;
          margin-top: var(--spacing-md);
          margin-bottom: var(--spacing-sm);
        }

        .show-notes-content ul,
        .show-notes-content ol {
          margin-bottom: var(--spacing-md);
          padding-left: var(--spacing-lg);
        }

        .show-notes-content li {
          margin-bottom: var(--spacing-xs);
        }

        .show-notes-content a {
          color: var(--color-primary);
          text-decoration: none;
        }

        .show-notes-content a:hover {
          text-decoration: underline;
        }

        .episode-guests {
          margin-bottom: var(--spacing-xl);
        }

        .episode-guests h2 {
          font-size: 1.5rem;
          margin-bottom: var(--spacing-md);
        }

        .guests-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .guest-item {
          padding: var(--spacing-md);
          background-color: var(--color-surface);
          border-radius: var(--border-radius-md);
          margin-bottom: var(--spacing-sm);
          box-shadow: var(--shadow-sm);
        }

        @media (max-width: 992px) {
          .episode-header {
            grid-template-columns: 300px 1fr;
          }

          .episode-title {
            font-size: 2rem;
          }
        }

        @media (max-width: 768px) {
          .episode-header {
            grid-template-columns: 1fr;
            gap: var(--spacing-lg);
          }

          .episode-cover {
            max-width: 300px;
            margin: 0 auto;
          }

          .episode-actions {
            flex-direction: column;
            align-items: flex-start;
            gap: var(--spacing-md);
          }

          .play-button {
            width: 100%;
            justify-content: center;
          }

          .share-buttons {
            width: 100%;
            justify-content: space-between;
          }
        }
      `}</style>
    </div>
  );
};

// Simple markdown to HTML converter for show notes
const markdownToHtml = (markdown: string): string => {
  let html = markdown
    // Headers
    .replace(/^## (.*$)/gm, '<h2>$1</h2>')
    .replace(/^### (.*$)/gm, '<h3>$1</h3>')
    // Links
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
    )
    // Lists
    .replace(/^\s*-\s+(.*$)/gm, '<li>$1</li>')
    // Bold
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    // Italic
    .replace(/\*(.*?)\*/g, '<em>$1</em>');

  // Wrap list items in ul tags
  html = html.replace(/<li>.*?<\/li>(\n<li>.*?<\/li>)*/gs, match => {
    return '<ul>' + match + '</ul>';
  });

  // Convert line breaks to paragraphs
  const paragraphs = html.split('\n\n');
  html = paragraphs
    .map(p => {
      if (p.trim() === '') return '';
      if (p.startsWith('<h2>') || p.startsWith('<h3>') || p.startsWith('<ul>')) {
        return p;
      }
      return `<p>${p}</p>`;
    })
    .join('');

  return html;
};

export default EpisodeDetail;
