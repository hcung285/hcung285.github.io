---
title: Dòng điện không đổi và từ trường tĩnh
description: Electron trong dây đồng bò chậm hơn ốc sên, vậy sao đèn sáng ngay? Từ câu hỏi đó đến Kirchhoff, Ampère và lực Lorentz.
series: Vật lý đại cương 2
order: 2
date: 2026-12-23
---

Bật công tắc, đèn sáng ngay. Nhưng electron trong dây đồng chỉ trôi chưa tới một phần mười milimét mỗi giây. Nếu phải chờ một electron đi từ công tắc đến bóng đèn, ta sẽ đợi cả ngày.

Mâu thuẫn này biến mất khi ta phân biệt hai thứ: **điện tích** trôi rất chậm, còn **điện trường** đẩy chúng thì lan đi gần bằng tốc độ ánh sáng. Electron có sẵn khắp dây và bắt đầu trôi gần như cùng lúc.

## Dòng điện và mật độ dòng

Cường độ $I = dq/dt$ cho biết bao nhiêu điện tích đi qua cả tiết diện. Muốn biết chuyện gì xảy ra tại **từng điểm**, ta dùng mật độ dòng:

$$
\vec j = nq\,\vec v_d, \qquad I = \int_S \vec j\cdot d\vec S
$$

với $n$ là số hạt tải trong một đơn vị thể tích và $\vec v_d$ là vận tốc trôi.

### Ví dụ 1: electron trôi nhanh cỡ nào?

Dây đồng tiết diện $1\ \text{mm}^2$, dòng 1 A, $n = 8{,}5\times10^{28}\ \text{m}^{-3}$:

$$
\begin{gathered}
neS = 8{,}5\times10^{28}\times1{,}6\times10^{-19}\times10^{-6} \\[6pt]
v_d = \frac{I}{neS} = \frac{1}{1{,}36\times10^{4}} \approx 0{,}07\ \text{mm/s}
\end{gathered}
$$

Đi hết 5 m dây mất khoảng 19 giờ.

## Định luật Ohm và sức điện động

Trong kim loại, electron va chạm liên tục nên vận tốc trôi tỉ lệ với điện trường. Viết tại từng điểm, rồi cho cả đoạn dây:

$$
\vec j = \sigma\vec E \quad\Longleftrightarrow\quad U = RI,\ \ R = \frac{\rho\,l}{S}
$$

Điện trường tĩnh không thể duy trì dòng điện trong mạch kín, vì công của nó theo đường kín bằng 0. Phải có thứ khác bơm điện tích "ngược dốc": phản ứng hóa học trong pin, nam châm quay trong máy phát. Công của nguồn trên mỗi coulomb là **sức điện động** $\varepsilon$. Pin thật có điện trở trong $r$, nên khi phát dòng:

$$
U = \varepsilon - Ir
$$

Công suất tỏa nhiệt trên điện trở là $P = I^2R$ (định luật Joule - Lenz).

## Hai định luật Kirchhoff

Thật ra đây là hai định luật bảo toàn:

- **Nút:** $\sum I_{\text{vào}} = \sum I_{\text{ra}}$. Điện tích không tích tụ tại nút.
- **Vòng:** tổng đại số các độ biến thiên điện thế quanh một vòng kín bằng 0. Đi một vòng về chỗ cũ thì điện thế phải như cũ.

Chiều dòng điện ban đầu cứ chọn tùy ý. Nếu kết quả âm, dòng chạy ngược chiều đã chọn.

### Ví dụ 2: hai pin mắc song song, một pin "đi nhờ"

Pin 1: 12 V, $1\ \Omega$. Pin 2: 10 V, $1\ \Omega$. Cả hai mắc song song, cùng nuôi $R = 5\ \Omega$. Gọi $U$ là điện áp chung. Định luật nút cho:

$$
\frac{12-U}{1} + \frac{10-U}{1} = \frac{U}{5} \;\Rightarrow\; U = 10\ \text{V}
$$

Vậy $I_1 = 2\ \text{A}$, $I_2 = 0$, $I_R = 2\ \text{A}$. Pin thứ hai không góp gì cả. Nếu nó yếu hơn 10 V, nó còn bị pin kia nạp ngược. Đó là lý do không nên trộn pin cũ với pin mới.

## Từ trường sinh ra từ dòng điện

Một đoạn dòng nhỏ $I\,d\vec l$ tạo ra từ trường theo định luật Biot - Savart:

$$
\begin{gathered}
d\vec B = \frac{\mu_0}{4\pi}\,\frac{I\,d\vec l\times\vec r}{r^3} \\[6pt]
\mu_0 \approx 4\pi\times10^{-7}\ \text{H/m}
\end{gathered}
$$

Nó giống Coulomb ở chỗ giảm theo $1/r^2$, nhưng tích có hướng làm $\vec B$ **quấn quanh** dòng điện thay vì hướng ra xa.

