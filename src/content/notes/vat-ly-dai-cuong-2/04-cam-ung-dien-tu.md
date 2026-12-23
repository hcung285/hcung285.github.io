---
title: Cảm ứng điện từ và phương trình Maxwell
description: Thả nam châm vào ống đồng, nó rơi chậm như trong mật ong. Lời giải dẫn đến Faraday, Lenz, mạch LC và cuối cùng là ánh sáng.
series: Vật lý đại cương 2
order: 4
date: 2026-12-23
---

Thả một nam châm mạnh vào ống đồng dựng đứng. Đồng không bị nam châm hút, vậy mà nam châm rơi chậm như đang chìm trong mật ong. Thay bằng ống nhựa, nó rơi bình thường.

Nam châm rơi làm từ trường xuyên qua thành ống thay đổi, và từ trường thay đổi sinh ra dòng điện. Dòng điện đó chống lại chuyển động đã tạo ra nó.

## Định luật Faraday và Lenz

Từ thông đếm số đường sức từ xuyên qua một mạch:

$$
\Phi = \int_S \vec B\cdot d\vec S = BS\cos\theta
$$

(vế cuối dùng khi trường đều và mạch phẳng).

Khi từ thông thay đổi, trong mạch xuất hiện sức điện động:

$$
\varepsilon = -\frac{d\Phi}{dt}
$$

Có ba cách làm đổi $\Phi$: đổi $B$, đổi diện tích $S$, hoặc xoay mạch để đổi $\theta$. Máy phát điện dùng cách thứ ba.

Dấu trừ là **định luật Lenz**: dòng cảm ứng luôn chống lại sự thay đổi sinh ra nó. Đây là bảo toàn năng lượng. Nếu nó hỗ trợ sự thay đổi, ta sẽ có động cơ vĩnh cửu.

Cách tìm chiều dòng điện, theo từng bước:

1. $\vec B$ qua mạch hướng nào, đang tăng hay giảm?
2. Nếu tăng, dòng cảm ứng tạo $\vec B'$ **ngược** chiều. Nếu giảm, $\vec B'$ **cùng** chiều.
3. Dùng quy tắc nắm tay phải để suy ra chiều dòng điện từ $\vec B'$.

### Ví dụ 1: thanh trượt trên ray

Thanh dài $l = 0{,}2\ \text{m}$ trượt với $v = 4\ \text{m/s}$ trên hai ray, trong $B = 0{,}5\ \text{T}$ vuông góc với mặt phẳng ray. Điện trở mạch $R = 0{,}1\ \Omega$.

<figure>
<svg viewBox="0 0 400 215" role="img" aria-label="Thanh dẫn trượt sang phải trên hai ray trong từ trường hướng vào hình vẽ; dòng cảm ứng chạy lên trong thanh, lực từ hướng sang trái" fill="none" stroke="currentColor" stroke-width="1.500" font-size="15" font-family="inherit">
<g opacity=".45"><path d="M96 66l8 8m0-8l-8 8M156 66l8 8m0-8l-8 8M216 66l8 8m0-8l-8 8M336 66l8 8m0-8l-8 8M96 142l8 8m0-8l-8 8M156 142l8 8m0-8l-8 8M216 142l8 8m0-8l-8 8M336 142l8 8m0-8l-8 8"/></g>
<path d="M370 36H50V180H370" stroke-width="2"/><path d="M270 30V186" stroke-width="5"/>
<path d="M276 108H330" stroke-width="2"/><path d="M340 108l-12-5v10z" fill="currentColor" stroke="none"/>
<path d="M264 108H214" stroke="var(--accent)" stroke-width="2.500"/><path d="M204 108l12-5v10z" fill="var(--accent)" stroke="none"/>
<path d="M252 84V60" stroke="var(--accent)" stroke-width="2"/><path d="M252 50l-5 11h10z" fill="var(--accent)" stroke="none"/>
<g stroke="none"><text x="318" y="98" fill="currentColor">v</text><text x="208" y="98" fill="var(--accent)">F</text><text x="238" y="66" fill="var(--accent)">I</text><text x="62" y="114" fill="currentColor">B (đi vào)</text></g>
</svg>
<figcaption>Dòng cảm ứng chạy lên trong thanh. Lực từ F chống lại chuyển động.</figcaption>
</figure>

