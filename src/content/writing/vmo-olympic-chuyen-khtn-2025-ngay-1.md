---
title: "Lời giải đề thi Olympic chuyên KHTN 2025 — Ngày 1"
description: "Lời giải đầy đủ 4 bài toán ngày 1 kỳ thi Olympic chuyên KHTN 2025 (Ngày 10/05/2025): dãy số truy hồi phần nguyên, phương trình đa thức, hình học phẳng và bất đẳng thức."
pubDate: 2025-05-10
category: "VMO"
tags:
  - vmo
  - khtn-2025
  - sequences
  - geometry
  - inequalities
---

*Tác giả lời giải: Leatuyr Bertyk — Ngày 10 tháng 5 năm 2025.*

## Bài 1 (Dãy số)

**Đề bài.** Cho dãy số $(a_n)$ xác định bởi $a_1 = 3$, $a_2 = 11$ và

$$
a_{n + 1} = \left\lfloor \frac{a_n^2}{a_{n - 1}} \right\rfloor + 1 \qquad (\forall n \ge 2),
$$

trong đó $\lfloor x \rfloor$ là số nguyên lớn nhất không vượt quá $x$. Chứng minh rằng $2(a_{n + 1} a_n - 1)$ là số chính phương với mọi số nguyên dương $n$.

**Lời giải.** Xét dãy số $(b_n)$ xác định bởi $b_1 = 3$, $b_2 = 11$, $b_3 = 41$ và

$$
b_{n + 1} = 4b_n - b_{n - 1} \qquad (\forall n \ge 2).
$$

Dễ thấy $b_n$ là số nguyên dương với mọi $n \ge 1$ và $(b_n)$ là dãy tăng ngặt. Với mọi $n \ge 3$, ta có bất biến:

$$
\begin{aligned}
b_{n + 1} b_{n - 1} - b_n^2
&= (4b_n - b_{n - 1}) b_{n - 1} - b_n^2 \\
&= b_n(4b_{n - 1} - b_n) - b_{n - 1}^2 = b_n b_{n - 2} - b_{n - 1}^2 \\
&= \cdots = b_3 b_1 - b_2^2 = 41 \cdot 3 - 11^2 = 2.
\end{aligned}
$$

Từ đó suy ra $b_{n + 1} b_{n - 1} - b_n^2 > 0$ với mọi $n \ge 2$, hay

$$
\frac{b_n^2}{b_{n - 1}} < b_{n + 1} \qquad (\forall n \ge 2). \tag{1}
$$

Đồng thời, vì $b_{n - 1} \ge 3 > 2$ với mọi $n \ge 2$, ta có $b_{n + 1} b_{n - 1} - b_n^2 = 2 < b_{n - 1}$, suy ra

$$
b_{n + 1} - 1 < \frac{b_n^2}{b_{n - 1}} \qquad (\forall n \ge 2). \tag{2}
$$

Từ $(1)$ và $(2)$ kết hợp với $b_n \in \mathbb{Z}^+$, ta suy ra $b_{n + 1} = \left\lfloor \frac{b_n^2}{b_{n - 1}} \right\rfloor + 1$ với mọi $n \ge 2$. Do $b_1 = a_1$ và $b_2 = a_2$, bằng quy nạp ta thu được $a_n = b_n$ với mọi $n \ge 1$, tức là $a_{n + 1} = 4a_n - a_{n - 1}$ với mọi $n \ge 2$.

Khi đó, với mọi $n \ge 2$, thay $a_{n + 1} = 4a_n - a_{n - 1}$ vào $a_{n + 1} a_{n - 1} - a_n^2 = 2$:

$$
(4a_n - a_{n - 1}) a_{n - 1} - a_n^2 = 2 \iff 2(a_n a_{n - 1} - 1) = (a_n - a_{n - 1})^2.
$$

Đẳng thức trên cho thấy $2(a_{n + 1} a_n - 1) = (a_{n + 1} - a_n)^2$ là số chính phương với mọi $n \ge 1$, hoàn tất chứng minh.

## Bài 2 (Đa thức)

**Đề bài.** Tìm tất cả các đa thức hệ số thực $P(x)$ sao cho đẳng thức

$$
P\bigl(P(x) + x\bigr) + P(-x) = P\bigl(P(x)\bigr)
$$

đúng với mọi $x \in \mathbb{R}$.

**Lời giải.** Giả sử tồn tại đa thức $P(x)$ thỏa mãn yêu cầu bài toán.

- **Trường hợp 1 ($\deg P \le 0$):** Tồn tại số thực $a$ sao cho $P(x) \equiv a$. Thay vào đẳng thức ban đầu ta được $a + a = a$, suy ra $a = 0$, hay $P(x) \equiv 0$.
- **Trường hợp 2 ($\deg P = 1$):** Thay $x = 0$ vào đẳng thức ban đầu ta được $P(P(0)) + P(0) = P(P(0))$, suy ra $P(0) = 0$. Do đó $P(x) = ax$ với $a \in \mathbb{R} \setminus \{0\}$. Thử lại thấy $a(ax + x) - ax = a^2 x = P(P(x))$ luôn đúng.
- **Trường hợp 3 ($\deg P = n \ge 2$):** Đặt $P(x) = a_n x^n + Q(x)$ với $a_n \ne 0$ và $\deg Q < n$. Đẳng thức viết lại thành

