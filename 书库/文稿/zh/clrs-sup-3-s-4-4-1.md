# 练习 4.4-1 解答

原版第 40–43 页 · [English](../en/clrs-sup-3-s-4-4-1.md) · [目录](../目录.md)

<a id="b0"></a>

#### <strong><em>a.</em></strong>

$$
T(n)=T\!\left(\frac{n}{2}\right)+n^3
$$

<a id="b1"></a>

$$
\begin{gathered}\begin{array}{cccc}\uparrow& n^3&\longrightarrow&n^3\\&\big\vert&&\\\lg n+1&\left(\dfrac n2\right)^3&\longrightarrow&\dfrac{n^3}{8}\\&\big\vert&&\\\downarrow&\left(\dfrac n4\right)^3&\longrightarrow&\dfrac{n^3}{64}\\&\vdots&&\vdots\end{array}\\[4pt]\text{总计}\quad n^3\sum_{k=0}^{\lg n}\frac{1}{8^k}<n^3\sum_{k=0}^{\infty}\frac{1}{8^k}=O(n^3)\end{gathered}
$$

<a id="b2"></a>

递归树的每层都只有一个结点，在深度 k 处贡献的代价为 (n/2<sup>k</sup>)<sup>3</sup> = n<sup>3</sup>/8<sup>k</sup>。总代价为

<a id="b3"></a>

$$
\begin{aligned}\sum_{k=0}^{\lg n}\frac{n^3}{8^k}&<n^3\sum_{k=0}^{\infty}\left(\frac{1}{8}\right)^k\\&=n^3\cdot\frac{1}{1-\frac{1}{8}}\\&=\left(\frac{8}{7}\right)n^3\\&=O(n^3).\end{aligned}
$$

<a id="b4"></a>

现在用代入法证明 T(n) = O(n<sup>3</sup>)。需要证明存在某个常数 c 使得 T(n) ≤ cn<sup>3</sup>。有

<a id="b5"></a>

$$
\begin{aligned}T(n)&=T\left(\frac{n}{2}\right)+n^3\\&\le c\left(\frac{n}{2}\right)^3+n^3\\&=\frac{cn^3}{8}+n^3\\&=n^3\left(\frac{c}{8}+1\right),\end{aligned}
$$

<a id="b6"></a>

若 c ≥ 8/7，则上式小于或等于 cn<sup>3</sup>。

<a id="b7"></a>

<strong><em>b.</em></strong>

$$
T(n)=4T\!\left(\frac{n}{3}\right)+n.
$$

<a id="b8"></a>

![Diagram from Solution to Exercise 4.4-1](../../assets/supfig/c139.svg)

<a id="b9"></a>

在递归树中每向下一层，结点数就变为原来的 4 倍，每个子问题的规模则除以 3。因此，在叶结点以上深度为 k 的每一层，有 4<sup>k</sup> 个结点，每个结点的代价为 n/3<sup>k</sup>，所以深度 k 处的总代价为 (4/3)<sup>k</sup>n。经过 log<sub>3</sub> n 层，子问题的规模缩小到 1，因此叶结点上方有 log<sub>3</sub> n − 1 层。叶结点有 $4^{\log_{3}n}=n^{\log_{3}4}$ 个，每个代价为 Θ(1)。于是总代价为

<a id="b10"></a>

$$
\begin{aligned}\sum_{k=0}^{\log_3 n-1}\left(\frac43\right)^k n+\Theta(n^{\log_3 4})&=n\cdot\frac{\left(\frac{4}{3}\right)^{\log_3 n}-1}{\left(\frac{4}{3}\right)-1}+\Theta(n^{\log_3 4})\\&<3n\left(\frac{4}{3}\right)^{\log_3 n}+\Theta(n^{\log_3 4})\\&=3n(4^{\log_3 n})\left(\frac{1}{3}\right)^{\log_3 n}+\Theta(n^{\log_3 4})\\&=3n(n^{\log_3 4})(3^{-\log_3 n})+\Theta(n^{\log_3 4})\\&=3n^{\log_3 4+1}n^{-\log_3 3}+\Theta(n^{\log_3 4})\\&=3n^{\log_3 4+1}n^{-1}+\Theta(n^{\log_3 4})\\&=3n^{\log_3 4}+\Theta(n^{\log_3 4})\\&=\Theta(n^{\log_3 4}).\end{aligned}
$$

<a id="b11"></a>

现在用代入法证明 $T(n)=O(n^{\log_{3}4})$。我们猜测 $T(n)\le n^{\log_{3}4}-cn$，其中 c &gt; 0 是待选取的常数。有

