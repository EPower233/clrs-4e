# 思考题 4-4 解答

原版第 95–99 页 · [English](../en/clrs-sup-2-s-4-4.md) · [目录](../目录.md)

<a id="b0"></a>

a. T(n) = 5T(n/3) + n lg n。有 f(n) = n lg n 且 $n^{\log_{b}a}=n^{\log_{3}5}\approx$ n<sup>1.465</sup>。由于对任意 0 &lt; ϵ ≤ 0.46 都有 $n\lg n=O(n^{\log_{3}4-\epsilon})$，根据主定理的情况 1，得到 $T(n)=\Theta(n^{\log_{3}5})$。

<a id="b1"></a>

b. T(n) = 3T(n/3) + n/ lg n。若画出递归树，则树中深度为 i 处有 3<sup>i</sup> 个结点。深度为 i 的每个结点产生的代价为 n/(3<sup>i</sup> lg(n/3<sup>i</sup>))，因此深度为 i 处的总代价为 n/ lg(n/3<sup>i</sup>)。由式 (3.19)，有

<a id="b2"></a>

$$
\lg\left(\frac{n}{3^i}\right)=\frac{\log_3\left(\frac{n}{3^i}\right)}{\log_32}=\frac{\log_3 n-i}{\log_32}.
$$

<a id="b3"></a>

叶结点有 $3^{\log_{3}n}=n$ 个，每个叶结点的代价为 Θ(1)，因此所有叶结点的总代价为 Θ(n)。于是，递归树的总代价为

<a id="b4"></a>

$$
\begin{aligned}\Theta(n)+\sum_{i=0}^{\log_3 n-1}\frac{n}{\lg\left(\frac{n}{3^i}\right)}&=\Theta(n)+n\log_3 2\sum_{i=0}^{\log_3 n-1}\frac{1}{\log_3 n-i}\\&=\Theta(n)+n\log_3 2\sum_{j=1}^{\log_3 n}\frac1j\\&=\Theta(n)+n\log_3 2\cdot H_{\log_3 n}\end{aligned}
$$

> 校注　第一行深度 i 的代价应为 n/lg(n/3ⁱ)。令 h = log₃ n，换元 j = h − i 后，1/j 应从 j = 1 加到 h，得到 Hₕ。原式从 0 起算会出现零分母。本页已据此改排。

<a id="b5"></a>

$$
= \Theta (n) + n \log _{3} 2 \cdot  \Theta (\ln  \log _{3} n)
$$

<a id="b6"></a>

$$
= \Theta (n \lg  \lg  n).
$$

<a id="b7"></a>

c. $T(n)=8T(n/2)+n^3\sqrt{n}$。有 $f(n)=n^3\sqrt{n}=n^{7/2}$ 且 $n^{\log_{b}a}=$ $n^{\log_{2}8}=n^{3}$。由于取 ϵ = 1/2 时有 n<sup>7/2</sup> = Ω(n<sup>3+ϵ</sup>)，我们考察主定理情况 3 中的正则条件。取 $1/\sqrt{2}\le c<1$ 时有 $af(n/b)=8(n/2)^3\sqrt{n/2}=$ $n^{7/2}/\sqrt{2}\le cn^{7/2}$。因此情况 3 适用，得到 T(n) =

<a id="b8"></a>

$$
\Theta(n^3\sqrt{n}).
$$

<a id="b9"></a>

d. T(n) = 2T(n/2 − 2) + n/2。自变量减去 2 应该影响不大，因此这个递归式看起来很像 T(n) = 2T(n/2) + Θ(n)，后者属于主定理中 k = 0 的情况 2。因此，我们猜测 T(n) = Θ(n lg n)。下面分别证明上界和下界。

<a id="b10"></a>

上界很容易证明。假设 T(n) 单调递增，因此 T(n) = 2T(n/2 − 2) + n/2 ≤ 2T(n/2) + n/2。可以用主定理中 k = 0 的情况 2 来求上界，得到 T(n) = O(n lg n)。

<a id="b11"></a>

对于下界，采用代入法证明，所依据的是当 n ≥ 8 时成立的不等式 n/2 − 2 ≥ n/4。假设对于某个待选的正常数 c，有 T(n) ≥ cn lg n。于是有

<a id="b12"></a>

$$
\begin{aligned}T(n)&=2T\left(\frac{n}{2}-2\right)+\frac{n}{2}\\&\ge2c\left(\frac{n}{2}-2\right)\lg\left(\frac{n}{2}-2\right)+\frac{n}{2}\\&=cn\lg\left(\frac{n}{2}-2\right)-4c\lg\left(\frac{n}{2}-2\right)+\frac{n}{2}\\&\ge cn\lg\left(\frac{n}{4}\right)-4c\lg\left(\frac{n}{2}\right)+\frac{n}{2}\qquad\text{当 }n\ge8\text{ 时}\\&=cn\lg n-2cn-4c\lg n+4c+\frac{n}{2}\\&\ge cn\lg n\end{aligned}
$$

