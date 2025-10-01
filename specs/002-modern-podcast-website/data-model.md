# Data Model: Modern Podcast Website

This document defines the data structures for the modern podcast website. Since this is a static site with no database, these models represent the structure of the mock data files that will be used throughout the application.

## Core Entities

### Episode

Represents a single podcast episode.

| Field | Type | Description | Validation Rules |
|-------|------|-------------|------------------|
| id | String | Unique identifier for the episode | Required, unique |
| slug | String | URL-friendly identifier | Required, unique, lowercase, no spaces |
| title | String | Episode title | Required, max 100 chars |
| description | String | Short episode description | Required, max 300 chars |
| longDescription | String | Full episode description with details | Optional, supports markdown |
| publicationDate | String (ISO date) | Date when episode was published | Required, valid ISO format |
| duration | Number | Duration in seconds | Required, positive integer |
| audioFile | String | Path to audio file | Required, valid path |
| coverImage | String | Path to episode cover image | Required, valid path |
| featured | Boolean | Whether episode is featured on homepage | Default: false |
| showNotes | String | Detailed notes about the episode | Optional, supports markdown |
| category | String | Primary category of the episode | Required, from predefined list |
| tags | Array<String> | Tags for filtering and categorization | Optional, array of strings |
| episodeNumber | Number | Sequential episode number | Required, positive integer |
| season | Number | Season number | Optional, positive integer |
| hosts | Array<String> | Names of hosts for this episode | Required, at least one |
| guests | Array<String> | Names of guests for this episode | Optional |
| socialLinks | Object | Links for sharing on social platforms | Optional |

#### Example:

```json
{
  "id": "ep001",
  "slug": "getting-started-with-podcasting",
  "title": "Getting Started with Podcasting",
  "description": "Learn the basics of starting your own podcast with minimal equipment and maximum impact.",
  "longDescription": "In this episode, we dive deep into the world of podcasting...",
  "publicationDate": "2025-08-15T10:00:00Z",
  "duration": 1845,
  "audioFile": "/audio/ep001.mp3",
  "coverImage": "/images/episodes/ep001.jpg",
  "featured": true,
  "showNotes": "## Equipment mentioned\n\n- Blue Yeti microphone\n- Audacity\n- Zencastr\n\n## Resources\n\n- [Podcasting Guide](https://example.com)\n- [Equipment List](https://example.com/equipment)",
  "category": "Tutorial",
  "tags": ["beginner", "equipment", "recording"],
  "episodeNumber": 1,
  "season": 1,
  "hosts": ["Alex Johnson"],
  "guests": ["Sarah Smith", "Mike Williams"],
  "socialLinks": {
    "twitter": "https://twitter.com/share?text=Check out this episode",
    "facebook": "https://facebook.com/sharer/sharer.php?u=https://example.com/episodes/getting-started-with-podcasting"
  }
}
```

### Podcast

Represents the podcast show itself.

| Field | Type | Description | Validation Rules |
|-------|------|-------------|------------------|
| title | String | Podcast title | Required, max 100 chars |
| description | String | Short podcast description | Required, max 300 chars |
| longDescription | String | Full podcast description | Required, supports markdown |
| coverArt | String | Path to podcast cover art | Required, valid path |
| hosts | Array<Object> | Information about podcast hosts | Required, at least one |
| socialLinks | Object | Social media links | Required |
| categories | Array<String> | Podcast categories | Required, at least one |
| websiteUrl | String | URL to the podcast website | Required, valid URL |
| copyright | String | Copyright information | Required |
| language | String | Podcast language | Required, ISO language code |

#### Host Object Structure:

| Field | Type | Description | Validation Rules |
|-------|------|-------------|------------------|
| name | String | Host's name | Required |
| bio | String | Host's biography | Required |
| avatar | String | Path to host's avatar image | Required, valid path |
| role | String | Host's role in the podcast | Optional |
| socialLinks | Object | Host's social media links | Optional |

