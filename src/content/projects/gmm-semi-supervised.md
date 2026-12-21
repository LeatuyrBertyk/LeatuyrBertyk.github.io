---
title: "Semi-Supervised Learning with Gaussian Mixture Models"
summary: "First-principles derivation and from-scratch NumPy implementation of the Expectation-Maximization algorithm for semi-supervised Gaussian Mixture Models."
category: "AI/ML"
year: "2026"
featured: false
order: 8
tech:
  - Python
  - NumPy
  - EM Algorithm
  - Probabilistic ML
repoUrl: "https://github.com/LeatuyrBertyk/GMM-Semi-Supervised-Learning"
courseOrContext: "Probabilistic Modeling & CS229-Inspired Study"
---

## Overview

In domains such as medical diagnostics, unlabeled observations are abundant while expert annotations remain costly. This repository derives and implements semi-supervised **Gaussian Mixture Models (GMMs)** using the Expectation-Maximization (EM) algorithm from scratch in NumPy, combining labeled samples $\mathcal{D}_L$ with unlabeled samples $\mathcal{D}_U$ inside a joint log-likelihood objective.

## Objective Formulation

Given labeled pairs $\{(x^{(i)}, y^{(i)})\}_{i=1}^{m_L}$, unlabeled inputs $\{x^{(i)}\}_{i=m_L+1}^{m_L+m_U}$, and a tunable unlabeled weighting factor $\alpha > 0$, the semi-supervised objective maximizes:

$$
\ell_{\text{semi}}(\theta) = \sum_{i=1}^{m_L} \log p(x^{(i)}, y^{(i)}; \theta) + \alpha \sum_{i=m_L+1}^{m_L+m_U} \log \sum_{z=1}^{K} p(x^{(i)}, z; \theta).
$$

## Engineering Details

- Numerically stable log-density evaluation via log-sum-exp normalization and regularized covariance updates (`slogdet` / linear solves).
- Clean test suite and reproducible benchmarks comparing supervised GDA baselines against semi-supervised EM across varying label fractions.
