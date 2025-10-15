import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import PromptDetail from './pages/PromptDetail';
import MarkdownRenderer from './components/MarkdownRenderer';
import GettingStarted from './pages/categories/GettingStarted';
import Algorithms from './pages/categories/Algorithms';
import DeepLearning from './pages/categories/DeepLearning';
import NLP from './pages/categories/NLP';
import ComputerVision from './pages/categories/ComputerVision';
import Resources from './pages/categories/Resources';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 font-sans antialiased">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-100 to-gray-50 h-[500px]" aria-hidden="true"></div>
        <div className="relative">
          <Navbar />
          <main className="container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 max-w-7xl relative">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/ml/:id" element={<PromptDetail />} />
              <Route path="/markdown/:fileName" element={<MarkdownRenderer />} />
              <Route path="/getting-started" element={<GettingStarted />} />
              <Route path="/algorithms" element={<Algorithms />} />
              <Route path="/deep-learning" element={<DeepLearning />} />
              <Route path="/nlp" element={<NLP />} />
              <Route path="/computer-vision" element={<ComputerVision />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

const Footer = () => (
  <footer className="bg-white border-t border-gray-200/80">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="text-center md:text-left mb-4 md:mb-0">
          <p className="text-lg font-semibold text-gray-800">ML Hub</p>
          <p className="text-sm text-gray-600">A hub for Machine Learning</p>
        </div>
        <div className="text-sm text-gray-600">
          <p>&copy; {new Date().getFullYear()} PromptHub. All rights reserved.</p>
        </div>
      </div>
    </div>
  </footer>
);

export default App;