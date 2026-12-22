---
title: "Tối ưu hóa trong Machine Learning: Từ Gradient Descent đến Natural Gradient"
description: "Tổng quan toán học từ Gradient Descent, phương pháp Newton, Kullback-Leibler divergence và ma trận thông tin Fisher đến Natural Gradient và các bộ tối ưu thích nghi như RMSProp, Adam, AdamW."
pubDate: 2026-12-21
tags:
  - ML
  - Optimization
  - CS229
  - Probability
---

Bài viết này hệ thống hóa các phương pháp tối ưu hóa nền tảng trong học có giám sát, đi từ các thuật toán bậc một và bậc hai trong không gian Euclid đến hình học thông tin qua phân kỳ KL, ma trận thông tin Fisher, Natural Gradient và mối liên hệ với các bộ tối ưu thích nghi hiện đại. Trong toàn bộ bài viết, mọi vector được quy ước là vector cột thuộc $\mathbb{R}^n$, và ký hiệu $\log$ chỉ logarit tự nhiên $\ln$ trừ khi ghi rõ cơ số.

## Bối cảnh bài toán tối ưu trong học có giám sát

Xét tập dữ liệu huấn luyện $\mathcal{D} = \{(x^{(i)}, y^{(i)})\}_{i=1}^{m}$, trong đó $x^{(i)} \in \mathbb{R}^d$ là vector đặc trưng và $y^{(i)}$ là nhãn hoặc giá trị mục tiêu tương ứng. Trong học có giám sát, việc mô hình hóa thống kê thường chia thành hai hướng chính: **mô hình phân biệt** học trực tiếp phân phối có điều kiện $p(y \mid x; \theta)$, và **mô hình sinh** học phân phối đồng thời $p(x, y; \theta)$ rồi suy ra phân phối hậu nghiệm qua quy tắc Bayes.

Dưới giả thiết các mẫu quan sát độc lập và cùng phân phối, phương pháp **ước lượng hợp lý cực đại** (MLE) xác định tham số $\theta \in \mathbb{R}^n$ bằng cách cực đại hóa hàm hợp lý $L(\theta \mid \mathcal{D}) = \prod_{i=1}^{m} p(x^{(i)}; \theta)$, hoặc tương đương cực tiểu hóa hàm mất mát âm log-hợp lý:

$$
\min_{\theta \in \mathbb{R}^n} f(\theta), \qquad f(\theta) = -\ell(\theta) = -\sum_{i=1}^{m} \log p(x^{(i)}; \theta).
$$

Điều kiện cần bậc nhất cho điểm dừng là $\nabla f(\theta) = 0$. Hệ phương trình này thường phi tuyến và không có nghiệm đóng; ngay cả khi tồn tại nghiệm đóng như phương trình chuẩn tắc của hồi quy tuyến tính, chi phí tính toán $\mathcal{O}(m n^2 + n^3)$ vẫn trở nên quá lớn khi số chiều $n$ tăng cao (xem Phụ lục A). Do đó, thực tế đòi hỏi các thuật toán lặp cập nhật tham số theo từng bước:

$$
\theta_{k+1} = \theta_k - \alpha_k \nabla f(\theta_k),
$$

trong đó $\alpha_k > 0$ là bước học. Với bài toán cực đại hóa hàm hợp lý $\ell(\theta)$, dấu trừ chuyển thành dấu cộng (Gradient Ascent); hai dạng này hoàn toàn tương đương về mặt bản chất. Khi $f(\theta)$ là trung bình trên $m$ mẫu dữ liệu, việc tính gradient trên toàn bộ tập dữ liệu, trên một lô con hay trên từng mẫu đơn lẻ lần lượt cho ra các biến thể Batch, Mini-batch và Stochastic Gradient Descent.

## 1. Gradient Descent

### Ý tưởng trực quan và cơ sở toán học

Giả sử hàm mục tiêu $f : \mathbb{R}^n \to \mathbb{R}$ khả vi liên tục quanh điểm hiện tại $\theta_k$. Khai triển Taylor bậc nhất của $f$ tại $\theta_k$ theo bước dịch chuyển $d \in \mathbb{R}^n$ có dạng:

$$
f(\theta_k + d) = f(\theta_k) + \nabla f(\theta_k)^\top d + o(\|d\|_2).
$$

Với độ dài bước nhảy cố định $\|d\|_2 = \varepsilon > 0$ đủ nhỏ, để làm giảm $f(\theta_k + d)$ nhanh nhất theo xấp xỉ tuyến tính cục bộ, ta cực tiểu hóa tích vô hướng $\nabla f(\theta_k)^\top d$. Theo bất đẳng thức Cauchy–Schwarz:

$$
\nabla f(\theta_k)^\top d \ge -\|\nabla f(\theta_k)\|_2 \|d\|_2 = -\varepsilon \|\nabla f(\theta_k)\|_2.
$$

