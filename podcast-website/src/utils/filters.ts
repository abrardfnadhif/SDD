import { Episode } from '../data/episodes';

export type SortOption = 'date' | 'title' | 'duration';

export interface FilterOptions {
  category?: string;
  tag?: string;
  length?: 'short' | 'medium' | 'long';
}

/**
 * Sort episodes by the specified criteria
 * @param episodes Array of episodes to sort
 * @param sortBy Sort criteria
 * @returns Sorted array of episodes
 */
export const sortEpisodes = (episodes: Episode[], sortBy: SortOption): Episode[] => {
  const sortedEpisodes = [...episodes];

  switch (sortBy) {
    case 'date':
      return sortedEpisodes.sort(
        (a, b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime()
      );
    case 'title':
      return sortedEpisodes.sort((a, b) => a.title.localeCompare(b.title));
    case 'duration':
      return sortedEpisodes.sort((a, b) => b.duration - a.duration);
    default:
      return sortedEpisodes;
  }
};

/**
 * Filter episodes based on specified criteria
 * @param episodes Array of episodes to filter
 * @param filters Filter criteria
 * @returns Filtered array of episodes
 */
export const filterEpisodes = (episodes: Episode[], filters: FilterOptions): Episode[] => {
  return episodes.filter(episode => {
    // Filter by category
    if (filters.category && episode.category !== filters.category) {
      return false;
    }

    // Filter by tag
    if (filters.tag && (!episode.tags || !episode.tags.includes(filters.tag))) {
      return false;
    }

    // Filter by length
    if (filters.length) {
      const durationInMinutes = episode.duration / 60;

      switch (filters.length) {
        case 'short':
          if (durationInMinutes >= 15) return false;
          break;
        case 'medium':
          if (durationInMinutes < 15 || durationInMinutes > 30) return false;
          break;
        case 'long':
          if (durationInMinutes <= 30) return false;
          break;
      }
    }

    return true;
  });
};

/**
 * Get all unique categories from episodes
 * @param episodes Array of episodes
 * @returns Array of unique categories
 */
export const getUniqueCategories = (episodes: Episode[]): string[] => {
  const categories = episodes.map(episode => episode.category);
  return [...new Set(categories)].sort();
};

/**
 * Get all unique tags from episodes
 * @param episodes Array of episodes
 * @returns Array of unique tags
 */
export const getUniqueTags = (episodes: Episode[]): string[] => {
  const tags = episodes.flatMap(episode => episode.tags || []);
  return [...new Set(tags)].sort();
};

/**
 * Get featured episode
 * @param episodes Array of episodes
 * @returns Featured episode or undefined if none found
 */
export const getFeaturedEpisode = (episodes: Episode[]): Episode | undefined => {
  return episodes.find(episode => episode.featured);
};

/**
 * Search episodes by query string
 * @param episodes Array of episodes to search
 * @param query Search query
 * @returns Array of matching episodes
 */
export const searchEpisodes = (episodes: Episode[], query: string): Episode[] => {
  if (!query.trim()) return episodes;

  const normalizedQuery = query.toLowerCase().trim();

  return episodes.filter(episode => {
    // Search in title
    if (episode.title.toLowerCase().includes(normalizedQuery)) {
      return true;
    }

    // Search in description
    if (episode.description.toLowerCase().includes(normalizedQuery)) {
      return true;
    }

    // Search in long description
    if (
      episode.longDescription &&
      episode.longDescription.toLowerCase().includes(normalizedQuery)
    ) {
      return true;
    }

    // Search in tags
    if (episode.tags && episode.tags.some(tag => tag.toLowerCase().includes(normalizedQuery))) {
      return true;
    }

    // Search in hosts
    if (episode.hosts.some(host => host.toLowerCase().includes(normalizedQuery))) {
      return true;
    }

    // Search in guests
    if (
      episode.guests &&
      episode.guests.some(guest => guest.toLowerCase().includes(normalizedQuery))
    ) {
      return true;
    }

    return false;
  });
};
