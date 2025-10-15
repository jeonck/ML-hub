# Naive Bayes Classifier

## Introduction

Naive Bayes classifiers are a family of simple "probabilistic classifiers" based on applying Bayes' theorem with strong (naive) independence assumptions between the features. They are among the simplest Bayesian network models.

## Bayes' Theorem

Bayes' theorem is stated mathematically as the following equation:

`P(A|B) = (P(B|A) * P(A)) / P(B)`

where:
- `P(A|B)` is the posterior probability of class (A) given predictor (B).
- `P(B|A)` is the likelihood which is the probability of predictor (B) given class (A).
- `P(A)` is the prior probability of class.
- `P(B)` is the prior probability of predictor.

## How it works

A Naive Bayes classifier assumes that the presence of a particular feature in a class is unrelated to the presence of any other feature. For example, a fruit may be considered to be an apple if it is red, round, and about 3 inches in diameter. A naive Bayes classifier considers each of these features to contribute independently to the probability that this fruit is an apple, regardless of any possible correlations between the color, roundness, and diameter features.

## Advantages

- Easy and fast to predict class of test data set.
- Perform well in multi-class prediction.
- When assumption of independence holds, a Naive Bayes classifier performs better compare to other models like logistic regression and you need less training data.

## Disadvantages

- If categorical variable has a category (in test data set), which was not observed in training data set, then model will assign a 0 (zero) probability and will be unable to make a prediction.