Đẳng thức xảy ra khi và chỉ khi $d$ cùng phương và ngược chiều với vector gradient $\nabla f(\theta_k)$. Do đó, hướng giảm dốc nhất cục bộ là $-\nabla f(\theta_k)$, dẫn đến quy tắc cập nhật:

$$
\theta_{k+1} = \theta_k - \alpha \nabla f(\theta_k), \qquad \alpha > 0.
$$

### Đánh giá

Ưu điểm lớn nhất của Gradient Descent là cấu trúc đơn giản cùng chi phí tính toán và bộ nhớ $\mathcal{O}(n)$ cho mỗi bước cập nhật, nhờ đó mở rộng được sang các mạng nơ-ron quy mô hàng tỷ tham số.

Tuy nhiên, thuật toán có hai hạn chế rõ rệt:

- Nhạy cảm mạnh với bước học $\alpha$: chọn $\alpha$ quá nhỏ khiến tốc độ hội tụ chậm, còn chọn $\alpha$ quá lớn có thể gây dao động hoặc phân kỳ.
- Không khai thác thông tin độ cong bậc hai: trên các bề mặt mất mát có số điều kiện lớn (dạng khe hẹp kéo dài), hướng gradient gần như vuông góc với đáy thung lũng, khiến quỹ đạo lặp dao động zíc-zắc qua lại giữa hai thành khe và hội tụ chậm.

## 2. Phương pháp Newton

### Ý tưởng trực quan

Để khắc phục hạn chế của xấp xỉ tuyến tính bậc nhất, phương pháp Newton sử dụng thêm thông tin độ cong cục bộ tại $\theta_k$. Tại mỗi bước, bề mặt hàm mục tiêu quanh $\theta_k$ được xấp xỉ bằng một hàm bậc hai lồi, sau đó thuật toán nhảy trực tiếp tới điểm cực tiểu của mô hình bậc hai này.

![So sánh xấp xỉ tuyến tính bậc một của Gradient Descent và xấp xỉ parabol bậc hai của phương pháp Newton](./assets/newton-quadratic-approximation.svg)

### Cơ sở toán học

Trước hết, ta nhắc lại hai đồng nhất thức cơ bản của giải tích ma trận với $x, a \in \mathbb{R}^n$ và $A \in \mathbb{R}^{n \times n}$:

- $\nabla_x (a^\top x) = a$.
- $\nabla_x (x^\top A x) = (A + A^\top)x$; riêng khi $A$ đối xứng ($A = A^\top$) thì $\nabla_x (x^\top A x) = 2Ax$.

Giả sử $f : \mathbb{R}^n \to \mathbb{R}$ khả vi hai lần liên tục. Khai triển Taylor bậc hai của $f$ quanh $\theta_k$ là:

$$
f(\theta_k + d) \approx q_k(d) = f(\theta_k) + \nabla f(\theta_k)^\top d + \frac{1}{2} d^\top H(\theta_k) d,
$$

trong đó $H(\theta_k) = \nabla^2 f(\theta_k) \in \mathbb{R}^{n \times n}$ là **ma trận Hessian** đối xứng với các phần tử $H_{ij}(\theta_k) = \frac{\partial^2 f(\theta_k)}{\partial \theta_i \partial \theta_j}$.

Nếu $H(\theta_k)$ xác định dương ($H(\theta_k) \succ 0$), mô hình $q_k(d)$ là hàm lồi chặt và đạt cực tiểu toàn cục duy nhất tại nghiệm của phương trình $\nabla_d q_k(d) = 0$:

$$
\nabla_d q_k(d) = \nabla f(\theta_k) + H(\theta_k) d = 0 \implies d_k = -H(\theta_k)^{-1} \nabla f(\theta_k).
$$

Công thức cập nhật của phương pháp Newton thuần túy là:

$$
\theta_{k+1} = \theta_k - H(\theta_k)^{-1} \nabla f(\theta_k).
$$

Trong thực hành, ta thường kết hợp thêm bước học $\alpha_k \in (0, 1]$ được chọn bằng tìm kiếm đường quay lui nhằm đảm bảo hàm mục tiêu giảm đơn điệu khi ở xa điểm cực tiểu:

$$
\theta_{k+1} = \theta_k - \alpha_k H(\theta_k)^{-1} \nabla f(\theta_k).
$$

### Đánh giá

Khi khởi tạo đủ gần điểm cực tiểu nghiêm ngặt, phương pháp Newton đạt tốc độ **hội tụ bậc hai**, nghĩa là số chữ số chính xác xấp xỉ tăng gấp đôi sau mỗi bước lặp; riêng với hàm mục tiêu bậc hai lồi chặt, thuật toán hội tụ sau đúng một bước.

