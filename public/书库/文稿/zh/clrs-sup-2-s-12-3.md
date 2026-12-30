# 思考题 12-3 解答

原版第 290–292 页 · [English](../en/clrs-sup-2-s-12-3.md) · [目录](../目录.md)

[原题](clrs-12-problems.md#b15)

<a id="b0"></a>

a. 总路径长度 P(T) 定义为 $\sum_{x\in T}d(x,T)$。两边同除以 n 即得所求等式。

<a id="b1"></a>

b. 对于 T<sub>L</sub> 中的任意结点 x，有 d(x, T<sub>L</sub>) = d(x, T) − 1，因为它到 T<sub>L</sub> 的根的距离比到 T 的根的距离少 1。类似地，对于 T<sub>R</sub> 中的任意结点 x，有 d(x, T<sub>R</sub>) = d(x, T) − 1。因此，若 T 有 n 个结点，则有

<a id="b2"></a>

$$
P(T) = P(T_{L}) + P(T_{R}) + n - 1,\allowbreak
$$

<a id="b3"></a>

因为 T 的 n 个结点中，除根以外的每个结点不是在 T<sub>L</sub> 中，就是在 T<sub>R</sub> 中。

<a id="b4"></a>

c. 若 T 是一棵随机构建的二叉搜索树，由于根是第一个插入的元素，树中 n 个元素成为根的概率相同。因此，子树 T<sub>L</sub> 的结点数等可能地取集合 {0, 1, …, n − 1} 中的任意整数。根据 P(n) 的定义，即随机构建的二叉搜索树的平均总路径长度，结合 (b) 问可得递归式

<a id="b5"></a>

$$
P(n)=\frac1n\sum_{i=0}^{n-1}(P(i)+P(n-i-1)+n-1).
$$

<a id="b6"></a>

d. 由于 P(0) = 0，且对于 k = 1, 2, …, n − 1，和式中的每一项 P(k) 都以 P(i) 和 P(n − i − 1) 的形式各出现一次，因此可将 (c) 问的等式改写为

<a id="b7"></a>

$$
P(n)=\frac2n\sum_{k=1}^{n-1}P(k)+\Theta(n).
$$

<a id="b8"></a>

e. 注意，在[思考题 7-3](clrs-7-problems.md#b21) 的 (c) 问的递归式（7.3）中，用 P(⋅) 替换 E\[T(⋅)\]，用 k 替换 q，得到的递归式就与[思考题 12-3](clrs-12-problems.md#b15) 的 (d) 问中的相同。我们可以用[思考题 7-3](clrs-7-problems.md#b21) 中的方法来求解。

<a id="b9"></a>

首先解答[思考题 7-3](clrs-7-problems.md#b21) 的 (d) 问，即证明

<a id="b10"></a>

$$
\sum_{k=2}^{n-1}k\lg k\le\frac12 n^2\lg n-\frac18 n^2.
$$

<a id="b11"></a>

按照[思考题 7-3](clrs-7-problems.md#b21)(d) 的提示，将和式分为两部分：

<a id="b12"></a>

$$
\sum^{n-1}_{k=1}k\lg k=\sum^{\left\lceil \frac{n}{2}\right\rceil-1}_{k=1}k\lg k+\sum^{n-1}_{k=\left\lceil \frac{n}{2}\right\rceil}k\lg k.
$$

<a id="b13"></a>

右边第一个和式中的 lg k 小于 lg(n/2) = lg n − 1，第二个和式中的 lg k 小于 lg n。因此，

<a id="b14"></a>

$$
\begin{aligned}\sum_{k=2}^{n-1}k\lg k&<(\lg n-1)\sum_{k=1}^{\left\lceil \frac{n}{2}\right\rceil-1}k+\lg n\sum_{k=\left\lceil \frac{n}{2}\right\rceil}^{n-1}k\\ &=\lg n\sum_{k=1}^{n-1}k-\sum_{k=1}^{\left\lceil \frac{n}{2}\right\rceil-1}k\\ &\le\frac12n(n-1)\lg n-\frac12\left(\frac n2-1\right)\frac n2\\ &\le\frac12n^2\lg n-\frac18n^2\end{aligned}
$$

<a id="b15"></a>

条件是 n ≥ 2。

<a id="b16"></a>

现在证明递归式

<a id="b17"></a>

$$
P(n)=\frac2n\sum_{k=1}^{n-1}P(k)+\Theta(n)
$$

<a id="b18"></a>

的解为 P(n) = O(n lg n)。我们采用代入法。归纳假设对于某些待定的正常数 a 和 b，有 P(n) ≤ an lg n + b。可以选取足够大的 a 和 b，使得 an lg n + b ≥ P(1)。于是，当 n &gt; 1 时，代入得

<a id="b19"></a>

$$
\begin{aligned}P(n)&=\frac2n\sum_{k=1}^{n-1}P(k)+\Theta(n)\\ &\le\frac2n\sum_{k=1}^{n-1}(ak\lg k+b)+\Theta(n)\\ &=\frac{2a}n\sum_{k=1}^{n-1}k\lg k+\frac{2b}n(n-1)+\Theta(n)\end{aligned}
$$

<a id="b20"></a>

$$
\begin{aligned}&\le\frac{2a}n\left(\frac12n^2\lg n-\frac18 n^2\right)+\frac{2b}n(n-1)+\Theta(n)\\ &<an\lg n-\frac a4 n+2b+\Theta(n)\\ &=an\lg n+b+\left(\Theta(n)+b-\frac a4 n\right)\\ &\le an\lg n+b,\end{aligned}
$$

<a id="b21"></a>

这是因为可以选取足够大的 a，使 an/4 占优于 Θ(n) + b。因此，

<a id="b22"></a>

$$
P(n) = O(n \lg  n) .
$$

<a id="b23"></a>

f. 我们将向二叉搜索树的子树中插入元素与快速排序中对子数组进行排序作类比。注意，一旦选定元素 x 作为子树 T 的根，所有在 x 之后插入 T 的元素都要与 x 比较。同样，一旦选定元素 y 作为子数组 S 的主元，S 中所有其他元素都要与 y 比较。因此，要让快速排序所做的比较与插入二叉搜索树时所做的比较相同，只需按元素插入树中的顺序依次选取主元。
