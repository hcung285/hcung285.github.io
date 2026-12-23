---
title: Giao thoa ánh sáng
description: Bong bóng xà phòng trong suốt mà lại có màu. Từ đó đến khe Young, lớp chống phản xạ trên kính mắt và vân Newton.
series: Vật lý đại cương 2
order: 5
date: 2026-12-23
---

Nước xà phòng không có màu, vậy mà bong bóng lại óng ánh xanh, hồng, vàng. Ngay trước khi vỡ, phần trên cùng của nó còn chuyển thành **đen**.

Màu đó không đến từ chất màu nào. Nó đến từ hai tia sáng phản xạ ở hai mặt của lớp màng, gặp lại nhau và cộng hoặc trừ.

## Cộng sóng, không cộng cường độ

Khi hai sóng gặp nhau, ta cộng **điện trường** của chúng. Cường độ lại tỉ lệ với bình phương điện trường, nên xuất hiện thêm một số hạng:

$$
I = I_1 + I_2 + 2\sqrt{I_1I_2}\,\cos\Delta\varphi
$$

Với hai sóng cùng cường độ $I_1$, kết quả đi từ $4I_1$ (cùng pha) đến 0 (ngược pha). Năng lượng không mất đi, nó chỉ được phân bố lại từ chỗ tối sang chỗ sáng.

### Vì sao hai bóng đèn không tạo vân?

Muốn thấy vân ổn định, độ lệch pha phải giữ nguyên theo thời gian. Khi đó hai nguồn gọi là **kết hợp**. Nguyên tử trong bóng đèn phát sáng từng đợt rất ngắn với pha ngẫu nhiên, nên $\cos\Delta\varphi$ trung bình về 0 và ta chỉ thấy $I_1 + I_2$.

Cách giải quyết chung của mọi thí nghiệm giao thoa cổ điển: **tách một chùm sáng thành hai**, cho đi hai đường khác nhau rồi gặp lại.

## Quang lộ: đổi mọi thứ về chân không

Trong môi trường chiết suất $n$, bước sóng ngắn lại còn $\lambda/n$. Đi quãng đường $l$ trong đó tích lũy pha bằng đi quãng đường $nl$ trong chân không. Đại lượng $L = nl$ gọi là quang lộ, và:

$$
\Delta\varphi = \frac{2\pi}{\lambda}\,\Delta L
$$

| | Điều kiện |
|---|---|
| Sáng | $\Delta L = k\lambda$ |
| Tối | $\Delta L = (k+\tfrac12)\lambda$ |

### Cái bẫy nửa bước sóng

Khi phản xạ từ môi trường chiết suất nhỏ sang chiết suất lớn, sóng bị **đảo pha**, tương đương cộng thêm $\lambda/2$. Phản xạ theo chiều ngược lại thì không. Hình dung một sợi dây: sóng tới đầu buộc chặt dội lại lộn ngược, còn đầu tự do thì không.

Vì vậy với màng mỏng, luôn hỏi: **trong hai lần phản xạ, có mấy lần bị đảo pha?** Một lần thì hai điều kiện sáng tối đổi chỗ cho nhau. Không hoặc hai lần thì giữ nguyên.

## Khe Young

Hai khe cách nhau $a$, màn cách $D$, với $D \gg a$. Tại vị trí $x$ trên màn, hiệu đường đi là $ax/D$. Khoảng cách giữa hai vân sáng liên tiếp:

$$
i = \frac{\lambda D}{a}
$$

### Ví dụ 1

$\lambda = 600\ \text{nm}$, $D = 2\ \text{m}$, $a = 1\ \text{mm}$ cho $i = 1{,}2\ \text{mm}$. Bước sóng chưa tới một phần nghìn milimét được phóng đại thành thứ đo được bằng thước kẻ.

Che một khe bằng bản thủy tinh dày $e$, chiết suất $n$: quang lộ qua khe đó tăng $(n-1)e$, và cả hệ vân dịch **về phía khe bị che** một đoạn $(n-1)eD/a$. Khoảng vân không đổi.

## Màng mỏng

Tia phản xạ ở mặt trên và mặt dưới của màng dày $d$. Với tia tới gần vuông góc, tia dưới đi thêm quang lộ $2nd$.

<figure>
<svg viewBox="0 0 420 215" role="img" aria-label="Màng mỏng: tia 1 phản xạ ở mặt trên và bị đảo pha, tia 2 phản xạ ở mặt dưới và đi thêm quang lộ 2nd" fill="none" stroke="currentColor" stroke-width="1.500" font-size="14" font-family="inherit">
<rect x="30" y="95" width="360" height="70" fill="var(--tint)" stroke="none"/><path d="M30 95H390M30 165H390"/>
<path d="M100 25L160 95" stroke-width="2"/><path d="M160 95L220 25" stroke="var(--accent)" stroke-width="2.200"/>
<path d="M160 95L200 165L240 95" stroke-width="2" stroke-dasharray="6 3"/><path d="M240 95L300 25" stroke="var(--accent)" stroke-width="2.200" stroke-dasharray="6 3"/>
<circle cx="160" cy="95" r="4" fill="currentColor" stroke="none"/>
<path d="M350 101V159"/><path d="M350 96l-4 9h8zM350 164l-4-9h8z" fill="currentColor" stroke="none"/>
<g fill="currentColor" stroke="none"><text x="60" y="40">tia tới</text><text x="40" y="136">màng, n</text><text x="360" y="135">d</text><text x="40" y="86">không khí</text><text x="40" y="184">không khí</text><text x="126" y="116" font-size="13">+λ/2</text></g>
<g fill="var(--accent)" stroke="none"><text x="226" y="30">tia 1</text><text x="306" y="30">tia 2</text></g>
</svg>
<figcaption>Màng xà phòng trong không khí: chỉ tia 1 bị đảo pha. (Vẽ xiên cho dễ nhìn.)</figcaption>
</figure>