Ngược lại, rào cản cốt lõi nằm ở độ phức tạp tính toán và bộ nhớ: mỗi bước lặp cần $\mathcal{O}(n^2)$ bộ nhớ để lưu trữ ma trận Hessian và $\mathcal{O}(n^3)$ phép toán để giải hệ tuyến tính $H(\theta_k) d_k = -\nabla f(\theta_k)$. Ngoài ra, với hàm không lồi, $H(\theta_k)$ có thể không xác định dương, khiến bước Newton đi về phía điểm yên ngựa hoặc cực đại cục bộ. Điều này khiến phương pháp Newton thuần túy không khả thi cho các mô hình học sâu có số tham số lớn.

## 3. Phân kỳ KL và ước lượng hợp lý cực đại

Cả Gradient Descent lẫn phương pháp Newton đều đo độ lớn bước dịch chuyển thông qua chuẩn Euclid trong không gian tham số $\theta$. Tuy nhiên, trong mô hình xác suất, tham số $\theta$ chỉ đóng vai trò chỉ số cho một phân phối $P_\theta$. Một thay đổi nhỏ theo chuẩn Euclid của $\theta$ có thể làm biến dạng mạnh phân phối $P_\theta$, trong khi một bước lớn theo $\theta$ ở vùng khác lại hầu như không làm thay đổi phân phối. Do đó, cần một thước đo sự sai khác trực tiếp giữa các phân phối xác suất: **phân kỳ Kullback–Leibler** (phân kỳ KL).

### Định nghĩa từ lý thuyết thông tin

Xét hai phân phối xác suất rời rạc $P$ và $Q$ trên cùng không gian $\mathcal{X}$ với giả thiết $P(x) > 0$, $Q(x) > 0$ với mọi $x \in \mathcal{X}$ (cùng quy ước chuẩn $0 \log 0 = 0$).

- **Entropy** của phân phối $P$ đo mức độ bất định trung bình và là cận dưới số bit trung bình tối ưu trên mỗi ký hiệu khi mã hóa nguồn tin sinh theo $P$ (khi dùng $\log_2$):

$$
H(P) = -\sum_{x \in \mathcal{X}} P(x) \log P(x).
$$

- **Entropy chéo** giữa $P$ và $Q$ biểu thị độ dài mã trung bình khi dùng sơ đồ mã hóa tối ưu của $Q$ cho nguồn tin thực sự phân phối theo $P$:

$$
H(P, Q) = -\sum_{x \in \mathcal{X}} P(x) \log Q(x).
$$

- **Phân kỳ KL** từ $Q$ đến $P$ đo lượng thông tin tổn thất (số bit dư trung bình) do sai lệch phân phối:

$$
D_{\mathrm{KL}}(P \| Q) = \sum_{x \in \mathcal{X}} P(x) \log \frac{P(x)}{Q(x)} = H(P, Q) - H(P).
$$

Lưu ý rằng $D_{\mathrm{KL}}(P \| Q)$ không đối xứng ($D_{\mathrm{KL}}(P \| Q) \neq D_{\mathrm{KL}}(Q \| P)$ nói chung) và không thỏa mãn bất đẳng thức tam giác, nên không phải là một metric theo nghĩa giải tích.

### Tính không âm và bất đẳng thức Gibbs

> **Định lý 1 (Tính không âm của phân kỳ KL).** Với mọi phân phối rời rạc $P, Q$ có cùng miền giá trị $\mathcal{X}$, ta có $D_{\mathrm{KL}}(P \| Q) \ge 0$, và đẳng thức xảy ra khi và chỉ khi $P(x) = Q(x)$ với mọi $x \in \mathcal{X}$.

**Chứng minh.** Vì hàm $\varphi(t) = -\log t$ lồi chặt trên $(0, \infty)$, áp dụng bất đẳng thức Jensen cho biến ngẫu nhiên $T(X) = \frac{Q(X)}{P(X)}$ với $X \sim P$, ta thu được:

$$
\begin{aligned}
D_{\mathrm{KL}}(P \| Q) &= \mathbb{E}_{x \sim P} \left[ -\log \frac{Q(x)}{P(x)} \right] \\
&\ge -\log \mathbb{E}_{x \sim P} \left[ \frac{Q(x)}{P(x)} \right] \\
&= -\log \left( \sum_{x \in \mathcal{X}} P(x) \frac{Q(x)}{P(x)} \right) = -\log \sum_{x \in \mathcal{X}} Q(x) = -\log 1 = 0.
\end{aligned}
$$

Do $-\log(\cdot)$ lồi chặt, đẳng thức xảy ra khi và chỉ khi $\frac{Q(x)}{P(x)}$ là hằng số với mọi $x \in \mathcal{X}$. Kết hợp điều kiện chuẩn hóa $\sum_{x} P(x) = \sum_{x} Q(x) = 1$, hằng số đó phải bằng $1$, tức $P = Q$.

