import podcast, { PodcastInfo, Host } from '../../../src/data/podcast';

describe('Podcast Data Model', () => {
  test('podcast object should exist', () => {
    expect(podcast).to.exist;
  });

  test('podcast should have required fields', () => {
    expect(podcast).property('title');
    expect(podcast).property('description');
    expect(podcast).property('longDescription');
    expect(podcast).property('coverArt');
    expect(podcast).property('hosts');
    expect(podcast).property('socialLinks');
    expect(podcast).property('categories');
    expect(podcast).property('websiteUrl');
    expect(podcast).property('copyright');
    expect(podcast).property('language');
  });

  test('podcast title should not be empty', () => {
    expect(podcast.title.length).greaterThan(0);
  });

  test('podcast description should not be empty', () => {
    expect(podcast.description.length).greaterThan(0);
  });

  test('podcast longDescription should be longer than description', () => {
    expect(podcast.longDescription.length).greaterThan(podcast.description.length);
  });

  test('podcast should have at least one host', () => {
    expect(Array.isArray(podcast.hosts)).equal(true);
    expect(podcast.hosts.length).greaterThan(0);
  });

  test('each host should have required fields', () => {
    podcast.hosts.forEach(host => {
      expect(host).property('name');
      expect(host).property('bio');
      expect(host).property('avatar');
    });
  });

  test('podcast should have at least one category', () => {
    expect(Array.isArray(podcast.categories)).equal(true);
    expect(podcast.categories.length).greaterThan(0);
  });

  test('podcast should have at least one social link', () => {
    expect(Object.keys(podcast.socialLinks).length).greaterThan(0);
  });

  test('podcast websiteUrl should be a valid URL', () => {
    const urlRegex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
    expect(podcast.websiteUrl).match(urlRegex);
  });

  test('podcast language should be a valid language code', () => {
    const languageCodeRegex = /^[a-z]{2}(-[A-Z]{2})?$/;
    expect(podcast.language).match(languageCodeRegex);
  });

  test('podcast hosts should have valid social links', () => {
    podcast.hosts.forEach(host => {
      if (host.socialLinks) {
        Object.values(host.socialLinks).forEach(link => {
          const urlRegex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
          expect(link).match(urlRegex);
        });
      }
    });
  });
});
