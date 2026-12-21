---
title: "Phương trình hàm f(xy^n + f(y)^{2n}) = f(x)f(y)^n + (yf(y))^n trên R^+"
description: "Lời giải phương trình hàm của Leatuyr Bertyk trên Group Hướng tới Olympic Toán VN bằng kỹ thuật thêm biến, xây dựng quan hệ cộng tính dịch chuyển và nguyên lý kẹp."
pubDate: 2025-04-20
category: "VMO"
tags:
  - functional-equations
  - vmo
  - algebra
---

## Bài toán

Cho $n$ là số nguyên dương. Tìm tất cả các hàm số $f : \mathbb{R}^+ \to \mathbb{R}^+$ thỏa mãn

$$
f\!\left(xy^n + f(y)^{2n}\right) = f(x)f(y)^n + \bigl(yf(y)\bigr)^n \qquad (\forall x, y > 0).
$$

*(Nguồn: Group Hướng tới Olympic Toán VN)*

## Lời giải

Giả sử tồn tại hàm số $f : \mathbb{R}^+ \to \mathbb{R}^+$ thỏa mãn yêu cầu bài toán. Nếu $f$ là hàm hằng, tồn tại hằng số $c > 0$ sao cho $f(x) \equiv c$; thay vào phương trình ban đầu ta được $c = c^{n + 1} + (cy)^n$ với mọi $y > 0$, suy ra $c = 0$, mâu thuẫn. Do đó $f$ không là hàm hằng.

Ký hiệu $P(u, v)$ là phép thế $x = u$ và $y = v$ vào đẳng thức đã cho.

Thực hiện phép thế $P\!\left(xz^n + f(z)^{2n},\; y\right)$, ta có với mọi $x, y, z > 0$:

$$
\begin{aligned}
f\!\left(xy^n z^n + f(y)^{2n} + y^n f(z)^{2n}\right)
&= f\!\left(xz^n + f(z)^{2n}\right) f(y)^n + \bigl(yf(y)\bigr)^n \\
&= f(y)^n \left( f(x)f(z)^n + \bigl(zf(z)\bigr)^n \right) + \bigl(yf(y)\bigr)^n \\
&= f(x)f(y)^n f(z)^n + z^n f(y)^n f(z)^n + y^n f(y)^n.
\end{aligned}
$$

Hoán đổi vai trò của $y$ và $z$ trong đẳng thức trên, ta thu được

$$
f\!\left(xy^n z^n + f(z)^{2n} + z^n f(y)^{2n}\right) = f(x)f(y)^n f(z)^n + y^n f(z)^n f(y)^n + z^n f(z)^n.
$$

Lấy hiệu hai đẳng thức theo vế, với mọi $x, y, z > 0$:

$$
\begin{aligned}
&f\!\left(xy^n z^n + f(y)^{2n} + y^n f(z)^{2n}\right) - f\!\left(xy^n z^n + f(z)^{2n} + z^n f(y)^{2n}\right) \\
&\qquad = z^n f(y)^n f(z)^n + y^n f(y)^n - y^n f(y)^n f(z)^n - z^n f(z)^n.
\end{aligned}
$$

Thay $x$ bởi $\frac{x}{y^n z^n}$, ta được

$$
\begin{aligned}
&f\!\left(x + f(y)^{2n} + y^n f(z)^{2n}\right) - f\!\left(x + f(z)^{2n} + z^n f(y)^{2n}\right) \\
&\qquad = z^n f(y)^n f(z)^n + y^n f(y)^n - y^n f(y)^n f(z)^n - z^n f(z)^n \qquad (\forall x, y, z > 0). \tag{1}
\end{aligned}
$$

### Bước 1: Xây dựng quan hệ dịch chuyển cộng tính

Giả sử $f(y)^{2n} + y^n f(z)^{2n} = f(z)^{2n} + z^n f(y)^{2n}$ với mọi $y, z > 0$, tương đương

$$
f(y)^{2n}(z^n - 1) = f(z)^{2n}(y^n - 1) \qquad (\forall y, z > 0).
$$

Thay $y = 1$ và $z = 2$ vào đẳng thức này cho $f(1)^{2n}(2^n - 1) = 0$, vô lí vì $f(1) > 0$. Do đó tồn tại $y_0, z_0 > 0$ sao cho

$$
A = f(y_0)^{2n} + y_0^n f(z_0)^{2n} - f(z_0)^{2n} - z_0^n f(y_0)^{2n} > 0.
$$

Đặt $X = f(z_0)^{2n} + z_0^n f(y_0)^{2n} > 0$ và

$$
B = z_0^n f(y_0)^n f(z_0)^n + y_0^n f(y_0)^n - y_0^n f(y_0)^n f(z_0)^n - z_0^n f(z_0)^n.
$$

Thay $y = y_0$, $z = z_0$ và thay $x$ bởi $x - X$ trong $(1)$, ta thu được

$$
f(x + A) = f(x) + B \qquad (\forall x > X). \tag{2}
$$

Bằng quy nạp từ $(2)$, ta có

$$
f(x + kA) = f(x) + kB \qquad (\forall x > X,\; k \in \mathbb{Z}^+). \tag{3}
$$

### Bước 2: Xác định $f$ trên $\mathbb{Q}^+$

Thực hiện phép thế $P(x + A, y)$ với $x > X$ và $y > 0$, kết hợp với $(2)$:

$$
\begin{aligned}
f\!\left(xy^n + f(y)^{2n} + Ay^n\right)
&= f(x + A) f(y)^n + \bigl(yf(y)\bigr)^n \\
&= \bigl(f(x) + B\bigr) f(y)^n + \bigl(yf(y)\bigr)^n \\
&= f\!\left(xy^n + f(y)^{2n}\right) + Bf(y)^n. \tag{4}
\end{aligned}
$$