### Sự tương đương giữa MLE và cực tiểu hóa phân kỳ KL

Cho tập mẫu huấn luyện $\{x^{(i)}\}_{i=1}^{m}$ và định nghĩa **phân phối thực nghiệm**:

$$
\hat{P}(x) = \frac{1}{m} \sum_{i=1}^{m} \mathbf{1}\{x^{(i)} = x\}.
$$

> **Mệnh đề 1 (MLE là cực tiểu hóa phân kỳ KL thuận).** Với họ phân phối mô hình $\{P_\theta\}$ tham số hóa bởi $\theta$, nghiệm ước lượng hợp lý cực đại trùng với nghiệm cực tiểu hóa phân kỳ KL từ $P_\theta$ tới $\hat{P}$:
>
> $$
> \arg\min_{\theta} D_{\mathrm{KL}}(\hat{P} \| P_\theta) = \arg\max_{\theta} \sum_{i=1}^{m} \log P_\theta(x^{(i)}).
> $$

**Chứng minh.** Khai triển định nghĩa phân kỳ KL và nhận xét rằng $-H(\hat{P}) = \sum_{x} \hat{P}(x) \log \hat{P}(x)$ không phụ thuộc vào $\theta$:

$$
\begin{aligned}
\arg\min_{\theta} D_{\mathrm{KL}}(\hat{P} \| P_\theta)
&= \arg\min_{\theta} \left( \sum_{x \in \mathcal{X}} \hat{P}(x) \log \hat{P}(x) - \sum_{x \in \mathcal{X}} \hat{P}(x) \log P_\theta(x) \right) \\
&= \arg\max_{\theta} \sum_{x \in \mathcal{X}} \left( \frac{1}{m} \sum_{i=1}^{m} \mathbf{1}\{x^{(i)} = x\} \right) \log P_\theta(x) \\
&= \arg\max_{\theta} \sum_{i=1}^{m} \log P_\theta(x^{(i)}).
\end{aligned}
$$

## 4. Ma trận thông tin Fisher và Natural Gradient

Với hai phân phối liên tục có hàm mật độ $p(x)$ và $q(x)$ trên $\mathbb{R}$, phân kỳ KL được định nghĩa bởi:

$$
D_{\mathrm{KL}}(p \| q) = \int_{-\infty}^{\infty} p(x) \log \frac{p(x)}{q(x)} \, dx = \mathbb{E}_{x \sim p}[\log p(x)] - \mathbb{E}_{x \sim p}[\log q(x)].
$$

Một tính chất cốt lõi của $D_{\mathrm{KL}}(p \| q)$ là **tính bất biến dưới phép tái tham số hóa**: giá trị phân kỳ chỉ phụ thuộc vào bản thân hai phân phối chứ không phụ thuộc vào hệ tọa độ tham số $\theta$ dùng để biểu diễn chúng. Trái lại, gradient Euclid $\nabla_\theta \ell(\theta)$ không có tính bất biến này.

Ý tưởng của **Natural Gradient** là ràng buộc độ dài bước nhảy theo chính khoảng cách phân kỳ $D_{\mathrm{KL}}(p_\theta \| p_{\theta+d}) = c$ trên không gian phân phối thay vì chuẩn Euclid $\|d\|_2 = \varepsilon$ trên không gian tham số, sau đó chọn hướng trên mặt cầu phân kỳ đó làm tăng mạnh nhất log-hợp lý $\ell(\theta + d)$.

Trong các chứng minh dưới đây, xét phân phối $p(y; \theta)$ với $\theta \in \mathbb{R}^n$ thỏa mãn các điều kiện chính quy chuẩn cho phép hoán đổi đạo hàm theo $\theta$ và tích phân theo $y$.

### Hàm điểm số và ma trận thông tin Fisher

**Định nghĩa 1.** **Hàm điểm số** gắn với phân phối $p(y; \theta)$ là vector $s(y; \theta) = \nabla_\theta \log p(y; \theta) \in \mathbb{R}^n$. **Ma trận thông tin Fisher** tại $\theta$ là ma trận hiệp phương sai của hàm điểm số dưới phân phối $p(y; \theta)$:

$$
\mathcal{I}(\theta) = \mathrm{Cov}_{y \sim p(y; \theta)} \bigl[ \nabla_\theta \log p(y; \theta) \bigr].
$$

