# Modern Podcast Website

A sleek, modern podcast website built with Next.js and static site generation. This project provides a complete solution for podcast creators to showcase their content with a beautiful, accessible, and performant website.

## Features

- **Landing Page**: Showcase a featured episode and recent content
- **Episodes Page**: Browse all episodes with sorting and filtering options
- **Episode Detail**: Dedicated page for each episode with show notes and sharing options
- **About Page**: Information about the podcast and its hosts
- **FAQ Page**: Organized questions and answers with category navigation
- **Responsive Design**: Optimized for all devices from mobile to desktop
- **Accessibility**: WCAG 2.1 AA compliant with keyboard navigation and screen reader support
- **Performance**: Static site generation for optimal loading speed and SEO
- **Audio Player**: Custom audio player with playback controls and progress tracking

## Tech Stack

- **Framework**: Next.js 14 with static export
- **Language**: TypeScript
- **Styling**: CSS-in-JSX with styled-jsx
- **Testing**: Jest, React Testing Library, and Cypress
- **Performance**: Optimized images, lazy loading, and minimal JavaScript

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm 9.x or later

### Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/podcast-website.git
cd podcast-website
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
podcast-website/
├── public/               # Static assets
│   ├── audio/           # Episode audio files
│   └── images/          # Images for episodes and branding
├── src/                 # Source code
│   ├── components/      # React components
│   │   ├── layout/     # Layout components (Header, Footer)
│   │   ├── ui/         # UI components (buttons, controls)
│   │   ├── episodes/   # Episode-related components
│   │   └── shared/     # Shared components
│   ├── pages/          # Next.js pages
│   ├── styles/         # Global styles
│   ├── data/           # Mock data files
│   └── utils/          # Utility functions
└── tests/              # Test files
    ├── unit/           # Unit tests
    ├── integration/    # Integration tests
    └── e2e/            # End-to-end tests
```

## Customization

### Podcast Information

Update the podcast details in `src/data/podcast.ts`:

- Title, description, and cover art
- Host information and social links
- Categories and other metadata

### Episodes

Manage episodes in `src/data/episodes.ts`:

- Add, edit, or remove episodes
- Set featured episode by setting `featured: true`
- Organize episodes by categories and tags

### Styling

Customize the look and feel by modifying:

- Global variables in `src/styles/globals.css`
- Component-specific styles in their respective files

## Building for Production

```bash
npm run build
```

This will generate a static export in the `out` directory, which can be deployed to any static hosting service.

## Testing

```bash
# Run all tests
npm test

# Run unit tests
npm run test:watch

# Run E2E tests
npm run test:e2e

# Run accessibility tests
npm run test:a11y

# Run performance tests
npm run lighthouse
```

## Deployment

The website is configured for deployment to static hosting services:

### Netlify

1. Connect your GitHub repository to Netlify
2. Set the build command to `npm run build`
3. Set the publish directory to `out`

### Vercel

```bash
npm run deploy:vercel
```

### GitHub Pages

```bash
npm run deploy:github
```

## Performance Optimization

This project follows best practices for web performance:

- Static pre-rendering of all pages
- Image optimization with Next.js Image component
- Minimal JavaScript bundle size (<150KB)
- Efficient CSS with styled-jsx
- Lazy loading of below-the-fold content

## Accessibility

Accessibility features include:

- Semantic HTML structure
- ARIA attributes for interactive elements
- Keyboard navigation support
- Focus management for modals and dialogs
- Color contrast compliance
- Screen reader announcements

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Android Chrome)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Next.js team for the amazing framework
- The podcast community for inspiration
