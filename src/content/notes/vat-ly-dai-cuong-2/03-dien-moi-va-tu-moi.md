---
title: Điện môi và từ môi
description: Vì sao nhét miếng nhựa vào tụ điện lại chứa được nhiều điện tích hơn, và vì sao sắt bị nam châm hút còn nhôm thì gần như không.
series: Vật lý đại cương 2
order: 3
date: 2026-12-23
---

Nhựa không dẫn điện, nên có vẻ nó chẳng ảnh hưởng gì đến điện trường. Nhưng nhét một miếng nhựa vào giữa hai bản tụ, điện dung tăng lên vài lần. Tương tự, luồn lõi sắt vào ống dây, từ trường tăng lên hàng trăm, hàng nghìn lần.

Cả hai chuyện có chung một cốt truyện: **trường ngoài sắp xếp các lưỡng cực nhỏ trong vật chất, rồi các lưỡng cực đó tạo ra trường của riêng chúng**. Khác biệt nằm ở chỗ trường mới chống lại hay hỗ trợ trường cũ.

## Phần A: Điện môi

### Phân tử bị kéo lệch

Trong chất cách điện, electron không chạy tự do nhưng vẫn xê dịch được một chút.

- Phân tử **không phân cực** (như $\text{O}_2$, $\text{CH}_4$): điện trường kéo electron lệch khỏi hạt nhân, tạo ra lưỡng cực.
- Phân tử **phân cực** (như nước): đã sẵn là lưỡng cực, điện trường xoay chúng cùng hướng. Chuyển động nhiệt thì làm chúng lộn xộn trở lại.

Mức độ sắp xếp đo bằng vectơ phân cực $\vec P$, là momen lưỡng cực trên một đơn vị thể tích. Với đa số vật liệu và trường không quá mạnh:

$$
\vec P = \varepsilon_0\,\chi_e\,\vec E
$$

### Điện tích liên kết làm yếu trường

Ở giữa khối chất, đầu dương của phân tử này nằm cạnh đầu âm của phân tử kia nên bù nhau. Chỉ ở **hai mặt** là còn dư:

<figure>
<svg viewBox="0 0 400 220" role="img" aria-label="Điện môi giữa hai bản tụ: mặt sát bản dương mang điện âm, mặt sát bản âm mang điện dương" fill="none" stroke="currentColor" stroke-width="1.500" font-size="15" font-family="inherit">
<rect x="50" y="22" width="300" height="12" fill="currentColor" stroke="none" opacity=".8"/><rect x="50" y="186" width="300" height="12" fill="currentColor" stroke="none" opacity=".8"/>
<rect x="60" y="52" width="280" height="116" fill="var(--tint)"/>
<g fill="currentColor" stroke="none"><text x="22" y="34">+Q</text><text x="22" y="198">−Q</text></g>
<g fill="var(--accent)" stroke="none" font-weight="700" text-anchor="middle"><text x="90" y="68">−</text><text x="146" y="68">−</text><text x="254" y="68">−</text><text x="310" y="68">−</text><text x="90" y="164">+</text><text x="146" y="164">+</text><text x="254" y="164">+</text><text x="310" y="164">+</text></g>
<path d="M200 38V176" stroke-width="2"/><path d="M200 183l-5-11h10z" fill="currentColor" stroke="none"/>
<path d="M120 146V88" stroke="var(--accent)" stroke-width="2"/><path d="M120 80l-5 11h10z" fill="var(--accent)" stroke="none"/>
<g stroke="none"><text x="209" y="116" fill="currentColor">E₀</text><text x="129" y="122" fill="var(--accent)">E′</text></g>
</svg>
<figcaption>Điện tích liên kết trên hai mặt điện môi tạo ra trường E′ ngược chiều với E₀.</figcaption>
</figure>

Mật độ điện tích liên kết trên mặt là $\sigma' = P_n$, thành phần của $\vec P$ vuông góc với mặt đó. Trường $\vec E'$ ngược chiều $\vec E_0$, nên trường tổng cộng yếu đi:

$$
E = \frac{E_0}{\varepsilon}, \qquad \varepsilon = 1 + \chi_e > 1
$$

Kết quả này áp dụng khi điện môi đồng chất lấp đầy vùng có trường, như trong tụ phẳng.

### Vectơ D: chỉ quan tâm điện tích tự do

Điện tích liên kết khó biết trước. Mẹo là gộp nó vào một vectơ mới:

$$
\begin{gathered}
\vec D = \varepsilon_0\vec E + \vec P = \varepsilon_0\varepsilon\vec E \\[6pt]
\oint \vec D\cdot d\vec S = q_{\text{tự do}}
\end{gathered}
$$

Quy trình làm bài: tính $\vec D$ từ điện tích tự do, rồi $\vec E = \vec D/(\varepsilon_0\varepsilon)$, rồi $\vec P = \varepsilon_0(\varepsilon-1)\vec E$.

### Ví dụ 1: nối nguồn hay ngắt nguồn?

Tụ $100\ \text{pF}$ nạp ở 100 V. Lấp đầy bằng điện môi $\varepsilon = 4$. Điện dung thành $400\ \text{pF}$ trong cả hai trường hợp, nhưng phần còn lại khác hẳn:

| | Ban đầu | Ngắt nguồn trước (giữ $Q$) | Vẫn nối nguồn (giữ $U$) |
|---|---|---|---|
| $Q$ | 10 nC | 10 nC | 40 nC |
| $U$ | 100 V | 25 V | 100 V |
| $W$ | $0{,}5\ \mu\text{J}$ | $0{,}125\ \mu\text{J}$ | $2\ \mu\text{J}$ |

Khi ngắt nguồn, năng lượng giảm vì tụ **hút** miếng điện môi vào và sinh công. Khi nối nguồn, tụ vẫn hút, nhưng nguồn bơm thêm năng lượng.

