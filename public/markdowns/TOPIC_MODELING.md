# Topic Modeling

## Introduction

Topic modeling is a type of statistical model for discovering the abstract "topics" that occur in a collection of documents. Topic modeling is a frequently used text-mining tool for discovery of hidden semantic structures in a text body. Intuitively, given that a document is about a particular topic, one would expect particular words to appear in the document more or less frequently: "dog" and "bone" will appear more often in documents about dogs, "cat" and "meow" will appear in documents about cats, and "the" and "is" will appear in pretty much all documents. A document typically concerns multiple topics in different proportions; thus, in a document that is 10% about cats and 90% about dogs, there would probably be about 9 times more dog words than cat words.

## Latent Dirichlet Allocation (LDA)

Latent Dirichlet Allocation (LDA) is a popular algorithm for topic modeling. It is a generative statistical model that allows sets of observations to be explained by unobserved groups that explain why some parts of the data are similar. For example, if observations are words collected into documents, it posits that each document is a mixture of a small number of topics and that each word's creation is attributable to one of the document's topics.

## How it works

LDA imagines a generative process for a corpus of documents. The process is as follows:

1.  For each document, choose a distribution over topics.
2.  For each word in the document, choose a topic from the distribution over topics.
3.  Choose a word from the chosen topic.

Given a corpus of documents, LDA backtracks and tries to figure out what topics would create those documents in the first place.

## Applications

Topic modeling has a wide range of applications, including:

- **Document classification**
- **Information retrieval**
- **Recommender systems**
- **Bioinformatics**
