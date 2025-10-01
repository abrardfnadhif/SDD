# Component Contracts

This document defines the props and interfaces for key components in the podcast website.

## Layout Components

### Header

```typescript
interface HeaderProps {
  activePage: 'home' | 'episodes' | 'about' | 'faq';
}
```

### Footer

```typescript
interface FooterProps {
  podcast: PodcastInfo;
}
```

### Layout

```typescript
interface LayoutProps {
  children: React.ReactNode;
  activePage: 'home' | 'episodes' | 'about' | 'faq';
  podcast: PodcastInfo;
}
```

## Episode Components

### EpisodeCard

```typescript
interface EpisodeCardProps {
  episode: Episode;
  isFeatured?: boolean;
  onPlay: (episode: Episode) => void;
}
```

### EpisodeList

```typescript
interface EpisodeListProps {
  episodes: Episode[];
  onEpisodeSelect: (episode: Episode) => void;
  sortBy: 'date' | 'title' | 'duration';
  filters: {
    category?: string;
    tag?: string;
    length?: 'short' | 'medium' | 'long';
  };
}
```

### EpisodeDetail

```typescript
interface EpisodeDetailProps {
  episode: Episode;
  onPlay: (episode: Episode) => void;
  onShare: (episode: Episode, platform: string) => void;
}
```

### AudioPlayer

```typescript
interface AudioPlayerProps {
  episode: Episode | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onPlay: () => void;
  onPause: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (volume: number) => void;
  onPlaybackRateChange: (rate: number) => void;
}
```

## Filter Components

### SortControl

```typescript
interface SortControlProps {
  options: Array<{
    value: string;
    label: string;
  }>;
  currentValue: string;
  onChange: (value: string) => void;
}
```

### FilterControl

```typescript
interface FilterControlProps {
  filterType: 'category' | 'tag' | 'length';
  options: Array<{
    value: string;
    label: string;
    count?: number;
  }>;
  currentValue: string | null;
  onChange: (value: string | null) => void;
}
```

## About Page Components

### HostProfile

```typescript
interface HostProfileProps {
  host: Host;
}
```

### PodcastInfo

```typescript
interface PodcastInfoProps {
  podcast: PodcastInfo;
}
```

## FAQ Components

### FAQCategory

```typescript
interface FAQCategoryProps {
  category: string;
  items: FAQItem[];
}
```

### FAQItem

```typescript
interface FAQItemProps {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}
```

## Shared UI Components

### Button

```typescript
interface ButtonProps {
  children: React.ReactNode;
  variant: 'primary' | 'secondary' | 'text';
  size: 'small' | 'medium' | 'large';
  icon?: React.ReactNode;
  disabled?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}
```

### IconButton

```typescript
interface IconButtonProps {
  icon: React.ReactNode;
  ariaLabel: string;
  variant: 'primary' | 'secondary' | 'text';
  size: 'small' | 'medium' | 'large';
  disabled?: boolean;
  onClick?: () => void;
}
```

### ShareButtons

```typescript
interface ShareButtonsProps {
  url: string;
  title: string;
  platforms: Array<'twitter' | 'facebook' | 'linkedin' | 'copy'>;
  onShare?: (platform: string) => void;
}
```

## Accessibility Contracts

All interactive components must:

1. Be keyboard navigable
2. Have appropriate ARIA attributes
3. Maintain focus management
4. Provide appropriate feedback for screen readers
5. Support high contrast mode

Example for the AudioPlayer component:

```typescript
// Accessibility requirements for AudioPlayer
interface AudioPlayerA11y {
  // Must have these ARIA attributes
  ariaAttributes: {
    'aria-label': string;       // e.g., "Audio Player: Episode Title"
    'aria-live': 'polite';      // For announcing changes
  };
  
  // Must support these keyboard interactions
  keyboardSupport: {
    'Space': 'Play/Pause';
    'ArrowLeft': 'Rewind';
    'ArrowRight': 'Fast Forward';
    'ArrowUp': 'Volume Up';
    'ArrowDown': 'Volume Down';
  };
  
  // Must announce these state changes to screen readers
  announcements: {
    onPlay: `Playing: ${episodeTitle}`;
    onPause: 'Paused';
    onSeek: `Jumped to ${formattedTime}`;
    onComplete: 'End of episode';
  };
}
```