## Phần B: Từ môi

### Ba kiểu phản ứng

Electron trong nguyên tử có momen từ, giống như những nam châm tí hon. Mức độ sắp xếp đo bằng vectơ từ hóa $\vec M$, là momen từ trên một đơn vị thể tích.

| Loại | $\chi_m$ | Chuyện gì xảy ra | Ví dụ |
|---|---|---|---|
| Nghịch từ | Âm, cỡ $-10^{-5}$ | Trường ngoài cảm ứng ra momen ngược chiều; bị đẩy rất nhẹ | Nước, đồng, vàng |
| Thuận từ | Dương, cỡ $10^{-5}$ đến $10^{-3}$ | Momen có sẵn xoay theo trường; bị hút rất nhẹ | Nhôm, oxi |
| Sắt từ | Rất lớn, thay đổi theo trường | Cả vùng nguyên tử tự xếp cùng hướng | Sắt, niken, coban |

Khác với điện môi luôn làm trường yếu đi, từ môi có thể làm trường yếu đi (nghịch từ) hoặc mạnh lên (thuận từ, sắt từ).

### Vectơ H: phiên bản từ của D

$$
\vec H = \frac{\vec B}{\mu_0} - \vec M, \qquad \oint \vec H\cdot d\vec l = I_{\text{dẫn}}
$$

Với vật liệu tuyến tính, $\vec M = \chi_m\vec H$ nên:

$$
\vec B = \mu_0\mu\vec H, \qquad \mu = 1 + \chi_m
$$

Bảng đối chiếu giúp nhớ cả hai phần cùng lúc:

| | Điện môi | Từ môi |
|---|---|---|
| Sắp xếp lưỡng cực | $\vec P$ | $\vec M$ |
| Chỉ phụ thuộc nguồn "tự do" | $\vec D$ | $\vec H$ |
| Trường thật, gây ra lực | $\vec E$ | $\vec B$ |
| Hệ số vật liệu | $\varepsilon = 1+\chi_e$ | $\mu = 1+\chi_m$ |

### Ví dụ 2: nam châm điện

Ống dây dài 1000 vòng/mét, dòng 0,5 A, nên $H = nI = 500\ \text{A/m}$.

- Không lõi: $B = \mu_0H \approx 0{,}63\ \text{mT}$.
- Lõi sắt, giả sử $\mu = 1000$ ở mức trường này: $B \approx 0{,}63\ \text{T}$.

Với cùng dòng điện, lõi sắt làm từ trường mạnh gấp nghìn lần.

### Sắt từ: có trí nhớ và có giới hạn

Sắt chia thành các vùng nhỏ gọi là **đômen**, mỗi vùng đã từ hóa sẵn theo một hướng. Trường ngoài làm các vùng thuận hướng lớn lên và lấn các vùng khác. Từ đó có ba đặc điểm:

- **Bão hòa:** khi mọi đômen đã cùng hướng, tăng dòng thêm cũng gần như vô ích.
- **Từ trễ:** bỏ trường ngoài, sắt vẫn giữ lại một phần từ tính. Vì vậy $B$ phụ thuộc cả quá khứ. Mỗi chu kỳ từ hóa tốn một phần năng lượng thành nhiệt.
- **Nhiệt độ Curie:** nóng quá mức này (sắt khoảng 770 °C), chuyển động nhiệt phá vỡ trật tự và sắt trở thành thuận từ.

## Tự kiểm tra

<details>
<summary>1. Một tụ phẳng chỉ lấp điện môi ε = 4 trong nửa bề dày (lớp song song với hai bản). Điện dung tăng mấy lần?</summary>

Coi như hai tụ nối tiếp, mỗi tụ dày $d/2$: một tụ có điện dung $2C_0$, tụ kia $8C_0$. Vậy $C = \dfrac{2\times8}{2+8}C_0 = 1{,}6\,C_0$. Ít hơn nhiều so với 4 lần, vì phần không khí còn lại quyết định.

</details>
<details>
<summary>2. Tại sao đánh rơi hoặc nung nóng nam châm nhiều lần thì nó yếu đi?</summary>

Va đập và nhiệt làm các đômen lệch khỏi hướng chung. Từ hóa tổng cộng giảm, dù từng đômen vẫn còn từ tính.

</details>
<details>
<summary>3. Lõi máy biến áp nên dùng vật liệu có chu trình từ trễ rộng hay hẹp?</summary>

Hẹp. Diện tích chu trình là năng lượng mất thành nhiệt sau mỗi chu kỳ, mà máy biến áp chạy 50 chu kỳ mỗi giây. Nam châm vĩnh cửu thì ngược lại, cần chu trình rộng để khó bị khử từ.

</details>

## Tóm tắt

- Điện môi: điện tích liên kết làm trường yếu đi $\varepsilon$ lần, nên điện dung tăng $\varepsilon$ lần.
- $\vec D$ và $\vec H$ chỉ nhìn nguồn tự do. $\vec E$ và $\vec B$ là trường thật.
- Trước khi giải bài tụ điện, hỏi: giữ $Q$ hay giữ $U$?
- Nghịch từ đẩy nhẹ, thuận từ hút nhẹ, sắt từ hút mạnh.
- Sắt từ có bão hòa, từ trễ và nhiệt độ Curie, nên $\mu$ của nó không phải hằng số.

## Đọc thêm

- Nguyễn Thành Vấn, Dương Hiếu Đẩu, *Bài tập Vật lý đại cương 2 (Điện - Từ - Quang)*, NXB Đại học Quốc gia TP. Hồ Chí Minh, 2016.
- David J. Griffiths, *Introduction to Electrodynamics*, các chương về trường trong vật chất.
