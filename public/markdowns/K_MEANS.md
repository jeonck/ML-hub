# k-means Clustering

## Introduction

k-means clustering is a type of unsupervised learning, which is used when you have unlabeled data (i.e., data without defined categories or groups). The goal of this algorithm is to find groups in the data, with the number of groups represented by the variable K. The algorithm works iteratively to assign each data point to one of K groups based on the features that are provided.

## How it works

The k-means algorithm works as follows:

1.  **Initialization:** Randomly select K data points as the initial centroids.
2.  **Assignment:** Assign each data point to the closest centroid. The distance is usually measured using Euclidean distance.
3.  **Update:** Recalculate the centroids as the mean of all data points assigned to that centroid's cluster.
4.  **Repeat:** Repeat steps 2 and 3 until the centroids no longer move, or a maximum number of iterations is reached.

## Choosing K

One of the challenges with k-means is choosing the right value for K. One common method is the **elbow method**. This involves running the k-means algorithm for a range of K values and plotting the within-cluster sum of squares (WCSS) for each value of K. The WCSS is the sum of the squared distance between each member of the cluster and its centroid. The plot looks like an arm, and the "elbow" on the arm is the best value of K.
