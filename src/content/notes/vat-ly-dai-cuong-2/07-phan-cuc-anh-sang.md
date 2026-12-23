---
title: Phân cực ánh sáng
description: Từ chiếc kính râm bớt chói đến định luật Malus, góc Brewster và bản phần tư sóng, kèm ví dụ có lời giải.
series: Vật lý đại cương 2
order: 7
date: 2026-12-23
---

Đeo kính râm phân cực nhìn xuống mặt hồ, ta thấy lớp chói biến mất và nhìn được cả đáy nước. Nghiêng đầu 90°, lớp chói quay lại. Kính râm thường thì không như vậy: nghiêng kiểu gì cũng tối như nhau.

Vậy ánh sáng phản xạ từ mặt hồ phải "biết" phân biệt phương ngang với phương dọc. Bài này đi tìm lý do.

## Ánh sáng dao động theo phương nào?

Ánh sáng là sóng ngang: điện trường $\vec E$ luôn vuông góc với phương truyền. Nhưng trong mặt phẳng vuông góc đó, $\vec E$ vẫn còn vô số hướng để chọn. Cách nó chọn hướng chính là **trạng thái phân cực**.

| Loại ánh sáng | $\vec E$ dao động thế nào | Ví dụ |
|---|---|---|
| Tự nhiên | Mọi phương, ngẫu nhiên, không phương nào trội | Mặt Trời, bóng đèn sợi đốt |
| Phân cực một phần | Mọi phương, nhưng có một phương mạnh hơn | Ánh sáng chói từ mặt hồ, bầu trời xanh |
| Phân cực thẳng | Đúng một phương | Ánh sáng sau một tấm polaroid |

Âm thanh trong không khí là sóng dọc nên không có tính chất này. Vì vậy, quan sát được sự phân cực là bằng chứng ánh sáng là sóng ngang.

## Định luật Malus

Tấm polaroid chỉ cho thành phần $\vec E$ dọc theo trục của nó đi qua. Nếu ánh sáng tới đã phân cực thẳng và lệch góc $\theta$ so với trục, phần lọt qua chỉ là hình chiếu:

<figure>
<svg viewBox="0 0 270 215" role="img" aria-label="Vectơ E tới lệch góc theta so với trục kính; chỉ hình chiếu của nó lên trục đi qua" fill="none" stroke="currentColor" stroke-width="1.5" font-size="14" font-family="inherit">
<path d="M110 200V18" stroke-dasharray="2 5"/>
<path d="M110 190L193 71" stroke-width="2"/><path d="M196 67l-3.500 12.500-8-5.600z" fill="currentColor" stroke="none"/>
<path d="M196 67H110" stroke-dasharray="5 4" opacity=".6"/>
<path d="M110 190V72" stroke="var(--accent)" stroke-width="3"/><path d="M110 64l-6 13h12z" fill="var(--accent)" stroke="none"/>
<path d="M110 145A45 45 0 0 1 135.800 153.100"/>
<g fill="currentColor" stroke="none"><text x="118" y="136">θ</text><text x="202" y="66">E₀</text><text x="118" y="26">trục kính</text></g>
<text x="24" y="124" fill="var(--accent)" stroke="none">E₀ cos θ</text>
</svg>
<figcaption>Chỉ thành phần dọc theo trục kính đi qua được.</figcaption>
</figure>

Cường độ tỉ lệ với bình phương biên độ, nên:

$$
I = I_0\cos^2\theta
$$

Còn nếu ánh sáng tới là **tự nhiên**? Mọi góc $\theta$ đều có mặt như nhau, và trung bình của $\cos^2\theta$ trên cả vòng tròn bằng $\tfrac12$. Do đó kính phân cực đầu tiên luôn cho qua một nửa:

$$
I = \tfrac12 I_0
$$

Đây là chỗ dễ sai nhất khi làm bài: **kính thứ nhất dùng $\tfrac12$, từ kính thứ hai trở đi mới dùng Malus**. (Ở đây coi kính là lý tưởng, không hấp thụ thêm.)

### Ví dụ 1: thêm kính mà sáng hơn

Hai kính phân cực đặt vuông góc thì chặn hết ánh sáng. Giờ chèn thêm một kính ở giữa, trục lệch 45°. Trực giác bảo thêm vật cản thì vẫn tối. Tính thử với ánh sáng tự nhiên $I_0$:

$$
\begin{aligned}
\text{sau kính 1:}\quad & \tfrac12 I_0 \\[4pt]
\text{sau kính 2:}\quad & \tfrac12 I_0\cos^2 45^\circ = \tfrac14 I_0 \\[4pt]
\text{sau kính 3:}\quad & \tfrac14 I_0\cos^2 45^\circ = \tfrac18 I_0
\end{aligned}
$$

Sáng trở lại, bằng $\tfrac18$ ban đầu. Lý do là kính không chỉ lọc mà còn **đặt lại** phương dao động: sau kính giữa, ánh sáng dao động theo phương 45°, nên không còn vuông góc với kính cuối.