> **Bổ đề 1 (Kỳ vọng hàm điểm số và hai dạng biểu diễn của $\mathcal{I}(\theta)$).** Dưới các điều kiện chính quy chuẩn:
>
> 1. $\mathbb{E}_{y \sim p(y; \theta)} [\nabla_\theta \log p(y; \theta)] = 0$.
> 2. $\mathcal{I}(\theta) = \mathbb{E}_{y \sim p(y; \theta)} \bigl[ \nabla_\theta \log p(y; \theta) \, \nabla_\theta \log p(y; \theta)^\top \bigr]$.
> 3. $\mathcal{I}(\theta) = \mathbb{E}_{y \sim p(y; \theta)} \bigl[ -\nabla_\theta^2 \log p(y; \theta) \bigr]$.

**Chứng minh.**

1. Dùng đồng nhất thức $\nabla_\theta \log p(y; \theta) = \frac{\nabla_\theta p(y; \theta)}{p(y; \theta)}$ và hoán đổi tích phân với đạo hàm:

$$
\mathbb{E}_{y \sim p(y; \theta)} [\nabla_\theta \log p(y; \theta)] = \int_{-\infty}^{\infty} p(y; \theta) \frac{\nabla_\theta p(y; \theta)}{p(y; \theta)} \, dy = \nabla_\theta \int_{-\infty}^{\infty} p(y; \theta) \, dy = \nabla_\theta 1 = 0.
$$

2. Vì $\mathbb{E}[s(y; \theta)] = 0$, ta có trực tiếp:

$$
\mathcal{I}(\theta) = \mathbb{E}\bigl[(s - \mathbb{E}[s])(s - \mathbb{E}[s])^\top\bigr] = \mathbb{E}_{y \sim p(y; \theta)} \bigl[ \nabla_\theta \log p(y; \theta) \, \nabla_\theta \log p(y; \theta)^\top \bigr].
$$

3. Lấy đạo hàm riêng cấp hai của $\log p(y; \theta)$ theo $\theta_i$ và $\theta_j$:

$$
\frac{\partial^2 \log p(y; \theta)}{\partial \theta_i \partial \theta_j} = -\frac{1}{p(y; \theta)^2} \frac{\partial p(y; \theta)}{\partial \theta_i} \frac{\partial p(y; \theta)}{\partial \theta_j} + \frac{1}{p(y; \theta)} \frac{\partial^2 p(y; \theta)}{\partial \theta_i \partial \theta_j}.
$$

Lấy kỳ vọng hai vế với dấu âm theo $y \sim p(y; \theta)$:

$$
\begin{aligned}
\mathbb{E}_{y \sim p(y; \theta)} \left[ -\frac{\partial^2 \log p(y; \theta)}{\partial \theta_i \partial \theta_j} \right]
&= \mathbb{E}_{y \sim p(y; \theta)} \left[ \frac{\partial \log p(y; \theta)}{\partial \theta_i} \frac{\partial \log p(y; \theta)}{\partial \theta_j} \right] - \int_{-\infty}^{\infty} \frac{\partial^2 p(y; \theta)}{\partial \theta_i \partial \theta_j} \, dy \\
&= \mathcal{I}(\theta)_{ij} - \frac{\partial^2}{\partial \theta_i \partial \theta_j} \int_{-\infty}^{\infty} p(y; \theta) \, dy \\
&= \mathcal{I}(\theta)_{ij} - 0 = \mathcal{I}(\theta)_{ij}.
\end{aligned}
$$

Đồng nhất thức thứ ba cho thấy ma trận thông tin Fisher chính là độ cong kỳ vọng (âm Hessian kỳ vọng) của hàm log-hợp lý. Độ cong lớn đồng nghĩa hàm hợp lý nhọn quanh tham số thực và dữ liệu mang nhiều thông tin về $\theta$.

### Xấp xỉ bậc hai của phân kỳ KL

> **Mệnh đề 2 (Khai triển bậc hai của phân kỳ KL).** Với bước nhiễu nhỏ $d \in \mathbb{R}^n$:
>
> $$
> D_{\mathrm{KL}}(p_\theta \| p_{\theta + d}) = \frac{1}{2} d^\top \mathcal{I}(\theta) d + o(\|d\|_2^2).
> $$

**Chứng minh.** Khai triển Taylor bậc hai của $\log p(y; \theta + d)$ quanh $\theta$:

$$
\log p(y; \theta + d) = \log p(y; \theta) + d^\top \nabla_\theta \log p(y; \theta) + \frac{1}{2} d^\top \bigl( \nabla_\theta^2 \log p(y; \theta) \bigr) d + o(\|d\|_2^2).
$$

Lấy kỳ vọng hai vế theo $y \sim p(y; \theta)$ và áp dụng Bổ đề 1 (số hạng bậc nhất triệt tiêu do $\mathbb{E}[\nabla_\theta \log p(y; \theta)] = 0$, số hạng bậc hai bằng $-\frac{1}{2} d^\top \mathcal{I}(\theta) d$):

