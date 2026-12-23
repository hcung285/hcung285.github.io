---
title: Điện trường tĩnh trong chân không
description: Từ lực Coulomb đến định luật Gauss, điện thế, vật dẫn và tụ điện, với câu hỏi vì sao ngồi trong ô tô lại an toàn khi có sét.
series: Vật lý đại cương 2
order: 1
date: 2026-12-23
---

Sét đánh trúng một chiếc ô tô đang chạy, người ngồi bên trong thường không sao. Nhiều người nghĩ nhờ lốp cao su cách điện. Không phải: tia sét vừa vượt qua hàng kilômét không khí, vài centimét cao su chẳng cản được nó.

Thứ bảo vệ ta là lớp vỏ kim loại. Để hiểu tại sao, ta cần ba ý tưởng: điện trường, định luật Gauss và điện thế.

## Lực giữa hai điện tích

Hai điện tích điểm đứng yên hút hoặc đẩy nhau với lực:

$$
\begin{gathered}
F = k\,\frac{|q_1 q_2|}{r^2} \\[6pt]
k = \frac{1}{4\pi\varepsilon_0} \approx 9\times10^9\ \text{N·m}^2/\text{C}^2
\end{gathered}
$$

Cùng dấu thì đẩy, trái dấu thì hút. Dạng $1/r^2$ giống hệt lực hấp dẫn, nhưng độ mạnh thì khác xa: giữa proton và electron, lực điện lớn hơn lực hấp dẫn khoảng $2\times10^{39}$ lần. Ta ít thấy lực điện hằng ngày chỉ vì vật chất chứa gần như đúng bằng nhau lượng điện dương và âm.

Khi có nhiều điện tích, lực tổng hợp là **tổng vectơ** của từng lực, tính như thể các điện tích khác không tồn tại. Đó là nguyên lý chồng chất.

## Điện trường: bỏ điện tích thử ra khỏi bài toán

Thay vì hỏi "lực lên điện tích $q_0$ là bao nhiêu", ta hỏi "chỗ này sẵn sàng tác dụng lực mạnh cỡ nào lên **mỗi** coulomb":

$$
\vec E = \frac{\vec F}{q_0}, \qquad E_{\text{điểm}} = k\,\frac{|q|}{r^2}
$$

$\vec E$ hướng ra xa điện tích dương và hướng vào điện tích âm. Biết $\vec E$ rồi thì lực lên bất kỳ điện tích nào cũng chỉ là $\vec F = q\vec E$.

Với vật tích điện liên tục, chia nhỏ thành các $dq$ rồi cộng lại. Trước khi tính tích phân, hãy tìm **đối xứng**: thường có một thành phần của $\vec E$ tự triệt tiêu.

### Ví dụ 1: điểm có điện trường bằng không

Đặt $q_1 = +4\ \mu\text{C}$ và $q_2 = +1\ \mu\text{C}$ cách nhau 30 cm. Ở đâu $\vec E = 0$?

Hai trường chỉ ngược chiều nhau ở **giữa** hai điện tích. Gọi $x$ là khoảng cách tới $q_1$:

$$
\begin{gathered}
\frac{4}{x^2} = \frac{1}{(30-x)^2} \\[6pt]
\Rightarrow\; 2(30-x) = x \;\Rightarrow\; x = 20\ \text{cm}
\end{gathered}
$$

Điểm đó nằm gần điện tích nhỏ hơn. Kiểm tra bằng trực giác: phải lại gần điện tích yếu thì nó mới đủ sức cân bằng với điện tích mạnh.

## Định luật Gauss: đếm đường sức

Bao quanh các điện tích bằng một mặt kín tưởng tượng. Tổng điện thông đi ra chỉ phụ thuộc điện tích **bên trong**:

$$
\oint_S \vec E\cdot d\vec S = \frac{q_{\text{trong}}}{\varepsilon_0}
$$

Điện tích bên ngoài không góp gì, vì đường sức của nó đi vào mặt kín bao nhiêu thì đi ra bấy nhiêu.

