import React from 'react';
import CategoryPage from './CategoryPage';

const GettingStarted = () => {
  const items = [
    { title: 'Introduction to ML', description: 'An overview of the fundamental concepts of Machine Learning.', to: '/markdown/GETTING_STARTED' },
  ];

  return (
    <CategoryPage
      title="Getting Started"
      description="Learn the basic concepts of Machine Learning."
      items={items}
    />
  );
};

export default GettingStarted;