$$
\mathbb{E}_{y \sim p(y; \theta)} [\log p(y; \theta + d)] = \mathbb{E}_{y \sim p(y; \theta)} [\log p(y; \theta)] - \frac{1}{2} d^\top \mathcal{I}(\theta) d + o(\|d\|_2^2).
$$

Chuyển vế ta thu được $D_{\mathrm{KL}}(p_\theta \| p_{\theta+d}) = \mathbb{E}_{p_\theta}[\log p_\theta - \log p_{\theta+d}] = \frac{1}{2} d^\top \mathcal{I}(\theta) d + o(\|d\|_2^2)$.

### Thiết lập bước cập nhật Natural Gradient

Đặt $\ell(\theta) = \log p(y; \theta)$ và giả sử $\mathcal{I}(\theta) \succ 0$. Với hằng số dương nhỏ $c > 0$, xét bài toán tối ưu có ràng buộc tìm $d^* \in \mathbb{R}^n$ cực đại hóa $\ell(\theta + d)$ dưới ràng buộc $D_{\mathrm{KL}}(p_\theta \| p_{\theta+d}) = c$:

$$
d^* = \arg\max_{d \in \mathbb{R}^n} \ell(\theta + d) \qquad \text{s.t.} \qquad D_{\mathrm{KL}}(p_\theta \| p_{\theta+d}) = c.
$$

Thay xấp xỉ bậc nhất $\ell(\theta + d) \approx \ell(\theta) + d^\top \nabla_\theta \ell(\theta)$ và xấp xỉ bậc hai $D_{\mathrm{KL}}(p_\theta \| p_{\theta+d}) \approx \frac{1}{2} d^\top \mathcal{I}(\theta) d$ vào hàm Lagrange với nhân tử $\lambda > 0$:

$$
\mathcal{L}(d, \lambda) = \ell(\theta) + d^\top \nabla_\theta \ell(\theta) - \lambda \left( \frac{1}{2} d^\top \mathcal{I}(\theta) d - c \right).
$$

Giải điều kiện dừng $\nabla_d \mathcal{L}(d, \lambda) = 0$:

$$
\nabla_\theta \ell(\theta) - \lambda \mathcal{I}(\theta) d = 0 \implies d = \frac{1}{\lambda} \mathcal{I}(\theta)^{-1} \nabla_\theta \ell(\theta).
$$

Thế $d$ vào điều kiện ràng buộc $\frac{\partial \mathcal{L}}{\partial \lambda} = c - \frac{1}{2} d^\top \mathcal{I}(\theta) d = 0$:

$$
c - \frac{1}{2\lambda^2} \nabla_\theta \ell(\theta)^\top \mathcal{I}(\theta)^{-1} \nabla_\theta \ell(\theta) = 0 \implies \lambda = \sqrt{\frac{\nabla_\theta \ell(\theta)^\top \mathcal{I}(\theta)^{-1} \nabla_\theta \ell(\theta)}{2c}}.
$$

Từ đó, bước cập nhật tối ưu là:

$$
d^* = \sqrt{\frac{2c}{\nabla_\theta \ell(\theta)^\top \mathcal{I}(\theta)^{-1} \nabla_\theta \ell(\theta)}} \, \mathcal{I}(\theta)^{-1} \nabla_\theta \ell(\theta).
$$

Vector $\tilde{\nabla}_\theta \ell(\theta) = \mathcal{I}(\theta)^{-1} \nabla_\theta \ell(\theta)$ được gọi là **Natural Gradient**. Đây chính là hướng tăng dốc nhất trên đa tạp phân phối trang bị metric Riemann xác định bởi ma trận thông tin Fisher $\mathcal{I}(\theta)$, nhờ vậy quỹ đạo tối ưu bất biến với phép tái tham số hóa.

### Mối liên hệ giữa Natural Gradient và phương pháp Newton trên GLM

> **Mệnh đề 3 (Sự trùng khớp trên các mô hình tuyến tính tổng quát).** Với mọi mô hình tuyến tính tổng quát (GLM) thuộc họ hàm mũ chính tắc, hướng cập nhật của Natural Gradient trùng với hướng cập nhật của phương pháp Newton.

**Chứng minh.** Xét một GLM có hàm mật độ dạng họ hàm mũ chính tắc với tham số tự nhiên $\eta = \theta^\top x$:

$$
p(y \mid x; \theta) = b(y) \exp\bigl( \eta y - a(\eta) \bigr).
$$

Hàm log-hợp lý $\ell(\theta) = \log b(y) + (\theta^\top x) y - a(\theta^\top x)$ có ma trận Hessian:

$$
H(\theta) = \nabla_\theta^2 \ell(\theta) = -a''(\theta^\top x) \, x x^\top.
$$

Điểm then chốt là $H(\theta)$ không phụ thuộc vào biến ngẫu nhiên $y$. Theo Bổ đề 1:

