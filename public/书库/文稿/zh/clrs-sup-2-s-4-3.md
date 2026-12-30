# 思考题 4-3 解答

原版第 93–95 页 · [English](../en/clrs-sup-2-s-4-3.md) · [目录](../目录.md)

[原题](clrs-4-problems.md#b20)

<a id="b0"></a>

a. 由于 m = lg n，故也有 n = 2<sup>m</sup>。递归式变为 T(2<sup>m</sup>) = 2T(2<sup>m/2</sup>) + Θ(m)。写成关于 S(m) 的递归式，得到

<a id="b1"></a>

$$
S(m)=2S\!\left(\frac{m}{2}\right)+\Theta(m).
$$

<a id="b2"></a>

b. 关于 S(m) 的递归式属于主定理的情况 2，其中 a = b = 2 且 k = 1，因此解为 S(m) = Θ(m lg m)。

<a id="b3"></a>

c. 代回关于 T(n) 的递归式，得到 T(n) = T(2<sup>m</sup>) = S(m) = Θ(m lg m) = Θ(lg n lg lg n)。

<a id="b4"></a>

d. 递归树如下图所示。

<a id="b5"></a>

![递归树的逐层代价及总和](../../assets/supfig/c143-zh.svg)

<a id="b6"></a>

常数 c 表示 Θ(lg n) 项中的常数。根结点的代价为 c lg n。根的每个孩子所对应的子问题规模为 $\sqrt{n}=n^{1/2}$，代价为 c lg n<sup>1/2</sup> = (c lg n)/2，两个孩子的总代价为 c lg n。再下一层的子问题规模为 n<sup>1/4</sup>，每个子问题的代价为 (c lg n)/4。这样的子问题有 4 个，所以这一层的总代价也为 c lg n。在叶结点以上的各层中，每层的代价都是 c lg n。

<a id="b7"></a>

需要下降多少层，子问题规模才会减小到 1？永远不会，因为若 n &gt; 1，反复开平方永远也达不到 1。不过，可以把子问题规模为 2 的情形作为基本情形。要下降多少层才能达到规模为 2 的子问题呢？考虑表示子问题规模所需的位数。每下降一层，所需位数就减半，直到只用 1 位表示规模为 2 的子问题。也就是说，层数等于原问题所需位数的以 2 为底的对数。由于原问题需要 lg n 位来表示 n，因此层数为 lg lg n。于是叶结点以上各层的总代价为 c lg n lg lg n。

<a id="b8"></a>

有多少个叶结点？每下降一层，叶结点数就翻一番，共有 lg lg n 层，因此叶结点总数为 2<sup>lg lg n</sup> = lg n。每个叶结点的代价为 Θ(1)，所以叶结点的总代价为 Θ(lg n)。

<a id="b9"></a>

将各层的代价相加，得到总代价 c lg n lg lg n + Θ(lg n) = Θ(lg n lg lg n)。

<a id="b10"></a>

$$
\boldsymbol{e.}\quad T(n)=2T(\sqrt{n})+\Theta(1).
$$

<a id="b11"></a>

同样，令 m = lg n，从而 n = 2<sup>m</sup>。此时递归式为 T(2<sup>m</sup>) = T(2<sup>m/2</sup>) + Θ(1)。写成关于 S(m) 的递归式，得到 S(m) = 2S(m/2) + Θ(1)。这个递归式属于主定理的情况 2，其中 a = 2 且 b = 2，因此解为 S(m) = Θ(m)。代回关于 T(n) 的递归式，得到 T(n) = Θ(lg n)。

<a id="b12"></a>

$$
\boldsymbol{f.}\quad T(n)=3T(\sqrt [3]{n})+\Theta(n).
$$

<a id="b13"></a>

这次令 m = log<sub>3</sub> n，从而 n = 3<sup>m</sup>。递归式为 T(3<sup>m</sup>) = 3T(3<sup>m/3</sup>) + Θ(3<sup>m</sup>)。写成关于 S(m) 的递归式，得到 S(m) = 3S(m/3) + Θ(3<sup>m</sup>)。若画出该递归式的递归树，它将有 log<sub>3</sub> m 层，各层代价之和为 3<sup>m</sup> + 3 ⋅ 3<sup>m/3</sup> + 3<sup>2</sup> ⋅ 3<sup>m/9</sup> + ⋯（暂时忽略 Θ(3<sup>m</sup>) 项中的常数）。该求和式中占主导地位的是 3<sup>m</sup> 项，因此 S(m) = Θ(3<sup>m</sup>)。代回关于 T(n) 的递归式，得到 T(n) = Θ(n)。