<a id="b13"></a>

只要 −2cn − 6c lg n + 4c + n/2 ≥ 0 即可，这等价于 c ≤ n/(4n + 8 lg n − 4)。选取 c ≤ 1/10 即可满足这个不等式。

<a id="b14"></a>

e. T(n) = 2T(n/2) + n/ lg n。这一小题与 (b) 类似，实际上还略为简单一些。如果画出递归树，则深度为 i 处有 2<sup>i</sup> 个结点。深度为 i 的每个结点产生的代价为 n/(2<sup>i</sup> lg(n/2<sup>i</sup>))，因此深度为 i 处的总代价为 n/ lg(n/2<sup>i</sup>)。叶结点有 2<sup>lg n</sup> = n 个，每个的代价为 Θ(1)，因此所有叶结点的总代价为 Θ(n)。于是，递归树的总代价为

<a id="b15"></a>

$$
\begin{aligned}\Theta(n)+\sum_{i=0}^{\lg n-1}\frac{n}{\lg\left(\frac{n}{2^i}\right)}&=\Theta(n)+n\sum_{i=0}^{\lg n-1}\frac{1}{\lg n-i}\\&=\Theta(n)+n\sum_{j=1}^{\lg n}\frac1j\\&=\Theta(n)+n\cdot H_{\lg n}\end{aligned}
$$

> 校注　令 h = lg n，分母 h − i 依次从 h 降到 1。第二行应将 1/j 从 j = 1 加到 h，得到 Hₕ，求和中没有 1/0。本页已据此改排。

<a id="b16"></a>

$$
= \Theta (n) + n \cdot  \Theta (\ln  \lg  n)
$$

<a id="b17"></a>

$$
= \Theta (n \lg  \lg  n).
$$

<a id="b18"></a>

我们已经仔细计算了递归树中的代价，可以根据这一分析猜测 T(n) = Θ(n lg lg n)。直接用代入法证明会相当复杂。这里我们改用代入法证明 T(n) ≤ n(1 + H<sub>⌊lg n⌋</sub>) 和 T(n) ≥ n ⋅ H<sub>⌈lg n⌉</sub>，其中 H<sub>k</sub> 是第 k 个调和数，即 H<sub>k</sub> = 1/1 + 1/2 + 1/3 + ⋯ + 1/k。另定义 H<sub>0</sub> = 0。由于 H<sub>k</sub> = Θ(lg k)，有 H<sub>⌊lg n⌋</sub> = Θ(lg ⌊lg n⌋) = Θ(lg lg n) 且 H<sub>⌈lg n⌉</sub> = Θ(lg ⌈lg n⌉) = Θ(lg lg n)。这样就能得到 T(n) = Θ(n lg lg n)。

<a id="b19"></a>

证明的基本情形为 n = 1，并取 T(1) = 1。此时 lg n = 0，因此 lg n = ⌊lg n⌋ = ⌈lg n⌉。由于 H<sub>0</sub> = 0，有 T(1) = 1 ≤ 1(1 + H<sub>0</sub>)

<a id="b20"></a>

并且 T(1) = 1 ≥ 0 = 1 ⋅ H<sub>0</sub>。

<a id="b21"></a>

对于上界 T(n) ≤ n(1 + H<sub>⌊lg n⌋</sub>)，有

<a id="b22"></a>

$$
\begin{aligned}T(n)&=2T\left(\frac{n}{2}\right)+\frac{n}{\lg n}\\&\le2\left(\left(\frac{n}{2}\right)\left(1+H_{\left\lfloor\lg\left(\frac{n}{2}\right)\right\rfloor}\right)\right)+\frac{n}{\lg n}\\&=n(1+H_{\lfloor\lg n-1\rfloor})+\frac{n}{\lg n}\\&=n\left(1+H_{\lfloor\lg n\rfloor-1}+\frac{1}{\lg n}\right)\\&\le n\left(1+H_{\lfloor\lg n\rfloor-1}+\frac{1}{\lfloor\lg n\rfloor}\right)\\&=n(1+H_{\lfloor\lg n\rfloor}),\end{aligned}
$$

<a id="b23"></a>

其中最后一行由恒等式 H<sub>k</sub> = H<sub>k −1</sub> + 1/k 得出。

<a id="b24"></a>

上界 T(n) ≥ n ⋅ H<sub>⌈lg n⌉</sub> 的证明类似。

<a id="b25"></a>

