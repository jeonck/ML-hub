# TF-IDF

## Introduction

TF-IDF, which stands for Term Frequency-Inverse Document Frequency, is a numerical statistic that is intended to reflect how important a word is to a document in a collection or corpus. It is often used as a weighting factor in searches of information retrieval, text mining, and user modeling.

## How it works

TF-IDF is the product of two statistics, term frequency and inverse document frequency.

### Term Frequency (TF)

Term frequency measures how frequently a term occurs in a document. Since every document is different in length, it is possible that a term would appear much more times in long documents than shorter ones. Thus, the term frequency is often divided by the document length (the total number of terms in the document) as a way of normalization:

`TF(t, d) = (Number of times term t appears in a document) / (Total number of terms in the document)`

### Inverse Document Frequency (IDF)

Inverse document frequency is a measure of how much information the word provides, i.e., if it's common or rare across all documents. It is the logarithmically scaled inverse fraction of the documents that contain the word (obtained by dividing the total number of documents by the number of documents containing the term, and then taking the logarithm of that quotient):

`IDF(t, D) = log_e(Total number of documents / Number of documents with term t in it)`

### TF-IDF

Finally, the TF-IDF score is the product of the TF and IDF scores:

`TF-IDF(t, d, D) = TF(t, d) * IDF(t, D)`

A high weight in TF-IDF is reached by a high term frequency (in the given document) and a low document frequency of the term in the whole collection of documents.
