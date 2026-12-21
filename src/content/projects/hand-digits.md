---
title: "HandDigits"
summary: "Raw binary IDX MNIST parser implemented directly in NumPy paired with a vectorized Euclidean-distance k-Nearest Neighbors classifier."
category: "AI/ML"
year: "2026"
featured: true
order: 5
tech:
  - Python
  - NumPy
  - IDX Binary Parser
  - k-NN
repoUrl: "https://github.com/LeatuyrBertyk/HandDigits"
courseOrContext: "First-Principles Machine Learning"
---

## Overview

HandDigits reads the original MNIST dataset directly from its raw big-endian IDX binary archives without high-level dataset loaders, and classifies handwritten digits using a vectorized $k$-Nearest Neighbors ($k$-NN) implementation written solely in NumPy.

## Binary Parsing and Vectorized Distance Computation

The IDX file header encodes magic bytes, sample count, and spatial dimensions ($28 \times 28$) in big-endian 32-bit integers. After decoding and normalizing pixel intensities into feature vectors $x_i \in [0, 1]^{784}$, pairwise squared Euclidean distances between a query batch $Q \in \mathbb{R}^{m \times d}$ and training matrix $X \in \mathbb{R}^{n \times d}$ are computed without explicit Python loops via the matrix identity:

$$
\|q_i - x_j\|_2^2 = \|q_i\|_2^2 + \|x_j\|_2^2 - 2 q_i^\top x_j.
$$

Evaluating all distances through BLAS-backed matrix multiplication enables fast experimentation across neighborhood sizes $k$ and distance weighting schemes while keeping the entire codebase transparent and dependency-minimal.
