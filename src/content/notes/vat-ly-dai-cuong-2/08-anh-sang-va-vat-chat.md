---
title: Ánh sáng gặp vật chất, và cách đo ánh sáng
description: Vì sao trời xanh, mây trắng, hoàng hôn đỏ, và con số lumen, lux trên hộp bóng đèn thật ra nói gì.
series: Vật lý đại cương 2
order: 8
date: 2026-12-23
---

Cùng một ánh sáng Mặt Trời, nhưng bầu trời thì xanh, mây thì trắng, hoàng hôn thì đỏ, còn cầu vồng thì đủ màu. Không khí và nước đều trong suốt, vậy màu ở đâu ra?

Khi đi qua vật chất, ánh sáng có thể bị **hấp thụ**, **tán xạ** hoặc **tán sắc**. Cả ba đều phụ thuộc bước sóng, và đó là nguồn gốc của màu.

## Hấp thụ: mỗi lớp lấy đi cùng một tỉ lệ

Mỗi lớp mỏng $dx$ hấp thụ một phần tỉ lệ với cường độ đang có: $dI = -\alpha I\,dx$. Giải ra được định luật Bouguer:

$$
I = I_0\,e^{-\alpha L}
$$

Hệ số $\alpha$ phụ thuộc bước sóng. Kính đỏ có màu đỏ vì nó hấp thụ các màu còn lại, chứ không "nhuộm" ánh sáng.

Một cách nghĩ tiện hơn: sau mỗi quãng $L_{1/2} = \ln2/\alpha$, cường độ còn một nửa.

### Ví dụ 1: xuống nước thì mất màu đỏ

Giả sử nước hấp thụ một nửa ánh sáng đỏ sau mỗi 2 m, tức $\alpha \approx 0{,}35\ \text{m}^{-1}$. Ở độ sâu 10 m còn lại:

$$
\left(\tfrac12\right)^{10/2} = \tfrac1{32} \approx 3\%
$$

Ánh sáng lam bị hấp thụ ít hơn nhiều. Vì vậy ảnh chụp dưới nước ngả xanh, và thợ lặn mang theo đèn để thấy lại màu đỏ.

## Tán xạ: vì sao trời xanh

Khi gặp hạt **nhỏ hơn nhiều** so với bước sóng, như phân tử không khí, ánh sáng làm electron trong hạt dao động và phát lại theo mọi hướng. Cường độ tán xạ tăng rất mạnh khi bước sóng ngắn lại (tán xạ Rayleigh):

$$
I_{\text{tán xạ}} \propto \frac{1}{\lambda^4}
$$

So ánh sáng lam (450 nm) với ánh sáng đỏ (650 nm):

$$
\left(\frac{650}{450}\right)^4 \approx 4{,}4
$$

Lam bị tán xạ mạnh hơn đỏ hơn 4 lần. Từ đó giải thích được cả ba màu trời:

- **Trời xanh:** nhìn lên chỗ không có Mặt Trời, ta chỉ nhận ánh sáng tán xạ, mà phần đó giàu lam. Tím tán xạ còn mạnh hơn, nhưng Mặt Trời phát ít tím hơn và mắt ta kém nhạy với tím.
- **Hoàng hôn đỏ:** ánh sáng đi xiên qua lớp khí quyển dày hơn nhiều. Lam đã tán xạ đi hết dọc đường, chỉ còn đỏ và cam tới mắt.
- **Mây trắng:** giọt nước trong mây **lớn hơn** bước sóng, nên quy luật $1/\lambda^4$ không còn đúng. Mọi màu tán xạ gần như nhau.

Ánh sáng tán xạ còn bị phân cực, mạnh nhất ở hướng vuông góc với tia nắng. Xoay một kính phân cực khi nhìn trời xanh là thấy ngay.

## Tán sắc: chiết suất cũng có màu

Trong vật chất, tốc độ ánh sáng phụ thuộc bước sóng, nên $n = n(\lambda)$. Với thủy tinh trong vùng nhìn thấy, $n$ **giảm** khi $\lambda$ tăng: tím bị bẻ nhiều hơn đỏ.

Độ dốc của đường cong này gọi là độ tán sắc:

$$
D = \frac{dn}{d\lambda}
$$

Bình thường $D < 0$. Gần các bước sóng mà chất hấp thụ mạnh, $D$ đổi dấu và gọi là tán sắc dị thường.

### Ví dụ 2: lăng kính mỏng

Lăng kính mỏng góc $A$ làm lệch tia đi $\delta \approx (n-1)A$. Thủy tinh BK7 có $n \approx 1{,}522$ với ánh sáng lam (486 nm) và $1{,}514$ với ánh sáng đỏ (656 nm). Nếu $A = 10^\circ$, hai màu tách nhau:

$$
\Delta\delta = (1{,}522-1{,}514)\times10^\circ \approx 0{,}08^\circ
$$

Góc này nhỏ, nhưng trên màn cách 5 m, hai màu đã cách nhau khoảng 7 mm.

Cầu vồng cũng là tán sắc: ánh sáng khúc xạ vào giọt mưa, phản xạ ở mặt sau, rồi khúc xạ ra. Tia đỏ đi ra mạnh nhất ở góc khoảng 42° so với hướng ngược Mặt Trời, tím ở khoảng 40°. Do đó đỏ luôn nằm ngoài cùng của cầu vồng chính.

## Đo ánh sáng: lumen, candela, lux

