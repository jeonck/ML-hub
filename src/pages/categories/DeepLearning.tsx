import React from 'react';
import CategoryPage from './CategoryPage';

const DeepLearning = () => {
  const items = [
    { title: 'Artificial Neural Networks (ANN)', description: 'Learn about the fundamental building blocks of deep learning.', to: '/markdown/ANN' },
    { title: 'Convolutional Neural Networks (CNN)', description: 'Explore neural networks designed for processing structured grid data like images.', to: '/markdown/CNN' },
    { title: 'Recurrent Neural Networks (RNN)', description: 'Understand neural networks designed for sequence data.', to: '/markdown/RNN' },
    { title: 'Generative Adversarial Networks (GANs)', description: 'Learn about a class of machine learning frameworks.', to: '/markdown/GANS' },
    { title: 'Autoencoders', description: 'Explore a type of artificial neural network used to learn efficient data codings in an unsupervised manner.', to: '/markdown/AUTOENCODERS' },
    { title: 'TensorFlow', description: 'An open-source platform for machine learning.', to: '/markdown/TENSORFLOW' },
    { title: 'PyTorch', description: 'An open-source machine learning library developed by Facebook.', to: '/markdown/PYTORCH' },
  ];

  return (
    <CategoryPage
      title="Deep Learning"
      description="Dive into neural networks and deep learning frameworks."
      items={items}
    />
  );
};

export default DeepLearning;