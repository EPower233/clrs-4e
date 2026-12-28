# 递归树

原版第 49–52 页 · [English](../en/clrs-sup-1-l-4-4.md) · [目录](../目录.md)

<a id="b0"></a>

用递归树得到一个猜测，再用代入法验证。

<a id="b1"></a>

#### 例

<a id="b2"></a>

$$
T(n) = 3T\left(\frac{n}{4}\right) + \Theta (n^{2}) .
$$

<a id="b3"></a>

画出 T(n) = 3T(n/4) + cn<sup>2</sup> 的递归树：

<a id="b4"></a>

![Diagram from Recursion trees](../../assets/supfig/c012.svg)

<a id="b5"></a>

> \[可以像教材[图 4.1](clrs-4-4.md#b7) 那样逐步画出来。\]

<a id="b6"></a>

为简单起见，假设 n 是 4 的幂，基本情形为 T(1) = Θ(1)。深度为 i 的结点所对应的子问题规模为 n/4<sup>i</sup>。达到基本情形的条件为 n/4<sup>i</sup> = 1 ⇒

<a id="b7"></a>

$$
n = 4^{i} ⇒ i = \log _{4} n .
$$

<a id="b8"></a>

每层的结点数是上一层的 3 倍，因此深度为 i 的一层有 3<sup>i</sup> 个结点。深度为 i 的每个内部结点的代价为 c(n/4<sup>i</sup>)<sup>2</sup> ⇒ 深度为 i 的一层的总代价（不计叶结点）为 3<sup>i</sup>c(n/4<sup>i</sup>)<sup>2</sup> = (3/16)<sup>i</sup>cn<sup>2</sup>。底层深度为 log<sub>4</sub> n ⇒ 叶结点数为 $3^{\log_{4}n}=n^{\log_{4}3}$。由于每个叶结点的代价为 Θ(1)，所有叶结点的总代价为 $\Theta(n^{\log_{4}3})$。

<a id="b9"></a>

把各层的代价相加，求出整棵树的代价：

<a id="b10"></a>

$$
\begin{aligned}T(n)&=\sum_{i=0}^{\log_4 n}\left(\frac{3}{16}\right)^i cn^2+\Theta(n^{\log_4 3})\\&<\sum_{i=0}^{\infty}\left(\frac{3}{16}\right)^i cn^2+\Theta(n^{\log_4 3})\\&=\frac{1}{1-\left(\frac{3}{16}\right)}cn^2+\Theta(n^{\log_4 3})\\&=\frac{16}{13}cn^2+\Theta(n^{\log_4 3})\\&=O(n^2).\end{aligned}
$$

<a id="b11"></a>

思路：cn<sup>2</sup> 的各个系数构成一个递减的等比级数。用无穷级数给它定界，得到系数之和的上界 16/13。

<a id="b12"></a>

用代入法验证上界 O(n<sup>2</sup>)。证明对某个常数 d &gt; 0 有 T(n) ≤ dn<sup>2</sup>：

<a id="b13"></a>

$$
\begin{aligned}T(n)&\le 3T\left(\frac{n}{4}\right)+cn^2\\&\le 3d\left(\frac{n}{4}\right)^2+cn^2\\&=\frac{3}{16}dn^2+cn^2\\&\le dn^2,\end{aligned}
$$

<a id="b14"></a>

只需选取 d ≥ (16/13)c 即可。\[同样，c 只能由我们指定符号，不能由我们选择其值，而 d 的符号和值均可由我们选定。\]

<a id="b15"></a>

这样就得到了上界 O(n<sup>2</sup>)。由于递归式中包含 Θ(n<sup>2</sup>) 项，下界 Ω(n<sup>2</sup>) 是显然的。因此，T(n) = Θ(n<sup>2</sup>)。

<a id="b16"></a>

#### 一个不规则的例子

<a id="b17"></a>

$$
T(n) = T\left(\frac{n}{3}\right) + T\left(\frac{2n}{3}\right) + \Theta (n) .
$$

<a id="b18"></a>

求上界时，改写为 T(n) ≤ T(n/3) + T(2n/3) + cn，求下界时，改写为

<a id="b19"></a>

$$
T(n) \ge T\left(\frac{n}{3}\right) + T\left(\frac{2n}{3}\right) + cn .
$$

<a id="b20"></a>

将每层的代价横向求和，递归树就显示出递归各层的代价（不包括递归调用的代价，这些代价体现在子树中）：

<a id="b21"></a>

![Diagram from Recursion trees](../../assets/supfig/c013.svg)

<a id="b22"></a>

> \[递归树的这种画法比教材[图 4.2](clrs-4-4.md#b27) 中的画法更简单。\]

<a id="b23"></a>

- 沿左侧向下看，有 log<sub>3</sub> n 个完整的层。沿右侧向下看，经过 log<sub>3/2</sub> n 层后，问题规模降至 1。

<a id="b24"></a>

- 每层贡献的代价 ≤ cn。

<a id="b25"></a>

- 猜测下界：对于某个正常数 d，运行时间 ≥ dn log<sub>3</sub> n = Ω(n lg n)。

<a id="b26"></a>

- 猜测上界：对于某个正常数 d，运行时间 ≤ dn log<sub>3/2</sub> n = O(n lg n)。

<a id="b27"></a>

- 再用代入法证明。

<a id="b28"></a>

1\. 上界

<a id="b29"></a>

猜测：T(n) ≤ dn lg n。

<a id="b30"></a>

代入：

<a id="b31"></a>

$$
\begin{aligned}T(n)&\le T\left(\frac{n}{3}\right)+T\left(\frac{2n}{3}\right)+cn\\&\le d\left(\frac{n}{3}\right)\lg\left(\frac{n}{3}\right)+d\left(\frac{2n}{3}\right)\lg\left(\frac{2n}{3}\right)+cn\end{aligned}
$$

<a id="b32"></a>

$$
\begin{aligned}&=\left(d\left(\frac{n}{3}\right)\lg n-d\left(\frac{n}{3}\right)\lg 3\right)\\&\qquad\quad{}+\left(d\left(\frac{2n}{3}\right)\lg n-d\left(\frac{2n}{3}\right)\lg\left(\frac{3}{2}\right)\right)+cn\\&=dn\lg n-d\left(\left(\frac{n}{3}\right)\lg 3+\left(\frac{2n}{3}\right)\lg\left(\frac{3}{2}\right)\right)+cn\\&=dn\lg n-d\left(\left(\frac{n}{3}\right)\lg 3+\left(\frac{2n}{3}\right)\lg 3-\left(\frac{2n}{3}\right)\lg 2\right)+cn\\&=dn\lg n-dn\left(\lg 3-\frac{2}{3}\right)+cn\\&\le dn\lg n\qquad\text{条件是 }-dn\left(\lg 3-\frac{2}{3}\right)+cn\le 0,\\&\qquad\qquad\qquad\qquad d\ge\frac{c}{\lg 3-\frac{2}{3}}.\end{aligned}
$$

<a id="b33"></a>

因此，T(n) = O(n lg n)。

<a id="b34"></a>

> \[与之前一样，对于 Θ(n) 这一加法项中隐含的常数 c，我们可以指定符号，但不能选择其值。对于猜测（归纳假设）中的常数 d，我们既可以指定符号，也可以选择其值。\]

<a id="b35"></a>

2\. 下界

<a id="b36"></a>

猜测：T(n) ≥ dn lg n。

<a id="b37"></a>

代入：与求上界时相同，只是把 ≤ 换成 ≥。最后需要满足

<a id="b38"></a>

$$
0<d\le\frac{c}{\lg3-\frac{2}{3}}.
$$

<a id="b39"></a>

因此，T(n) = Ω(n lg n)。

<a id="b40"></a>

由 T(n) = O(n lg n) 和 T(n) = Ω(n lg n) 可得 T(n) = Θ(n lg n)。

<a id="b41"></a>

> ［此处略去对叶结点数的分析。］