- Sức điện động: $\varepsilon = Blv = 0{,}4\ \text{V}$
- Dòng điện: $I = \varepsilon/R = 4\ \text{A}$
- Lực cản: $F = BIl = 0{,}4\ \text{N}$

Kiểm tra năng lượng: công suất của tay kéo là $Fv = 1{,}6\ \text{W}$, còn nhiệt tỏa ra là $I^2R = 1{,}6\ \text{W}$. Khớp nhau, đúng như Lenz nói.

## Tự cảm: dòng điện cũng có quán tính

Dòng điện trong cuộn dây tạo từ thông qua chính nó: $\Phi = LI$. Khi $I$ đổi, cuộn dây tự sinh ra sức điện động chống lại:

$$
\varepsilon_L = -L\frac{dI}{dt}, \qquad L_{\text{ống dây}} = \frac{\mu_0N^2S}{l}
$$

$L$ đóng vai trò như khối lượng trong cơ học: dòng qua cuộn dây không thể nhảy đột ngột. Vì vậy ngắt mạch có cuộn dây lớn hay thấy tia lửa điện: $dI/dt$ rất lớn tạo ra điện áp rất cao.

Năng lượng tích trữ trong cuộn dây, và mật độ năng lượng của từ trường trong chân không:

$$
W = \tfrac12LI^2, \qquad w = \frac{B^2}{2\mu_0}
$$

Nếu hai cuộn đặt gần nhau, dòng thay đổi ở cuộn này gây sức điện động ở cuộn kia: $\varepsilon_2 = -M\,dI_1/dt$. Đó là **hỗ cảm**, nguyên lý của máy biến áp và sạc không dây.

### Ví dụ 2: độ tự cảm của một ống dây nhỏ

500 vòng, dài 25 cm, tiết diện $4\ \text{cm}^2$:

$$
\begin{gathered}
L = \frac{4\pi\times10^{-7}\times500^2\times4\times10^{-4}}{0{,}25} \\[6pt]
L \approx 0{,}50\ \text{mH}
\end{gathered}
$$

## Mạch LC và RLC: con lắc bằng điện

Nối tụ đã nạp vào cuộn dây. Năng lượng chạy qua chạy lại giữa điện trường của tụ và từ trường của cuộn, giống thế năng và động năng của con lắc lò xo:

$$
\omega_0 = \frac{1}{\sqrt{LC}}
$$

Điện trở đóng vai trò ma sát. Phương trình của mạch nối tiếp là:

$$
L\ddot q + R\dot q + \frac{q}{C} = 0
$$

So $R$ với giá trị tới hạn $R_c = 2\sqrt{L/C}$:

| Điều kiện | Kết quả |
|---|---|
| $R < R_c$ | Dao động tắt dần |
| $R = R_c$ | Về 0 nhanh nhất mà không dao động |
| $R > R_c$ | Về 0 chậm, không dao động |

### Ví dụ 3

Với $L = 1\ \text{mH}$ và $C = 1\ \mu\text{F}$: tần số riêng $f_0 = \omega_0/2\pi \approx 5\ \text{kHz}$, và $R_c \approx 63\ \Omega$. Mắc điện trở $10\ \Omega$ thì mạch vẫn dao động; mắc $100\ \Omega$ thì không.

## Maxwell: mảnh ghép còn thiếu

Faraday cho thấy từ trường biến thiên sinh ra **điện trường xoáy**, tức là loại điện trường có đường sức khép kín. Maxwell đặt câu hỏi ngược lại: điện trường biến thiên có sinh ra từ trường không?

