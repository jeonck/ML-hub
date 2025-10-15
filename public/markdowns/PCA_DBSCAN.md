# PCA and DBSCAN

## Principal Component Analysis (PCA)

### Introduction

Principal Component Analysis (PCA) is a dimensionality reduction technique that is often used to reduce the dimensionality of large data sets, by transforming a large set of variables into a smaller one that still contains most of the information in the large set.

### How it works

PCA works by finding the principal components of the data. The principal components are new variables that are constructed as linear combinations or mixtures of the initial variables. These new variables are uncorrelated, and most of the information within the initial variables is squeezed or compressed into the first components.

## Density-Based Spatial Clustering of Applications with Noise (DBSCAN)

### Introduction

DBSCAN is a density-based clustering algorithm. Given a set of points in some space, it groups together points that are closely packed together (points with many nearby neighbors), marking as outliers points that lie alone in low-density regions.

### How it works

DBSCAN has two key parameters:

- **eps (ε):** The maximum distance between two samples for one to be considered as in the neighborhood of the other.
- **min_samples:** The number of samples in a neighborhood for a point to be considered as a core point.

DBSCAN starts with an arbitrary starting point that has not been visited. The neighborhood of this point is retrieved, and if it contains sufficiently many points, a cluster is started. Otherwise, the point is labeled as noise. Note that this point might later be found in a sufficiently sized neighborhood of a different point and hence be made part of a cluster.
