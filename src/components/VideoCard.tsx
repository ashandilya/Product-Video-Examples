import React from 'react';
import { VideoCardProps } from '../types';

const VideoCard: React.FC<VideoCardProps> = ({ video, onClick }) => {
  return (
    <div 
      className="video-card"
      onClick={() => onClick(video)}
    >
      <div className="video-thumbnail">
        <img 
          src={video.thumbnail} 
          alt={video.title}
          loading="lazy"
        />
        <div className="video-duration">
          {video.duration}
        </div>
        <div className="video-overlay">
          <div className="play-button">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
        </div>
      </div>
      <div className="video-info">
        <h3 className="video-title">{video.title}</h3>
        <p className="video-description">{video.description}</p>
        <div className="video-meta">
          <span className="video-category">{video.category}</span>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
