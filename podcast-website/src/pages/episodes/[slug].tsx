import React, { useState } from 'react';
import { GetStaticPaths, GetStaticProps } from 'next';
import { useRouter } from 'next/router';
import Layout from '../../components/layout/Layout';
import EpisodeDetail from '../../components/episodes/EpisodeDetail';
import AudioPlayer from '../../components/shared/AudioPlayer';
import episodes from '../../data/episodes';
import podcast from '../../data/podcast';

interface EpisodePageProps {
  episode: (typeof episodes)[0];
}

const EpisodePage = ({ episode }: EpisodePageProps) => {
  const router = useRouter();
  const [isPlaying, setIsPlaying] = useState(false);

  // If the page is not yet generated, show a loading state
  if (router.isFallback) {
    return (
      <Layout activePage="episodes" podcast={podcast}>
        <div className="container">
          <div className="loading">Loading episode...</div>
        </div>
      </Layout>
    );
  }

  const handlePlay = () => {
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  const handleEnded = () => {
    setIsPlaying(false);
  };

  const handleShare = (episode: (typeof episodes)[0], platform: string) => {
    const url = `${podcast.websiteUrl}/episodes/${episode.slug}/`;
    const text = `Check out this episode of ${podcast.title}: ${episode.title}`;

    let shareUrl = '';

    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        break;
      case 'copy':
        navigator.clipboard
          .writeText(url)
          .then(() => {
            alert('Link copied to clipboard!');
          })
          .catch(err => {
            console.error('Could not copy text: ', err);
          });
        return;
    }

    if (shareUrl) {
      window.open(shareUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <Layout
      activePage="episodes"
      podcast={podcast}
      title={episode.title}
      description={episode.description}
      ogImage={episode.coverImage}
    >
      <div className="container">
        <div className="player-container">
          <AudioPlayer
            episode={episode}
            isPlaying={isPlaying}
            onPlay={handlePlay}
            onPause={handlePause}
            onEnded={handleEnded}
          />
        </div>

        <EpisodeDetail episode={episode} onPlay={handlePlay} onShare={handleShare} />
      </div>

      <style jsx>{`
        .loading {
          text-align: center;
          padding: var(--spacing-xxl) 0;
          font-size: 1.2rem;
          color: var(--color-text-light);
        }

        .player-container {
          margin-bottom: var(--spacing-xl);
        }
      `}</style>
    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  // Generate paths for all episodes
  const paths = episodes.map(episode => ({
    params: { slug: episode.slug },
  }));

  return {
    paths,
    fallback: false, // Show 404 for non-existent slugs
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  // Find the episode with the matching slug
  const episode = episodes.find(ep => ep.slug === params?.slug);

  // If episode not found, return 404
  if (!episode) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      episode,
    },
  };
};

export default EpisodePage;