Hãy nhìn một tụ đang nạp. Dây dẫn có dòng điện nên có từ trường bao quanh. Giữa hai bản tụ không có điện tích chạy qua, vậy từ trường có đột ngột biến mất ở đó không? Định luật Ampère cũ cho hai đáp số khác nhau, tùy ta chọn mặt nào để tính. Maxwell sửa lỗi bằng cách thêm **dòng điện dịch** $\varepsilon_0\,d\Phi_E/dt$.

Trong chân không, bốn phương trình là:

| Dạng tích phân | Ý nghĩa |
|---|---|
| $\oint\vec E\cdot d\vec S = q/\varepsilon_0$ | Điện tích là nguồn của điện trường |
| $\oint\vec B\cdot d\vec S = 0$ | Không có từ tích đứng riêng |
| $\oint\vec E\cdot d\vec l = -d\Phi_B/dt$ | Từ trường biến thiên sinh điện trường xoáy |
| $\oint\vec B\cdot d\vec l = \mu_0(I + \varepsilon_0\,d\Phi_E/dt)$ | Dòng điện và điện trường biến thiên sinh từ trường |

Hai dòng cuối nuôi lẫn nhau, nên trường có thể tự lan đi mà không cần điện tích hay dây dẫn. Tốc độ lan truyền tính được từ hai hằng số đo trong phòng thí nghiệm điện:

$$
c = \frac{1}{\sqrt{\varepsilon_0\mu_0}} \approx 3{,}00\times10^8\ \text{m/s}
$$

Đó chính là tốc độ ánh sáng. Ánh sáng là sóng điện từ, và nửa sau của loạt ghi chú này bắt đầu từ đây.

## Tự kiểm tra

<details>
<summary>1. Nếu cắt một khe dọc theo suốt chiều dài ống đồng, nam châm rơi nhanh hơn hay chậm hơn?</summary>

Nhanh hơn. Khe cắt chặn các dòng cảm ứng chạy vòng quanh ống, nên lực cản giảm nhiều. Vẫn còn một ít dòng xoáy nhỏ trong thành ống, nên nam châm chưa rơi tự do hẳn.

</details>
<details>
<summary>2. Vòng dây kín chuyển động đều trong một từ trường đều, không xoay. Có dòng cảm ứng không?</summary>

Không, nếu cả vòng luôn nằm trong vùng trường đều. Từ thông không đổi thì $\varepsilon = 0$. Chỉ khi vòng đi vào hoặc đi ra khỏi vùng đó mới có dòng.

</details>
<details>
<summary>3. Vì sao lõi máy biến áp làm bằng nhiều lá thép mỏng cách điện với nhau?</summary>

Để cắt nhỏ dòng xoáy (dòng Foucault). Khối thép liền sẽ có dòng xoáy lớn và nóng lên. Các lá mỏng làm đường đi của dòng hẹp lại nên tổn hao giảm mạnh.

</details>

## Tóm tắt

- $\varepsilon = -d\Phi/dt$. Dấu trừ là bảo toàn năng lượng.
- Thanh chuyển động vuông góc với trường: $\varepsilon = Blv$.
- Cuộn dây chống lại sự thay đổi của dòng, và chứa năng lượng $\tfrac12LI^2$.
- Mạch LC dao động với $\omega_0 = 1/\sqrt{LC}$. Tới hạn khi $R = 2\sqrt{L/C}$.
- Điện trường và từ trường biến thiên sinh ra nhau, nên có sóng điện từ.

## Đọc thêm

- Nguyễn Thành Vấn, Dương Hiếu Đẩu, *Bài tập Vật lý đại cương 2 (Điện - Từ - Quang)*, NXB Đại học Quốc gia TP. Hồ Chí Minh, 2016.
- David J. Griffiths, *Introduction to Electrodynamics*, chương về điện động lực học.