$$
a_n \bigl(P(x) + x\bigr)^n + Q\bigl(P(x) + x\bigr) - a_n P(x)^n - Q\bigl(P(x)\bigr) = -P(-x).
$$

Khai triển hiệu $a_n \bigl[(P(x) + x)^n - P(x)^n\bigr] = n a_n P(x)^{n - 1} x + \cdots$ có bậc đúng bằng $n(n - 1) + 1$, trong khi hiệu $Q(P(x) + x) - Q(P(x))$ có bậc tối đa $(n - 1)^2 - (n - 1) + 1 < n(n - 1) + 1$ (nếu $Q$ khác hằng, bậc lớn nhất của nó không vượt quá $n(\deg Q - 1) + 1 \le n(n - 2) + 1 < n(n - 1) + 1$). So sánh bậc hai vế ta thu được

$$
n(n - 1) + 1 = n \iff (n - 1)^2 = 0 \implies n = 1,
$$

mâu thuẫn với $n \ge 2$.

**Kết luận.** Tất cả các đa thức thỏa mãn bài toán là $P(x) \equiv 0$ và $P(x) = ax$ ($a \in \mathbb{R} \setminus \{0\}$).

## Bài 3 (Hình học phẳng)

**Đề bài.** Cho tứ giác $ABCD$ có hai cặp cạnh đối không song song. Giả sử tồn tại hai điểm $P, Q$ nằm trong tứ giác $ABCD$ sao cho $\triangle PAB \sim \triangle PDC$ và $\triangle QAD \sim \triangle QBC$. Trên các đường thẳng $AB, BC, CD, DA$ lần lượt lấy các điểm $X, Y, Z, T$ sao cho $PX \parallel CD$, $QY \parallel AD$, $PZ \parallel AB$, $QT \parallel BC$. Gọi $J, K$ lần lượt là tâm đường tròn ngoại tiếp các tam giác $PXZ$ và $QYT$.

1. Chứng minh rằng $PQ$ là trục đẳng phương của các đường tròn đường kính $AC$ và $BD$.
2. Chứng minh rằng bốn điểm $J, K, P, Q$ thẳng hàng.

![Hình vẽ minh họa Bài 3 — Olympic chuyên KHTN 2025 ngày 1](./assets/khtn-2025-bai3.png)

**Lời giải.** Xét vị trí tương đối giữa các điểm như hình vẽ; các cấu hình khác chứng minh tương tự.

### Phần a

Gọi $U$ là trung điểm của $AC$, và ký hiệu $(AC)$, $(BD)$ lần lượt là các đường tròn đường kính $AC$ và $BD$. Phương tích của điểm $P$ đối với đường tròn $(AC)$ là

$$
\begin{aligned}
\mathcal{P}_{P / (AC)} &= PU^2 - \frac{AC^2}{4} = \frac{PA^2 + PC^2}{2} - \frac{AC^2}{4} - \frac{AC^2}{4} \\
&= \frac{PA^2 + PC^2 - AC^2}{2} = PA \cdot PC \cdot \cos \angle APC.
\end{aligned}
$$

Tương tự, ta có $\mathcal{P}_{P / (BD)} = PB \cdot PD \cdot \cos \angle BPD$.

Chú ý rằng từ $\triangle PAB \sim \triangle PDC$ ta suy ra $\frac{PA}{PD} = \frac{PB}{PC}$, hay $PA \cdot PC = PB \cdot PD$, đồng thời $\angle APB = \angle DPC$ kéo theo $\angle APC = \angle BPD$. Vì vậy $\mathcal{P}_{P / (AC)} = \mathcal{P}_{P / (BD)}$, suy ra $P$ thuộc trục đẳng phương của $(AC)$ và $(BD)$.

Hoàn toàn tương tự từ $\triangle QAD \sim \triangle QBC$, ta cũng có $Q$ thuộc trục đẳng phương của $(AC)$ và $(BD)$. Do đó $PQ$ là trục đẳng phương của $(AC)$ và $(BD)$.

### Phần b

Theo phần a, $PQ$ là trục đẳng phương của $(AC)$ và $(BD)$, nên chỉ cần chứng minh $J$ (và tương tự $K$) thuộc trục đẳng phương của $(AC)$ và $(BD)$.

Gọi $T_0 = AB \cap CD$ (ký hiệu $T$ trên hình vẽ) và gọi $H$ là trực tâm tam giác $T_0 AD$. Khi đó $H$ nằm trên trục đẳng phương của $(AC)$ và $(BD)$ (vì hình chiếu của $A$ lên $T_0 D$ và của $D$ lên $T_0 A$ tạo nên hai cặp tích phương tích bằng nhau theo trực tâm). Do đó bài toán quy về chứng minh $J, P, H$ thẳng hàng.

