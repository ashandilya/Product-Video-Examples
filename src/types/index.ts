export interface Video {
  id: string;
  title: string;
  description: string;
  youtubeId: string;
  thumbnail: string;
  duration: string;
  category: string;
}

export interface VideoPlayerProps {
  video: Video;
  onClose: () => void;
}

export interface VideoCardProps {
  video: Video;
  onClick: (video: Video) => void;
}

export interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}