Màng xà phòng trong không khí có đúng **một** lần đảo pha, nên khi nhìn ánh sáng phản xạ:

$$
\begin{gathered}
\text{sáng:}\ \ 2nd = (k+\tfrac12)\lambda \\[6pt]
\text{tối:}\ \ 2nd = k\lambda
\end{gathered}
$$

Khi $d \to 0$, hiệu quang lộ chỉ còn $\lambda/2$ do đảo pha: mọi màu đều triệt tiêu. Đó là vùng đen trên đỉnh bong bóng sắp vỡ, nơi nước đã chảy xuống và màng chỉ còn rất mỏng.

### Ví dụ 2: bong bóng màu gì?

Màng $n = 1{,}33$, dày 300 nm, nhìn vuông góc. $2nd = 798\ \text{nm}$, nên các bước sóng được tăng cường là:

- $k=0$: $1596\ \text{nm}$, hồng ngoại
- $k=1$: $532\ \text{nm}$, **xanh lục**
- $k=2$: $319\ \text{nm}$, tử ngoại

Chỉ có màu lục nằm trong vùng nhìn thấy. Màng dày mỏng khác nhau từng chỗ nên màu cũng thay đổi theo.

### Ví dụ 3: lớp chống phản xạ

Phủ $\text{MgF}_2$ ($n = 1{,}38$) lên thủy tinh ($n = 1{,}52$). Cả hai lần phản xạ đều bị đảo pha, nên hai lần đó bù nhau. Muốn triệt tiêu ánh sáng phản xạ ở 550 nm thì cần $2nd = \lambda/2$:

$$
d = \frac{\lambda}{4n} = \frac{550}{4\times1{,}38} \approx 100\ \text{nm}
$$

Lớp phủ chỉ tối ưu cho màu lục, nên tròng kính có phủ thường ánh lên chút tím.

## Vân cùng độ dày

Khi độ dày thay đổi, mỗi vân đi theo những điểm có **cùng độ dày**, giống đường đồng mức trên bản đồ.

- **Nêm không khí** góc nhỏ $\alpha$: vân thẳng, cách đều $i = \lambda/(2\alpha)$. Cạnh nêm là vân tối.
- **Vân Newton**: đặt thấu kính lồi bán kính cong $R$ lên tấm kính phẳng. Vân là các vòng tròn, tâm tối, vân tối thứ $k$ có bán kính $r_k = \sqrt{k\lambda R}$.

Với $R = 1\ \text{m}$ và $\lambda = 589\ \text{nm}$, vân tối thứ 10 có bán kính khoảng 2,4 mm. Vân méo đi chỗ nào thì bề mặt không phẳng ở chỗ đó, nên thợ quang học dùng cách này để kiểm tra mặt kính.

## Giao thoa kế Michelson

Một gương bán mạ tách chùm sáng thành hai nhánh vuông góc, mỗi nhánh có một gương phản xạ. Dịch một gương đi $\Delta d$ làm quang lộ đổi $2\Delta d$, nên số vân chạy qua là:

$$
N = \frac{2\,\Delta d}{\lambda}
$$

Đếm được từng vân nghĩa là đo được độ dời cỡ vài trăm nanomét. LIGO, máy dò sóng hấp dẫn, về nguyên lý là một giao thoa kế Michelson có nhánh dài 4 km.

## Tự kiểm tra

<details>
<summary>1. Nhúng cả hệ khe Young vào nước (n = 4/3). Khoảng vân thay đổi thế nào?</summary>

Bước sóng trong nước là $\lambda/n$, nên $i$ giảm còn $3/4$. Với ví dụ 1: từ 1,2 mm còn 0,9 mm.

</details>
<details>
<summary>2. Váng dầu (n ≈ 1,45) trên mặt nước (n = 1,33): chỗ mỏng nhất ở rìa thì sáng hay tối khi nhìn ánh sáng phản xạ?</summary>

Tối. Phản xạ không khí sang dầu bị đảo pha, còn dầu sang nước thì không. Có đúng một lần đảo pha, giống màng xà phòng. Nếu dầu có chiết suất nhỏ hơn nước thì có hai lần đảo pha và rìa sẽ sáng.

</details>
<details>
<summary>3. Chiếu ánh sáng trắng vào khe Young, vân trung tâm có màu gì?</summary>

Trắng. Ở đó $\Delta L = 0$ với mọi bước sóng nên mọi màu đều cực đại. Ra xa tâm, mỗi màu có khoảng vân riêng nên các vân tách thành dải màu rồi chồng lên nhau.

</details>

## Tóm tắt

- Cộng điện trường trước, bình phương sau.
- Cần nguồn kết hợp, thường có được bằng cách tách đôi một chùm.
- Quang lộ $L = nl$. Sáng khi $\Delta L = k\lambda$, sau khi đã tính các lần đảo pha.
- Khe Young: $i = \lambda D/a$.
- Màng mỏng: đếm số lần đảo pha trước khi dùng công thức.

## Đọc thêm

- Nguyễn Thành Vấn, Dương Hiếu Đẩu, *Bài tập Vật lý đại cương 2 (Điện - Từ - Quang)*, NXB Đại học Quốc gia TP. Hồ Chí Minh, 2016.
- Eugene Hecht, *Optics*, chương về giao thoa.
