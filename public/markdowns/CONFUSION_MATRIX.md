# Confusion Matrix

## Introduction

A confusion matrix is a table that is often used to describe the performance of a classification model (or "classifier") on a set of test data for which the true values are known. It allows the visualization of the performance of an algorithm.

## How it works

The matrix itself is simple to understand, but the related terminology can be confusing.

Let's start with a simple 2x2 confusion matrix for a binary classifier:

| | Predicted: NO | Predicted: YES |
| :--- | :--- | :--- |
| **Actual: NO** | True Negative (TN) | False Positive (FP) |
| **Actual: YES** | False Negative (FN) | True Positive (TP) |

Here's what each term means:

- **True Positive (TP):** You predicted positive and it's true.
- **True Negative (TN):** You predicted negative and it's true.
- **False Positive (FP):** You predicted positive and it's false. (Also known as a "Type I error.")
- **False Negative (FN):** You predicted negative and it's false. (Also known as a "Type II error.")

## Key Metrics

From the confusion matrix, we can calculate several important metrics:

- **Accuracy:** (TP + TN) / (TP + TN + FP + FN)
- **Precision:** TP / (TP + FP)
- **Recall (Sensitivity):** TP / (TP + FN)
- **F1 Score:** 2 * (Precision * Recall) / (Precision + Recall)
