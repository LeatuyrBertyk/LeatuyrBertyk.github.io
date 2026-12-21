---
title: "Jensen's Inequality and the EM Algorithm for Semi-Supervised GMMs"
description: "Variational lower-bound derivation of Expectation-Maximization and exact E-step and M-step parameter updates for semi-supervised Gaussian Mixture Models."
pubDate: 2026-12-08
category: "AI & ML"
tags:
  - em-algorithm
  - gmm
  - semi-supervised
  - cs229
---

## Motivation and Problem Setup

Suppose we observe $m_L$ labeled pairs $\mathcal{D}_L = \{(x^{(i)}, y^{(i)})\}_{i=1}^{m_L}$ with $x^{(i)} \in \mathbb{R}^d$ and $y^{(i)} \in \{1, \dots, K\}$, alongside $m_U$ unlabeled observations $\mathcal{D}_U = \{x^{(i)}\}_{i=m_L+1}^{m_L+m_U}$. Under a $K$-component **Gaussian Mixture Model (GMM)** with parameters $\theta = \{\pi_k, \mu_k, \Sigma_k\}_{k=1}^{K}$ where $\pi_k > 0$, $\sum_{k=1}^{K} \pi_k = 1$, and $\Sigma_k \succ 0$:

$$
p(z = k; \theta) = \pi_k, \qquad p(x \mid z = k; \theta) = \mathcal{N}(x \mid \mu_k, \Sigma_k).
$$

For unlabeled examples, directly maximizing $\sum_{i \in \mathcal{D}_U} \log \sum_{k=1}^{K} p(x^{(i)}, z^{(i)} = k; \theta)$ couples all mixture parameters inside the logarithm, preventing closed-form differentiation.

## The Evidence Lower Bound (ELBO)

> **Lemma 1 (Variational Lower Bound).** For any observation $x^{(i)}$ and any discrete distribution $Q_i(z)$ over $\{1, \dots, K\}$ with $Q_i(k) > 0$,
>
> $$
> \log p(x^{(i)}; \theta) \ge \sum_{k=1}^{K} Q_i(k) \log \frac{p(x^{(i)}, z = k; \theta)}{Q_i(k)},
> $$
>
> with equality if and only if $Q_i(k) = p(z = k \mid x^{(i)}; \theta)$ for every $k \in \{1, \dots, K\}$.

**Proof.** Because $\log(\cdot)$ is strictly concave on $(0, \infty)$, Jensen's inequality gives:

$$
\begin{aligned}
\log p(x^{(i)}; \theta) &= \log \sum_{k=1}^{K} Q_i(k) \frac{p(x^{(i)}, z = k; \theta)}{Q_i(k)} \\
&\ge \sum_{k=1}^{K} Q_i(k) \log \frac{p(x^{(i)}, z = k; \theta)}{Q_i(k)}.
\end{aligned}
$$

Equality holds if and only if the ratio $p(x^{(i)}, z = k; \theta) / Q_i(k)$ is constant in $k$. Normalizing $\sum_{k=1}^{K} Q_i(k) = 1$ forces that constant to equal $\sum_{k=1}^{K} p(x^{(i)}, z = k; \theta) = p(x^{(i)}; \theta)$, yielding $Q_i(k) = p(z = k \mid x^{(i)}; \theta)$.

## Semi-Supervised EM Updates

Introducing a nonnegative weight $\alpha > 0$ controlling the contribution of unlabeled data, the semi-supervised log-likelihood is:

$$
\ell_{\text{semi}}(\theta) = \sum_{i=1}^{m_L} \log p(x^{(i)}, y^{(i)}; \theta) + \alpha \sum_{i=m_L+1}^{m_L+m_U} \log \sum_{k=1}^{K} p(x^{(i)}, z^{(i)} = k; \theta).
$$

Alternating between tightening the lower bound and maximizing it with respect to $\theta$ produces monotonic ascent $\ell_{\text{semi}}(\theta^{(t+1)}) \ge \ell_{\text{semi}}(\theta^{(t)})$:

1. **E-Step:** Fix $\theta^{(t)}$ and compute posterior responsibilities for each unlabeled observation $i \in \mathcal{D}_U$:

$$
w_k^{(i)} = p(z^{(i)} = k \mid x^{(i)}; \theta^{(t)}) = \frac{\pi_k^{(t)} \, \mathcal{N}(x^{(i)} \mid \mu_k^{(t)}, \Sigma_k^{(t)})}{\sum_{j=1}^{K} \pi_j^{(t)} \, \mathcal{N}(x^{(i)} \mid \mu_j^{(t)}, \Sigma_j^{(t)})}.
$$

2. **M-Step:** Define effective class counts $N_k = \sum_{i=1}^{m_L} \mathbf{1}\{y^{(i)} = k\} + \alpha \sum_{i=m_L+1}^{m_L+m_U} w_k^{(i)}$. Setting the derivatives of the lower bound with respect to $\pi_k$, $\mu_k$, and $\Sigma_k$ to zero yields:

$$
\begin{aligned}
\pi_k^{(t+1)} &= \frac{N_k}{m_L + \alpha m_U}, \\
\mu_k^{(t+1)} &= \frac{1}{N_k} \left( \sum_{i=1}^{m_L} \mathbf{1}\{y^{(i)} = k\} x^{(i)} + \alpha \sum_{i=m_L+1}^{m_L+m_U} w_k^{(i)} x^{(i)} \right), \\
\Sigma_k^{(t+1)} &= \frac{1}{N_k} \left( \sum_{i=1}^{m_L} \mathbf{1}\{y^{(i)} = k\} \Delta_k^{(i)} (\Delta_k^{(i)})^\top + \alpha \sum_{i=m_L+1}^{m_L+m_U} w_k^{(i)} \Delta_k^{(i)} (\Delta_k^{(i)})^\top \right),
\end{aligned}
$$

where $\Delta_k^{(i)} = x^{(i)} - \mu_k^{(t+1)}$.

In practice, adding a small diagonal ridge $\epsilon I$ to $\Sigma_k^{(t+1)}$ prevents singular covariance collapse when a component captures few effective samples. A vectorized NumPy implementation of these exact updates is available in [GMM-Semi-Supervised-Learning](https://github.com/LeatuyrBertyk/GMM-Semi-Supervised-Learning).
