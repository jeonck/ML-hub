import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Book, Cpu, GitMerge, MessageSquare, Camera, Box, CheckCircle } from 'react-feather';

const Home = () => {
  const categories = [
    {
      title: 'Getting Started',
      description: 'Learn the basic concepts of Machine Learning.',
      icon: <Book size={20} />,
      link: '/getting-started'
    },
    {
      title: 'Algorithms',
      description: 'Explore various ML algorithms and their applications.',
      icon: <Cpu size={20} />,
      link: '/algorithms'
    },
    {
      title: 'Deep Learning',
      description: 'Dive into neural networks and deep learning frameworks.',
      icon: <GitMerge size={20} />,
      link: '/deep-learning'
    },
    {
      title: 'Natural Language Processing',
      description: 'Understand how machines process and analyze human language.',
      icon: <MessageSquare size={20} />,
      link: '/nlp'
    },
    {
      title: 'Computer Vision',
      description: 'Discover how computers see and interpret the visual world.',
      icon: <Camera size={20} />,
      link: '/computer-vision'
    },
    {
      title: 'Resources',
      description: 'Find tools and resources to help you on your ML journey.',
      icon: <Box size={20} />,
      link: '/resources'
    },
  ];

  return (
    <div className="space-y-16 md:space-y-24">
      {/* Hero Section */}
      <div className="text-center pt-20 md:pt-28">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight">
          <span className="block">Welcome to the</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500 mt-2">
            ML Hub
          </span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-gray-600">
          Your one-stop resource for learning and exploring the world of Machine Learning.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link 
            to="/getting-started" 
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105"
          >
            Getting Started
          </Link>
          <a 
            href="#features" 
            className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-all duration-300"
          >
            Learn More
          </a>
        </div>
      </div>

      {/* Featured Content Section */}
      <div id="features" className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">Explore by Category</h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">Explore the world of Machine Learning.</p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category) => (
          <Card key={category.title} {...category} />
        ))}
      </div>

      {/* Informational Sections */}
      <div className="bg-gray-100/70 rounded-3xl p-8 md:p-12 lg:p-16 border border-gray-200/80">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">What is Machine Learning?</h3>
            <p className="mt-4 text-lg text-gray-600">
              Machine Learning is a field of artificial intelligence (AI) that focuses on building systems that learn from data. Instead of being explicitly programmed, these systems use algorithms to find patterns in data and make predictions or decisions.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200/80">
            <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <CheckCircle className="mr-3 text-green-500" />
              Key Principles
            </h4>
            <ul className="space-y-3 text-gray-600">
              <Principle text="Data is the foundation of ML." />
              <Principle text="Algorithms learn from patterns." />
              <Principle text="Models are trained, not programmed." />
              <Principle text="Evaluation is key to performance." />
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const Card = ({ title, description, icon, link }) => (
  <Link to={link} className="block group">
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200/80 h-full flex flex-col p-8">
      <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white mb-6">
        {icon}
      </div>
      <div className="flex-grow">
        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        <p className="mt-3 text-gray-600">{description}</p>
      </div>
      <div className="mt-6 flex items-center justify-between text-indigo-600 font-medium">
        <span>Explore Category</span>
        <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
      </div>
    </div>
  </Link>
);

const Principle = ({ text }) => (
  <li className="flex items-start">
    <span className="text-green-500 h-6 w-6 flex-shrink-0 mr-3">✓</span>
    <span>{text}</span>
  </li>
);

export default Home;