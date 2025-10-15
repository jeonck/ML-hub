import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Database, Code, Monitor } from 'react-feather';

const Resources = () => {
  const sections = [
    {
      title: 'Datasets',
      icon: <Database size={24} className="text-indigo-500" />,
      items: [
        { title: 'Kaggle Datasets', description: 'A large collection of datasets for ML projects.', link: '/markdown/DATASETS' },
        { title: 'Google Dataset Search', description: 'A search engine for datasets.', link: '/markdown/DATASETS' },
        { title: 'UCI Machine Learning Repository', description: 'A popular repository for ML datasets.', link: '/markdown/DATASETS' },
      ]
    },
    {
      title: 'Tools & Libraries',
      icon: <Code size={24} className="text-indigo-500" />,
      items: [
        { title: 'Scikit-learn', description: 'A popular ML library for Python.', link: '/markdown/TOOLS_LIBRARIES' },
        { title: 'TensorFlow', description: 'An open-source platform for ML.', link: '/markdown/TOOLS_LIBRARIES' },
        { title: 'PyTorch', description: 'An open-source ML library developed by Facebook.', link: '/markdown/TOOLS_LIBRARIES' },
      ]
    },
    {
      title: 'Online Courses & Tutorials',
      icon: <Monitor size={24} className="text-indigo-500" />,
      items: [
        { title: 'Coursera: Machine Learning by Andrew Ng', description: 'A foundational course on ML.', link: '/markdown/ONLINE_COURSES_TUTORIALS' },
        { title: 'fast.ai', description: 'A free course for coders with a top-down approach to deep learning.', link: '/markdown/ONLINE_COURSES_TUTORIALS' },
        { title: 'Google AI Education', description: 'A collection of resources to learn about AI.', link: '/markdown/ONLINE_COURSES_TUTORIALS' },
      ]
    },
    {
      title: 'Books & Publications',
      icon: <Book size={24} className="text-indigo-500" />,
      items: [
        { title: 'Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow', description: 'A popular book for practical ML.', link: '/markdown/BOOKS_PUBLICATIONS' },
        { title: 'Deep Learning (Goodfellow, Bengio, Courville)', description: 'The authoritative textbook on deep learning.', link: '/markdown/BOOKS_PUBLICATIONS' },
      ]
    },
    {
      title: 'Communities & Forums',
      icon: <Users size={24} className="text-indigo-500" />,
      items: [
        { title: 'Kaggle Community', description: 'A large community of data scientists and ML practitioners.', link: '/markdown/COMMUNITIES_FORUMS' },
        { title: 'Stack Overflow (Machine Learning)', description: 'Q&A for machine learning.', link: '/markdown/COMMUNITIES_FORUMS' },
      ]
    },
    {
      title: 'Blogs & News',
      icon: <Monitor size={24} className="text-indigo-500" />,
      items: [
        { title: 'Towards Data Science', description: 'A popular Medium publication for data science and ML.', link: '/markdown/BLOGS_NEWS' },
        { title: 'Google AI Blog', description: 'Latest news and research from Google AI.', link: '/markdown/BLOGS_NEWS' },
        { title: 'Troubleshooting Links', description: 'Documentation of common issues and their solutions.', link: '/markdown/TROUBLESHOOTING_LINKS' },
        { title: 'Troubleshooting Tailwind CSS', description: 'Resolving unknown utility class errors in Tailwind CSS.', link: '/markdown/TROUBLESHOOTING_TAILWIND_CSS' },
      ]
    },
  ];

  return (
    <div className="space-y-16">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900">ML Resources</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">A curated list of tools and resources to help you on your ML journey.</p>
      </div>

      {sections.map((section) => (
        <div key={section.title}>
          <div className="flex items-center mb-6">
            {section.icon}
            <h2 className="text-2xl font-bold text-gray-800 ml-3">{section.title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {section.items.map((item) => (
              <Card key={item.title} {...item} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const Card = ({ title, description, link }) => {
  const isExternal = link.startsWith('http');
  const CardContent = () => (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200/80 h-full flex flex-col p-8">
      <div className="flex-grow">
        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        <p className="mt-3 text-gray-600">{description}</p>
      </div>
      <div className="mt-6 flex items-center justify-between text-indigo-600 font-medium">
        <span>Visit Resource</span>
        <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
      </div>
    </div>
  );

  if (isExternal) {
    return (
      <a href={link} target="_blank" rel="noopener noreferrer" className="block group">
        <CardContent />
      </a>
    );
  }

  return (
    <Link to={link} className="block group">
      <CardContent />
    </Link>
  );
};

export default Resources;