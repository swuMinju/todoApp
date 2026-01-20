import React from 'react';
import { CATEGORY_LABELS, CATEGORIES } from '../utils/constants';

const CategoryTabs = ({ selectedCategory, onSelectCategory }) => {
  const categories = [CATEGORIES.TODAY, CATEGORIES.THIS_WEEK, CATEGORIES.LATER];

  return (
    <div className="category-tabs">
      {categories.map(category => (
        <button
          key={category}
          className={`tab-button ${selectedCategory === category ? 'active' : ''}`}
          onClick={() => onSelectCategory(category)}
        >
          {CATEGORY_LABELS[category]}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