## Góc Brewster: vì sao mặt hồ chói theo phương ngang

Khi ánh sáng tới mặt nước, $\vec E$ làm các electron trong nước dao động, và chính chúng phát ra tia phản xạ. Một electron dao động thì không phát sóng dọc theo phương nó dao động.

Hãy xét thành phần $\vec E$ nằm trong mặt phẳng tới. Nó làm electron dao động vuông góc với tia khúc xạ. Nếu tia phản xạ cũng vuông góc với tia khúc xạ, thì electron đang dao động đúng dọc theo hướng phản xạ, và thành phần này không thể phản xạ được.

<figure>
<svg viewBox="0 0 440 262" role="img" aria-label="Ở góc Brewster, tia phản xạ vuông góc với tia khúc xạ và chỉ dao động vuông góc với hình vẽ" fill="none" stroke="currentColor" stroke-width="1.5" font-size="14" font-family="inherit">
<path d="M20 130H420V250H20z" fill="var(--tint)" stroke="none"/><path d="M20 130H420"/>
<path d="M220 20V240" stroke-dasharray="4 5" opacity=".5"/>
<path d="M112 58L220 130M220 130L292 238" stroke-width="2"/><path d="M220 130L328 58" stroke="var(--accent)" stroke-width="2.500"/>
<path d="M233.300 121.100L242.200 134.400L228.900 143.300"/>
<path d="M134.400 87.300L145.600 70.700M160.400 104.700L171.600 88.100M239 173.500L255.600 162.500M259 203.500L275.600 192.500"/>
<g fill="currentColor" stroke="none"><circle cx="126" cy="67.300" r="3"/><circle cx="153" cy="85.300" r="3"/><circle cx="180" cy="103.300" r="3"/><circle cx="257" cy="185.500" r="3"/>
<text x="192" y="92">i</text><text x="28" y="122">không khí</text><text x="28" y="150">nước</text><text x="60" y="48">tia tới</text><text x="300" y="232">tia khúc xạ</text></g>
<g fill="var(--accent)" stroke="none"><circle cx="259" cy="104" r="3.500"/><circle cx="283" cy="88" r="3.500"/><circle cx="307" cy="72" r="3.500"/><text x="336" y="56">tia phản xạ</text></g>
</svg>
<figcaption>Vạch: dao động trong mặt phẳng hình vẽ. Chấm: dao động vuông góc với hình vẽ. Ở góc Brewster, tia phản xạ chỉ còn chấm.</figcaption>
</figure>

Điều kiện vuông góc cho $i_B + r = 90^\circ$. Thay vào định luật khúc xạ:

$$
n_1\sin i_B = n_2\sin r = n_2\cos i_B
$$

Chia hai vế cho $n_1\cos i_B$, ta được **góc Brewster**:

$$
\tan i_B = \frac{n_2}{n_1}
$$

Tại góc này, tia phản xạ phân cực thẳng, dao động **vuông góc với mặt phẳng tới**. Với mặt hồ, đó là phương ngang. Kính râm phân cực có trục thẳng đứng nên chặn được nó.

Tia khúc xạ thì chỉ phân cực một phần, vì phần lớn ánh sáng cả hai phương đều đi vào nước.

### Ví dụ 2: khi nào mặt hồ dễ khử chói nhất?

Nước có $n = 1{,}33$, nên $i_B = \arctan 1{,}33 \approx 53^\circ$. Góc tới tính từ pháp tuyến, vậy Mặt Trời ở độ cao khoảng $90^\circ - 53^\circ = 37^\circ$ so với đường chân trời. Lúc đó ánh chói phân cực hoàn toàn và kính râm hiệu quả nhất. Mặt Trời ở trên đỉnh đầu thì ánh phản xạ gần như không phân cực.

## Lưỡng chiết: một vật, hai chiết suất

Đặt một viên canxit trong suốt lên trang sách, mỗi chữ hiện thành hai. Mạng tinh thể canxit không giống nhau theo mọi hướng, nên chiết suất phụ thuộc vào phương dao động của $\vec E$ so với một hướng đặc biệt gọi là **quang trục**.

- **Tia thường (o):** $\vec E$ vuông góc với quang trục. Chiết suất $n_o$ như nhau theo mọi hướng truyền, nên tia tuân theo định luật khúc xạ quen thuộc.
- **Tia bất thường (e):** $\vec E$ có thành phần dọc quang trục. Chiết suất thay đổi theo hướng truyền, giữa $n_o$ và $n_e$, nên tia có thể lệch ngay cả khi tới vuông góc.

Hai tia phân cực thẳng theo hai phương vuông góc với nhau. Loại bỏ một tia là ta có một kính phân cực; lăng kính Nicol làm đúng như vậy bằng cách cho tia thường phản xạ toàn phần ra ngoài.

## Bản phần tư sóng: từ thẳng thành tròn

