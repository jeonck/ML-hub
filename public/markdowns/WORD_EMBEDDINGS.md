# Word Embeddings

## Introduction

Word embedding is a term used for the representation of words for text analysis, typically in the form of a real-valued vector that encodes the meaning of the word such that the words that are closer in the vector space are expected to be similar in meaning. Word embeddings can be learned using a variety of neural network architectures.

## Word2Vec

Word2Vec is one of the most popular techniques to learn word embeddings using a shallow neural network. It was created by a team of researchers led by Tomas Mikolov at Google.

There are two main architectures for Word2Vec:

1.  **Continuous Bag-of-Words (CBOW):** In this architecture, the model predicts the current word from a window of surrounding context words.
2.  **Skip-gram:** In this architecture, the model uses the current word to predict the surrounding window of context words.

## GloVe

GloVe, which stands for Global Vectors for Word Representation, is another popular word embedding technique. It is an unsupervised learning algorithm for obtaining vector representations for words. Training is performed on aggregated global word-word co-occurrence statistics from a corpus, and the resulting representations showcase interesting linear substructures of the word vector space.

## Applications

Word embeddings are a key technology in modern NLP. They are used in a wide range of tasks, including:

- **Sentiment analysis**
- **Named entity recognition**
- **Machine translation**
- **Question answering**
