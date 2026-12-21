---
title: "Tìm tất cả số nguyên dương n sao cho 2n^2 | a^n - 1 với mọi gcd(a, n) = 1"
description: "Lời giải trọn vẹn bài toán chia hết số học sử dụng bổ đề LTE, định lý Thặng dư Trung Hoa và căn nguyên thủy modulo p để xác định tập nghiệm {2, 6, 42, 1806}."
pubDate: 2025-04-02
category: "VMO"
tags:
  - number-theory
  - vmo
  - lte
  - primitive-roots
---

## Bài toán

Tìm tất cả các số nguyên dương $n$ sao cho với mọi số nguyên dương $a$ thỏa mãn $\gcd(a, n) = 1$ thì ta luôn có

$$
2n^2 \mid a^n - 1.
$$

## Lời giải

Giả sử tồn tại số nguyên dương $n$ thỏa mãn yêu cầu bài toán. Nếu $n$ lẻ, chọn $a = 2$ (khi đó $\gcd(2, n) = 1$), ta được $2n^2 \mid 2^n - 1$, vô lí vì $2^n - 1$ lẻ. Do đó $n$ chẵn.

### Trường hợp 1: $n = 2^k$ với $k$ nguyên dương

Khi đó $2^{2k + 1} \mid a^{2^k} - 1$ với mọi số nguyên dương $a$ thỏa mãn $\gcd(a, 2^k) = 1$. Chọn $a = a_0 \equiv 3 \pmod{8}$, khi đó $\gcd(a_0, 2^k) = 1$ và $v_2(a_0^2 - 1) = 3$. Theo bổ đề LTE, ta có

$$
v_2\!\left(2^{2k + 1}\right) \le v_2\!\left(a_0^{2^k} - 1\right) \implies 2k + 1 \le v_2(a_0^2 - 1) + v_2(2^k) - 1 = 3 + k - 1 \implies k \le 1.
$$

Suy ra $k = 1$, hay $n = 2$. Thử lại với $n = 2$: mọi $a$ lẻ đều thỏa mãn $8 \mid a^2 - 1$, nên $n = 2$ thỏa mãn.

### Trường hợp 2: $n$ có ít nhất một ước nguyên tố lẻ

Đặt $n = 2^\alpha p_1^{\alpha_1} p_2^{\alpha_2} \cdots p_k^{\alpha_k}$, trong đó $\alpha, \alpha_1, \dots, \alpha_k$ là các số nguyên dương và $p_1 < p_2 < \cdots < p_k$ là các số nguyên tố lẻ phân biệt.

Theo định lý Thặng dư Trung Hoa, hệ phương trình đồng dư

$$
\begin{cases}
a \equiv 3 \pmod{8}, \\
a \equiv 1 \pmod{p_1}, \\
a \equiv 1 \pmod{p_2}, \\
\cdots \\
a \equiv 1 \pmod{p_k}
\end{cases}
$$

có nghiệm nguyên dương $a = a_1$ thỏa mãn $\gcd(a_1, n) = 1$ và $v_2(a_1^2 - 1) = 3$. Áp dụng bổ đề LTE, ta có

$$
v_2(2n^2) \le v_2(a_1^n - 1) \implies 1 + 2v_2(n) \le v_2(a_1^2 - 1) + v_2(n) - 1 = 2 + v_2(n) \implies v_2(n) \le 1,
$$

suy ra $\alpha = 1$.

Tiếp theo, xét $a_2 = (2p_1 p_2 \cdots p_k + 1)^2$. Ta có $\gcd(a_2, n) = \gcd(a_2, 2p_1 p_2 \cdots p_k) = 1$, đồng thời

$$
a_2 - 1 = (2p_1 p_2 \cdots p_k)^2 + 4p_1 p_2 \cdots p_k,
$$

nên $p_i \mid a_2 - 1$ nhưng $p_i^2 \nmid a_2 - 1$, tức là $v_{p_i}(a_2 - 1) = 1$ với mọi $i = 1, 2, \dots, k$. Chọn $a = a_2$ và áp dụng bổ đề LTE cho từng số nguyên tố lẻ $p_i$:

