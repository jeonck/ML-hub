import React from 'react';
import CategoryPage from './CategoryPage';

const ComputerVision = () => {
  const items = [
    { title: 'Image Classification', description: 'Learn how to categorize images into different classes.', to: '/markdown/IMAGE_CLASSIFICATION' },
    { title: 'Object Detection', description: 'Explore techniques for locating and identifying objects within images.', to: '/markdown/OBJECT_DETECTION' },
    { title: 'Image Segmentation', description: 'Understand how to partition an image into multiple segments or objects.', to: '/markdown/IMAGE_SEGMENTATION' },
    { title: 'Facial Recognition', description: 'Learn about identifying or verifying a person from a digital image or a video frame.', to: '/markdown/FACIAL_RECOGNITION' },
    { title: 'Optical Character Recognition (OCR)', description: 'Explore the electronic or mechanical conversion of images of typed, handwritten or printed text into machine-encoded text.', to: '/markdown/OCR' },
    { title: 'Generative Models for Images', description: 'Discover models that can generate new images from scratch or modify existing ones.', to: '/markdown/GENERATIVE_MODELS_IMAGES' },
  ];

  return (
    <CategoryPage
      title="Computer Vision"
      description="Discover how computers see and interpret the visual world."
      items={items}
    />
  );
};

export default ComputerVision;