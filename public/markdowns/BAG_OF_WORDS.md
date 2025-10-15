# Bag-of-Words

## Introduction

The bag-of-words (BoW) model is a simple representation of text that describes the occurrence of words within a document. It has two parts:

1.  A vocabulary of known words.
2.  A measure of the presence of known words.

It is called a "bag" of words because any information about the order or structure of words in the document is discarded. The model is only concerned with whether known words occur in the document, not where in the document.

## How it works

Let's say we have two documents:

1.  "John likes to watch movies. Mary likes movies too."
2.  "John also likes to watch football games."

Based on these two documents, a list of unique words is created:

`["John", "likes", "to", "watch", "movies", "Mary", "too", "also", "football", "games"]`

This is our vocabulary. Now, we can represent each document as a vector of numbers. The length of the vector is the size of the vocabulary. Each element in the vector corresponds to a word in the vocabulary. The value of the element is the number of times the word appears in the document.

- Document 1: `[1, 2, 1, 1, 2, 1, 1, 0, 0, 0]`
- Document 2: `[1, 1, 1, 1, 0, 0, 0, 1, 1, 1]`

## Limitations

- **Vocabulary:** The vocabulary can become very large, which can lead to a sparse representation.
- **Sparsity:** For a large vocabulary, the vectors for each document can be very sparse (mostly zeros).
- **No sense of meaning:** The BoW model does not capture the meaning of the words. For example, the words "good" and "great" are treated as two different words, even though they have similar meanings.
