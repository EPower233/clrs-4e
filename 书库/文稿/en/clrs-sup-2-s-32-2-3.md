# Solution to Exercise 32.2-3

Source page 710 · [中文](../zh/clrs-sup-2-s-32-2-3.md) · [目录](../目录.md)

[Question](clrs-32-2.md#b29)

<a id="b0"></a>

Extending the Rabin-Karp method to a 2-dimensional m × m pattern is more complicated than a 1-dimensional pattern. As the pattern slides along the n × n character array, m values leave p and m values enter. Moreover, we must treat vertical and horizontal groups of m values differently.

<a id="b1"></a>

In the 1-dimensional case, we computed

$$
\begin{aligned}p&=\left(\sum_{j=1}^m d^{m-j}P[j]\right)\bmod q\,.\end{aligned}
$$

 For the 2-dimensional case, where we have the pattern P = P\[1: m, 1: m\], we treat the pattern in row major order, so that

<a id="b2"></a>

$$
p=\left(\sum_{i=1}^m\sum_{j=1}^m d^{m^2-(m(i-1)+j)}P[i,j]\right)\bmod q.
$$

<a id="b3"></a>

Similarly, compute

<a id="b4"></a>

$$
t_{0,0}=\left(\sum_{i=1}^m\sum_{j=1}^m d^{m^2-(m(i-1)+j)}T[i,j]\right)\bmod q.
$$

<a id="b5"></a>

When sliding the pattern down by one row, subtract out the top row of the portion of T that is leaving, and add in the new bottom row. This change takes Θ(m) time. When sliding the pattern right by one column, subtract out the left column of the portion of T that is leaving, and add in the new right column, again taking Θ(m) time. Similarly, we can slide the pattern up or left as needed.

<a id="b6"></a>

Since we can slide the pattern in any of the four directions, we can cover the entire text by using a “serpentine” pattern: keep sliding right until reaching the right end of the text, then go down by one row, keep sliding left until reaching the left end of the text, go down another row, keep sliding right, and so on.

<a id="b7"></a>

It takes O(m<sup>2</sup>) time to verify that the pattern matches a square of the text when there’s a hit, and n<sup>2</sup> − m<sup>2</sup> + 1 shift amounts need to be checked, for a total time of

> 校注　原页将偏移量个数写成了 n² − m² + 1。在 n × n 文本中放置 m × m 模式，行、列起点各有 n − m + 1 种选择，共有 (n − m + 1)² 个位置。

<a id="b8"></a>

$$
O(m^{2}(n^{2} - m^{2} + 1)) .
$$
