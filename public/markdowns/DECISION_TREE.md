# Decision Tree

## Introduction

A decision tree is a flowchart-like structure in which each internal node represents a "test" on an attribute (e.g. whether a coin flip comes up heads or tails), each branch represents the outcome of the test, and each leaf node represents a class label (decision taken after computing all attributes). The paths from root to leaf represent classification rules.

## How it works

In a decision tree, the data is split at each node based on a certain variable. The goal is to create a tree that is as pure as possible at each leaf node. A pure leaf node is one that contains only a single class.

The variable to split on at each node is chosen using a metric such as Gini impurity or information gain. These metrics measure the homogeneity of the target variable within the subsets. The split that results in the most homogeneous subsets is chosen.

## Advantages

- Simple to understand and to interpret. Trees can be visualized.
- Requires little data preparation. Other techniques often require data normalization, dummy variables need to be created and blank values to be removed.
- Able to handle both numerical and categorical data.

## Disadvantages

- Decision-tree learners can create over-complex trees that do not generalize the data well. This is called overfitting.
- Decision trees can be unstable because small variations in the data might result in a completely different tree being generated.