Gọi $M, N$ tương ứng là giao điểm của $PD, PA$ với $T_0 A, T_0 D$. Ta có $\angle MAP = \angle NDP$ nên bốn điểm $M, N, A, D$ cùng thuộc một đường tròn tâm $O$.

Do $PX \parallel CD$, ta có $\angle XPM = \angle T_0 DM = \angle PAM$, suy ra $PX$ tiếp xúc với đường tròn $(AMP)$, dẫn đến $XP^2 = XM \cdot XA$. Điều này chứng tỏ $X$ thuộc trục đẳng phương của đường tròn điểm $(P, 0)$ và đường tròn $(O)$. Tương tự, $Z$ cũng thuộc trục đẳng phương của $(P, 0)$ và $(O)$, suy ra $XZ \perp PO$.

Vì $J$ là tâm của $(PXZ)$ nên $PJ$ đối xứng với đường cao từ $P$ của $\triangle PXZ$ qua phân giác $\angle XPZ$ (hay $PJ$ và $PO$ đẳng giác trong $\angle XPZ$ nếu $J, P, H$ thẳng hàng tương đương $PH, PO$ đẳng giác trong $\angle XPZ$).

Ta lại có $\angle XPA = \angle T_0 NA = \angle T_0 MD = \angle ZPD$, nên việc chứng minh $PH, PO$ đẳng giác trong $\angle XPZ$ tương đương với chứng minh $PH, PO$ đẳng giác trong $\angle APD$.

Gọi $R, S$ lần lượt là trung điểm của $AN$ và $DM$. Dễ thấy $P, H$ cùng thuộc trục đẳng phương của hai đường tròn đường kính $AN$ và $DM$, suy ra $PH \perp RS$. Mặt khác, $\angle PRO = \angle PSO = 90^\circ$ nên $R, S$ cùng thuộc đường tròn đường kính $OP$, do đó $PO$ đi qua tâm của $(PRS)$. Suy ra $PH, PO$ là hai đường đẳng giác trong $\angle RPS$ (tức $\angle APD$), hoàn tất chứng minh.

## Bài 4 (Bất đẳng thức)

**Đề bài.** Cho $a, b, c$ là các số thực dương thỏa mãn $a^3 + b^3 + c^3 = a + b + c$. Chứng minh rằng

$$
\frac{a^3}{a^4 + b + c} + \frac{b^3}{b^4 + c + a} + \frac{c^3}{c^4 + a + b} \le 1.
$$

**Lời giải.** Áp dụng bất đẳng thức Cauchy–Schwarz, ta có

$$
(a^4 + b + c)\left(\frac{1}{a^2} + b + c\right) \ge (a + b + c)^2,
$$

suy ra

$$
\frac{a^3}{a^4 + b + c} \le \frac{a^3\left(\frac{1}{a^2} + b + c\right)}{(a + b + c)^2} = \frac{a + a^3(b + c)}{(a + b + c)^2}.
$$

Thiết lập hai bất đẳng thức tương tự cho $b$ và $c$ rồi cộng theo vế, kết hợp giả thiết $\sum_{\mathrm{cyc}} a^3 = a + b + c$:

$$
\begin{aligned}
\sum_{\mathrm{cyc}} \frac{a^3}{a^4 + b + c}
&\le \frac{a + b + c + a^3(b + c) + b^3(c + a) + c^3(a + b)}{(a + b + c)^2} \\
&= \frac{a + b + c + (a + b + c)\sum_{\mathrm{cyc}} a^3 - \sum_{\mathrm{cyc}} a^4}{(a + b + c)^2} \\
&= \frac{\sum_{\mathrm{cyc}} a - \sum_{\mathrm{cyc}} a^4}{(a + b + c)^2} + \frac{(a + b + c)^2}{(a + b + c)^2} \\
&= \frac{\sum_{\mathrm{cyc}} a - \sum_{\mathrm{cyc}} a^4}{(a + b + c)^2} + 1.
\end{aligned}
$$

Do đó ta chỉ cần chứng minh $a^4 + b^4 + c^4 \ge a + b + c$. Áp dụng bất đẳng thức AM–GM cho ba số dương $a^4, a^4, a$:

$$
a^4 + a^4 + a \ge 3\sqrt[3]{a^9} = 3a^3 \implies 2a^4 \ge 3a^3 - a.
$$

Cộng ba bất đẳng thức tương tự theo $a, b, c$ và sử dụng giả thiết $a^3 + b^3 + c^3 = a + b + c$:

$$
a^4 + b^4 + c^4 \ge \frac{3(a^3 + b^3 + c^3) - (a + b + c)}{2} = a + b + c.
$$

Đẳng thức xảy ra khi và chỉ khi $a = b = c = 1$. Bất đẳng thức được chứng minh.
