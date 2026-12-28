# ★ C.5 二项分布的尾部

原版第 1543–1552 页 · [English](../en/clrs-c-5.md) · [目录](../目录.md)

参校 · 中文第 3 版 · C.5 二项分布的尾部 · 第 719 页

<a id="b0"></a>

在每次成功概率均为 <em>p</em> 的 <em>n</em> 次伯努利试验中，人们往往更关心至少或至多成功 <em>k</em> 次的概率，而非恰好成功 <em>k</em> 次的概率。本节研究二项分布的尾部，即分布 <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>) 中远离均值 <em>np</em> 的两个区域。我们将证明尾部（所有项之和）的几个重要的界。

<a id="b1"></a>

先给出分布 <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>) 右尾的一个界。要确定左尾的界，只需交换成功与失败的角色。

<a id="b2"></a>

> 定理 C.2

<a id="b3"></a>

考虑由 <em>n</em> 次伯努利试验组成的序列，每次成功的概率为 <em>p</em>。令随机变量 <em>X</em> 表示成功的总次数。那么当 0 ≤ <em>k</em> ≤ <em>n</em> 时，至少成功 <em>k</em> 次的概率为

<a id="b4"></a>

$$
\begin{aligned}\Pr\{X\ge k\}&=\sum_{i=k}^n b(i;n,p)\\&\le\binom nk p^k.\end{aligned}
$$

<a id="b5"></a>

证明　对 <em>S</em> ⊆ {1, 2, … , <em>n</em>}，令 <em>A</em><sub><em>S</em></sub> 表示对每个 <em>i</em> ∈ <em>S</em> 第 <em>i</em> 次试验都成功这一事件。由于 Pr {<em>A</em><sub><em>S</em></sub>} = <em>p</em><sup><em>k</em></sup>，其中 |<em>S</em>| = <em>k</em>，故有

<a id="b6"></a>

$$
\begin{aligned}\Pr\{X\ge k\}&=\Pr\{\text{存在 } S\subseteq\{1,2,\ldots,n\}:|S|=k\text{ 且 }A_S\}\\&=\Pr\left\{\bigcup_{S\subseteq\{1,2,\ldots,n\}:|S|=k}A_S\right\}\\&\le\sum_{S\subseteq\{1,2,\ldots,n\}:|S|=k}\Pr\{A_S\}\qquad\text{(由第 1190 页不等式（C.21）)}\\&=\binom nk p^k.\end{aligned}
$$

▪

<a id="b7"></a>

下面的推论针对二项分布的左尾重新表述了该定理。一般来说，如何将针对一个尾部的证明改用于另一个尾部，我们将留给读者完成。

<a id="b8"></a>

> 推论 C.3

<a id="b9"></a>

考虑由 <em>n</em> 次伯努利试验组成的序列，每次成功的概率为 <em>p</em>。若随机变量 <em>X</em> 表示成功的总次数，则当 0 ≤ <em>k</em> ≤ <em>n</em> 时，至多成功 <em>k</em> 次的概率为

<a id="b10"></a>

$$
\begin{aligned}\Pr\{X\le k\}&=\sum_{i=0}^k b(i;n,p)\\&\le\binom n{n-k}(1-p)^{n-k}\\&=\binom nk(1-p)^{n-k}.\end{aligned}
$$

▪

<a id="b11"></a>

下一个界涉及二项分布的左尾。相应的推论表明，在远离均值的区域，左尾按指数速度衰减。

<a id="b12"></a>

> 定理 C.4

<a id="b13"></a>

考虑由 <em>n</em> 次伯努利试验组成的序列，每次成功的概率为 <em>p</em>，失败的概率为 <em>q</em> = 1 − <em>p</em>。令随机变量 <em>X</em> 表示成功的总次数。那么当 0 &lt; <em>k</em> &lt; <em>np</em> 时，成功次数少于 <em>k</em> 的概率为

<a id="b14"></a>

$$
\begin{aligned}\Pr\{X<k\}&=\sum_{i=0}^{k-1} b(i;n,p)\\&<\frac{kq}{np-k}b(k;n,p).\end{aligned}
$$

<a id="b15"></a>