$$
v_{p_i}(2n^2) \le v_{p_i}(a_2^n - 1) \implies 2v_{p_i}(n) \le v_{p_i}(a_2 - 1) + v_{p_i}(n) = 1 + v_{p_i}(n) \implies v_{p_i}(n) \le 1.
$$

Do đó $\alpha_1 = \alpha_2 = \cdots = \alpha_k = 1$, hay $n = 2p_1 p_2 \cdots p_k$. Giả thiết trở thành

$$
8 p_1^2 p_2^2 \cdots p_k^2 \mid a^{2p_1 p_2 \cdots p_k} - 1
$$

với mọi số nguyên dương $a$ thỏa mãn $\gcd(a, 2p_1 p_2 \cdots p_k) = 1$.

Với mọi $a$ như trên, ta có $p_1 \mid a^{2p_1 p_2 \cdots p_k} - 1$, kết hợp định lý Fermat nhỏ $p_1 \mid a^{p_1 - 1} - 1$ suy ra

$$
p_1 \mid a^{\gcd(2p_1 p_2 \cdots p_k,\; p_1 - 1)} - 1.
$$

Vì $p_1$ là số nguyên tố lẻ nên tồn tại $b_1$ là căn nguyên thủy modulo $p_1$ (và chọn được $\gcd(b_1, 2p_1 p_2 \cdots p_k) = 1$ nhờ định lý Thặng dư Trung Hoa). Thay $a = b_1$, do $\operatorname{ord}_{p_1}(b_1) = p_1 - 1$ nên

$$
p_1 - 1 \mid \gcd(2p_1 p_2 \cdots p_k,\; p_1 - 1) \implies p_1 - 1 \mid 2p_1 p_2 \cdots p_k.
$$

Vì $p_1 - 1 < p_1 < p_2 < \cdots < p_k$, ta suy ra $p_1 - 1 \mid 2$, dẫn đến $p_1 = 3$.

Lập luận tương tự theo chỉ số tăng dần:

- Nếu $k \ge 2$: ta thu được $p_2 - 1 \mid 2 \cdot 3 \cdot p_2 \cdots p_k$, suy ra $p_2 - 1 \mid 6$. Vì $p_2 > 3$ là số nguyên tố nên $p_2 = 7$.
- Nếu $k \ge 3$: ta thu được $p_3 - 1 \mid 2 \cdot 3 \cdot 7 \cdot p_3 \cdots p_k$, suy ra $p_3 - 1 \mid 42$. Vì $p_3 > 7$ là số nguyên tố nên $p_3 = 43$.
- Nếu $k \ge 4$: ta thu được $p_4 - 1 \mid 2 \cdot 3 \cdot 7 \cdot 43 = 1806$, suy ra $p_4 - 1 \mid 1806$. Các ước lớn hơn $42$ của $1806$ là $43, 86, 129, 258, 301, 602, 903, 1806$, nhưng không có giá trị nào cộng thêm $1$ cho ra số nguyên tố ($44, 87, 130, 259 = 7 \cdot 37, 302, 603, 904, 1807 = 13 \cdot 139$), dẫn đến mâu thuẫn.

Do đó $n \in \{2,\; 2 \cdot 3,\; 2 \cdot 3 \cdot 7,\; 2 \cdot 3 \cdot 7 \cdot 43\} = \{2, 6, 42, 1806\}$. Kiểm tra lại bằng định lý Fermat nhỏ và bổ đề LTE, cả bốn giá trị đều thỏa mãn vì với mọi $p_i \mid n$ ta đều có $p_i - 1 \mid n$ và $p_i \mid n$ nên $p_i^2 \mid a^n - 1$, cùng với $8 \mid a^2 - 1 \mid a^n - 1$.

## Kết luận

Tất cả các số nguyên dương thỏa mãn yêu cầu bài toán là $n \in \{2, 6, 42, 1806\}$.
