---
title: Nhiễu xạ ánh sáng
description: Đo bề dày sợi tóc bằng bút laser và một cây thước, rồi đi tiếp đến đốm sáng Poisson, cách tử và giới hạn của mắt người.
series: Vật lý đại cương 2
order: 6
date: 2026-12-23
---

Chiếu bút laser vào một sợi tóc. Trên tường không hiện ra bóng của sợi tóc mà là một dải sáng dài, ngắt quãng bởi những khoảng tối đều đặn. Đo khoảng cách giữa các khoảng tối đó, ta tính được bề dày sợi tóc.

Ánh sáng đã lan ra khỏi đường thẳng. Hiện tượng này gọi là nhiễu xạ, và nó rõ nhất khi vật cản có kích thước không quá lớn so với bước sóng.

## Ý tưởng chung: mỗi điểm là một nguồn mới

Nguyên lý Huygens - Fresnel: mỗi điểm trên mặt sóng hoạt động như một nguồn thứ cấp, và sóng ở phía trước là **tổng có tính đến pha** của tất cả các nguồn đó.

Vậy nhiễu xạ không phải hiện tượng mới. Nó là giao thoa của vô số nguồn nằm sát nhau. Có hai cách tổ chức phép cộng:

- **Fresnel:** nguồn hoặc màn ở gần, mặt sóng cong. Chia mặt sóng thành các đới.
- **Fraunhofer:** nguồn và màn ở rất xa (hoặc dùng thấu kính), các tia song song. Tính toán gọn hơn nhiều.

## Đới Fresnel và đốm sáng kỳ lạ

Từ điểm quan sát $M$, chia mặt sóng thành các đới sao cho đới sau xa $M$ hơn đới trước đúng $\lambda/2$. Hai đới cạnh nhau do đó ngược pha và gần như triệt tiêu nhau. Biên độ tại $M$ là:

$$
a = a_1 - a_2 + a_3 - a_4 + \dots
$$

Các $a_k$ giảm rất chậm. Khi không có vật cản, tổng này bằng khoảng $a_1/2$. Từ đó có hai kết quả bất ngờ:

- **Lỗ tròn chỉ để lộ đới thứ nhất:** biên độ là $a_1$, gấp đôi khi không có màn chắn. Cường độ gấp **4** lần. Thu nhỏ lỗ lại làm điểm đó sáng hơn!
- **Đĩa tròn chắn vài đới đầu:** các đới còn lại vẫn cho biên độ khác không. Chính giữa bóng tối có một **đốm sáng**.

Poisson từng đưa ra kết quả thứ hai để chứng minh thuyết sóng là vô lý. Arago làm thí nghiệm và thấy đốm sáng thật.

Với sóng phẳng, bán kính đới thứ $k$ là $r_k = \sqrt{k\lambda b}$, trong đó $b$ là khoảng cách tới $M$. Với $\lambda = 500\ \text{nm}$ và $b = 1\ \text{m}$, đới đầu tiên có bán kính khoảng 0,7 mm.

## Một khe hẹp

Khe rộng $b$, chùm sáng song song chiếu vuông góc, nhìn theo phương $\theta$. Cách nghĩ nhanh: chia khe làm **hai nửa**. Khi tia từ mép trên và tia từ giữa khe lệch nhau $\lambda/2$, mỗi điểm ở nửa trên có một điểm ở nửa dưới triệt tiêu với nó. Khi đó $b\sin\theta = \lambda$ và ta được vị trí tối. Tổng quát:

$$
\text{tối:}\quad b\sin\theta = k\lambda, \qquad k = \pm1, \pm2, \dots
$$

Chú ý: công thức trông giống điều kiện **sáng** của hai khe, nhưng ở đây là **tối**. Và $k = 0$ không phải vân tối mà là cực đại trung tâm.