Định luật này luôn đúng, nhưng chỉ giúp **tính nhanh** $E$ khi có đối xứng cao, để $E$ là hằng số trên mặt đã chọn:

| Vật tích điện | Mặt Gauss | Điện trường |
|---|---|---|
| Quả cầu, điểm ở ngoài | Mặt cầu đồng tâm | $kQ/r^2$ |
| Dây dài vô hạn, mật độ $\lambda$ | Mặt trụ đồng trục | $\lambda/(2\pi\varepsilon_0 r)$ |
| Mặt phẳng vô hạn, mật độ $\sigma$ | Hình trụ xuyên qua mặt | $\sigma/(2\varepsilon_0)$ |

Để ý cách $E$ giảm: điểm giảm theo $1/r^2$, dây theo $1/r$, còn mặt phẳng thì không giảm. Vật càng "trải rộng", trường càng chậm yếu đi.

### Ví dụ 2: quả cầu tích điện đều

Quả cầu bán kính $R$, điện tích $Q$ phân bố đều trong thể tích. Ở bên trong, mặt Gauss bán kính $r$ chỉ chứa phần điện tích $Q\,r^3/R^3$. Vậy:

$$
E_{\text{trong}} = \frac{kQ}{R^3}\,r, \qquad E_{\text{ngoài}} = \frac{kQ}{r^2}
$$

<figure>
<svg viewBox="0 0 430 225" role="img" aria-label="Đồ thị điện trường của quả cầu tích điện đều: tăng tuyến tính tới bề mặt rồi giảm theo một trên r bình phương" fill="none" stroke="currentColor" stroke-width="1.5" font-size="14" font-family="inherit">
<path d="M50 20V180H415"/>
<path d="M120 60V180M50 60H120" stroke-dasharray="4 4" opacity=".5"/>
<path d="M50 180L120 60L134 96.700L148 118.800L162 133.100L176 143L190 150L204 155.200L218 159.200L232 162.200L246 164.700L260 166.700L274 168.300L288 169.600L302 170.700L316 171.700L330 172.500L344 173.200L358 173.800L372 174.300L386 174.800L400 175.200" stroke="var(--accent)" stroke-width="2.500" stroke-linejoin="round"/>
<g fill="currentColor" stroke="none"><text x="30" y="28">E</text><text x="408" y="200">r</text><text x="115" y="200">R</text><text x="36" y="196">0</text><text x="64" y="84" font-size="13">∝ r</text><text x="168" y="124" font-size="13">∝ 1/r²</text></g>
</svg>
<figcaption>Điện trường lớn nhất ngay tại bề mặt và bằng không ở tâm.</figcaption>
</figure>

## Điện thế: năng lượng trên mỗi coulomb

Công của lực tĩnh điện chỉ phụ thuộc điểm đầu và điểm cuối, không phụ thuộc đường đi. Vì thế ta gán được cho mỗi điểm một con số, gọi là điện thế $V$:

$$
A_{MN} = q\,(V_M - V_N), \qquad V_{\text{điểm}} = k\,\frac{q}{r}
$$

(chọn $V = 0$ ở vô cùng). Ưu điểm lớn: $V$ là **số**, có dấu, nên chỉ cần cộng đại số thay vì cộng vectơ.

Điện trường và điện thế liên hệ như độ dốc và độ cao:

$$
\vec E = -\nabla V, \qquad E_x = -\frac{\partial V}{\partial x}
$$

Dấu trừ nói rằng $\vec E$ hướng về phía điện thế giảm, giống như nước chảy xuống dốc. Mặt đẳng thế là các đường đồng mức, và $\vec E$ luôn vuông góc với chúng.

## Vật dẫn: trở lại chiếc ô tô

Trong kim loại có electron tự do. Nếu bên trong còn điện trường thì electron còn chạy. Chúng chỉ dừng khi đã tự sắp xếp để triệt tiêu hết trường. Do đó khi cân bằng tĩnh điện:

1. $\vec E = 0$ trong lòng vật dẫn.
2. Theo Gauss, điện tích dư chỉ nằm ở **bề mặt**.
3. Cả vật dẫn có cùng một điện thế.
4. Ngay sát bề mặt, $\vec E$ vuông góc với bề mặt và $E = \sigma/\varepsilon_0$.

Khoang rỗng trong vật dẫn (không chứa điện tích) cũng có $\vec E = 0$. Đó là lồng Faraday. Sét là dòng điện thay đổi nhanh nên không hoàn toàn là tĩnh điện, nhưng kết luận vẫn gần đúng: dòng điện chạy ở lớp vỏ ngoài rồi phóng xuống đất, còn khoang xe được che chắn. Vì vậy đừng chạm vào phần kim loại nối với vỏ xe lúc đó.

## Tụ điện và năng lượng

Hai bản song song diện tích $S$, cách nhau $d$, mang điện tích $\pm Q$:

$$
C = \frac{Q}{U} = \frac{\varepsilon_0 S}{d}, \qquad W = \tfrac12 CU^2 = \frac{Q^2}{2C}
$$

Năng lượng nằm trong chính điện trường, với mật độ:

$$
w = \tfrac12\varepsilon_0 E^2
$$

### Ví dụ 3: một tụ điện tự làm

Hai lá nhôm $10\times10\ \text{cm}$, cách nhau 1 mm không khí, nối nguồn 100 V.

- Điện dung: $C = \dfrac{8{,}85\times10^{-12}\times 0{,}01}{0{,}001} \approx 89\ \text{pF}$
- Điện tích: $Q = CU \approx 8{,}9\ \text{nC}$
- Điện trường: $E = U/d = 10^5\ \text{V/m}$, vẫn thấp hơn mức đánh thủng không khí (khoảng $3\times10^6\ \text{V/m}$)
- Năng lượng: $W \approx 4{,}4\times10^{-7}\ \text{J}$, rất nhỏ

## Tự kiểm tra

<details>
<summary>1. Tại một điểm có E = 0 thì V cũng bằng 0, đúng hay sai?</summary>

Sai. $\vec E$ là độ dốc của $V$, không phải giá trị của $V$. Ở giữa hai điện tích dương bằng nhau, $\vec E = 0$ nhưng $V$ dương. Ngược lại, ở chính giữa hai điện tích trái dấu có cùng độ lớn, $V = 0$ nhưng $\vec E$ khác không.

</details>
<details>
<summary>2. Nạp tụ rồi ngắt nguồn, sau đó kéo hai bản xa gấp đôi. Năng lượng thay đổi thế nào?</summary>

Ngắt nguồn nên $Q$ không đổi. $d$ gấp đôi làm $C$ còn một nửa, nên $W = Q^2/(2C)$ **tăng gấp đôi**. Phần tăng thêm đến từ công của tay ta khi kéo hai bản đang hút nhau.

</details>
<details>
<summary>3. Tổng điện thông qua một mặt kín bằng 0. Có chắc bên trong không có điện tích?</summary>

Không. Chỉ chắc rằng **tổng đại số** điện tích bên trong bằng 0. Một lưỡng cực nằm trong đó vẫn cho điện thông bằng 0, dù $\vec E$ trên mặt kín khác không.

</details>

## Tóm tắt

- Lực và trường cộng theo **vectơ**, điện thế cộng theo **số**.
- Gauss: điện thông qua mặt kín bằng $q_{\text{trong}}/\varepsilon_0$. Dùng để tính $E$ khi có đối xứng.
- $\vec E = -\nabla V$: trường hướng về phía điện thế giảm nhanh nhất.
- Vật dẫn cân bằng: bên trong $\vec E = 0$, điện tích ở bề mặt.
- Tụ điện: ngắt nguồn thì giữ $Q$, còn nối nguồn thì giữ $U$.

## Đọc thêm

- Nguyễn Thành Vấn, Dương Hiếu Đẩu, *Bài tập Vật lý đại cương 2 (Điện - Từ - Quang)*, NXB Đại học Quốc gia TP. Hồ Chí Minh, 2016.
- David J. Griffiths, *Introduction to Electrodynamics*, các chương về tĩnh điện.