$$
\begin{aligned}T(n)&=2T\left(\frac{n}{2}\right)+\frac{n}{\lg n}\\&\ge2\left(\left(\frac{n}{2}\right)\cdot H_{\left\lceil\lg\left(\frac{n}{2}\right)\right\rceil}\right)+\frac{n}{\lg n}\\&=n\cdot H_{\lceil\lg n-1\rceil}+\frac{n}{\lg n}\\&=n\cdot\left(H_{\lceil\lg n\rceil-1}+\frac{1}{\lg n}\right)\\&\ge n\cdot\left(H_{\lceil\lg n\rceil-1}+\frac{1}{\lceil\lg n\rceil}\right)\\&=n\cdot H_{\lceil\lg n\rceil}.\end{aligned}
$$

<a id="b26"></a>

因此，T(n) = Θ(n lg lg n)。

<a id="b27"></a>

f. T(n) = T(n/2) + T(n/4) + T(n/8) + n。根据下图所示的递归树，猜测 T(n) = Θ(n)。

<a id="b28"></a>

![Diagram from Solution to Problem 4-4](../../assets/supfig/c144.svg)

<a id="b29"></a>

用代入法证明 T(n) = O(n)。归纳假设为对某个常数 c &gt; 0 有 T(n) ≤ cn。于是有

<a id="b30"></a>

$$
\begin{aligned}T(n)&=T\left(\frac{n}{2}\right)+T\left(\frac{n}{4}\right)+T\left(\frac{n}{8}\right)+n\\&\le \frac{cn}{2}+\frac{cn}{4}+\frac{cn}{8}+n\\&=\frac{7cn}{8}+n\\&=\left(1+\frac{7c}{8}\right)n\\&\le cn\qquad\text{若 }c\ge8.\end{aligned}
$$

<a id="b31"></a>

因此，T(n) = O(n)。

<a id="b32"></a>

很容易证明 T(n) = Ω(n)。

<a id="b33"></a>

$$
T(n) = T\left(\frac{n}{2}\right) + T\left(\frac{n}{4}\right) + T\left(\frac{n}{8}\right) + n \ge n.
$$

<a id="b34"></a>

由于 T(n) = O(n) 且 T(n) = Ω(n)，故有 T(n) = Θ(n)。

<a id="b35"></a>

事实上，T(n) = 8n 是一个精确解，用代入法即可验证。

<a id="b36"></a>

$$
\begin{aligned}T(n)&=T\left(\frac{n}{2}\right)+T\left(\frac{n}{4}\right)+T\left(\frac{n}{8}\right)+n\\&=4n+2n+n+n\\&=8n.\end{aligned}
$$

<a id="b37"></a>

g. T(n) = T(n − 1) + 1/n。这个递归式对应于调和级数，因此 T(n) = H<sub>n</sub>，其中 H<sub>n</sub> = 1/1 + 1/2 + 1/3 + ⋯ + 1/n。对于基本情形，有 T(1) = 1 = H<sub>1</sub>。对于归纳步骤，假设 T(n − 1) = H<sub>n−1</sub>，则有

<a id="b38"></a>

$$
\begin{aligned}T(n)&=T(n-1)+\frac{1}{n}\\&=H_{n-1}+\frac{1}{n}\\&=H_{n}.\end{aligned}
$$

<a id="b39"></a>

由式 (A.9) 可知 H<sub>n</sub> = Θ(lg n)，因此 T(n) = Θ(lg n)。

<a id="b40"></a>

h. T(n) = T(n − 1) + lg n。我们猜测 T(n) = Θ(n lg n)。注意，若以 n = 1 为基本情形，就有 $T(n)=\sum^{n}_{i=1}\lg i$。我们分别从上方和下方估计这个求和式，得到上界 O(n lg n) 和下界 Ω(n lg n)。

<a id="b41"></a>

对于上界，有

<a id="b42"></a>

$$
\begin{aligned}T(n)&=\sum_{i=1}^n\lg i\\&\le\sum_{i=1}^n\lg n\\&=n\lg n.\end{aligned}
$$

<a id="b43"></a>

为求下界，我们只取求和式中下标较大的那一半项。

<a id="b44"></a>

$$
\begin{aligned}T(n)&=\sum_{i=1}^n\lg i\\&\ge\sum_{i=\left\lceil \frac{n}{2}\right\rceil}^n\lg i\\&\ge\left\lfloor \frac{n}{2}\right\rfloor\lg\left\lceil \frac{n}{2}\right\rceil\\&\ge\left(\frac{n}{2}-1\right)\lg\left(\frac{n}{2}\right)\\&=\left(\frac{n}{2}-1\right)\lg n-\left(\frac{n}{2}-1\right)\\&=\Omega(n\lg n).\end{aligned}
$$

