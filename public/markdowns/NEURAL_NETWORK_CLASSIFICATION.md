# Neural Network Classification

## Introduction

A neural network is a series of algorithms that endeavors to recognize underlying relationships in a set of data through a process that mimics the way the human brain operates. In this sense, neural networks refer to systems of neurons, either organic or artificial in nature.

## Basic Architecture

A simple neural network consists of three main layers:

1.  **Input Layer:** This layer is responsible for receiving the input data.
2.  **Hidden Layer(s):** These layers are where the computations happen. A neural network can have multiple hidden layers.
3.  **Output Layer:** This layer produces the final output.

Each layer consists of one or more **neurons**. Each neuron in a hidden layer or the output layer is connected to all the neurons in the previous layer. Each connection has a **weight** associated with it. The output of a neuron is calculated by applying an **activation function** to the weighted sum of its inputs.

## Classification

For classification tasks, the output layer typically has one neuron for each class. The output of each neuron is a probability score for the corresponding class. The class with the highest probability is the predicted class.

Common activation functions for the output layer in classification tasks include:

- **Sigmoid:** Used for binary classification problems.
- **Softmax:** Used for multi-class classification problems.

## Training

Neural networks are trained using an algorithm called **backpropagation**. The goal of training is to find the optimal set of weights that minimizes a **loss function**. The loss function measures the difference between the predicted output and the true output.