<figure>
<svg viewBox="0 0 440 215" role="img" aria-label="Phân bố cường độ nhiễu xạ một khe: cực đại trung tâm cao và rộng gấp đôi, các cực đại phụ thấp dưới 5 phần trăm" fill="none" stroke="currentColor" stroke-width="1.500" font-size="13" font-family="inherit">
<path d="M20 170H425M220 185V18" opacity=".5"/>
<path d="M33.0 168.9L35.8 169.0L38.5 169.1L41.2 169.3L44.0 169.5L46.8 169.7L49.5 169.9L52.2 170.0L55.0 170.0L57.8 170.0L60.5 169.8L63.2 169.6L66.0 169.4L68.8 169.1L71.5 168.7L74.2 168.4L77.0 168.1L79.8 167.9L82.5 167.7L85.2 167.7L88.0 167.8L90.8 168.0L93.5 168.2L96.2 168.6L99.0 169.0L101.8 169.4L104.5 169.7L107.3 169.9L110.0 170.0L112.8 169.9L115.5 169.6L118.2 169.1L121.0 168.5L123.8 167.7L126.5 166.8L129.2 165.9L132.0 165.0L134.8 164.2L137.5 163.7L140.2 163.4L143.0 163.5L145.8 163.8L148.5 164.5L151.2 165.5L154.0 166.6L156.8 167.8L159.5 168.9L162.2 169.7L165.0 170.0L167.8 169.6L170.5 168.3L173.2 166.0L176.0 162.3L178.8 157.4L181.5 151.1L184.2 143.3L187.0 134.4L189.8 124.3L192.5 113.3L195.2 101.7L198.0 89.8L200.8 78.1L203.5 66.8L206.2 56.5L209.0 47.5L211.8 40.1L214.5 34.5L217.2 31.1L220.0 30.0L222.8 31.1L225.5 34.5L228.2 40.1L231.0 47.5L233.8 56.5L236.5 66.8L239.2 78.1L242.0 89.8L244.8 101.7L247.5 113.3L250.2 124.3L253.0 134.4L255.8 143.3L258.5 151.1L261.2 157.4L264.0 162.3L266.8 166.0L269.5 168.3L272.2 169.6L275.0 170.0L277.8 169.7L280.5 168.9L283.2 167.8L286.0 166.6L288.8 165.5L291.5 164.5L294.2 163.8L297.0 163.5L299.8 163.4L302.5 163.7L305.2 164.2L308.0 165.0L310.8 165.9L313.5 166.8L316.2 167.7L319.0 168.5L321.8 169.1L324.5 169.6L327.2 169.9L330.0 170.0L332.8 169.9L335.5 169.7L338.2 169.4L341.0 169.0L343.8 168.6L346.5 168.2L349.2 168.0L352.0 167.8L354.8 167.7L357.5 167.7L360.2 167.9L363.0 168.1L365.8 168.4L368.5 168.7L371.2 169.1L374.0 169.4L376.8 169.6L379.5 169.8L382.2 170.0L385.0 170.0L387.8 170.0L390.5 169.9L393.2 169.7L396.0 169.5L398.8 169.3L401.5 169.1L404.2 169.0L407.0 168.9" stroke="var(--accent)" stroke-width="2.200" stroke-linejoin="round"/>
<path d="M165 170v6M275 170v6M110 170v6M330 170v6"/>
<g fill="currentColor" stroke="none" text-anchor="middle"><text x="165" y="192">−λ/b</text><text x="275" y="192">λ/b</text><text x="110" y="192">−2λ/b</text><text x="330" y="192">2λ/b</text><text x="410" y="192">sin θ</text><text x="232" y="22">I</text><text x="318" y="150">4,7%</text></g>
</svg>
<figcaption>Cực đại trung tâm rộng gấp đôi các cực đại phụ và chứa khoảng 90% năng lượng.</figcaption>
</figure>

Trên màn cách khe $D$, cực đại trung tâm rộng $2\lambda D/b$. Khe **càng hẹp**, vệt sáng **càng rộng**.

### Ví dụ 1: đo sợi tóc

Một vật cản mảnh cho hình nhiễu xạ giống khe hẹp cùng bề rộng, trừ ngay chính giữa (nguyên lý Babinet). Laser đỏ $\lambda = 650\ \text{nm}$, tường cách 2 m, hai khoảng tối đầu tiên ở hai bên cách nhau 3,25 cm:

$$
b = \frac{2\lambda D}{w} = \frac{2\times650\times10^{-9}\times2}{0{,}0325} = 80\ \mu\text{m}
$$

Nếu bạn thử ở nhà, đừng nhìn vào chùm laser hoặc để nó phản xạ vào mắt ai.

## Cách tử: nhiều khe thì vân sắc hơn

Cho $N$ khe cách đều nhau một khoảng $d$. Các tia từ mọi khe cùng pha khi:

$$
\text{sáng:}\quad d\sin\theta = k\lambda
$$

Vị trí giống hệt hai khe, vậy thêm khe để làm gì? Để vân **sắc** hơn. Với hai khe, lệch một chút khỏi cực đại vẫn còn khá sáng. Với hàng nghìn khe, lệch một chút là các khe đã triệt tiêu lẫn nhau. Vạch sáng vì thế rất mảnh, và hai màu gần nhau tách ra được.

Khả năng tách màu gọi là năng suất phân giải:

$$
\frac{\lambda}{\Delta\lambda} = kN
$$

Hình nhiễu xạ của từng khe riêng lẻ vẫn là đường bao bên ngoài. Nếu một vạch của cách tử rơi đúng vào vị trí tối của từng khe, vạch đó biến mất.

### Ví dụ 2: cách tử 600 vạch/mm

$d = 1/600\ \text{mm} \approx 1{,}67\ \mu\text{m}$, ánh sáng 500 nm chiếu vuông góc:

| Bậc $k$ | $\sin\theta$ | $\theta$ |
|---|---|---|
| 1 | 0,30 | 17,5° |
| 2 | 0,60 | 36,9° |
| 3 | 0,90 | 64,2° |
| 4 | 1,20 | không tồn tại |

Có tổng cộng 7 vạch, tính cả vạch trung tâm và hai bên.

### Ví dụ 3: tách vạch đôi của natri

Đèn natri phát hai vạch 589,0 nm và 589,6 nm. Cần $kN \ge 589/0{,}6 \approx 982$. Ở bậc 1, cách tử phải được chiếu sáng ít nhất 982 vạch, tức chưa tới 2 mm của cách tử trên.

## Giới hạn của mọi ống kính

Một lỗ tròn đường kính $D$ biến một điểm sáng thành một đốm tròn. Hai điểm chỉ còn phân biệt được khi góc giữa chúng lớn hơn (tiêu chuẩn Rayleigh):

$$
\theta_{\min} = 1{,}22\,\frac{\lambda}{D}
$$

Phóng to thêm cũng vô ích, ta chỉ thấy đốm mờ to hơn. Muốn thấy chi tiết hơn, phải tăng $D$ (kính thiên văn lớn) hoặc giảm $\lambda$ (kính hiển vi điện tử).

### Ví dụ 4: đèn xe từ xa

Con ngươi 3 mm, $\lambda = 550\ \text{nm}$: $\theta_{\min} \approx 2{,}2\times10^{-4}\ \text{rad}$. Hai đèn pha cách nhau 1,5 m có thể tách được từ khoảng:

$$
L = \frac{1{,}5}{2{,}2\times10^{-4}} \approx 6{,}7\ \text{km}
$$

Đây là giới hạn lý tưởng. Thực tế, mắt và không khí làm con số này nhỏ hơn.

## Tia X và tinh thể

Khoảng cách giữa các nguyên tử cỡ 0,1 nm, quá nhỏ với ánh sáng thường nhưng vừa đúng với tia X. Các lớp nguyên tử song song phản xạ tia X, và chúng tăng cường nhau khi (định luật Bragg):

$$
2d\sin\theta = k\lambda
$$

Ở đây $\theta$ đo từ **mặt phẳng tinh thể**, không phải từ pháp tuyến. Tia X 0,154 nm chiếu vào muối ăn ($d = 0{,}282\ \text{nm}$) cho cực đại bậc 1 tại $\theta \approx 15{,}8^\circ$. Làm ngược lại, đo $\theta$ thì suy ra được $d$. Cấu trúc xoắn kép của DNA được tìm ra nhờ ảnh nhiễu xạ tia X.

## Tự kiểm tra

<details>
<summary>1. Ta nghe được tiếng người nói sau góc tường nhưng không nhìn thấy họ. Vì sao?</summary>

Bước sóng của tiếng nói cỡ từ vài chục centimét đến vài mét, tương đương kích thước cửa và góc tường, nên âm thanh nhiễu xạ mạnh. Ánh sáng có bước sóng nhỏ hơn khoảng một triệu lần, nên gần như đi thẳng.

</details>
<details>
<summary>2. Hai khe có bề rộng b và cách nhau d = 3b. Những vạch giao thoa nào bị mất?</summary>

Bậc 3, 6, 9... Vạch sáng bậc $k$ có $\sin\theta = k\lambda/d = k\lambda/(3b)$. Khi $k$ chia hết cho 3, đó đúng là vị trí tối của từng khe.

</details>
<details>
<summary>3. Chiếu ánh sáng trắng vào cách tử, trong mỗi bậc màu nào lệch nhiều nhất? So với lăng kính thì sao?</summary>

Đỏ, vì $\sin\theta$ tỉ lệ với $\lambda$. Lăng kính thì ngược lại: tím lệch nhiều nhất, vì chiết suất lớn hơn ở bước sóng ngắn.

</details>

## Tóm tắt

- Nhiễu xạ là giao thoa của vô số nguồn thứ cấp.
- Không có vật cản: $a \approx a_1/2$. Chỉ lộ đới đầu: cường độ gấp 4.
- Một khe: $b\sin\theta = k\lambda$ là vị trí **tối**.
- Cách tử: $d\sin\theta = k\lambda$ là vị trí **sáng**. Năng suất phân giải $kN$.
- Giới hạn phân giải của lỗ tròn: $1{,}22\,\lambda/D$.

## Đọc thêm

- Nguyễn Thành Vấn, Dương Hiếu Đẩu, *Bài tập Vật lý đại cương 2 (Điện - Từ - Quang)*, NXB Đại học Quốc gia TP. Hồ Chí Minh, 2016.
- Eugene Hecht, *Optics*, chương về nhiễu xạ.
