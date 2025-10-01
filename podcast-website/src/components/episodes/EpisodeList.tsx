import React, { useState, useEffect } from 'react';
import { Episode } from '@/data/episodes';
import { FilterOptions, SortOption, filterEpisodes, sortEpisodes } from '@/utils/filters';
import EpisodeCard from '@/components/episodes/EpisodeCard';
import SortControl from '@/components/ui/SortControl';
import FilterControl from '@/components/ui/FilterControl';

interface EpisodeListProps {
  episodes: Episode[];
  onEpisodeSelect: (episode: Episode) => void;
  initialSortBy?: SortOption;
  initialFilters?: FilterOptions;
}

const EpisodeList: React.FC<EpisodeListProps> = ({
  episodes,
  onEpisodeSelect,
  initialSortBy = 'date',
  initialFilters = {},
}: EpisodeListProps) => {
  const [sortBy, setSortBy] = useState<SortOption>(initialSortBy);
  const [filters, setFilters] = useState<FilterOptions>(initialFilters);
  const [filteredEpisodes, setFilteredEpisodes] = useState<Episode[]>([]);

  // Extract unique categories and tags for filters
  const categories = [...new Set(episodes.map(episode => episode.category))];
  const tags = [...new Set(episodes.flatMap(episode => episode.tags || []))];

  // Apply sorting and filtering
  useEffect(() => {
    let result = [...episodes];

    // Apply filters
    result = filterEpisodes(result, filters);

    // Apply sorting
    result = sortEpisodes(result, sortBy);

    setFilteredEpisodes(result);
  }, [episodes, sortBy, filters]);

  const handleSortChange = (newSortBy: SortOption) => {
    setSortBy(newSortBy);
  };

  const handleFilterChange = (filterType: keyof FilterOptions, value: string | null) => {
    setFilters(prev => {
      if (value === null) {
        const newFilters = { ...prev };
        delete newFilters[filterType];
        return newFilters;
      }
      return { ...prev, [filterType]: value };
    });
  };

  return (
    <div className="episode-list">
      <div className="controls">
        <div className="filters">
          <FilterControl
            filterType="category"
            options={categories.map(category => ({
              value: category,
              label: category,
              count: episodes.filter(e => e.category === category).length,
            }))}
            currentValue={filters.category || null}
            onChange={value => handleFilterChange('category', value)}
          />

          <FilterControl
            filterType="tag"
            options={tags.map(tag => ({
              value: tag,
              label: tag,
              count: episodes.filter(e => e.tags?.includes(tag)).length,
            }))}
            currentValue={filters.tag || null}
            onChange={value => handleFilterChange('tag', value)}
          />

          <FilterControl
            filterType="length"
            options={[
              {
                value: 'short',
                label: 'Short (<15min)',
                count: episodes.filter(e => e.duration < 900).length,
              },
              {
                value: 'medium',
                label: 'Medium (15-30min)',
                count: episodes.filter(e => e.duration >= 900 && e.duration <= 1800).length,
              },
              {
                value: 'long',
                label: 'Long (>30min)',
                count: episodes.filter(e => e.duration > 1800).length,
              },
            ]}
            currentValue={filters.length || null}
            onChange={value => handleFilterChange('length', value)}
          />
        </div>

        <div className="sorting">
          <SortControl
            options={[
              { value: 'date', label: 'Newest First' },
              { value: 'title', label: 'Title A-Z' },
              { value: 'duration', label: 'Duration' },
            ]}
            currentValue={sortBy}
            onChange={handleSortChange}
          />
        </div>
      </div>

      <div className="results-info">
        <p>
          {filteredEpisodes.length === 1
            ? '1 episode found'
            : `${filteredEpisodes.length} episodes found`}
          {Object.keys(filters).length > 0 && ' with selected filters'}
        </p>

        {Object.keys(filters).length > 0 && (
          <button
            className="clear-filters"
            onClick={() => setFilters({})}
            aria-label="Clear all filters"
          >
            Clear Filters
          </button>
        )}
      </div>

      {filteredEpisodes.length > 0 ? (
        <div className="episodes-grid">
          {filteredEpisodes.map(episode => (
            <div key={episode.id} className="episode-item">
              <EpisodeCard episode={episode} onPlay={onEpisodeSelect} />
            </div>
          ))}
        </div>
      ) : (
        <div className="no-results">
          <p>No episodes found matching your filters.</p>
          <button className="clear-filters" onClick={() => setFilters({})}>
            Clear All Filters
          </button>
        </div>
      )}

      <style jsx>{`
        .episode-list {
          margin-bottom: var(--spacing-xxl);
        }

        .controls {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: var(--spacing-md);
          margin-bottom: var(--spacing-lg);
          padding: var(--spacing-md);
          background-color: var(--color-surface);
          border-radius: var(--border-radius-md);
          box-shadow: var(--shadow-sm);
        }

        .filters {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-md);
        }

        .results-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-md);
          font-size: 0.9rem;
          color: var(--color-text-light);
        }

        .clear-filters {
          background: none;
          border: none;
          color: var(--color-primary);
          font-size: 0.9rem;
          cursor: pointer;
          padding: 0;
          text-decoration: underline;
        }

        .clear-filters:hover {
          color: var(--color-primary-dark);
        }

        .episodes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: var(--spacing-lg);
        }

        .no-results {
          text-align: center;
          padding: var(--spacing-xl);
          background-color: var(--color-surface);
          border-radius: var(--border-radius-md);
          box-shadow: var(--shadow-sm);
        }

        @media (max-width: 768px) {
          .controls {
            flex-direction: column;
          }

          .filters,
          .sorting {
            width: 100%;
          }

          .episodes-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default EpisodeList;
