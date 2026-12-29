# 标准记号与常用函数

原版第 37–39 页 · [English](../en/clrs-sup-1-l-3-4.md) · [目录](../目录.md)

[教材](clrs-3-3.md#b0)

<a id="b0"></a>

> \[您大概不愿占用课堂时间逐一讲解[第 3.3 节](clrs-3-3.md)中的所有定义和性质，但其中有些内容或许值得花几分钟讲一讲，见下文。\]

<a id="b1"></a>

### 单调性

<a id="b2"></a>

- 若 m ≤ n ⇒ f(m) ≤ f(n)，则 f(n) 单调递增。

<a id="b3"></a>

- 若 m ≥ n ⇒ f(m) ≥ f(n)，则 f(n) 单调递减。

> 校注　原页把递减定义中的两个不等号印成了同向。保留前件 m ≥ n 时，单调递减应满足 f(m) ≤ f(n)，允许两者相等。

<a id="b4"></a>

- 若 m &lt; n ⇒ f(m) &lt; f(n)，则 f(n) 严格递增。

<a id="b5"></a>

- 若 m &gt; n ⇒ f(m) &gt; f(n)，则 f(n) 严格递减。

> 校注　严格递减要求自变量增大时函数值严格减小。这里应为 m &gt; n ⇒ f(m) &lt; f(n)，原页后件误印为大于号。

<a id="b6"></a>

### 指数函数

<a id="b7"></a>

常用恒等式：

<a id="b8"></a>

$$
\begin{aligned}a^{-1}&=\frac{1}{a},\\(a^{m})^{n}&=a^{mn},\\a^{m}a^{n}&=a^{m+n}.\end{aligned}
$$

<a id="b9"></a>

可以把多项式与指数函数的增长速率联系起来。对于满足 a &gt; 1 的任意实常数 a 和 b，

<a id="b10"></a>

$$
\lim_{n\to\infty}\frac{n^b}{a^n}=0,
$$

<a id="b11"></a>

由此可得 n<sup>b</sup> = o(a<sup>n</sup>)。

<a id="b12"></a>

一个出人意料地有用的不等式：对任意实数 x，

<a id="b13"></a>

$$
e^{x} \ge  1 + x.
$$

<a id="b14"></a>

x 越接近 0，e<sup>x</sup> 就越接近 1 + x。

<a id="b15"></a>

### 对数

<a id="b16"></a>

记号：

<a id="b17"></a>

lg n = log<sub>2</sub> n（二进制对数），

<a id="b18"></a>

ln n = log<sub>e</sub> n（自然对数），

<a id="b19"></a>

lg<sup>k</sup> n = (lg n)<sup>k</sup>（乘方），

<a id="b20"></a>

$$
\lg\lg n=\lg(\lg n)
$$

（函数复合）。

<a id="b21"></a>

对数函数只作用于公式中紧随其后的那一项，所以 lg n + k 表示 (lg n) + k，而非 lg(n + k)。

<a id="b22"></a>

在表达式 log<sub>b</sub> a 中：

<a id="b23"></a>

- 固定 b ⇒ 该表达式的值随 a 增大而严格递增。

<a id="b24"></a>

- 固定 a ⇒ 该表达式的值随 b 增大而严格递减。

<a id="b25"></a>

对于任意实数 a &gt; 0、b &gt; 0、c &gt; 0 和 n，只要对数的底数不为 1，就有以下常用恒等式：

<a id="b26"></a>

$$
\begin{aligned}a&=b^{\log_b a},\\\log_c(ab)&=\log_c a+\log_c b,\\\log_b a^n&=n\log_b a,\\\log_b a&=\frac{\log_c a}{\log_c b},\\\log_b\left(\frac{1}{a}\right)&=-\log_b a,\\\log_b a&=\frac{1}{\log_a b},\\a^{\log_b c}&=c^{\log_b a}.\end{aligned}
$$

<a id="b27"></a>

> \[最后一个等式可以通过对两边同时取 log<sub>b</sub> 来证明：

<a id="b28"></a>

$$
\begin{aligned}\log_{b}a^{\log_{b}c}&=(\log_{b}c)(\log_{b}a),\\\log_{b}c^{\log_{b}a}&=(\log_{b}a)(\log_{b}c).]\end{aligned}
$$

<a id="b29"></a>

把对数的底从一个常数换成另一个常数，只会使其值相差一个常数因子，因此在渐近记号中通常无须在意对数的底。除非底数确实很重要，否则惯例是在渐近记号中使用 lg。

<a id="b30"></a>

正如多项式的增长慢于指数函数，对数函数的增长也慢于多项式。在 $\lim_{n\to\infty}\frac{n^b}{a^n}=0$ 中，用 lg n 代替 n，用 2<sup>a</sup> 代替 a：

<a id="b31"></a>

$$
\lim_{n\to\infty}\frac{\lg^b n}{(2^a)^{\lg n}}=\lim_{n\to\infty}\frac{\lg^b n}{n^a}=0,
$$

<a id="b32"></a>

由此可得 lg<sup>b</sup> n = o(n<sup>a</sup>)。

<a id="b33"></a>

### 阶乘

<a id="b34"></a>

n! = 1 ⋅ 2 ⋅ 3 ⋅ n。特殊情形：0! = 1。

<a id="b35"></a>

可以利用斯特林近似公式

<a id="b36"></a>

$$
n!=\sqrt{2\pi  n}\left(\frac{n}{e}\right)^n\left(1+\Theta\left(\frac{1}{n}\right)\right),
$$

<a id="b37"></a>

推导出 lg(n!) = Θ(n lg n)。
