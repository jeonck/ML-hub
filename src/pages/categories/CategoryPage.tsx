import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'react-feather';

const CategoryPage = ({ title, description, items }) => {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900">{title}</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">{description}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item) => (
          <Card key={item.title} {...item} />
        ))}
      </div>
    </div>
  );
};

const Card = ({ title, description, to }) => (
  <Link to={to} className="block group">
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200/80 h-full flex flex-col p-8">
      <div className="flex-grow">
        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        <p className="mt-3 text-gray-600">{description}</p>
      </div>
      <div className="mt-6 flex items-center justify-between text-indigo-600 font-medium">
        <span>Read More</span>
        <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
      </div>
    </div>
  </Link>
);

export default CategoryPage;
