import episodes, { Episode } from '../../../src/data/episodes';

describe('Episode Data Model', () => {
  test('episodes array should not be empty', () => {
    expect(episodes.length).greaterThan(0);
  });

  test('episodes array should contain exactly 20 episodes', () => {
    expect(episodes.length).equal(20);
  });

  test('each episode should have required fields', () => {
    episodes.forEach(episode => {
      expect(episode).property('id');
      expect(episode).property('slug');
      expect(episode).property('title');
      expect(episode).property('description');
      expect(episode).property('publicationDate');
      expect(episode).property('duration');
      expect(episode).property('audioFile');
      expect(episode).property('coverImage');
      expect(episode).property('featured');
      expect(episode).property('category');
      expect(episode).property('episodeNumber');
      expect(episode).property('hosts');
    });
  });

  test('episode IDs should be unique', () => {
    const ids = episodes.map(episode => episode.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).equal(episodes.length);
  });

  test('episode slugs should be unique', () => {
    const slugs = episodes.map(episode => episode.slug);
    const uniqueSlugs = new Set(slugs);
    expect(uniqueSlugs.size).equal(episodes.length);
  });

  test('episode slugs should be URL-friendly', () => {
    const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
    episodes.forEach(episode => {
      expect(episode.slug).match(slugRegex);
    });
  });

  test('episode durations should be positive numbers', () => {
    episodes.forEach(episode => {
      expect(episode.duration).greaterThan(0);
    });
  });

  test('episode publication dates should be valid ISO dates', () => {
    episodes.forEach(episode => {
      expect(() => new Date(episode.publicationDate)).not.throw();
      expect(isNaN(new Date(episode.publicationDate).getTime())).equal(false);
    });
  });

  test('episode hosts array should not be empty', () => {
    episodes.forEach(episode => {
      expect(Array.isArray(episode.hosts)).equal(true);
      expect(episode.hosts.length).greaterThan(0);
    });
  });

  test('exactly one episode should be featured', () => {
    const featuredEpisodes = episodes.filter(episode => episode.featured);
    expect(featuredEpisodes.length).equal(1);
  });

  test('episode numbers should be sequential', () => {
    const episodeNumbers = episodes.map(episode => episode.episodeNumber).sort((a, b) => a - b);
    for (let i = 0; i < episodeNumbers.length; i++) {
      expect(episodeNumbers[i]).equal(i + 1);
    }
  });
});