Cắt tinh thể thành bản mỏng dày $d$, quang trục nằm trong mặt bản. Hai thành phần đi cùng đường nhưng khác tốc độ, nên ra khỏi bản thì lệch pha:

$$
\Delta\varphi = \frac{2\pi}{\lambda}\,|n_o - n_e|\,d
$$

Đầu mút của $\vec E$ khi đó vẽ ra một hình phụ thuộc vào $\Delta\varphi$ và biên độ hai thành phần:

| Độ lệch pha | Tên bản | Ánh sáng phân cực thẳng đi vào sẽ thành |
|---|---|---|
| $\pi/2$ | Phần tư sóng | Elip; thành **tròn** nếu $\vec E$ lệch 45° so với quang trục |
| $\pi$ | Nửa sóng | Vẫn thẳng, nhưng phương quay đi $2\alpha$, với $\alpha$ là góc ban đầu so với quang trục |
| $2\pi$ | Toàn sóng | Không đổi |

### Ví dụ 3: bản thạch anh dày bao nhiêu?

Ánh sáng vàng natri $\lambda = 589\ \text{nm}$, thạch anh có $|n_o - n_e| \approx 0{,}0091$. Bản phần tư sóng mỏng nhất cần $|n_o-n_e|\,d = \lambda/4$:

$$
d = \frac{589\ \text{nm}}{4\times 0{,}0091} \approx 1{,}6\times10^{4}\ \text{nm} = 16\ \mu\text{m}
$$

Mỏng hơn một sợi tóc, nên người ta thường làm bản dày hơn, với độ lệch pha $\pi/2$ cộng một số nguyên lần $2\pi$.

## Chất quang hoạt: đo độ ngọt bằng ánh sáng

Dung dịch đường làm phương phân cực quay đi một góc tỉ lệ với nồng độ $C$ và quãng đường $d$ ánh sáng đi qua:

$$
\varphi = [\alpha]\,C\,d
$$

Nguyên nhân là phân tử đường không trùng với ảnh gương của nó, giống như bàn tay trái và bàn tay phải.

### Ví dụ 4: nồng độ nước đường

Đường saccarozơ có $[\alpha] \approx 66{,}5^\circ\,\text{mL}\,\text{g}^{-1}\,\text{dm}^{-1}$. Ống dài $2\ \text{dm}$ làm phương phân cực quay $13{,}3^\circ$. Vậy:

$$
C = \frac{13{,}3}{66{,}5\times 2} = 0{,}10\ \text{g/mL}
$$

tức khoảng 100 g đường trong một lít dung dịch.

## Tự kiểm tra

<details>
<summary>1. Kính râm thường và kính râm phân cực: phân biệt thế nào khi chỉ có màn hình điện thoại?</summary>

Nhìn màn hình qua kính rồi xoay kính. Ánh sáng từ hầu hết màn hình đã phân cực thẳng, nên với kính phân cực, màn hình sẽ sáng tối thay đổi, có lúc gần như đen. Kính thường thì không đổi. Một số màn hình có lớp phủ khử hiệu ứng này, nên hãy thử thêm một màn hình khác.

</details>
<details>
<summary>2. Xoay kính phân tích trước một chùm sáng, cường độ lớn nhất gấp 3 lần nhỏ nhất. Bao nhiêu phần trăm chùm sáng là phân cực thẳng?</summary>

Gọi phần tự nhiên là $I_n$, phần phân cực thẳng là $I_p$. Khi đó $I_{\max} = \tfrac12 I_n + I_p$ và $I_{\min} = \tfrac12 I_n$. Từ $I_{\max} = 3I_{\min}$ suy ra $I_p = I_n$, tức **50%**.

</details>
<details>
<summary>3. Muốn quay phương phân cực đi 90° mà ít mất sáng, nên dùng một kính hay nhiều kính?</summary>

Nhiều kính. Với $N$ kính, mỗi kính lệch thêm $90^\circ/N$, phần còn lại là $\cos^{2N}(90^\circ/N)$. Với $N=1$, kết quả là 0. Với $N=10$, còn khoảng 78%. Với kính lý tưởng, $N$ càng lớn thì càng gần 100%.

</details>

## Tóm tắt

- Ánh sáng tự nhiên qua kính phân cực lý tưởng: còn $\tfrac12 I_0$.
- Ánh sáng phân cực thẳng qua kính: $I = I_0\cos^2\theta$.
- Phản xạ phân cực hoàn toàn khi $\tan i_B = n_2/n_1$.
- Bản tinh thể tạo độ lệch pha $\Delta\varphi = 2\pi|n_o-n_e|d/\lambda$.
- Dung dịch quang hoạt: $\varphi = [\alpha]Cd$.

## Đọc thêm

- Nguyễn Thành Vấn, Dương Hiếu Đẩu, *Bài tập Vật lý đại cương 2 (Điện - Từ - Quang)*, NXB Đại học Quốc gia TP. Hồ Chí Minh, 2016.
- Eugene Hecht, *Optics*, chương về phân cực.