<a id="b45"></a>

由于 T(n) = O(n lg n) 且 T(n) = Ω(n lg n)，可以断定 T(n) =

<a id="b46"></a>

$$
\Theta (n \lg  n) .
$$

<a id="b47"></a>

i. T(n) = T(n − 2) + 1/ lg n。解为 T(n) = Θ(n/ lg n)。要看出其原因，可以将和式展开。

<a id="b48"></a>

$$
\begin{aligned}T(n)&=T(n-2)+\frac1{\lg n}\\&=T(n-4)+\frac1{\lg(n-2)}+\frac1{\lg n}\\&=T(n-6)+\frac1{\lg(n-4)}+\frac1{\lg(n-2)}+\frac1{\lg n}\end{aligned}
$$

<a id="b49"></a>

$$
\vdots
$$

<a id="b50"></a>

$$
=T(2)+\frac1{\lg4}+\cdots+\frac1{\lg(n-4)}+\frac1{\lg(n-2)}+\frac1{\lg n}
$$

<a id="b51"></a>

$$
=\frac1{\lg2}+\frac1{\lg4}+\cdots+\frac1{\lg(n-4)}+\frac1{\lg(n-2)}+\frac1{\lg n},
$$

<a id="b52"></a>

其中最后一行的求和式有 n/2 项。

<a id="b53"></a>

下界 Ω(n/ lg n) 显而易见。最小项为 1/ lg n，共有 n/2 项。因此和至少为 n/(2 lg n) = Ω(n/ lg n)。

<a id="b54"></a>

为求上界，将求和式分为前 $\sqrt{n}/2$ 项和后 $(n-\sqrt{n})/2$ 项。在前 $\sqrt{n}/2$ 项中，最大项是第一项 1/ lg 2 = 1，因此前 $\sqrt{n}/2$ 项之和至多为 $\sqrt{n}/2$。后 $(n-\sqrt{n})/2$ 项中的每一项都至多为 $1/\lg\sqrt{n}=2/\lg n$，因此后 $(n-\sqrt{n})/2$ 项之和至多为

<a id="b55"></a>

$$
\frac{n-\sqrt{n}}2\cdot\frac{2}{\lg n}=\frac{n-\sqrt{n}}{\lg n}.
$$

<a id="b56"></a>

所以全部 n/2 项之和至多为

<a id="b57"></a>

$$
\frac{\sqrt{n}}2+\frac{n-\sqrt{n}}{\lg n}.
$$

<a id="b58"></a>

当 n ≥ 4 时，$(n-\sqrt{n})/\lg n$ 项占主导地位，和为 O(n/ lg n)。

<a id="b59"></a>

j. $T(n)=\sqrt{n}T(\sqrt{n})+n$。画出递归树可以看到，深度为 0 处有一个结点，代价为 n。深度为 1 处有 n<sup>1/2</sup> 个结点，每个结点的代价为 n<sup>1/2</sup>，因此深度为 1 处的总代价为 n。深度为 2 处有 n<sup>1/2</sup> ⋅ n<sup>1/4</sup> = n<sup>3/4</sup> 个结点，每个结点的代价为 n<sup>1/4</sup>，因此深度为 2 处的总代价为 n。深度为 3 处有 n<sup>3/4</sup> ⋅ n<sup>1/8</sup> = n<sup>7/8</sup> 个结点，每个结点的代价为 n<sup>1/8</sup>，因此深度为 3 处的总代价为 n。

<a id="b60"></a>

以此类推。一般地，深度为 i 处有 $n^{1-1/2^{i}}$ 个结点，每个结点的代价为

<a id="b61"></a>

$n^{1/2^{i}}$，所以每层的总代价为 n。由于深度每增加一层，子问题规模就缩小为原来的平方根，因此递归树有 lg lg n 层。于是我们猜测 T(n) = Θ(n lg lg n)。事实上，这个递归式有精确解 T(n) = n lg lg n，下面用代入法证明。

<a id="b62"></a>

$$
T(n)=\sqrt{n}T(\sqrt{n})+n
$$

<a id="b63"></a>

$$
=\sqrt{n}(\sqrt{n}\lg\lg\sqrt{n})+n
$$

<a id="b64"></a>

$$
= n \lg \lg n^{\frac{1}{2}} + n
$$

<a id="b65"></a>

$$
= n \lg \left(\left(\frac{1}{2}\right) \lg n\right) + n
$$

<a id="b66"></a>

$$
= n\left(\lg \left(\frac{1}{2}\right) + \lg \lg n\right) + n
$$

<a id="b67"></a>

$$
= -n + n \lg  \lg  n + n
$$

<a id="b68"></a>

$$
= n \lg  \lg  n.
$$
