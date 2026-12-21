---
title: "Exponential Families and Generalized Linear Models"
description: "CS229 study notes deriving the cumulant properties of exponential families and showing how Gaussian, Bernoulli, and Categorical models unify under canonical link functions."
pubDate: 2026-10-18
category: "Machine Learning"
tags:
  - cs229
  - exponential-family
  - glm
  - statistics
---

## Definition of the Exponential Family

A parametric family of probability distributions over a response variable $y$ belongs to the **exponential family** if its density or mass function can be written in the canonical form:

$$
p(y; \eta) = b(y) \exp\left( \eta^\top T(y) - a(\eta) \right),
$$

where $\eta \in \mathbb{R}^d$ is the **natural parameter**, $T(y) \in \mathbb{R}^d$ is the **sufficient statistic**, $b(y) \ge 0$ is the base measure, and $a(\eta)$ is the **log-partition function** ensuring normalization:

$$
a(\eta) = \log \int b(y) \exp\left(\eta^\top T(y)\right) \, dy.
$$

Assume the natural parameter space $\Omega = \{\eta \in \mathbb{R}^d : a(\eta) < \infty\}$ has non-empty interior and that differentiation under the integral sign is valid on the interior of $\Omega$.

## Cumulant Properties of the Log-Partition Function

**Theorem 1 (First and Second Moments).** For every $\eta$ in the interior of $\Omega$, the gradient and Hessian of $a(\eta)$ satisfy:

$$
\nabla_\eta a(\eta) = \mathbb{E}_{y \sim p(\cdot; \eta)}[T(y)], \qquad \nabla_\eta^2 a(\eta) = \mathrm{Cov}_{y \sim p(\cdot; \eta)}(T(y)).
$$

**Proof.** By definition of normalization, $\exp(a(\eta)) = \int b(y) \exp(\eta^\top T(y)) \, dy$. Differentiating both sides with respect to $\eta$ yields:

$$
\begin{aligned}
\nabla_\eta a(\eta) &= \frac{\nabla_\eta \int b(y) \exp(\eta^\top T(y)) \, dy}{\exp(a(\eta))} \\
&= \int T(y) \, b(y) \exp\left(\eta^\top T(y) - a(\eta)\right) \, dy \\
&= \mathbb{E}[T(y)].
\end{aligned}
$$

Applying the gradient operator a second time to the identity $\int (T(y) - \nabla_\eta a(\eta)) \, p(y; \eta) \, dy = 0$ gives:

$$
\begin{aligned}
0 &= \int \left[ -\nabla_\eta^2 a(\eta) + \left(T(y) - \nabla_\eta a(\eta)\right)\left(T(y) - \nabla_\eta a(\eta)\right)^\top \right] p(y; \eta) \, dy \\
&= -\nabla_\eta^2 a(\eta) + \mathrm{Cov}(T(y)),
\end{aligned}
$$

which establishes $\nabla_\eta^2 a(\eta) = \mathrm{Cov}(T(y)) \succeq 0$. Consequently, $a(\eta)$ is convex on $\Omega$.

## Construction of Generalized Linear Models

A **Generalized Linear Model (GLM)** couples input features $x \in \mathbb{R}^n$ to a target $y$ via three modeling assumptions:

1. $y \mid x; \theta \sim \mathrm{ExponentialFamily}(\eta)$ with sufficient statistic $T(y) = y$.
2. Given $x$, the prediction function outputs the conditional mean $h_\theta(x) = \mathbb{E}[T(y) \mid x; \theta]$.
3. The natural parameter is linear in the input features: $\eta = \theta^\top x$ (or $\eta_k = \theta_k^\top x$ for vector-valued $\eta$).

The mapping $g(\eta) = \mathbb{E}[T(y); \eta] = \nabla_\eta a(\eta)$ is the **canonical response function**, and its inverse $g^{-1}$ is the **canonical link function**.

| Distribution | Base $b(y)$ | Natural Parameter $\eta$ | Log-Partition $a(\eta)$ | Response $g(\eta)$ |
| :--- | :--- | :--- | :--- | :--- |
| Gaussian ($\sigma^2 = 1$) | $\frac{1}{\sqrt{2\pi}} e^{-y^2/2}$ | $\mu$ | $\frac{1}{2}\eta^2$ | $\eta$ (Linear regression) |
| Bernoulli($\phi$) | $1$ | $\log \frac{\phi}{1-\phi}$ | $\log(1 + e^\eta)$ | $\frac{1}{1 + e^{-\eta}}$ (Logistic regression) |
| Poisson($\lambda$) | $\frac{1}{y!}$ | $\log \lambda$ | $e^\eta$ | $e^\eta$ (Poisson regression) |

## Maximum Likelihood and Unified Gradient Update

For a dataset $\{(x^{(i)}, y^{(i)})\}_{i=1}^{m}$ with $\eta^{(i)} = \theta^\top x^{(i)}$, the log-likelihood is:

$$
\ell(\theta) = \sum_{i=1}^{m} \left( \log b(y^{(i)}) + (\theta^\top x^{(i)})^\top T(y^{(i)}) - a(\theta^\top x^{(i)}) \right).
$$

Because $a(\eta)$ is convex by Theorem 1, $\ell(\theta)$ is concave in $\theta$, guaranteeing that every stationary point is a global maximum. Differentiating with respect to $\theta$ and applying Theorem 1 produces the unified gradient ascent rule:

$$
\nabla_\theta \ell(\theta) = \sum_{i=1}^{m} \left( T(y^{(i)}) - \nabla_\eta a(\theta^\top x^{(i)}) \right) x^{(i)} = \sum_{i=1}^{m} \left( y^{(i)} - h_\theta(x^{(i)}) \right) x^{(i)}.
$$

This explains why ordinary least squares, logistic regression, and softmax classification share the exact same residual-times-feature gradient form despite arising from distinct probabilistic models.
