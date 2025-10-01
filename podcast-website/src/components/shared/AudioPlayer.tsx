import React, { useState, useEffect, useRef } from 'react';
import { Episode } from '../../data/episodes';
import { formatDuration } from '../../utils/formatters';

interface AudioPlayerProps {
  episode: Episode | null;
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onEnded: () => void;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({
  episode,
  isPlaying,
  onPlay,
  onPause,
  onEnded,
}: AudioPlayerProps) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isDragging, setIsDragging] = useState(false);

  // Update audio element when episode changes
  useEffect(() => {
    if (!audioRef.current) return;

    if (episode) {
      audioRef.current.src = episode.audioFile;
      audioRef.current.load();
      setCurrentTime(0);
      setDuration(episode.duration);

      if (isPlaying) {
        audioRef.current.play().catch(error => {
          console.error('Error playing audio:', error);
          onPause();
        });
      }
    }
  }, [episode, onPause]);

  // Handle play/pause changes
  useEffect(() => {
    if (!audioRef.current || !episode) return;

    if (isPlaying) {
      audioRef.current.play().catch(error => {
        console.error('Error playing audio:', error);
        onPause();
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, episode, onPause]);

  // Update time display
  useEffect(() => {
    if (!audioRef.current || !episode) return;

    const handleTimeUpdate = () => {
      if (!isDragging && audioRef.current) {
        setCurrentTime(audioRef.current.currentTime);
      }
    };

    const handleLoadedMetadata = () => {
      if (audioRef.current) {
        setDuration(audioRef.current.duration);
      }
    };

    const handleEnded = () => {
      onEnded();
    };

    audioRef.current.addEventListener('timeupdate', handleTimeUpdate);
    audioRef.current.addEventListener('loadedmetadata', handleLoadedMetadata);
    audioRef.current.addEventListener('ended', handleEnded);

    return () => {
      if (audioRef.current) {
        audioRef.current.removeEventListener('timeupdate', handleTimeUpdate);
        audioRef.current.removeEventListener('loadedmetadata', handleLoadedMetadata);
        audioRef.current.removeEventListener('ended', handleEnded);
      }
    };
  }, [episode, isDragging, onEnded]);

  // Handle volume changes
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  // Handle playback rate changes
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.playbackRate = playbackRate;
  }, [playbackRate]);

  const handlePlayPause = () => {
    if (isPlaying) {
      onPause();
    } else {
      onPlay();
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current || !audioRef.current || !episode) return;

    const rect = progressBarRef.current.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    const newTime = pos * duration;

    setCurrentTime(newTime);
    audioRef.current.currentTime = newTime;
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handlePlaybackRateChange = () => {
    // Cycle through common playback rates: 1 -> 1.25 -> 1.5 -> 2 -> 0.75 -> 1
    const rates = [1, 1.25, 1.5, 2, 0.75];
    const currentIndex = rates.indexOf(playbackRate);
    const nextIndex = (currentIndex + 1) % rates.length;
    setPlaybackRate(rates[nextIndex]);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Calculate progress percentage
  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  if (!episode) {
    return null;
  }

  return (
    <div className="audio-player">
      <audio ref={audioRef} preload="metadata" />

      <div className="player-content">
        <div className="player-info">
          <div className="episode-info">
            <h4 className="now-playing">Now Playing</h4>
            <h3 className="episode-title">{episode.title}</h3>
          </div>

          <div className="player-controls">
            <button
              className="control-button rewind-button"
              onClick={() => {
                if (audioRef.current) {
                  audioRef.current.currentTime = Math.max(0, currentTime - 15);
                }
              }}
              aria-label="Rewind 15 seconds"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.5 3C17.15 3 21.08 6.03 22.47 10.22L20.1 11C19.05 7.81 16.04 5.5 12.5 5.5C10.54 5.5 8.77 6.22 7.38 7.38L10 10H3V3L5.6 5.6C7.45 4 9.85 3 12.5 3ZM10 12V22H8V14H6V12H10ZM18 14V20C18 21.11 17.11 22 16 22H14C12.89 22 12 21.1 12 20V14C12 12.89 12.89 12 14 12H16C17.11 12 18 12.9 18 14ZM16 14H14V20H16V14Z" />
              </svg>
              <span className="sr-only">Rewind 15 seconds</span>
            </button>

            <button
              className="control-button play-pause-button"
              onClick={handlePlayPause}
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
              <span className="sr-only">{isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <button
              className="control-button forward-button"
              onClick={() => {
                if (audioRef.current) {
                  audioRef.current.currentTime = Math.min(duration, currentTime + 30);
                }
              }}
              aria-label="Forward 30 seconds"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.92 13C18.85 12.46 18.72 11.94 18.53 11.44C18.32 10.89 18.05 10.37 17.72 9.89C16.69 8.38 15.04 7.3 13.15 7.08C13.38 7.03 13.61 7 13.85 7C16.78 7 19.19 9.18 19.82 12.06L22 11.24C20.94 7.04 17.4 4 13.85 4C13.58 4 13.31 4.03 13.04 4.07C10.37 4.41 8.03 6.13 6.92 8.56C6.55 9.41 6.31 10.32 6.21 11.27C6.08 12.63 6.33 14.05 6.93 15.32C7.19 15.87 7.5 16.4 7.92 16.88C9.65 18.86 12.37 19.74 14.95 19.06C16.4 18.7 17.8 17.83 18.73 16.66C19.85 15.23 20.35 13.47 20.17 11.8C20.11 11.1 19.96 10.4 19.73 9.73L21.74 8.88C22.03 9.74 22.22 10.64 22.29 11.57C22.56 14 21.83 16.5 20.21 18.54C18.93 20.14 17.03 21.32 14.97 21.79C11.79 22.6 8.19 21.5 5.83 18.87C5.16 18.11 4.62 17.24 4.24 16.29C3.31 14.29 3.13 11.93 3.63 9.85C4.06 8.03 5.03 6.4 6.33 5.14C7.62 3.88 9.24 2.97 11 2.65C11.28 2.61 11.56 2.58 11.85 2.56C16.27 2.31 20.61 4.9 22.08 9.24L23.81 8.62C22.04 3.46 16.94 0.11 11.69 0.5C10.82 0.57 9.95 0.75 9.11 1.03C7 1.71 5.15 3.03 3.75 4.85C2.35 6.67 1.62 8.85 1.61 11.06C1.61 11.37 1.62 11.68 1.66 12C1.84 13.75 2.42 15.46 3.4 16.94C4.38 18.42 5.74 19.66 7.4 20.47C9.06 21.29 10.94 21.68 12.83 21.61C14.7 21.54 16.54 21.03 18.12 20.11C20.78 18.56 22.51 15.72 22.84 12.59C22.94 11.73 22.91 10.87 22.78 10.01L18.92 13Z" />
              </svg>
              <span className="sr-only">Forward 30 seconds</span>
            </button>
          </div>
        </div>

        <div className="progress-container">
          <span className="time current-time">{formatTime(currentTime)}</span>

          <div
            className="progress-bar"
            ref={progressBarRef}
            onClick={handleSeek}
            role="slider"
            aria-label="Audio progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPercentage}
          >
            <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
          </div>

          <span className="time total-time">{formatTime(duration)}</span>
        </div>

        <div className="secondary-controls">
          <div className="volume-control">
            <button
              className="control-button volume-button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? (
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                </svg>
              ) : volume > 0.5 ? (
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z" />
                </svg>
              )}
            </button>

            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="volume-slider"
              aria-label="Volume"
            />
          </div>

          <button
            className="control-button speed-button"
            onClick={handlePlaybackRateChange}
            aria-label={`Playback speed: ${playbackRate}x`}
          >
            {playbackRate}x
          </button>
        </div>
      </div>

      <style jsx>{`
        .audio-player {
          background-color: var(--color-primary-dark);
          color: white;
          padding: var(--spacing-md);
          border-radius: var(--border-radius-md);
          box-shadow: var(--shadow-md);
          margin-bottom: var(--spacing-lg);
        }

        .player-content {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }

        .player-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .episode-info {
          flex: 1;
          min-width: 0; /* Allow text to truncate */
        }

        .now-playing {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin: 0;
          opacity: 0.8;
        }

        .episode-title {
          margin: 0;
          font-size: 1.1rem;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .player-controls {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
        }

        .control-button {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--spacing-sm);
          border-radius: 50%;
          transition: background-color var(--transition-fast);
        }

        .control-button:hover {
          background-color: rgba(255, 255, 255, 0.1);
        }

        .control-button svg {
          width: 24px;
          height: 24px;
        }

        .play-pause-button {
          background-color: var(--color-secondary);
          width: 48px;
          height: 48px;
        }

        .play-pause-button:hover {
          background-color: var(--color-secondary-dark);
        }

        .progress-container {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
        }

        .time {
          font-size: 0.875rem;
          font-family: monospace;
          min-width: 45px;
        }

        .current-time {
          text-align: right;
        }

        .total-time {
          text-align: left;
        }

        .progress-bar {
          flex: 1;
          height: 6px;
          background-color: rgba(255, 255, 255, 0.2);
          border-radius: 3px;
          cursor: pointer;
          position: relative;
        }

        .progress-fill {
          height: 100%;
          background-color: var(--color-secondary);
          border-radius: 3px;
          position: absolute;
          top: 0;
          left: 0;
        }

        .secondary-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .volume-control {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
        }

        .volume-slider {
          width: 80px;
          height: 4px;
          -webkit-appearance: none;
          appearance: none;
          background-color: rgba(255, 255, 255, 0.2);
          border-radius: 2px;
        }

        .volume-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background-color: white;
          cursor: pointer;
        }

        .volume-slider::-moz-range-thumb {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background-color: white;
          cursor: pointer;
          border: none;
        }

        .speed-button {
          font-weight: var(--font-weight-bold);
          font-size: 0.875rem;
          padding: var(--spacing-sm) var(--spacing-md);
          border-radius: var(--border-radius-sm);
        }

        @media (max-width: 768px) {
          .player-info {
            flex-direction: column;
            align-items: flex-start;
            gap: var(--spacing-md);
          }

          .player-controls {
            width: 100%;
            justify-content: space-between;
          }

          .secondary-controls {
            flex-direction: column;
            gap: var(--spacing-md);
            align-items: flex-start;
          }

          .volume-control {
            width: 100%;
          }

          .volume-slider {
            flex: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default AudioPlayer;
