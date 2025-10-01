export interface Host {
  name: string;
  bio: string;
  avatar: string;
  role?: string;
  socialLinks?: {
    [key: string]: string;
  };
}

export interface PodcastInfo {
  title: string;
  description: string;
  longDescription: string;
  coverArt: string;
  hosts: Host[];
  socialLinks: {
    [key: string]: string;
  };
  categories: string[];
  websiteUrl: string;
  copyright: string;
  language: string;
}

const podcast: PodcastInfo = {
  title: 'Modern Podcast',
  description: 'A sleek, modern podcast about podcasting, technology, and creativity.',
  longDescription: `Modern Podcast is your go-to resource for all things podcasting. From technical tips to content strategy and audience growth, we cover everything you need to know to create and grow a successful podcast.

Hosted by industry veterans Alex Johnson and Jamie Smith, each episode delivers actionable insights, expert interviews, and the latest trends in the podcasting world. Whether you're just starting out or looking to take your existing podcast to the next level, Modern Podcast provides the guidance and inspiration you need.

New episodes are released every Friday, featuring in-depth discussions, step-by-step tutorials, and conversations with leading voices in the podcasting industry.`,
  coverArt: '/images/branding/podcast-cover.jpg',
  hosts: [
    {
      name: 'Alex Johnson',
      bio: 'Alex is a podcast producer and audio engineer with over 10 years of experience in the industry. Previously a radio host, Alex transitioned to podcasting in 2015 and has since produced shows with millions of downloads. Alex is passionate about helping new podcasters find their voice and build their audience.',
      avatar: '/images/branding/alex.jpg',
      role: 'Host & Producer',
      socialLinks: {
        twitter: 'https://twitter.com/alexj',
        linkedin: 'https://linkedin.com/in/alexj',
        instagram: 'https://instagram.com/alexj',
      },
    },
    {
      name: 'Jamie Smith',
      bio: 'Jamie is a digital marketing specialist and content strategist who has helped dozens of podcasts grow from obscurity to chart-topping success. With a background in audience development and brand strategy, Jamie brings a unique perspective on building engaged communities around podcast content.',
      avatar: '/images/branding/jamie.jpg',
      role: 'Co-host & Marketing Strategist',
      socialLinks: {
        twitter: 'https://twitter.com/jamies',
        linkedin: 'https://linkedin.com/in/jamies',
        instagram: 'https://instagram.com/jamies',
      },
    },
  ],
  socialLinks: {
    twitter: 'https://twitter.com/modernpodcast',
    instagram: 'https://instagram.com/modernpodcast',
    facebook: 'https://facebook.com/modernpodcast',
    youtube: 'https://youtube.com/c/modernpodcast',
    email: 'mailto:hello@modernpodcast.example.com',
  },
  categories: ['Technology', 'Business', 'Education'],
  websiteUrl: 'https://modernpodcast.example.com',
  copyright: '© 2025 Modern Podcast. All rights reserved.',
  language: 'en-US',
};

export default podcast;
