# Convolutional Neural Networks (CNN)

## Introduction

A Convolutional Neural Network (CNN or ConvNet) is a class of deep neural networks, most commonly applied to analyzing visual imagery. They are also known as shift invariant or space invariant artificial neural networks (SIANN), based on their shared-weights architecture and translation invariance characteristics.

## Architecture

A CNN consists of an input layer, hidden layers and an output layer. In CNNs, the hidden layers include layers that perform convolutions. Typically, this includes a layer that does a dot product of the convolution kernel with the layer's input matrix. This product is usually the Frobenius inner product, and its activation function is commonly ReLU. As the convolution kernel slides along the input matrix for the layer, the convolution operation generates a feature map, which in turn contributes to the input of the next layer. This is followed by other layers such as pooling layers, fully connected layers, and normalization layers.

Key layers in a CNN are:

- **Convolutional Layer:** The core building block of a CNN. The layer's parameters consist of a set of learnable filters (or kernels), which have a small receptive field, but extend through the full depth of the input volume.
- **Pooling Layer:** This layer is used to reduce the spatial dimensions of the output of the convolutional layer. It is used to reduce the computational power required to process the data through dimensionality reduction.
- **Fully Connected Layer:** This layer is a regular neural network layer where each neuron is connected to all neurons in the previous layer.

## Applications

CNNs are widely used in:

- **Image and video recognition**
- **Recommender systems**
- **Image classification**
- **Medical image analysis**
- **Natural language processing**