Bóng đèn LED 9 W và bóng sợi đốt 60 W có thể sáng như nhau. Vậy watt không cho biết đèn sáng cỡ nào. Trắc quang dùng các đại lượng đã tính đến độ nhạy của mắt, vốn nhạy nhất với màu lục gần 555 nm.

| Đại lượng | Trả lời câu hỏi | Đơn vị |
|---|---|---|
| Quang thông $\Phi$ | Đèn phát ra tổng cộng bao nhiêu ánh sáng? | lumen (lm) |
| Cường độ sáng $I = d\Phi/d\Omega$ | Theo hướng này, đèn sáng cỡ nào? | candela (cd) |
| Độ rọi $E = d\Phi/dS$ | Mặt bàn nhận được bao nhiêu? | lux (lx) |
| Độ chói $L$ | Nhìn vào bề mặt đó thấy chói cỡ nào? | cd/m² |

Độ rọi do một nguồn điểm gây ra:

$$
E = \frac{I\cos\theta}{r^2}
$$

$\theta$ là góc giữa tia sáng và pháp tuyến của mặt được chiếu.

<figure>
<svg viewBox="0 0 400 215" role="img" aria-label="Nguồn sáng ở độ cao, tia sáng dài r tới mặt bàn, tạo góc theta với pháp tuyến" fill="none" stroke="currentColor" stroke-width="1.500" font-size="15" font-family="inherit">
<path d="M30 180H375"/><path d="M250 180H310" stroke="var(--accent)" stroke-width="5"/>
<circle cx="110" cy="40" r="9" fill="var(--accent)" stroke="none"/>
<path d="M118 47L272 173" stroke="var(--accent)" stroke-width="2.200"/>
<path d="M280 180V60" stroke-dasharray="5 4"/>
<path d="M280 130A50 50 0 0 0 241.300 148.300"/>
<g fill="currentColor" stroke="none"><text x="254" y="126">θ</text><text x="288" y="72">pháp tuyến</text><text x="180" y="120" text-anchor="end">r</text><text x="126" y="38">nguồn, I</text><text x="280" y="203" text-anchor="middle">dS</text></g>
</svg>
<figcaption>Chiếu càng xiên, cùng lượng ánh sáng phải trải trên diện tích càng rộng.</figcaption>
</figure>

### Ví dụ 3: đèn bàn

Bóng 800 lm, giả sử phát đều mọi hướng. Cả không gian có góc khối $4\pi$, nên $I = 800/4\pi \approx 64\ \text{cd}$.

- Mặt bàn ngay dưới đèn, cách 2 m: $E = 64/4 \approx 16\ \text{lx}$
- Cũng cách 2 m nhưng tia tới xiên 60°: $E \approx 8\ \text{lx}$
- Kéo đèn lại gần còn 0,5 m: $E \approx 255\ \text{lx}$

Đọc sách nên có khoảng 300 đến 500 lx. Kéo đèn lại gần hiệu quả hơn nhiều so với mua bóng mạnh gấp đôi, vì độ rọi tăng theo $1/r^2$. Đèn thật còn có chao để dồn ánh sáng xuống dưới.

### Định nghĩa candela đã thay đổi

Nhiều sách còn ghi định nghĩa cũ, dựa trên độ sáng của platin ở nhiệt độ đông đặc. Từ năm 1979, candela được định nghĩa theo bức xạ đơn sắc tần số $540\times10^{12}\ \text{Hz}$ (khoảng 555 nm), với quy ước 1 W bức xạ này tương ứng 683 lm.

## Tự kiểm tra

<details>
<summary>1. Trên Mặt Trăng, bầu trời ban ngày màu gì?</summary>

Đen. Không có khí quyển thì không có gì tán xạ ánh sáng về phía mắt ta.

</details>
<details>
<summary>2. Khói mỏng từ đầu điếu thuốc có màu xanh lam, còn khói thở ra lại trắng. Vì sao?</summary>

Hạt khói mới bốc lên rất nhỏ nên tán xạ lam mạnh hơn. Khói thở ra có hạt đã lớn lên và bám hơi nước, nên tán xạ mọi màu gần như nhau.

</details>
<details>
<summary>3. Một kính lọc cho qua 50% ánh sáng. Ghép ba kính như vậy thì còn bao nhiêu?</summary>

$0{,}5^3 = 12{,}5\%$, nếu bỏ qua phản xạ giữa các kính. Mỗi kính lấy đi một **tỉ lệ**, không phải một lượng cố định. Đó chính là hàm mũ trong định luật Bouguer.

</details>

## Tóm tắt

- Hấp thụ: $I = I_0e^{-\alpha L}$, mỗi lớp lấy cùng một tỉ lệ.
- Hạt nhỏ hơn nhiều so với $\lambda$: tán xạ theo $1/\lambda^4$. Hạt lớn: mọi màu gần như nhau.
- Tán sắc: $n$ phụ thuộc $\lambda$, tím thường lệch nhiều hơn đỏ.
- Lumen đo nguồn, candela đo theo hướng, lux đo chỗ nhận.
- Độ rọi: $E = I\cos\theta/r^2$.

## Đọc thêm

- Nguyễn Thành Vấn, Dương Hiếu Đẩu, *Bài tập Vật lý đại cương 2 (Điện - Từ - Quang)*, NXB Đại học Quốc gia TP. Hồ Chí Minh, 2016.
- Eugene Hecht, *Optics*, các chương về lan truyền ánh sáng và tán xạ.
