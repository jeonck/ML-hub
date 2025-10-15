import React from 'react';
import CategoryPage from './CategoryPage';

const NLP = () => {
  const items = [
    { title: 'Bag-of-Words', description: 'Learn about a simple representation of text that describes the occurrence of words within a document.', to: '/markdown/BAG_OF_WORDS' },
    { title: 'TF-IDF', description: 'Explore a numerical statistic that is intended to reflect how important a word is to a document in a collection or corpus.', to: '/markdown/TF_IDF' },
    { title: 'Word Embeddings', description: 'Understand the technique of representing words as vectors of real numbers.', to: '/markdown/WORD_EMBEDDINGS' },
    { title: 'Topic Modeling', description: 'Discover a type of statistical model for discovering the abstract “topics” that occur in a collection of documents.', to: '/markdown/TOPIC_MODELING' },
    { title: 'Sentiment Analysis', description: 'Learn how to computationally identify and categorize opinions expressed in a piece of text.', to: '/markdown/SENTIMENT_ANALYSIS' },
    { title: 'Named Entity Recognition (NER)', description: 'Explore a subtask of information extraction that seeks to locate and classify named entities in text into pre-defined categories.', to: '/markdown/NER' },
    { title: 'Machine Translation', description: 'Learn about the task of automatically translating text from one language to another.', to: '/markdown/MACHINE_TRANSLATION' },
  ];

  return (
    <CategoryPage
      title="Natural Language Processing"
      description="Understand how machines process and analyze human language."
      items={items}
    />
  );
};

export default NLP;