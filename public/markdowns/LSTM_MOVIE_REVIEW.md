# LSTM-Movie Review Sentiment Classification

## Introduction

This is an example of how to use a Long Short-Term Memory (LSTM) network to classify the sentiment of movie reviews. We will use the IMDb movie review dataset, which contains 50,000 reviews, 25,000 for training and 25,000 for testing.

## The Model

The model will be a sequential model with the following layers:

1.  **Embedding Layer:** This layer takes the integer-encoded vocabulary and looks up the embedding vector for each word-index. These vectors are learned as the model trains. The vectors add a dimension to the output array. The resulting dimensions are: (batch, sequence, embedding).
2.  **LSTM Layer:** A Long Short-Term Memory (LSTM) layer is a type of recurrent neural network (RNN) that can learn long-term dependencies. It is well-suited for sequence data, such as text.
3.  **Dense Layer:** A regular densely-connected NN layer.
4.  **Output Layer:** A single neuron with a sigmoid activation function, which outputs a value between 0 and 1, representing the probability of the review being positive.

## Preprocessing

Before we can feed the text to our model, we need to preprocess it. This includes:

1.  **Tokenization:** Splitting the text into individual words (tokens).
2.  **Padding:** Making all sequences the same length by padding them with a special value.

## Training

The model is trained by minimizing the binary cross-entropy loss function. The Adam optimizer is used to update the weights.