Với mọi $z > X$ và $y > 0$ cố định, chọn số nguyên dương $k_0$ đủ lớn sao cho $\frac{z + k_0 A - f(y)^{2n}}{y^n} > X$. Thay $x = \frac{z + k_0 A - f(y)^{2n}}{y^n}$ vào $(4)$ cho

$$
f(z + k_0 A + Ay^n) = f(z + k_0 A) + Bf(y)^n.
$$

Kết hợp với $(3)$, ta khử được $k_0 A$ ở hai vế và thu được

$$
f(z + Ay^n) = f(z) + Bf(y)^n \qquad (\forall z > X,\; y > 0). \tag{5}
$$

Nếu $B = 0$, khi đó $f(z + Ay^n) = f(z)$ với mọi $z > X$ và $y > 0$. Thay $z = 2X$ và $y = \sqrt[n]{t / A}$ với mọi $t > 0$, ta thu được $f(t + 2X) = f(2X) = c$ với mọi $t > 0$, tức là $f(x) \equiv c$ trên $(2X, +\infty)$. Chọn $x_0, y_0 > 2X$ rồi dùng $P(x_0, y_0)$, ta được $c = c^{n + 1} + c^n y_0^n$ với mọi $y_0 > 2X$, vô lí. Do đó $B \ne 0$.

Mặt khác, với mọi $x > X$ đủ lớn sao cho $xy^n + f(y)^{2n} > X$, từ $(2)$ và $(4)$ ta có

$$
\begin{aligned}
f\!\left(xy^n + f(y)^{2n} + Ay^n\right)
&= f\!\left(xy^n + f(y)^{2n}\right) + Bf(y)^n \\
&= f\!\left(xy^n + f(y)^{2n}\right) + B + B\bigl(f(y)^n - 1\bigr) \\
&= f\!\left(xy^n + f(y)^{2n} + A\right) + B\bigl(f(y)^n - 1\bigr).
\end{aligned}
$$

Thay $y = 1$ vào đẳng thức trên cho $B\bigl(f(1)^n - 1\bigr) = 0$. Vì $B \ne 0$ và $f(1) > 0$ nên $f(1) = 1$.

Thực hiện phép thế $P(x, 1)$ ta được

$$
f(x + 1) = f(x) + 1 \qquad (\forall x > 0).
$$

Bằng quy nạp theo $m \in \mathbb{Z}^+$ ta suy ra $f(m) = m$ với mọi $m \in \mathbb{Z}^+$. Với hai số nguyên dương $p, q$ bất kỳ thỏa mãn $\gcd(p, q) = 1$, thực hiện phép thế $P\!\left(\frac{p}{q},\; q\right)$:

$$
f\!\left(p q^{n - 1} + q^{2n}\right) = f\!\left(\frac{p}{q}\right) q^n + q^{2n}.
$$

Vì vế trái là $p q^{n - 1} + q^{2n}$, rút gọn ta thu được $f\!\left(\frac{p}{q}\right) = \frac{p}{q}$. Do đó $f(r) = r$ với mọi $r \in \mathbb{Q}^+$.

### Bước 3: Xét dấu của $B$ và dùng nguyên lý kẹp

- **Trường hợp 1 ($B < 0$):** Từ $(5)$, ta có $f(z + Ay^n) < f(z)$ với mọi $z > X$ và $y > 0$. Thay $y = \sqrt[n]{t / A}$ ($t > 0$) cho $f(z + t) < f(z)$ với mọi $z > X, t > 0$, tức là $f$ giảm ngặt trên $(X, +\infty)$. Chọn số nguyên dương $m_1 > X$, khi đó $f(m_1 + 1) < f(m_1)$, mâu thuẫn với $f(m_1 + 1) = m_1 + 1 > m_1 = f(m_1)$.

- **Trường hợp 2 ($B > 0$):** Tương tự từ $(5)$, ta suy ra $f$ tăng ngặt trên $(X, +\infty)$. Với mọi số thực $x > X$, chọn hai dãy số hữu tỷ dương $(a_k)$ tăng và $(b_k)$ giảm sao cho $X < a_k \le x \le b_k$ với mọi $k \ge 1$ và $\lim_{k \to \infty} a_k = \lim_{k \to \infty} b_k = x$. Khi đó

$$
a_k = f(a_k) \le f(x) \le f(b_k) = b_k.
$$

Cho $k \to \infty$, theo nguyên lý kẹp ta suy ra $f(x) = x$ với mọi $x > X$.

Cuối cùng, với mọi $x > 0$ cố định, chọn số thực dương $y_0 > X$ đủ lớn sao cho $xy_0^n > X$. Khi đó $f(y_0) = y_0$ và $f\!\left(xy_0^n + y_0^{2n}\right) = xy_0^n + y_0^{2n}$. Thay vào $P(x, y_0)$:

$$
xy_0^n + y_0^{2n} = f(x) y_0^n + y_0^{2n} \implies f(x) = x.
$$

## Kết luận

Hàm số duy nhất thỏa mãn yêu cầu bài toán là $f(x) = x$ với mọi $x > 0$.

> **Ghi chú:** Ý tưởng thêm biến và lập luận dịch chuyển cộng tính ở lời giải này được truyền cảm hứng từ bài toán phương trình hàm **Balkan MO 2022**: Tìm tất cả các hàm số $f : (0, +\infty) \to (0, +\infty)$ thỏa mãn $f(yf(x)^3 + x) = x^3 f(y) + f(x)$ với mọi $x, y > 0$.
