# Modern Podcast Website: Quickstart Guide

This guide provides instructions for setting up, developing, testing, and deploying the Modern Podcast Website.

## Prerequisites

- Node.js 18.x or later
- npm 9.x or later
- Git

## Setup Instructions

1. Clone the repository:

```bash
git clone https://github.com/your-org/podcast-website.git
cd podcast-website
```

2. Install dependencies:

```bash
npm install
```

3. Create required directories:

```bash
mkdir -p public/audio public/images/episodes public/images/branding
```

## Development Workflow

### Starting the Development Server

```bash
npm run dev
```

This will start the Next.js development server at http://localhost:3000.

### Project Structure

```
podcast-website/
├── public/               # Static assets
│   ├── audio/            # Episode audio files
│   └── images/           # Images for episodes and branding
├── src/                  # Source code
│   ├── components/       # React components
│   ├── pages/            # Next.js pages
│   ├── styles/           # CSS modules
│   ├── data/             # Mock data files
│   └── utils/            # Utility functions
├── tests/                # Test files
└── next.config.js        # Next.js configuration
```

### Key Files

- `src/pages/index.js` - Landing page with featured episode
- `src/pages/episodes/index.js` - Episodes listing page
- `src/pages/episodes/[slug].js` - Individual episode page
- `src/pages/about.js` - About page
- `src/pages/faq.js` - FAQ page
- `src/data/episodes.js` - Mock episode data
- `src/data/podcast.js` - Podcast information
- `src/data/faq.js` - FAQ items

## Mock Data

The website uses static mock data for 20 podcast episodes. To modify this data:

1. Edit the corresponding files in `src/data/`
2. Ensure the data follows the schemas defined in `specs/002-modern-podcast-website/contracts/`

### Adding a New Episode

1. Add the episode object to `src/data/episodes.js`
2. Add audio file to `public/audio/`
3. Add cover image to `public/images/episodes/`

## Testing

### Running Tests

```bash
# Run all tests
npm test

# Run unit tests
npm run test:unit

# Run integration tests
npm run test:integration

# Run E2E tests
npm run test:e2e
```

### Test Structure

- Unit tests: Test individual components and functions
- Integration tests: Test component interactions
- E2E tests: Test complete user flows

## Building for Production

```bash
npm run build
```

This will generate a static export in the `out` directory.

### Verifying the Build

```bash
npm run serve
```

This will serve the static build locally for verification.

## Deployment

The website is configured for deployment to static hosting services.

### Deploying to Netlify

1. Connect your GitHub repository to Netlify
2. Set the build command to `npm run build`
3. Set the publish directory to `out`

### Deploying to Vercel

```bash
npm run deploy:vercel
```

### Deploying to GitHub Pages

```bash
npm run deploy:github
```

## Performance Testing

To run Lighthouse tests locally:

```bash
npm run lighthouse
```

This will generate a report in the `lighthouse` directory.

## Accessibility Testing

To run accessibility checks:

```bash
npm run test:a11y
```

## Troubleshooting

### Common Issues

1. **Images not displaying**
   - Ensure images are in the correct directory
   - Check file paths in the data files

2. **Audio not playing**
   - Verify audio files are in the correct format (MP3)
   - Check browser console for errors

3. **Styling issues**
   - Clear browser cache
   - Ensure CSS modules are properly imported

### Getting Help

If you encounter any issues not covered here, please:

1. Check the [GitHub issues](https://github.com/your-org/podcast-website/issues)
2. Consult the documentation in the `docs` directory
3. Reach out to the development team

## Next Steps

After setup, you might want to:

1. Customize the podcast information in `src/data/podcast.js`
2. Replace the mock episodes with your own content
3. Adjust the styling to match your brand
4. Add analytics tracking
5. Configure social sharing options