#### Example:

```json
{
  "title": "Modern Podcast",
  "description": "A sleek, modern podcast about technology, design, and creativity.",
  "longDescription": "Modern Podcast explores the intersection of technology, design, and creativity...",
  "coverArt": "/images/branding/podcast-cover.jpg",
  "hosts": [
    {
      "name": "Alex Johnson",
      "bio": "Alex is a technology enthusiast with over 10 years of experience in the industry.",
      "avatar": "/images/branding/alex.jpg",
      "role": "Host & Producer",
      "socialLinks": {
        "twitter": "https://twitter.com/alexj",
        "linkedin": "https://linkedin.com/in/alexj"
      }
    },
    {
      "name": "Jamie Smith",
      "bio": "Jamie is a UX designer and accessibility advocate.",
      "avatar": "/images/branding/jamie.jpg",
      "role": "Co-host",
      "socialLinks": {
        "twitter": "https://twitter.com/jamies",
        "dribbble": "https://dribbble.com/jamies"
      }
    }
  ],
  "socialLinks": {
    "twitter": "https://twitter.com/modernpodcast",
    "instagram": "https://instagram.com/modernpodcast",
    "facebook": "https://facebook.com/modernpodcast",
    "youtube": "https://youtube.com/c/modernpodcast"
  },
  "categories": ["Technology", "Design", "Creativity"],
  "websiteUrl": "https://modernpodcast.example.com",
  "copyright": "© 2025 Modern Podcast. All rights reserved.",
  "language": "en-US"
}
```

### FAQ Item

Represents a frequently asked question and its answer.

| Field | Type | Description | Validation Rules |
|-------|------|-------------|------------------|
| id | String | Unique identifier for the FAQ item | Required, unique |
| question | String | The question text | Required, max 200 chars |
| answer | String | The answer text | Required, supports markdown |
| category | String | Category for grouping related FAQs | Required |
| order | Number | Display order within category | Required, integer |

#### Example:

```json
{
  "id": "faq001",
  "question": "How can I listen to the podcast?",
  "answer": "You can listen to our podcast on this website, or subscribe through Apple Podcasts, Spotify, Google Podcasts, or any other podcast app by searching for 'Modern Podcast'.",
  "category": "Listening",
  "order": 1
}
```

## Data Relationships

### Entity Relationships

```
Podcast (1) ---> (*) Episode
       |
       v
     FAQ Item
```

- A Podcast has many Episodes
- A Podcast has many FAQ Items
- Episodes and FAQ Items are independent of each other

### Data Flow

1. The Podcast entity provides global information used across the site
2. Episodes are listed on the Episodes page and individually on Episode detail pages
3. The featured Episode (where featured=true) is displayed on the Landing page
4. FAQ Items are grouped by category and displayed on the FAQ page

## Mock Data Implementation

The mock data will be implemented as static JSON files in the project:

```
src/
└── data/
    ├── episodes.js     # Exports array of 20 episode objects
    ├── podcast.js      # Exports podcast information object
    └── faq.js          # Exports array of FAQ item objects
```

Each file will export the data structures as JavaScript objects/arrays, allowing them to be imported directly into components.

## Data Access Patterns

Since this is a static site with no database, data access will be handled through direct imports:

1. **Global Data**: Podcast information will be imported at the application level and made available through React context
2. **Episode Listing**: Episodes will be filtered, sorted, and paginated client-side
3. **Episode Details**: Individual episode data will be accessed by slug for detail pages
4. **Featured Episode**: The featured episode will be filtered from the episodes array
5. **FAQ Items**: FAQ items will be grouped by category for display

## Data Validation

Although there is no backend validation needed (static data), we will implement frontend validation to ensure data consistency:

1. Required fields are present
2. String lengths are within limits
3. Dates are in valid ISO format
4. URLs and file paths are valid
5. Numeric values are within expected ranges

This validation will be performed when importing the data to catch any issues during development.