$$
\mathcal{I}(\theta) = -\mathbb{E}_{y \sim p(y \mid x; \theta)} [H(\theta)] = -H(\theta).
$$

Suy ra hướng Natural Gradient là:

$$
\mathcal{I}(\theta)^{-1} \nabla_\theta \ell(\theta) = -H(\theta)^{-1} \nabla_\theta \ell(\theta),
$$

trùng khớp chính xác với hướng bước nhảy của phương pháp Newton khi cực đại hóa hàm lõm $\ell(\theta)$. Trên các mô hình tổng quát ngoài lớp GLM (như mạng nơ-ron nhiều tầng), $H(\theta)$ phụ thuộc vào $y$ nên hai hướng này không còn trùng nhau.

## 5. Từ thông tin Fisher đến các bộ tối ưu thích nghi hiện đại

Natural Gradient giải quyết trọn vẹn bài toán bất biến hình học, nhưng trên các mô hình học sâu có hàng triệu đến hàng trăm tỷ tham số, việc lưu trữ $\mathcal{O}(n^2)$ và nghịch đảo $\mathcal{O}(n^3)$ toàn bộ ma trận Fisher gặp đúng nút thắt cổ chai của phương pháp Newton.

Các thuật toán tối ưu thích nghi như **AdaGrad**, **RMSProp**, **Adam** và **AdamW** khắc phục rào cản này thông qua hai xấp xỉ thực dụng:

1. **Ước lượng thực nghiệm từ mini-batch:** Thay vì tính kỳ vọng lý thuyết trên toàn phân phối mô hình $p(y; \theta)$, thuật toán dùng trung bình trượt của bình phương gradient mini-batch $g_t \odot g_t$ để xấp xỉ thông tin độ cong cục bộ (còn gọi là ma trận Fisher thực nghiệm).
2. **Xấp xỉ đường chéo:** Bỏ qua toàn bộ các phần tử ngoài đường chéo của ma trận Fisher, tức giả định độ cong giữa các tham số là độc lập nhau.

Nhờ hai phép xấp xỉ này, bài toán nghịch đảo ma trận $n \times n$ quy về phép chia độc lập theo từng tọa độ với chi phí $\mathcal{O}(n)$ về cả thời gian lẫn bộ nhớ, trong khi mỗi tham số vẫn nhận được một bước học tự điều chỉnh theo độ cong cục bộ.

Trong thực tế, RMSProp phù hợp với các bài toán phân phối dữ liệu biến thiên liên tục như mạng hồi quy hoặc học tăng cường; AdamW trở thành lựa chọn tiêu chuẩn cho các kiến trúc quy mô lớn như Vision Transformer, mô hình khuếch tán và mô hình ngôn ngữ lớn. Ở hướng nghiên cứu trung gian, các phương pháp như **K-FAC** và **Shampoo** khôi phục cấu trúc khối ngoài đường chéo của ma trận Fisher theo từng lớp mạng bằng tích Kronecker, tiệm cận sức mạnh hội tụ của Natural Gradient mà vẫn đáp ứng hiệu năng phần cứng hiện đại.

Tối ưu hóa trong Machine Learning vì thế là bài toán cân bằng giữa độ chính xác hình học và chi phí tính toán, nối liền một trục tư tưởng xuyên suốt từ Gradient Descent, phương pháp Newton, phân kỳ KL, ma trận Fisher cho tới các bộ tối ưu thích nghi đương đại.

## Phụ lục A: Nghiệm giải tích đóng của hồi quy tuyến tính

Xét tập dữ liệu $\{(x^{(i)}, y^{(i)})\}_{i=1}^{m}$ với $x^{(i)} \in \mathbb{R}^n$ (đã bao gồm thành phần hệ số tự do $x_0^{(i)} = 1$) và $y^{(i)} \in \mathbb{R}$. Đặt ma trận thiết kế $X \in \mathbb{R}^{m \times n}$ có hàng thứ $i$ là $(x^{(i)})^\top$ và $y = (y^{(1)}, \dots, y^{(m)})^\top \in \mathbb{R}^m$. Hàm mất mát bình phương sai số có dạng:

$$
\begin{aligned}
J(\theta) &= \frac{1}{2} \sum_{i=1}^{m} (\theta^\top x^{(i)} - y^{(i)})^2 = \frac{1}{2} \|X\theta - y\|_2^2 \\
&= \frac{1}{2} (X\theta - y)^\top (X\theta - y) \\
&= \frac{1}{2} \left( \theta^\top X^\top X \theta - 2(X^\top y)^\top \theta + y^\top y \right),
\end{aligned}
$$

trong đó ta đã sử dụng $\theta^\top X^\top y = y^\top X \theta$ vì đây là đại lượng vô hướng. Áp dụng các quy tắc đạo hàm theo vector với ma trận đối xứng $A = X^\top X$:

$$
\nabla_\theta J(\theta) = \frac{1}{2} (2 X^\top X \theta - 2 X^\top y) = X^\top X \theta - X^\top y.
$$

Cho $\nabla_\theta J(\theta) = 0$, ta thu được **phương trình chuẩn tắc**:

$$
X^\top X \theta = X^\top y.
$$

Khi $X^\top X$ khả nghịch, nghiệm duy nhất là $\theta^* = (X^\top X)^{-1} X^\top y$. Vì ma trận Hessian $\nabla_\theta^2 J(\theta) = X^\top X \succeq 0$ luôn nửa xác định dương, $J(\theta)$ là hàm lồi và nghiệm phương trình chuẩn tắc chắc chắn là cực tiểu toàn cục. Chi phí tính tích $X^\top X$ là $\mathcal{O}(m n^2)$ và chi phí giải hệ tuyến tính (hoặc nghịch đảo ma trận $n \times n$) là $\mathcal{O}(n^3)$.

## Phụ lục B: Tính cực đại entropy của phân phối chuẩn

> **Định lý 2 (Cực đại entropy với kỳ vọng và phương sai cho trước).** Trong tất cả các phân phối liên tục trên $\mathbb{R}$ có hàm mật độ $p(x)$ thỏa mãn $\int_{-\infty}^{\infty} x p(x) \, dx = \mu$ và $\int_{-\infty}^{\infty} (x - \mu)^2 p(x) \, dx = \sigma^2 > 0$, phân phối chuẩn $q = \mathcal{N}(\mu, \sigma^2)$ đạt entropy vi phân lớn nhất:
>
> $$
> h(p) = -\int_{-\infty}^{\infty} p(x) \ln p(x) \, dx \le h(q) = \frac{1}{2} \ln(2\pi e \sigma^2),
> $$
>
> với đẳng thức xảy ra khi và chỉ khi $p(x) = q(x)$ hầu khắp nơi trên $\mathbb{R}$.

**Chứng minh.** Gọi $q(x) = \frac{1}{\sigma\sqrt{2\pi}} \exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right)$ là hàm mật độ của $\mathcal{N}(\mu, \sigma^2)$ và đặt $S = \{x \in \mathbb{R} : p(x) > 0\}$. Vì $q(x) > 0$ với mọi $x \in \mathbb{R}$, tỉ số $\frac{q(x)}{p(x)} > 0$ trên $S$.

**Bước 1 (Chứng minh $D_{\mathrm{KL}}(p \| q) \ge 0$).** Sử dụng bất đẳng thức sơ cấp $\ln t \le t - 1$ với mọi $t > 0$ (đẳng thức khi và chỉ khi $t = 1$) cho $t = \frac{q(x)}{p(x)}$ trên $S$:

$$
\begin{aligned}
D_{\mathrm{KL}}(p \| q) &= -\int_S p(x) \ln \frac{q(x)}{p(x)} \, dx \\
&\ge -\int_S p(x) \left( \frac{q(x)}{p(x)} - 1 \right) dx \\
&= \int_S p(x) \, dx - \int_S q(x) \, dx \ge 1 - 1 = 0,
\end{aligned}
$$

do $\int_S p(x) \, dx = 1$ và $\int_S q(x) \, dx \le \int_{-\infty}^{\infty} q(x) \, dx = 1$. Đẳng thức xảy ra khi và chỉ khi $p(x) = q(x)$ hầu khắp nơi trên $\mathbb{R}$.

**Bước 2 (Đánh giá cận trên của $h(p)$).** Từ $0 \le D_{\mathrm{KL}}(p \| q) = -h(p) - \int_S p(x) \ln q(x) \, dx$, ta suy ra:

$$
\begin{aligned}
h(p) &\le -\int_S p(x) \ln \left( \frac{1}{\sigma\sqrt{2\pi}} \exp\left( -\frac{(x - \mu)^2}{2\sigma^2} \right) \right) dx \\
&= \ln(\sigma\sqrt{2\pi}) \int_S p(x) \, dx + \frac{1}{2\sigma^2} \int_S (x - \mu)^2 p(x) \, dx \\
&= \ln(\sigma\sqrt{2\pi}) + \frac{\sigma^2}{2\sigma^2} = \ln(\sigma\sqrt{2\pi e}) = \frac{1}{2} \ln(2\pi e \sigma^2).
\end{aligned}
$$

Thay $p$ bởi $q$ trong tính toán trên cho ngay $h(q) = \frac{1}{2} \ln(2\pi e \sigma^2)$. Do đó $h(p) \le h(q)$, và đẳng thức xảy ra khi và chỉ khi $D_{\mathrm{KL}}(p \| q) = 0$, tức $p(x) = q(x)$ hầu khắp nơi trên $\mathbb{R}$.