<a id="b12"></a>

$$
\begin{aligned}T(n)&=4T\left(\frac{n}{3}\right)+n\\&\le4\left(\left(\frac{n}{3}\right)^{\log_3 4}-\frac{cn}{3}\right)+n\\&=4n^{\log_3 4}\left(\frac{1}{3}\right)^{\log_3 4}-\left(\frac{4}{3}\right)cn+n\\&=4n^{\log_3 4}(3^{-\log_3 4})-\left(\frac{4}{3}\right)cn+n\\&=4n^{\log_3 4}(4^{-\log_3 3})-\left(\frac{4}{3}\right)cn+n\\&=4n^{\log_3 4}(4^{-1})-\left(\frac{4}{3}\right)cn+n\\&\le n^{\log_3 4}-cn\end{aligned}
$$

<a id="b13"></a>

条件是 −(4/3)cn + n ≤ −cn，或等价地，c ≥ 3。故 $T(n)=O(n^{\log_{3}4})$。

<a id="b14"></a>

<strong><em>c.</em></strong>

$$
T(n)=4T\!\left(\frac{n}{2}\right)+n.
$$

> 校注　配套资料这一行把 4T 印成了 4。这里按主书习题 4.4-1(c) 及本问下方的代入证明补回 T。

<a id="b15"></a>

![Diagram from Solution to Exercise 4.4-1](../../assets/supfig/c140.svg)

<a id="b16"></a>

在递归树中每向下一层，结点数就变为原来的 4 倍，每个子问题的规模则除以 2。因此，在叶结点以上深度为 k 的每一层，有 4<sup>k</sup> 个结点，每个结点的代价为 n/2<sup>k</sup>，所以深度 k 处的总代价为 (4/2)<sup>k</sup>n = 2<sup>k</sup>n。经过 lg n 层，子问题的规模缩小到 1，因此叶结点上方有 lg n − 1 层。叶结点有 4<sup>lg n</sup> = n<sup>2</sup> 个，每个代价为 Θ(1)。于是总代价为

<a id="b17"></a>

$$
\begin{aligned}\sum_{k=0}^{\lg n-1}2^kn+\Theta(n^2)&=n\cdot\frac{2^{\lg n}-1}{2-1}+\Theta(n^2)\\&<n^2+\Theta(n^2)\\&=\Theta(n^2).\end{aligned}
$$

> 校注　底本在等比求和时把 2 的指数排成了 lg n − 1。从 k = 0 到 lg n − 1 共有 lg n 项，这里按项数将分子改为 2^(lg n) − 1，即 n − 1。

<a id="b18"></a>

现在用代入法证明 T(n) = O(n<sup>2</sup>)。我们猜测 T(n) ≤ n<sup>2</sup> − cn，其中 c &gt; 0 是待选取的常数。有

<a id="b19"></a>

$$
\begin{aligned}T(n)&=4T\left(\frac{n}{2}\right)+n\\&\le 4\left(\left(\frac{n}{2}\right)^2-\frac{cn}{2}\right)+n\\&=n^2-2cn+n\\&\le n^2-cn\end{aligned}
$$

<a id="b20"></a>

条件是 −2cn + n ≤ −cn，或等价地，c ≥ 1。故 T(n) = O(n<sup>2</sup>)。

> 校注　底本左端的 2cn 前漏印了负号。此处已按上一行补为 −2cn + n ≤ −cn，才与 c ≥ 1 等价。

<a id="b21"></a>

#### <strong><em>d.</em></strong>

$$
T(n)=3T(n-1)+1
$$

<a id="b22"></a>

![Diagram from Solution to Exercise 4.4-1](../../assets/supfig/c141.svg)

<a id="b23"></a>

递归树是满树，深度 i 处贡献的代价为 3<sup>i</sup>。总代价为 $\sum^{n-1}_{i=0}3^{i}=(3^{n}-1)/(3-1)=O(3^{n})$。

<a id="b24"></a>

现在用代入法证明 T(n) = O(3<sup>n</sup>)。我们猜测 T(n) = 3<sup>n</sup> − c，其中 c &gt; 0 是待选取的常数。有

<a id="b25"></a>

$$
\begin{aligned}T(n)&=3T(n-1)+1\\&\le 3(3^{n-1}-c)+1\\&=3^n-3c+1\\&\le 3^n-c\end{aligned}
$$

<a id="b26"></a>

条件是 −3c + 1 ≤ −c，或等价地，c ≥ 1/2。故 T(n) = O(3<sup>n</sup>)。