证明　利用第 1147 页 [A.2 节](clrs-a-2.md)的技术，我们用一个等比级数来估计级数 ∑<sub>i=0</sub><sup>k−1</sup> b(i; n, p) 的上界。对 <em>i</em> = 1, 2，…，<em>k</em>，由式 (C.45) 得

<a id="b16"></a>

$$
\begin{aligned}\frac{b(i-1;n,p)}{b(i;n,p)}&=\frac{iq}{(n-i+1)p}\\&<\frac{iq}{(n-i)p}\\&\le\frac{kq}{(n-k)p}.\end{aligned}
$$

<a id="b17"></a>

若令

<a id="b18"></a>

$$
\begin{aligned}x&=\frac{kq}{(n-k)p}\\&<\frac{kq}{(n-np)p}\\&=\frac{kq}{nqp}\\&=\frac{k}{np}\\&<1,\end{aligned}
$$

<a id="b19"></a>

则可得

<a id="b20"></a>

$$
b(i - 1; n,\allowbreak  p) < xb(i; n,\allowbreak  p)
$$

<a id="b21"></a>

其中 0 &lt; <em>i</em> ≤ <em>k</em>。反复应用这一不等式 <em>k</em> − <em>i</em> 次，得到

<a id="b22"></a>

$$
b(i; n,\allowbreak  p) < x^{k-i} b(k; n,\allowbreak  p)
$$

<a id="b23"></a>

其中 0 ≤ <em>i</em> &lt; <em>k</em>，因而

<a id="b24"></a>

$$
\begin{aligned}\sum_{i=0}^{k-1}b(i;n,p)&<\sum_{i=0}^{k-1} x^{k-i}b(k;n,p)\\&<b(k;n,p)\sum_{i=1}^\infty x^i\\&=\frac{x}{1-x}b(k;n,p)\\&=\frac{\frac{kq}{((n-k)p)}}{\frac{((n-k)p-kq)}{((n-k)p)}}b(k;n,p)\\&=\frac{kq}{np-kp-kq}b(k;n,p)\\&=\frac{kq}{np-k}b(k;n,p).\end{aligned}
$$

▪

<a id="b25"></a>

> 推论 C.5

<a id="b26"></a>

考虑由 <em>n</em> 次伯努利试验组成的序列，每次成功的概率为 <em>p</em>，失败的概率为 <em>q</em> = 1 − <em>p</em>。那么当 0 &lt; <em>k</em> ≤ <em>np</em>/2 时，成功次数少于 <em>k</em> 的概率小于成功次数少于 <em>k</em> + 1 的概率的一半。

<a id="b27"></a>

证明　由于 <em>k</em> ≤ <em>np</em>/2，有

<a id="b28"></a>

$$
\begin{aligned}\frac{kq}{np-k}&\le\frac{\left(\frac{np}{2}\right)q}{np-\left(\frac{np}{2}\right)}\\&=\frac{\left(\frac{np}{2}\right)q}{\frac{np}{2}}\\&\le1,\end{aligned}\tag{C.46}
$$

<a id="b29"></a>

