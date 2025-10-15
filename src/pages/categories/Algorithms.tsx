import React from 'react';
import CategoryPage from './CategoryPage';

const Algorithms = () => {
  const items = [
    { title: 'Perceptron', description: 'Learn about the simplest type of neural network.', to: '/markdown/PERCEPTRON' },
    { title: 'Decision Tree', description: 'Explore a tree-like model of decisions and their possible consequences.', to: '/markdown/DECISION_TREE' },
    { title: 'Confusion Matrix', description: 'Understand a table that is often used to describe the performance of a classification model.', to: '/markdown/CONFUSION_MATRIX' },
    { title: 'Regression', description: 'Learn about a set of statistical processes for estimating the relationships between a dependent variable and one or more independent variables.', to: '/markdown/REGRESSION' },
    { title: 'LSTM-Movie Review', description: 'A specific application of LSTMs for sentiment analysis.', to: '/markdown/LSTM_MOVIE_REVIEW' },
    { title: 'k-means', description: 'Explore a method of vector quantization, originally from signal processing, that aims to partition n observations into k clusters.', to: '/markdown/K_MEANS' },
    { title: 'KNN', description: 'Learn about a non-parametric method used for classification and regression.', to: '/markdown/KNN' },
    { title: 'Bayes', description: 'Understand a family of simple probabilistic classifiers based on applying Bayes\' theorem.', to: '/markdown/BAYES' },
    { title: 'SVM', description: 'Learn about a supervised learning model with associated learning algorithms that analyze data used for classification and regression analysis.', to: '/markdown/SVM' },
    { title: 'Text Mining', description: 'Explore the process of deriving high-quality information from text.', to: '/markdown/TEXT_MINING' },
    { title: 'PCA and DBSCAN', description: 'Learn about two different methods for dimensionality reduction and clustering.', to: '/markdown/PCA_DBSCAN' },
    { title: 'Neural Network Classification', description: 'Understand how neural networks can be used for classification tasks.', to: '/markdown/NEURAL_NETWORK_CLASSIFICATION' },
  ];

  return (
    <CategoryPage
      title="Algorithms"
      description="Explore various ML algorithms and their applications."
      items={items}
    />
  );
};

export default Algorithms;