import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'react-feather';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = {
    'Getting Started': [
      { title: 'Introduction to ML', to: '/markdown/GETTING_STARTED' },
    ],
    'Algorithms': [
      { title: 'Perceptron', to: '/markdown/PERCEPTRON' },
      { title: 'Decision Tree', to: '/markdown/DECISION_TREE' },
      { title: 'Confusion Matrix', to: '/markdown/CONFUSION_MATRIX' },
      { title: 'Regression', to: '/markdown/REGRESSION' },
      { title: 'LSTM-Movie Review', to: '/markdown/LSTM_MOVIE_REVIEW' },
      { title: 'k-means', to: '/markdown/K_MEANS' },
      { title: 'KNN', to: '/markdown/KNN' },
      { title: 'Bayes', to: '/markdown/BAYES' },
      { title: 'SVM', to: '/markdown/SVM' },
      { title: 'Text Mining', to: '/markdown/TEXT_MINING' },
      { title: 'PCA and DBSCAN', to: '/markdown/PCA_DBSCAN' },
      { title: 'Neural Network Classification', to: '/markdown/NEURAL_NETWORK_CLASSIFICATION' },
    ],
    'Deep Learning': [
      { title: 'Artificial Neural Networks (ANN)', to: '/markdown/ANN' },
      { title: 'Convolutional Neural Networks (CNN)', to: '/markdown/CNN' },
      { title: 'Recurrent Neural Networks (RNN)', to: '/markdown/RNN' },
      { title: 'Generative Adversarial Networks (GANs)', to: '/markdown/GANS' },
      { title: 'Autoencoders', to: '/markdown/AUTOENCODERS' },
      { title: 'TensorFlow', to: '/markdown/TENSORFLOW' },
      { title: 'PyTorch', to: '/markdown/PYTORCH' },
    ],
    'NLP': [
      { title: 'Bag-of-Words', to: '/markdown/BAG_OF_WORDS' },
      { title: 'TF-IDF', to: '/markdown/TF_IDF' },
      { title: 'Word Embeddings', to: '/markdown/WORD_EMBEDDINGS' },
      { title: 'Topic Modeling', to: '/markdown/TOPIC_MODELING' },
      { title: 'Sentiment Analysis', to: '/markdown/SENTIMENT_ANALYSIS' },
      { title: 'Named Entity Recognition (NER)', to: '/markdown/NER' },
      { title: 'Machine Translation', to: '/markdown/MACHINE_TRANSLATION' },
    ],
    'Computer Vision': [
      { title: 'Image Classification', to: '/markdown/IMAGE_CLASSIFICATION' },
      { title: 'Object Detection', to: '/markdown/OBJECT_DETECTION' },
      { title: 'Image Segmentation', to: '/markdown/IMAGE_SEGMENTATION' },
      { title: 'Facial Recognition', to: '/markdown/FACIAL_RECOGNITION' },
      { title: 'Optical Character Recognition (OCR)', to: '/markdown/OCR' },
      { title: 'Generative Models for Images', to: '/markdown/GENERATIVE_MODELS_IMAGES' },
    ],
    'Resources': [
      { title: 'Datasets', to: '/markdown/DATASETS' },
      { title: 'Tools & Libraries', to: '/markdown/TOOLS_LIBRARIES' },
      { title: 'Online Courses & Tutorials', to: '/markdown/ONLINE_COURSES_TUTORIALS' },
      { title: 'Books & Publications', to: '/markdown/BOOKS_PUBLICATIONS' },
      { title: 'Communities & Forums', to: '/markdown/COMMUNITIES_FORUMS' },
      { title: 'Blogs & News', to: '/markdown/BLOGS_NEWS' },
      { title: 'Troubleshooting Links', to: '/markdown/TROUBLESHOOTING_LINKS' },
      { title: 'Troubleshooting Tailwind CSS', to: '/markdown/TROUBLESHOOTING_TAILWIND_CSS' },
    ],
  };

  return (
    <nav className="fixed w-full z-30 top-0 bg-white shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-gray-800">
              <span className="text-indigo-500">M</span>L <span className="text-indigo-500">H</span>ub
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <NavLink to="/">Home</NavLink>
            {Object.keys(menuItems).map((title) => (
              <Dropdown key={title} title={title} items={menuItems[title]} />
            ))}
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-800 hover:bg-gray-200 focus:outline-none"
            >
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <MobileNavLink to="/" onClick={() => setIsOpen(false)}>Home</MobileNavLink>
            {Object.keys(menuItems).map((title) => (
              <div key={title} className="py-1">
                <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{title}</h3>
                {menuItems[title].map((item) => (
                  <MobileNavLink key={item.title} to={item.to} onClick={() => setIsOpen(false)}>{item.title}</MobileNavLink>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const NavLink = ({ to, children }) => (
  <Link
    to={to}
    className="px-3 py-2 rounded-md text-sm lg:text-base font-medium text-gray-700 hover:bg-gray-100 transition-colors duration-300"
  >
    {children}
  </Link>
);

const MobileNavLink = ({ to, children, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="block px-3 py-2 rounded-md text-base font-medium text-gray-800 hover:bg-gray-100"
  >
    {children}
  </Link>
);

const Dropdown = ({ title, items }) => {
  const [isOpen, setIsOpen] = useState(false);
  const node = useRef();

  const handleClickOutside = e => {
    if (node.current.contains(e.target)) {
      // inside click
      return;
    }
    // outside click 
    setIsOpen(false);
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div ref={node} className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="px-3 py-2 rounded-md text-sm lg:text-base font-medium text-gray-700 hover:bg-gray-100 transition-colors duration-300 flex items-center"
      >
        {title}
        <ChevronDown size={16} className={`ml-1 transition-transform ${isOpen ? 'transform rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-20 py-1">
          {items.map((item) => (
            <Link
              key={item.title}
              to={item.to}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              {item.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Navbar;
