import React from 'react';
import { CategoryFilterProps } from '../types';

const CategoryFilter: React.FC<CategoryFilterProps> = ({ 
  categories, 
  selectedCategory, 
  onCategoryChange 
}) => {
  return (
    <div className="category-filter">
      <button
        className={`category-btn ${selectedCategory === 'All' ? 'active' : ''}`}
        onClick={() => onCategoryChange('All')}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category}
          className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
          onClick={() => onCategoryChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
