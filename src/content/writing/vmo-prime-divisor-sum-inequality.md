---
title: "Bất đẳng thức số học cho hàm tổng ước nguyên tố f((p-1)^p + 1) > p^2 / 2"
description: "Chứng minh bất đẳng thức f((p-1)^p + 1) > p^2 / 2 với mọi số nguyên tố lẻ p bằng cấp modulo, định lý Fermat nhỏ và tính đơn điệu của hàm g(x) = x / ln x."
pubDate: 2025-03-15
category: "VMO"
tags:
  - number-theory
  - vmo
  - order-modulo
  - inequalities
---

## Bài toán

Gọi $\mathbb{P}$ là tập hợp tất cả các số nguyên tố. Với mỗi số nguyên dương $n$, đặt

$$
f(n) = \sum_{p \mid n,\; p \in \mathbb{P}} p \cdot v_p(n),
$$

trong đó $v_p(n) = \alpha$ nếu và chỉ nếu $p^\alpha \mid n$ và $p^{\alpha + 1} \nmid n$. Với $p$ là số nguyên tố lẻ, chứng minh rằng

$$
f\!\left((p - 1)^p + 1\right) > \frac{p^2}{2}.
$$

## Lời giải

Dễ thấy $(p - 1)^p + 1$ luôn lẻ với mọi số nguyên tố lẻ $p$. Gọi $q$ là một ước nguyên tố lẻ bất kỳ của $(p - 1)^p + 1$. Khi đó $(p - 1)^p \equiv -1 \pmod{q}$, suy ra $(p - 1)^{2p} \equiv 1 \pmod{q}$. Đặt $h = \operatorname{ord}_q(p - 1)$, khi đó $h \mid 2p$, dẫn đến $h \in \{1, 2, p, 2p\}$.

Ta xét bốn trường hợp của $h$:

- Nếu $h = 1$: khi đó $p - 1 \equiv 1 \pmod{q}$. Do $(p - 1)^p + 1 \equiv 0 \pmod{q}$ nên $2 \equiv 0 \pmod{q}$, suy ra $q = 2$, vô lí vì $q$ lẻ.
- Nếu $h = 2$: khi đó $(p - 1)^2 \equiv 1 \pmod{q}$. Do $(p - 1)^p + 1 \equiv 0 \pmod{q}$ và $p$ lẻ nên $(p - 1) + 1 \equiv 0 \pmod{q}$, suy ra $q = p$.
- Nếu $h = p$: khi đó $(p - 1)^p \equiv 1 \pmod{q}$, kết hợp với $(p - 1)^p \equiv -1 \pmod{q}$ cho $2 \equiv 0 \pmod{q}$, dẫn đến $q = 2$, vô lí vì $q$ lẻ.
- Nếu $h = 2p$: giả sử $p - 1 \equiv 0 \pmod{q}$, khi đó $1 \equiv 0 \pmod{q}$, dẫn đến $q = 1$, vô lí vì $q$ là số nguyên tố. Do đó $\gcd(p - 1, q) = 1$. Theo định lý Fermat nhỏ, ta có $(p - 1)^{q - 1} \equiv 1 \pmod{q}$, suy ra $2p = h \mid q - 1$, dẫn đến $q \ge 2p + 1 > p$.

Từ các trường hợp trên, mọi ước nguyên tố $q$ của $(p - 1)^p + 1$ đều thỏa mãn $q \ge p$.

Đặt $m = (p - 1)^p + 1$ và xét phân tích tiêu chuẩn của $m$:

$$
m = p_1^{\alpha_1} p_2^{\alpha_2} \cdots p_k^{\alpha_k},
$$

trong đó $k$ là số nguyên dương, $3 \le p \le p_1 < p_2 < \cdots < p_k$ là các số nguyên tố phân biệt và $\alpha_1, \alpha_2, \dots, \alpha_k$ là các số nguyên dương.

Ta có $\ln m = \sum_{i = 1}^{k} \alpha_i \ln p_i$ và

$$
f(m) = \sum_{i = 1}^{k} p_i \cdot \alpha_i = \sum_{i = 1}^{k} \alpha_i \ln p_i \cdot \frac{p_i}{\ln p_i}. \tag{1}
$$

Xét hàm số $g(x) = \frac{x}{\ln x}$ trên $(0, +\infty) \setminus \{1\}$. Ta có

$$
g'(x) = \frac{\ln x - 1}{(\ln x)^2},
$$

suy ra $x = e$ là nghiệm duy nhất của phương trình $g'(x) = 0$, và $g(x)$ tăng ngặt trên $(e, +\infty)$. Với mọi $i = 1, 2, \dots, k$, do $p_i \ge p \ge 3 > e$ nên

$$
\frac{p_i}{\ln p_i} \ge \frac{p}{\ln p}.
$$

Kết hợp với $(1)$, ta thu được

$$
f(m) \ge \frac{p}{\ln p} \sum_{i = 1}^{k} \alpha_i \ln p_i = \frac{p}{\ln p} \cdot \ln m = p \log_p(m).
$$

Như vậy, để chứng minh $f(m) > \frac{p^2}{2}$, ta chỉ cần chứng minh $p \log_p\!\left((p - 1)^p + 1\right) > \frac{p^2}{2}$, tương đương với

$$
\left[(p - 1)^p + 1\right]^2 > p^p.
$$

- Với $p = 3$: ta có $\left[(3 - 1)^3 + 1\right]^2 - 3^3 = 9^2 - 27 = 54 > 0$, bất đẳng thức đúng.
- Với $p \ge 5$: do $p > p - 1 \ge 4 > e$ và hàm $g(x) = \frac{x}{\ln x}$ tăng ngặt trên $(e, +\infty)$ nên $\frac{p}{\ln p} > \frac{p - 1}{\ln(p - 1)}$, suy ra $p \ln(p - 1) > (p - 1) \ln p$, hay $(p - 1)^p > p^{p - 1}$. Từ đó:

$$
\left[(p - 1)^p + 1\right]^2 > \left(p^{p - 1} + 1\right)^2. \tag{2}
$$

Mặt khác, với mọi số nguyên tố $p \ge 5$,

$$
\left(p^{p - 1} + 1\right)^2 - p^p = p^{2(p - 1)} + 2p^{p - 1} + 1 - p^p = p^p\left(p^{p - 2} - 1\right) + 2p^{p - 1} + 1 > 0.
$$

Kết hợp với $(2)$, ta thu được $\left[(p - 1)^p + 1\right]^2 > p^p$ với mọi số nguyên tố $p \ge 5$, hoàn tất chứng minh.
