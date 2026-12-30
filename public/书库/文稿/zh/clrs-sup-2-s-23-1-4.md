# 练习 23.1-4 解答

原版第 586–587 页 · [English](../en/clrs-sup-2-s-23-1-4.md) · [目录](../目录.md)

[原题](clrs-23-1.md#b52)

<a id="b0"></a>

要证明 `EXTEND-SHORTEST-PATHS` 中使用的矩阵乘法满足结合律，先说明相关运算的两个性质：

<a id="b1"></a>

- min {x, y} + z = min {x + z, y + z}（加法对 min 满足分配律）。

<a id="b2"></a>

- min {min {x, y}, z} = min {x, min {y, z}}（min 的结合律）。

<a id="b3"></a>

我们要证明，分别用 + 和 min 替代 ⋅ 和 + 后，仍有 (AB)C = A(BC)，其中 A、B 和 C 是维数相容的矩阵。在本应用中，为简单起见，假设每个矩阵的维数均为 n × n。

<a id="b4"></a>

令 Y = (y<sub>ij</sub>) = (AB)C、X = (x<sub>ik</sub>) = AB，则 Y = XC = (AB)C。于是有

<a id="b5"></a>

$$
\begin{aligned}x_{ik}&=\min_{1\le p\le n}\{a_{ip}+b_{pk}\}\\ y_{ij}&=\min_{1\le k\le n}\{x_{ik}+c_{kj}\}\\ &=\min_{1\le k\le n}\left\{\min_{1\le p\le n}\{a_{ip}+b_{pk}\}+c_{kj}\right\}\end{aligned}
$$

<a id="b6"></a>

$$
=\min_{1\le k\le n}\left\{\min_{1\le p\le n}\{a_{ip}+c_{kj},b_{pk}+c_{kj}\}\right\}
$$

（+ 对 min 满足分配律）。

<a id="b7"></a>

现在令 T = (t<sub>ij</sub>) = A(BC)、S = (s<sub>pj</sub>) = BC，则 T = AS = A(BC)。于是有

<a id="b8"></a>

$$
\begin{aligned}s_{pj}&=\min_{1\le k\le n}\{b_{pk}+c_{kj}\}\\ t_{ij}&=\min_{1\le p\le n}\{a_{ip}+s_{pj}\}\\ &=\min_{1\le p\le n}\left\{a_{ip}+\min_{1\le k\le n}\{b_{pk}+c_{kj}\}\right\}\end{aligned}
$$

<a id="b9"></a>

$$
=\min_{1\le p\le n}\left\{\min_{1\le k\le n}\{a_{ip}+c_{kj},b_{pk}+c_{kj}\}\right\}
$$

（+ 对 min 满足分配律）

<a id="b10"></a>

$$
=\min_{1\le k\le n}\left\{\min_{1\le p\le n}\{a_{ip}+c_{kj},b_{pk}+c_{kj}\}\right\}
$$

（min 的结合律）

<a id="b11"></a>

$$
= y_{ij}.
$$

<a id="b12"></a>

由于 y<sub>ij</sub> = t<sub>ij</sub>，可得 (AB)C = A(BC)，因此这种矩阵乘法满足结合律。<br>校注　以上三行展开式照录原解，其中花括号内的两项有误。由最短路径的矩阵乘法定义，固定 p,k 后，取最小值的对象应为 $a_{ip}+b_{pk}+c_{kj}$。交换两个最小值运算的顺序即可得到结论。