这是因为 <em>q</em> ≤ 1。令随机变量 <em>X</em> 表示成功次数，由[定理 C.4](clrs-c-5.md#b12) 和不等式 (C.46) 可知，成功次数少于 <em>k</em> 的概率为

<a id="b30"></a>

$$
\Pr\{X<k\}=\sum_{i=0}^{k-1}b(i;n,p)<b(k;n,p).
$$

<a id="b31"></a>

于是有

<a id="b32"></a>

$$
\begin{aligned}\frac{\Pr\{X<k\}}{\Pr\{X<k+1\}}&=\frac{\sum_{i=0}^{k-1}b(i;n,p)}{\sum_{i=0}^k b(i;n,p)}\\&=\frac{\sum_{i=0}^{k-1}b(i;n,p)}{\sum_{i=0}^{k-1}b(i;n,p)+b(k;n,p)}\\&<\frac{1}{2},\end{aligned}
$$

<a id="b33"></a>

因为 ∑<sub>i=0</sub><sup>k−1</sup> b(i; n, p) &lt; b(k; n, p)。▪

<a id="b34"></a>

右尾的界可以类似地得到。[练习 C.5-2](clrs-c-5.md#b71) 要求你证明这些界。

<a id="b35"></a>

> 推论 C.6

<a id="b36"></a>

考虑由 <em>n</em> 次伯努利试验组成的序列，每次成功的概率为 <em>p</em>。令随机变量 <em>X</em> 表示成功的总次数。那么当 <em>np</em> &lt; <em>k</em> &lt; <em>n</em> 时，成功次数多于 <em>k</em> 的概率为

<a id="b37"></a>

$$
\begin{aligned}\Pr\{X>k\}&=\sum_{i=k+1}^n b(i;n,p)\\&<\frac{(n-k)p}{k-np}b(k;n,p).\end{aligned}
$$

▪

<a id="b38"></a>

> 推论 C.7

<a id="b39"></a>

考虑由 <em>n</em> 次伯努利试验组成的序列，每次成功的概率为 <em>p</em>，失败的概率为 <em>q</em> = 1 − <em>p</em>。那么当 (<em>np</em> + <em>n</em>)/2 &lt; <em>k</em> &lt; <em>n</em> 时，成功次数多于 <em>k</em> 的概率小于成功次数多于 <em>k</em> − 1 的概率的一半。▪

<a id="b40"></a>

下一个定理考虑 <em>n</em> 次伯努利试验，各次成功的概率为 <em>p</em><sub><em>i</em></sub>，其中 <em>i</em> = 1, 2，…，<em>n</em>。正如随后的推论所示，对每次试验都令 <em>p</em><sub><em>i</em></sub> = <em>p</em>，就可以利用该定理给出二项分布右尾的一个界。

<a id="b41"></a>

> 定理 C.8

<a id="b42"></a>

考虑由 <em>n</em> 次伯努利试验组成的序列，对 <em>i</em> = 1, 2，…，<em>n</em>，第 <em>i</em> 次试验成功的概率为 <em>p</em><sub><em>i</em></sub>，失败的概率为 <em>q</em><sub><em>i</em></sub> = 1 − <em>p</em><sub><em>i</em></sub>。令随机变量 <em>X</em> 表示成功的总次数，并令 <em>μ</em> = E\[<em>X</em>\]。那么对 <em>r</em> &gt; <em>μ</em>，有

<a id="b43"></a>

$$
\Pr\{X-\mu\ge r\}\le\left(\frac{\mu e}{r}\right)^r.
$$

<a id="b44"></a>

证明　由于对任意 <em>α</em> &gt; 0，函数 <em>e</em><sup><em>αx</em></sup> 都随 <em>x</em> 严格递增，因此

<a id="b45"></a>

$$
\Pr \{ X - μ \ge  r\}  = \Pr \{ e^{\alpha (X-μ)} \ge  e^{\alpha r}\} ,\allowbreak \tag{C.47}
$$

<a id="b46"></a>

其中 <em>α</em> 的值稍后再确定。利用马尔可夫不等式 (C.34)，得到

<a id="b47"></a>

$$
\Pr \{ e^{\alpha (X-μ)} \ge  e^{\alpha r}\}  \le  E[e^{\alpha (X-μ)}] e^{-\alpha r},\allowbreak \tag{C.48}
$$

<a id="b48"></a>

证明的主要工作是给出 E\[<em>e</em><sup><em>α</em>(<em>X</em>−<em>μ</em>)</sup>\] 的上界，并在不等式 (C.48) 中为 <em>α</em> 代入适当的值。首先计算 E\[<em>e</em><sup><em>α</em>(<em>X</em>−<em>μ</em>)</sup>\]。利用指示随机变量这一技巧（见[第 5.2 节](clrs-5-2.md)），对 <em>i</em> = 1, 2，…，<em>n</em>，令 <em>X</em><sub><em>i</em></sub> = I {第 <em>i</em> 次伯努利试验成功}。也就是说，<em>X</em><sub><em>i</em></sub> 是这样一个随机变量，第 <em>i</em> 次伯努利试验成功时取值为 1，失败时取值为 0。于是有

<a id="b49"></a>

$$
X=\sum_{i=1}^n X_i,
$$

<a id="b50"></a>

根据期望的线性性，有

<a id="b51"></a>

$$
\mu=\mathrm E\,[X]=\mathrm E\left[\sum_{i=1}^n X_i\right]=\sum_{i=1}^n\mathrm E\,[X_i]=\sum_{i=1}^n p_i,
$$

<a id="b52"></a>

由此可得

<a id="b53"></a>

$$
X-\mu=\sum_{i=1}^n(X_i-p_i).
$$

<a id="b54"></a>

为求 E\[<em>e</em><sup><em>α</em>(<em>X</em>−<em>μ</em>)</sup>\]，代入 <em>X</em> − <em>μ</em> 的表达式，得到

<a id="b55"></a>

$$
\begin{aligned}\mathrm E\left[e^{\alpha(X-\mu)}\right]&=\mathrm E\left[e^{\alpha\sum_{i=1}^n(X_i-p_i)}\right]\\&=\mathrm E\left[\prod_{i=1}^n e^{\alpha(X_i-p_i)}\right]\\&=\prod_{i=1}^n\mathrm E\left[e^{\alpha(X_i-p_i)}\right],\end{aligned}
$$

<a id="b56"></a>

这可由式 (C.27) 推出，因为随机变量 <em>X</em><sub><em>i</em></sub> 相互独立蕴含随机变量 e<sup>α(X<sub>i</sub>−p<sub>i</sub>)</sup> 相互独立（见[练习 C.3-5](clrs-c-3.md#b62)）。根据期望的定义，

<a id="b57"></a>

$$
\begin{aligned}\mathrm E\left[e^{\alpha(X_i-p_i)}\right]&=e^{\alpha(1-p_i)}p_i+e^{\alpha(0-p_i)}q_i\\&=p_i e^{\alpha q_i}+q_i e^{-\alpha p_i}\\&\le p_i e^\alpha+1\\&\le\exp(p_i e^\alpha),\end{aligned}\tag{C.49}
$$

<a id="b58"></a>

其中 exp(<em>x</em>) 表示指数函数，即 exp(<em>x</em>) = <em>e</em><sup><em>x</em></sup>。（不等式 (C.49) 由不等式 <em>α</em> &gt; 0, <em>q</em><sub><em>i</em></sub> ≤ 1, e<sup>αq<sub>i</sub></sup> ≤ e<sup>α</sup> 和 e<sup>−αp<sub>i</sub></sup> ≤ 1 推出。最后一行由第 66 页的不等式 (3.14) 推出。）因此，

<a id="b59"></a>

$$
\begin{aligned}\mathrm E\left[e^{\alpha(X-\mu)}\right]&=\prod_{i=1}^n\mathrm E\left[e^{\alpha(X_i-p_i)}\right]\\&\le\prod_{i=1}^n\exp(p_i e^\alpha)\\&=\exp\left(\sum_{i=1}^n p_i e^\alpha\right)\\&=\exp(\mu e^\alpha),\end{aligned}\tag{C.50}
$$

<a id="b60"></a>

因为 μ = ∑<sub>i=1</sub><sup>n</sup> p<sub>i</sub>。因此，由式 (C.47) 及不等式 (C.48) 和 (C.50) 可知

<a id="b61"></a>

$$
\Pr \{ X - μ \ge  r\}  \le  \exp (μe^{\alpha } - \alpha r).\tag{C.51}
$$

<a id="b62"></a>

取 <em>α</em> = ln(<em>r</em>/<em>μ</em>)（见[练习 C.5-7](clrs-c-5.md#b85)），得到

<a id="b63"></a>

$$
\begin{aligned}\Pr\{X-\mu\ge r\}&\le\exp\left(\mu e^{\ln\left(\frac{r}{\mu}\right)}-r\ln\left(\frac{r}{\mu}\right)\right)\\&=\exp\left(r-r\ln\left(\frac{r}{\mu}\right)\right)\\&=\frac{e^r}{\left(\frac{r}{\mu}\right)^r}\\&=\left(\frac{\mu e}r\right)^r.\end{aligned}
$$

▪

<a id="b64"></a>

将[定理 C.8](clrs-c-5.md#b41) 应用于各次成功概率相同的伯努利试验，就得到下面这个给出二项分布右尾的界的推论。

<a id="b65"></a>

> 推论 C.9

<a id="b66"></a>

考虑由 <em>n</em> 次伯努利试验组成的序列，每次试验成功的概率为 <em>p</em>，失败的概率为 <em>q</em> = 1 − <em>p</em>。那么对 <em>r</em> &gt; <em>np</em>，有

<a id="b67"></a>

$$
\begin{aligned}\Pr\{X-np\ge r\}&=\sum_{k=\lceil np+r\rceil}^n b(k;n,p)\\&\le\left(\frac{npe}r\right)^r.\end{aligned}
$$

<a id="b68"></a>

证明　由式 (C.41)，有 <em>μ</em> = E\[<em>X</em>\] = <em>np</em>。▪

<a id="b69"></a>

### 练习

<a id="b70"></a>

★ C.5-1 抛掷一枚均匀硬币 2<em>n</em> 次，恰好出现 <em>n</em> 次正面，与抛掷一枚均匀硬币 <em>n</em> 次，出现 <em>n</em> 次正面，哪种情形更有可能发生？

<a id="b71"></a>

★ C.5-2 证明[推论 C.6](clrs-c-5.md#b35) 和[推论 C.7](clrs-c-5.md#b38)。

<a id="b72"></a>

★ C.5-3 证明

<a id="b73"></a>

$$
\sum_{i=0}^{k-1}\binom ni a^i<(a+1)^n\,\frac{k}{na-k(a+1)}\,b\left(k;n,\frac{a}{(a+1)}\right)
$$

<a id="b74"></a>

对所有 <em>a</em> &gt; 0 和所有满足 0 &lt; <em>k</em> &lt; <em>na</em>/(<em>a</em> + 1) 的 <em>k</em> 都成立。

<a id="b75"></a>

★ C.5-4 证明若 0 &lt; <em>k</em> &lt; <em>np</em>，其中 0 &lt; <em>p</em> &lt; 1 且 <em>q</em> = 1 − <em>p</em>，则

<a id="b76"></a>

$$
\sum_{i=0}^{k-1}p^i q^{n-i}<\frac{kq}{np-k}\left(\frac{np}k\right)^k\left(\frac{nq}{n-k}\right)^{n-k}.
$$

<a id="b77"></a>

★ C.5-5 利用[定理 C.8](clrs-c-5.md#b41) 证明

<a id="b78"></a>

$$
\Pr\{\mu-X\ge r\}\le\left(\frac{(n-\mu)e}r\right)^r
$$

<a id="b79"></a>

对 <em>r</em> &gt; <em>n</em> − <em>μ</em> 成立。类似地，利用[推论 C.9](clrs-c-5.md#b65) 证明

<a id="b80"></a>

$$
\Pr\{np-X\ge r\}\le\left(\frac{nqe}r\right)^r
$$

<a id="b81"></a>

$$
\text{对 }r>n-np\text{ 成立。}
$$

<a id="b82"></a>

★ C.5-6 考虑由 <em>n</em> 次伯努利试验组成的序列，对 <em>i</em> = 1, 2，…，<em>n</em>，第 <em>i</em> 次试验成功的概率为 <em>p</em><sub><em>i</em></sub>，失败的概率为 <em>q</em><sub><em>i</em></sub> = 1 − <em>p</em><sub><em>i</em></sub>。令随机变量 <em>X</em> 表示成功的总次数，并令 <em>μ</em> = E\[<em>X</em>\]。证明对 <em>r</em> ≥ 0，有

<a id="b83"></a>

$$
\Pr \{ X - μ \ge r\} \le e^{-\frac{r^{2}}{2n}}.
$$

<a id="b84"></a>

（提示：证明 p<sub>i</sub>e<sup>αq<sub>i</sub></sup> + q<sub>i</sub>e<sup>−αp<sub>i</sub></sup> ≤ e<sup>α<sup>2</sup>/2</sup>。然后按照[定理 C.8](clrs-c-5.md#b41) 的证明思路，用这个不等式代替不等式 (C.49)。）

<a id="b85"></a>

★ C.5-7 证明取 <em>α</em> = ln(<em>r</em>/<em>μ</em>) 时，不等式 (C.51) 的右端取得最小值。
