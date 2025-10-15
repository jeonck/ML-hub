# Support Vector Machine (SVM)

## Introduction

A Support Vector Machine (SVM) is a supervised machine learning algorithm that can be used for both classification and regression challenges. However, it is mostly used in classification problems.

## How it works

In the SVM algorithm, we plot each data item as a point in n-dimensional space (where n is the number of features you have) with the value of each feature being the value of a particular coordinate. Then, we perform classification by finding the hyper-plane that differentiates the two classes very well.

The goal of the SVM algorithm is to create the best line or decision boundary that can segregate n-dimensional space into classes so that we can easily put the new data point in the correct category in the future. This best decision boundary is called a hyperplane.

SVM chooses the extreme points/vectors that help in creating the hyperplane. These extreme cases are called as support vectors, and hence algorithm is termed as Support Vector Machine.

## The Kernel Trick

For non-linearly separable data, SVMs can use a technique called the kernel trick. The kernel trick takes a low-dimensional input space and transforms it into a higher-dimensional space. In this higher-dimensional space, the data might be linearly separable.

Common kernels include:
- Linear
- Polynomial
- Radial Basis Function (RBF)
- Sigmoid
