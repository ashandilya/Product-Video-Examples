import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import VideoCard from './components/VideoCard';
import VideoPlayer from './components/VideoPlayer';
import CategoryFilter from './components/CategoryFilter';
import { Video } from './types';
import videosData from './data/videos.json';
import './App.css';

const App: React.FC = () => {
  const [videos] = useState<Video[]>(videosData);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Get unique categories
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(videosData.map(video => video.category))];
    return uniqueCategories.sort();
  }, []);

  // Filter videos based on category only
  const filteredVideos = useMemo(() => {
    return videos.filter(video => {
      const matchesCategory = selectedCategory === 'All' || video.category === selectedCategory;
      return matchesCategory;
    });
  }, [videos, selectedCategory]);

  const handleVideoClick = (video: Video) => {
    setSelectedVideo(video);
  };

  const handleCloseVideo = () => {
    setSelectedVideo(null);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  return (
    <div className="app">
      <Header />
      
      <main className="main-content">
        <div className="container">
          <div className="disclaimer">
            <p>We don't own any of these works, we have curated these for inspiration purposes.</p>
          </div>
          
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
          
          <div className="videos-grid">
            {filteredVideos.length > 0 ? (
              filteredVideos.map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  onClick={handleVideoClick}
                />
              ))
            ) : (
              <div className="no-results">
                <h3>No videos found</h3>
                <p>Try adjusting your category filter</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {selectedVideo && (
        <VideoPlayer
          video={selectedVideo}
          onClose={handleCloseVideo}
        />
      )}
    </div>
  );
};

export default App;
