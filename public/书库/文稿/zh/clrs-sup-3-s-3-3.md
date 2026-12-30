# 思考题 3-3 解答

原版第 30–32 页 · [English](../en/clrs-sup-3-s-3-3.md) · [目录](../目录.md)

[原题](clrs-3-problems.md#b12)

<a id="b0"></a>

a. 排序如下。同一行的函数属于同一个等价类，页面上方的函数是其下方各函数的 Ω。

<a id="b1"></a>

|   |   |
| --- | --- |
| $2^{2^{n+1}}$ |   |
| $2^{2^{n}}$ |   |
| (n + 1)! |   |
| n! | 见理由 7 |
| e<sup>n</sup> | 见理由 1 |
| n ⋅ 2<sup>n</sup> |   |
| 2<sup>n</sup> |   |
| (3/2)<sup>n</sup> |   |
| (lg n)<sup>lg n</sup> = n<sup>lg lg n</sup> | 见恒等式 1 |
| (lg n)! | 见理由 2、8 |
| n<sup>3</sup> |   |
| n<sup>2</sup> = 4<sup>lg n</sup> | 见恒等式 2 |
| n lg n 和 lg(n!) | 见理由 6 |
| n = 2<sup>lg n</sup> | 见恒等式 3 |
| $(\sqrt{2})^{\lg n}(=\sqrt{n})$ | 见恒等式 6、理由 3 |
| $2^{\sqrt{2\lg n}}$ | 见恒等式 5、理由 4 |
| lg<sup>2</sup> n |   |
| ln n |   |
| $\sqrt{\lg n}$ |   |
| ln ln n | 见理由 5 |
| $2^{\lg^{\ast}n}$ |   |
| lg<sup>∗</sup> n 和 lg<sup>∗</sup>(lg n) | 见恒等式 7 |
| lg(lg<sup>∗</sup> n) |   |
| n<sup>1/lg n</sup>(= 2) 和 1 | 见恒等式 4 |

<a id="b2"></a>

这一排序很大程度上依据以下性质。

<a id="b3"></a>

- 指数函数比多项式函数增长得快，多项式函数又比多对数函数增长得快。

<a id="b4"></a>

- 从渐近意义上说，对数的底数无关紧要，但指数函数的底数和多项式的次数都很重要。

<a id="b5"></a>

有以下恒等式。

<a id="b6"></a>

1\. (lg n)<sup>lg n</sup> = n<sup>lg lg n</sup>，因为 $a^{\log_{b}c}=c^{\log_{b}a}$。

<a id="b7"></a>

2\. 4<sup>lg n</sup> = n<sup>2</sup>，因为 $a^{\log_{b}c}=c^{\log_{b}a}$。

<a id="b8"></a>

3\. 2<sup>lg n</sup> = n.

<a id="b9"></a>

4\. 将恒等式 3 的两边取 1/ lg n 次幂，可得 2 = n<sup>1/lg n</sup>。

<a id="b10"></a>

5\. 将恒等式 4 的两边取 $\sqrt{2\lg n}$ 次幂，得到 $2^{\sqrt{2\lg n}}=n^{\sqrt{2/\lg n}}$。

<a id="b11"></a>

6\. $\left(\sqrt{2}\right)^{\lg n}=\sqrt{n}$，因为 $\left(\sqrt{2}\right)^{\lg n}=2^{(1/2)\lg n}=2^{\lg\sqrt{n}}=\sqrt{n}$。

<a id="b12"></a>

7\. lg<sup>∗</sup>(lg n) = (lg<sup>∗</sup> n) − 1.

<a id="b13"></a>

以下论证说明了其中一些函数的排序依据：

<a id="b14"></a>

1\. e<sup>n</sup> = 2<sup>n</sup>(e/2)<sup>n</sup> = ω(n2<sup>n</sup>)，因为 (e/2)<sup>n</sup> = ω(n)。

<a id="b15"></a>

2\. 对两边取对数可得 (lg n)! = ω(n<sup>3</sup>)：由斯特林近似公式，lg(lg n)! = Θ(lg n lg lg n)，而 lg(n<sup>3</sup>) = 3 lg n。又有 lg lg n = ω(3)。

<a id="b16"></a>

3\. 对两边取对数可得 $(\sqrt{2})^{\lg n}=\omega\left(2^{\sqrt{2\lg n}}\right)$：$\lg(\sqrt{2})^{\lg n}=(1/2)\lg n$，$\lg2^{\sqrt{2\lg n}}=$

<a id="b17"></a>

$$
\sqrt{2\lg n}.\quad\left(\frac{1}{2}\right)\lg n=\omega(\sqrt{2\lg n}).
$$

<a id="b18"></a>

4\. 对两边取对数可得 $2^{\sqrt{2\lg n}}=\omega(\lg^2 n)$：$\lg2^{\sqrt{2\lg n}}=\sqrt{2\lg n}$，lg lg<sup>2</sup> n = 2 lg lg n。

<a id="b19"></a>

$$
\sqrt{2\lg n}=\omega(2\lg\lg n) .
$$

<a id="b20"></a>

5\. 对两边取对数可得 ln $\ln n=\omega(2^{\lg^{\ast}n})$：$\lg2^{\lg^{\ast}n}=\lg^{\ast}n$。又有 lg ln ln n = ω(lg<sup>∗</sup> n)。

<a id="b21"></a>

6\. lg(n!) = Θ(n lg n)（式 (3.28)）。

<a id="b22"></a>

7\. 略去式 (3.25) 中的常数因子和低阶项，得到 n! = Θ(n<sup>n+1/2</sup>e <sup>−n</sup>)。

<a id="b23"></a>

8\. 在上一个论证中用 lg n 替换 n，得到 $(\lg n)!=\Theta\bigl((\lg n)^{\lg n+1/2}\allowbreak e^{-\lg n}\bigr)$。又由于 $a^{\log_{b}c}=c^{\log_{b}a}$，可得 $(\lg n)!=\Theta\bigl((\lg n)^{\lg n+1/2}\allowbreak n^{-\lg e}\bigr)$。

<a id="b24"></a>

b. 以下函数 f(n) 非负，且对于第 (a) 问中的每个函数 g<sub>i</sub>(n)，f(n) 既不属于 O(g<sub>i</sub>(n))，也不属于 Ω(g<sub>i</sub>(n))。

<a id="b25"></a>

$$
f(n)=\begin{cases}2^{2^{n+2}}&\text{若 }n\text{ 为偶数},\\0&\text{若 }n\text{ 为奇数}.\end{cases}
$$
