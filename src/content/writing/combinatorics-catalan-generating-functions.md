---
title: "Ordinary Generating Functions and the Catalan Recurrence"
description: "Formal power series derivation of the closed-form Catalan numbers via the generalized binomial theorem, paired with the reflection-principle bijection on Dyck paths."
pubDate: 2026-09-12
category: "Mathematics"
tags:
  - combinatorics
  - generating-functions
  - olympiad-math
---

## Problem Statement and Recurrence

Let $C_n$ denote the number of **Dyck paths** of semilength $n$: lattice paths from $(0, 0)$ to $(2n, 0)$ using steps $U = (1, 1)$ and $D = (1, -1)$ that never fall below the horizontal axis $y = 0$. By convention, $C_0 = 1$.

Decomposing any non-empty Dyck path of semilength $n + 1$ at its first return to $y = 0$ at horizontal coordinate $2k + 2$ ($0 \le k \le n$) partitions the path into an initial step $U$, a Dyck path of semilength $k$ shifted vertically by $+1$, a matching step $D$, and a trailing Dyck path of semilength $n - k$. Counting over all choices of $k$ yields the convolution recurrence:

$$
C_{n+1} = \sum_{k=0}^{n} C_k C_{n-k} \qquad (n \ge 0).
$$

## Closed Form via Formal Power Series

**Theorem 1.** For every integer $n \ge 0$,

$$
C_n = \frac{1}{n + 1}\binom{2n}{n}.
$$

**Proof.** Consider the ordinary generating function $C(x) = \sum_{n=0}^{\infty} C_n x^n$ in the ring of formal power series $\mathbb{Q}[[x]]$. Multiplying the recurrence by $x^{n+1}$ and summing over all $n \ge 0$ gives:

$$
C(x) - C_0 = \sum_{n=0}^{\infty} \left(\sum_{k=0}^{n} C_k C_{n-k}\right) x^{n+1} = x \, C(x)^2.
$$

Since $C_0 = 1$, $C(x)$ satisfies the quadratic equation $x C(x)^2 - C(x) + 1 = 0$. Solving formally yields:

$$
C(x) = \frac{1 \pm \sqrt{1 - 4x}}{2x}.
$$

To preserve the finite constant term $\lim_{x \to 0} C(x) = 1$, the negative branch must be selected because $1 + \sqrt{1 - 4x} = 2 + O(x)$ produces a $1/x$ pole upon division by $2x$. Expanding $\sqrt{1 - 4x}$ via the generalized binomial theorem:

$$
(1 - 4x)^{1/2} = \sum_{m=0}^{\infty} \binom{1/2}{m} (-4x)^m.
$$

For $m \ge 1$, simplifying the generalized binomial coefficient yields:

$$
\begin{aligned}
\binom{1/2}{m}(-4)^m &= \frac{\frac{1}{2}\left(\frac{1}{2}-1\right)\cdots\left(\frac{1}{2}-m+1\right)}{m!} (-1)^m 4^m \\
&= \frac{(-1)^{m-1} \, 1 \cdot 3 \cdot 5 \cdots (2m-3)}{2^m \, m!} (-1)^m 4^m \\
&= -\frac{2^m \, (2m-2)!}{2^{m-1}(m-1)! \, m!} = -\frac{2}{m}\binom{2m-2}{m-1}.
\end{aligned}
$$

Substituting this expansion back into $C(x) = \frac{1 - (1 - 4x)^{1/2}}{2x}$ cancels the $m = 0$ term and shifts the index by $n = m - 1$:

$$
C(x) = \frac{1}{2x} \sum_{m=1}^{\infty} \frac{2}{m}\binom{2m-2}{m-1} x^m = \sum_{n=0}^{\infty} \frac{1}{n+1}\binom{2n}{n} x^n.
$$

Extracting $[x^n] C(x)$ establishes $C_n = \frac{1}{n+1}\binom{2n}{n}$.

## Bijective Verification via the Reflection Principle

An independent combinatorial check counts all $\binom{2n}{n}$ lattice paths from $(0, 0)$ to $(2n, 0)$ and subtracts the invalid paths that touch the line $y = -1$. Given any invalid path, reflect its prefix up to the first contact with $y = -1$ across the horizontal line $y = -1$. This maps the starting point $(0, 0)$ to $(0, -2)$ while fixing $(2n, 0)$, establishing a bijection between invalid paths and arbitrary paths from $(0, -2)$ to $(2n, 0)$—which require $n + 1$ steps $U$ and $n - 1$ steps $D$. Therefore:

$$
C_n = \binom{2n}{n} - \binom{2n}{n - 1} = \binom{2n}{n} - \frac{n}{n+1}\binom{2n}{n} = \frac{1}{n+1}\binom{2n}{n}.
$$
