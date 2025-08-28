# Tech & SaaS Video Gallery

A modern, responsive video gallery showcasing the best tech and SaaS product videos. Built with React, TypeScript, and modern CSS, featuring a YouTube-like interface with embedded video players.

## 🚀 Features

- **Modern Design**: Clean, dark theme with gradient accents and smooth animations
- **Responsive Layout**: Fully responsive design that works on all devices
- **Video Gallery**: YouTube-like grid layout with hover effects
- **Embedded Video Player**: Watch videos directly on the website with YouTube embed
- **Search Functionality**: Search videos by title and description
- **Category Filtering**: Filter videos by category (AI, Development, Productivity, etc.)
- **No Authentication**: Open website, no login required
- **Performance Optimized**: Lazy loading images and optimized rendering

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **CSS3** - Modern styling with gradients and animations
- **YouTube API** - Embedded video players
- **Responsive Design** - Mobile-first approach

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🎨 Design Features

- Dark theme with gradient backgrounds
- Glassmorphism effects
- Smooth hover animations
- Modern typography with Inter font
- Custom scrollbars
- Loading states and transitions

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tech-saas-video-gallery
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Header with search
│   ├── VideoCard.tsx   # Individual video card
│   ├── VideoPlayer.tsx # Video player modal
│   └── CategoryFilter.tsx # Category filter
├── data/
│   └── videos.json     # Video data
├── types/
│   └── index.ts        # TypeScript types
├── App.tsx             # Main app component
├── App.css             # App-specific styles
├── index.tsx           # App entry point
└── index.css           # Global styles
```

## 🎥 Video Data

Videos are stored in `src/data/videos.json` with the following structure:

```json
{
  "id": "1",
  "title": "Video Title",
  "description": "Video description",
  "youtubeId": "VIDEO_ID",
  "thumbnail": "https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg",
  "duration": "2:30",
  "category": "Category"
}
```

## 🔧 Customization

### Adding New Videos

1. Extract the YouTube video ID from the URL
2. Add a new entry to `src/data/videos.json`
3. The thumbnail will be automatically generated using YouTube's thumbnail API

### Styling

- Global styles: `src/index.css`
- Component styles: `src/App.css`
- Customize colors, fonts, and animations as needed

### Categories

Categories are automatically generated from the video data. To add new categories, simply add videos with new category values.

## 🌟 Features in Detail

### Video Gallery
- Grid layout with responsive columns
- Hover effects with play button overlay
- Duration badges
- Category tags
- Smooth animations

### Video Player
- Full-screen modal overlay
- YouTube embed with autoplay
- Close button and ESC key support
- Video details display
- Responsive iframe

### Search & Filter
- Real-time search by title and description
- Category filtering with active states
- Clear search functionality
- No results state

## 📱 Mobile Experience

- Touch-friendly interface
- Optimized video player for mobile
- Responsive grid layout
- Mobile-optimized search and filters

## 🎯 Performance

- Lazy loading images
- Optimized re-renders with React.memo
- Efficient filtering with useMemo
- Minimal bundle size

## 🔮 Future Enhancements

- Video playlists
- User favorites
- Video recommendations
- Advanced filtering options
- Video analytics
- Social sharing

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.