<figure>
<svg viewBox="0 0 300 220" role="img" aria-label="Dòng điện đi ra khỏi mặt giấy, từ trường là các vòng tròn đồng tâm ngược chiều kim đồng hồ" fill="none" stroke="currentColor" stroke-width="1.5" font-size="14" font-family="inherit">
<circle cx="150" cy="110" r="38" stroke="var(--accent)" stroke-width="2.500"/><circle cx="150" cy="110" r="64" stroke="var(--accent)" stroke-width="1.800" opacity=".75"/><circle cx="150" cy="110" r="96" stroke="var(--accent)" stroke-width="1.200" opacity=".5"/>
<g fill="var(--accent)" stroke="none"><path d="M188 104l-6 12h12z"/><path d="M214 104l-6 12h12z" opacity=".85"/><path d="M246 104l-6 12h12z" opacity=".7"/></g>
<circle cx="150" cy="110" r="11"/><circle cx="150" cy="110" r="3.500" fill="currentColor" stroke="none"/>
<g fill="currentColor" stroke="none"><text x="134" y="92">I</text></g><text x="256" y="114" fill="var(--accent)" stroke="none">B</text>
</svg>
<figcaption>Dòng điện đi ra khỏi hình vẽ (dấu chấm). Ngón cái phải chỉ theo I, các ngón còn lại cuộn theo B.</figcaption>
</figure>

Khi có đối xứng, định luật Ampère nhanh hơn nhiều, giống như vai trò của Gauss trong tĩnh điện:

$$
\oint_C \vec B\cdot d\vec l = \mu_0 I_{\text{xuyên qua}}
$$

| Dòng điện | Từ trường |
|---|---|
| Dây thẳng dài, cách $r$ | $\mu_0 I/(2\pi r)$ |
| Tâm vòng tròn bán kính $R$ | $\mu_0 I/(2R)$ |
| Trong ống dây dài, $n$ vòng/mét | $\mu_0 nI$ |

Còn định luật Gauss cho từ trường thì đơn giản: $\oint \vec B\cdot d\vec S = 0$. Đường sức từ luôn khép kín, vì chưa ai tìm thấy "điện tích từ" đứng một mình.

### Ví dụ 3: dây điện và la bàn

Dây mang 10 A, la bàn cách 2 cm:

$$
B = \frac{4\pi\times10^{-7}\times10}{2\pi\times0{,}02} = 10^{-4}\ \text{T}
$$

Từ trường Trái Đất khoảng $5\times10^{-5}\ \text{T}$, nên la bàn sẽ lệch thấy rõ. Trong ống dây 1000 vòng/mét với dòng 2 A, $B \approx 2{,}5\ \text{mT}$, mạnh hơn khoảng 25 lần.

## Lực từ: đổi hướng, không đổi tốc độ

Hạt mang điện chuyển động trong điện trường và từ trường chịu lực Lorentz:

$$
\vec F = q\vec E + q\,\vec v\times\vec B
$$

Phần từ luôn vuông góc với $\vec v$, nên **không sinh công**: hạt đổi hướng nhưng giữ nguyên động năng. Nếu $\vec v\perp\vec B$ và $\vec B$ đều, hạt đi vòng tròn:

$$
R = \frac{mv}{|q|B}, \qquad T = \frac{2\pi m}{|q|B}
$$

Chu kỳ $T$ không phụ thuộc $v$: hạt nhanh đi vòng lớn hơn nhưng về cùng lúc. Máy gia tốc cyclotron hoạt động nhờ điều này (khi tốc độ còn nhỏ so với ánh sáng).

### Ví dụ 4: proton trong từ trường 1 T

Với $v = 10^7\ \text{m/s}$:

$$
R = \frac{1{,}67\times10^{-27}\times10^7}{1{,}6\times10^{-19}\times1} \approx 0{,}10\ \text{m}
$$

Mỗi vòng mất khoảng 66 ns.

Với cả đoạn dây, lực từ là $\vec F = I\,\vec l\times\vec B$. Hai dây song song có dòng **cùng chiều thì hút**, ngược chiều thì đẩy, trái với trực giác quen từ điện tích.

## Tự kiểm tra

<details>
<summary>1. Trong cáp đồng trục, lõi và vỏ mang dòng bằng nhau nhưng ngược chiều. Từ trường bên ngoài cáp bằng bao nhiêu?</summary>

Bằng 0. Vòng Ampère bên ngoài bao cả hai dòng, tổng đại số là $I - I = 0$, và đối xứng cho $B$ như nhau trên cả vòng. Nhờ vậy cáp ít gây nhiễu cho thiết bị xung quanh.

</details>
<details>
<summary>2. Có thể dùng một từ trường không đổi để làm electron chạy nhanh hơn không?</summary>

Không. Lực từ vuông góc với vận tốc nên không sinh công. Muốn tăng tốc phải có điện trường. Máy gia tốc dùng điện trường để tăng tốc và từ trường để lái.

</details>
<details>
<summary>3. Kéo dài đều một dây kim loại cho dài gấp đôi. Điện trở thay đổi thế nào?</summary>

Tăng gấp **4**. Thể tích không đổi nên $l$ gấp đôi thì $S$ còn một nửa, và $R = \rho l/S$.

</details>

## Tóm tắt

- $\vec j = nq\vec v_d$. Hạt trôi chậm, trường lan nhanh.
- Kirchhoff là bảo toàn điện tích (nút) và bảo toàn năng lượng (vòng).
- $\vec B$ quấn quanh dòng điện. Dùng Ampère khi có đối xứng, Biot - Savart khi không có.
- Lực từ vuông góc với $\vec v$ nên không sinh công.
- $R = mv/(|q|B)$, còn chu kỳ không phụ thuộc tốc độ.

## Đọc thêm

- Nguyễn Thành Vấn, Dương Hiếu Đẩu, *Bài tập Vật lý đại cương 2 (Điện - Từ - Quang)*, NXB Đại học Quốc gia TP. Hồ Chí Minh, 2016.
- David J. Griffiths, *Introduction to Electrodynamics*, các chương về từ tĩnh.
