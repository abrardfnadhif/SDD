import React, { useState } from 'react';
import Layout from '../../components/layout/Layout';
import EpisodeList from '../../components/episodes/EpisodeList';
import AudioPlayer from '../../components/shared/AudioPlayer';
import episodes from '../../data/episodes';
import podcast from '../../data/podcast';

const EpisodesPage = () => {
  const [currentEpisode, setCurrentEpisode] = useState<(typeof episodes)[0] | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleEpisodeSelect = (episode: (typeof episodes)[0]) => {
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
    <Layout
      activePage="episodes"
      podcast={podcast}
      title="All Episodes"
      description="Browse and listen to all episodes of our podcast."
    >
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">All Episodes</h1>
          <p className="page-description">
            {`Browse through all ${episodes.length} episodes of ${podcast.title}. Use the filters to
            find exactly what you're looking for.`}
          </p>
        </div>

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

        <EpisodeList episodes={episodes} onEpisodeSelect={handleEpisodeSelect} />
      </div>

      <style jsx>{`
        .page-header {
          margin-bottom: var(--spacing-xl);
          text-align: center;
        }

        .page-title {
          font-size: 2.5rem;
          margin-bottom: var(--spacing-md);
          color: var(--color-text);
        }

        .page-description {
          font-size: 1.1rem;
          color: var(--color-text-light);
          max-width: 800px;
          margin: 0 auto;
        }

        .player-container {
          margin-bottom: var(--spacing-xl);
        }

        @media (max-width: 768px) {
          .page-title {
            font-size: 2rem;
          }

          .page-description {
            font-size: 1rem;
          }
        }
      `}</style>
    </Layout>
  );
};

export default EpisodesPage;
