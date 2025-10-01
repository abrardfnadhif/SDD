export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
}

const faqItems: FAQItem[] = [
  {
    id: 'faq001',
    question: 'How can I listen to the podcast?',
    answer:
      'You can listen to our podcast directly on this website, or subscribe through Apple Podcasts, Spotify, Google Podcasts, or any other podcast app by searching for "Modern Podcast". We release new episodes every Friday.',
    category: 'Listening',
    order: 1,
  },
  {
    id: 'faq002',
    question: 'Are podcast episodes available for download?',
    answer:
      'Yes, all our episodes are available for download. Simply click the download button next to any episode to save it for offline listening.',
    category: 'Listening',
    order: 2,
  },
  {
    id: 'faq003',
    question: 'Do you offer transcripts of the episodes?',
    answer:
      'Yes, we provide full transcripts for all episodes. You can find the transcript by clicking on the "Transcript" tab on any episode page. This makes our content accessible to everyone and also helps if you prefer reading or want to reference specific information.',
    category: 'Accessibility',
    order: 1,
  },
  {
    id: 'faq004',
    question: 'How can I support the podcast?',
    answer:
      'There are several ways to support Modern Podcast: 1) Leave a rating and review on Apple Podcasts or your preferred platform, 2) Share episodes with friends or on social media, 3) Join our Patreon community for exclusive content, or 4) Use our affiliate links when purchasing products mentioned on the show.',
    category: 'Support',
    order: 1,
  },
  {
    id: 'faq005',
    question: 'Can I suggest a topic for a future episode?',
    answer:
      'Absolutely! We love hearing from our listeners. You can suggest topics by sending us an email at suggestions@modernpodcast.example.com or by using the suggestion form on our Contact page.',
    category: 'Content',
    order: 1,
  },
  {
    id: 'faq006',
    question: 'How can I be a guest on the podcast?',
    answer: `We're always looking for knowledgeable guests to share insights with our audience. If you have expertise in podcasting, audio production, content creation, or related fields, please fill out the guest application form on our Contact page. Include information about your background, expertise, and potential topics you could discuss.`,
    category: 'Content',
    order: 2,
  },
  {
    id: 'faq007',
    question: 'Do you offer advertising or sponsorship opportunities?',
    answer: `Yes, we offer advertising and sponsorship opportunities for brands that align with our audience's interests. For more information about our listener demographics, rates, and available packages, please email partnerships@modernpodcast.example.com.`,
    category: 'Business',
    order: 1,
  },
  {
    id: 'faq008',
    question: 'Where can I find show notes and resources mentioned in episodes?',
    answer:
      'Show notes and all resources mentioned in each episode are available on the individual episode pages. Simply click on an episode and scroll down to the "Show Notes" section to find links, resources, and additional information.',
    category: 'Content',
    order: 3,
  },
  {
    id: 'faq009',
    question: 'How can I connect with other listeners?',
    answer:
      'We have an active community of listeners on our Discord server and Facebook group. Links to join these communities are in the footer of our website. We also encourage interaction on our social media channels and use the hashtag #ModernPodcast.',
    category: 'Community',
    order: 1,
  },
  {
    id: 'faq010',
    question: 'Is there a mobile app for the podcast?',
    answer: `We don't have a dedicated mobile app, but you can easily listen to our podcast on any podcast app including Apple Podcasts, Spotify, Google Podcasts, Overcast, Pocket Casts, and many others. Our website is also fully responsive and works great on mobile devices.`,
    category: 'Listening',
    order: 3,
  },
  {
    id: 'faq011',
    question: 'How do I report a technical issue with the website or an episode?',
    answer: `If you encounter any technical issues with our website or episodes, please email support@modernpodcast.example.com with details about the problem, including what device and browser you're using, and we'll address it as soon as possible.`,
    category: 'Technical',
    order: 1,
  },
  {
    id: 'faq012',
    question: 'Do you offer consulting services for aspiring podcasters?',
    answer:
      'Yes, both Alex and Jamie offer consulting services for podcast launch, production, and growth strategies. Visit our Services page for more information about consulting packages and how to book a session.',
    category: 'Business',
    order: 2,
  },
  {
    id: 'faq013',
    question: 'How often do you release new episodes?',
    answer:
      'We release new episodes every Friday. Occasionally, we also publish bonus episodes or special interviews mid-week, which are announced on our social media channels.',
    category: 'Content',
    order: 4,
  },
  {
    id: 'faq014',
    question: 'Can I use clips from the podcast in my own content?',
    answer:
      'We allow the use of short clips (under 60 seconds) from our episodes for non-commercial purposes, such as reviews or educational content, with proper attribution. For commercial use or longer excerpts, please contact us for permission at rights@modernpodcast.example.com.',
    category: 'Legal',
    order: 1,
  },
  {
    id: 'faq015',
    question: 'Do you have a newsletter?',
    answer:
      'Yes, we send out a weekly newsletter with episode announcements, behind-the-scenes content, and curated resources for podcasters. You can subscribe using the form in our website footer or on the Contact page.',
    category: 'Community',
    order: 2,
  },
];

export default faqItems;
