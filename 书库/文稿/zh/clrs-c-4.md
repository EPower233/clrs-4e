# C.4 几何分布与二项分布

原版第 1536–1543 页 · [English](../en/clrs-c-4.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · C.4 几何分布与二项分布](../../references/clrs.pdf#page=716)

<a id="b0"></a>

伯努利试验是一种只有两种可能结果的试验，即以概率 <em>p</em> 出现成功，以概率 <em>q</em> = 1 − <em>p</em> 出现失败。抛硬币就是一个例子，按你的约定，可以把正面朝上看作成功，反面朝上看作失败。当我们说一组伯努利试验时，是指这些试验相互独立，而且除非特别说明，每次试验的成功概率都相同，均为 <em>p</em>。伯努利试验产生了两种重要的分布，即几何分布和二项分布。

<a id="b1"></a>

### 几何分布

<a id="b2"></a>

考虑一系列伯努利试验，每次试验的成功概率为 <em>p</em>，失败概率为 <em>q</em> = 1 − <em>p</em>。要做多少次试验才会成功一次？定义随机变量 <em>X</em> 为取得一次成功所需的试验次数。那么 <em>X</em> 的取值范围为 {1, 2, …}，且对 <em>k</em> ≥ 1，有

<a id="b3"></a>

![Figure C.1 A geometric distribution with probability p = 1/3 of success and a probabili…](../../assets/clrs/i21982.jpg)

<a id="b4"></a>

[图 C.1](clrs-c-4.md#b3) 成功概率为 <em>p</em> = 1/3、失败概率为 <em>q</em> = 1 − <em>p</em> 的几何分布。该分布的期望为 1/<em>p</em> = 3。

<a id="b5"></a>

Pr{X = k} = q<sup>k−1</sup> p,  (C.35)

<a id="b6"></a>

因为首次成功之前有 <em>k</em> − 1 次失败。满足式 (C.35) 的概率分布称为几何分布。[图 C.1](clrs-c-4.md#b3) 给出了这样一个分布。

<a id="b7"></a>

假设 <em>q</em> &lt; 1，就可以算出几何分布的期望，即

<a id="b8"></a>

$$
\begin{aligned}\mathrm E\,[X]&=\sum_{k=1}^\infty kq^{k-1}p\\&=\frac pq\sum_{k=0}^\infty kq^k\\&=\frac pq\cdot\frac q{(1-q)^2}&&\text{(由第 1142 页式（A.11）)}\\&=\frac pq\cdot\frac q{p^2}\\&=1/p.\end{aligned}\tag{C.36}
$$

<a id="b9"></a>

因此，平均要经过 1/<em>p</em> 次试验才会成功一次，这一结果符合直觉。[练习 C.4-3](clrs-c-4.md#b42) 要求你证明，其方差为

<a id="b10"></a>

Var\[X\] = q/p<sup>2</sup>.  (C.37)

<a id="b11"></a>

例如，假设反复掷两枚骰子，直到点数之和为 7 或 11。在 36 种可能的结果中，有 6 种的和为 7，2 种的和为 11。因此，成功概率为 <em>p</em> = 8/36 = 2/9，平均要掷 1/<em>p</em> = 9/2 = 4.5 次才能得到 7 或 11。

<a id="b12"></a>

### 二项分布

<a id="b13"></a>

进行 <em>n</em> 次伯努利试验，每次试验的成功概率为 <em>p</em>，失败概率为 <em>q</em> = 1 − <em>p</em>，共会成功多少次？定义随机变量 <em>X</em> 为 <em>n</em> 次试验中的成功次数。那么 <em>X</em> 的取值范围是 {0, 1, … , <em>n</em>}，且对 <em>k</em> = 0, 1，…，<em>n</em>，有

<a id="b14"></a>

$$
\Pr\{X=k\}=\binom nk p^k q^{n-k},\tag{C.38}
$$

<a id="b15"></a>

因为从 <em>n</em> 次试验中选出成功的 <em>k</em> 次试验共有 $\tbinom nk$ 种方式，每种方式出现的概率都是 <em>p</em><sup><em>k</em></sup><em>q</em><sup><em>n</em>−<em>k</em></sup>。满足式 (C.38) 的概率分布称为二项分布。为方便起见，用以下记号定义二项分布族

<a id="b16"></a>

$$
b(k;n,p)=\binom nk p^k(1-p)^{n-k}.\tag{C.39}
$$

<a id="b17"></a>

[图 C.2](clrs-c-4.md#b21) 给出了一个二项分布。之所以称为“二项”，是因为式 (C.38) 的右边是 (<em>p</em> +<em>q</em>)<sup><em>n</em></sup> 的展开式中的第 <em>k</em> 项。因此，由于 <em>p</em> + <em>q</em> = 1，利用第 1181 页的式 (C.4) 可得

<a id="b18"></a>

$$
\sum_{k=0}^n b(k;n,p)=1,\tag{C.40}
$$

<a id="b19"></a>

这正符合概率公理中公理 2 的要求。

<a id="b20"></a>

利用式 (C.9) 和式 (C.40) 可以计算服从二项分布的随机变量的期望。设 <em>X</em> 是服从二项分布 <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>) 的随机变量，并令 <em>q</em> = 1 − <em>p</em>。由期望的定义得

<a id="b21"></a>

![Figure C.2 The binomial distribution b(k; 15, 1/3) resulting from n = 15 Bernoulli tria…](../../assets/clrs/i21996.jpg)

<a id="b22"></a>

[图 C.2](clrs-c-4.md#b21) 进行 <em>n</em> = 15 次伯努利试验、每次成功概率为 <em>p</em> = 1/3 时得到的二项分布 <em>b</em>(<em>k</em>; 15, 1/3)。该分布的期望为 <em>np</em> = 5。

<a id="b23"></a>

$$
\begin{aligned}\mathrm E\,[X]&=\sum_{k=0}^n k\cdot\Pr\{X=k\}\\&=\sum_{k=0}^n k\cdot b(k;n,p)\\&=\sum_{k=1}^n k\binom nk p^k q^{n-k}\\&=np\sum_{k=1}^n\binom{n-1}{k-1}p^{k-1}q^{n-k}&&\text{(由第 1183 页式（C.9）)}\\&=np\sum_{k=0}^{n-1}\binom{n-1}k p^k q^{(n-1)-k}\\&=np\sum_{k=0}^{n-1} b(k;n-1,p)\\&=np&&\text{(由式（C.40）)}.\end{aligned}\tag{C.41}
$$

<a id="b24"></a>

利用期望的线性性质，可以用少得多的代数运算得到相同的结果。设 <em>X</em><sub><em>i</em></sub> 是表示第 <em>i</em> 次试验中成功次数的随机变量。那么 E\[<em>X</em><sub><em>i</em></sub>\] = <em>p</em> · 1 + <em>q</em> · 0 = <em>p</em>，<em>n</em> 次试验中成功次数的期望为

<a id="b25"></a>

$$
\begin{aligned}\mathrm E\,[X]&=\mathrm E\left[\sum_{i=1}^n X_i\right]\\&=\sum_{i=1}^n\mathrm E\,[X_i]&&\text{(由第 1192 页式（C.24）)}\\&=\sum_{i=1}^n p\\&=np.\end{aligned}\tag{C.42}
$$

<a id="b26"></a>

用同样的方法可以计算这一分布的方差。由式 (C.31)，有 Var\[X<sub>i</sub>\] = E\[X<sub>i</sub><sup>2</sup>\] − E<sup>2</sup>\[X<sub>i</sub>\]。由于 <em>X</em><sub><em>i</em></sub> 只取 0 和 1 两个值，有 X<sub>i</sub><sup>2</sup> = X<sub>i</sub>，因而 E\[X<sub>i</sub><sup>2</sup>\] = E\[X<sub>i</sub>\] = p。于是，

<a id="b27"></a>

Var\[X<sub>i</sub>\] = p − p<sup>2</sup> = p(1 − p) = pq.  (C.43)

<a id="b28"></a>

为了计算 <em>X</em> 的方差，我们利用这 <em>n</em> 次试验的独立性。由式 (C.33) 得

<a id="b29"></a>

$$
\begin{aligned}\operatorname{Var}[X]&=\operatorname{Var}\left[\sum_{i=1}^n X_i\right]\\&=\sum_{i=1}^n\operatorname{Var}[X_i]\\&=\sum_{i=1}^n pq\\&=npq.\end{aligned}\tag{C.44}
$$

<a id="b30"></a>

如[图 C.2](clrs-c-4.md#b21) 所示，二项分布 <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>) 随 <em>k</em> 增大而增大，直到达到均值 <em>np</em>，随后开始减小。要证明这个分布总有这样的变化规律，可以考察相邻两项的比值

<a id="b31"></a>

$$
\begin{aligned}\frac{b(k;n,p)}{b(k-1;n,p)}&=\frac{\binom nk p^k q^{n-k}}{\binom n{k-1}p^{k-1}q^{n-k+1}}\\&=\frac{n!\,(k-1)!\,(n-k+1)!\,p}{k!\,(n-k)!\,n!\,q}\\&=\frac{(n-k+1)p}{kq}\\&=1+\frac{(n-k+1)p-kq}{kq}\\&=1+\frac{(n-k+1)p-k(1-p)}{kq}\\&=1+\frac{(n+1)p-k}{kq}.\end{aligned}\tag{C.45}
$$

<a id="b32"></a>

这个比值大于 1 当且仅当 (<em>n</em> + 1)<em>p</em> − <em>k</em> 为正。因此，当 <em>k</em> &lt; (<em>n</em> + 1)<em>p</em> 时，有 <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>) &gt; <em>b</em>(<em>k</em> − 1; <em>n</em>, <em>p</em>)（分布递增），当 <em>k</em> &gt; (<em>n</em> + 1)<em>p</em> 时，有 <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>) &lt; <em>b</em>(<em>k</em> − 1; <em>n</em>, <em>p</em>)（分布递减）。若 (<em>n</em> + 1)<em>p</em> 为整数，那么当 <em>k</em> = (<em>n</em> + 1)<em>p</em> 时，比值 <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>)/<em>b</em>(<em>k</em> − 1; <em>n</em>, <em>p</em>) 等于 1，因而 <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>) = <em>b</em>(<em>k</em> − 1; <em>n</em>, <em>p</em>)。此时，分布在 <em>k</em> = (<em>n</em>+1)<em>p</em> 和 <em>k</em>−1 = (<em>n</em>+1)<em>p</em>−1 = <em>np</em>−<em>q</em> 两处取得最大值。否则，分布在范围 <em>np</em> − <em>q</em> &lt; <em>k</em> &lt; (<em>n</em> + 1)<em>p</em> 内唯一的整数 <em>k</em> 处取得最大值。

<a id="b33"></a>

下面的引理给出了二项分布的一个上界。

<a id="b34"></a>

> 引理 C.1

<a id="b35"></a>

设 <em>n</em> ≥ 0、0 &lt; <em>p</em> &lt; 1、<em>q</em> = 1 − <em>p</em> 且 0 ≤ <em>k</em> ≤ <em>n</em>，则

<a id="b36"></a>

$$
b(k;n,p)\le\left(\frac{np}k\right)^k\left(\frac{nq}{n-k}\right)^{n-k}.
$$

<a id="b37"></a>

证明　有

<a id="b38"></a>

$\begin{aligned}b(k;n,p)&=\binom nk p^k q^{n-k}\\&\le\left(\frac nk\right)^k\left(\frac n{n-k}\right)^{n-k}p^k q^{n-k}&&\text{(由第 1182 页不等式（C.7）)}\\&=\left(\frac{np}k\right)^k\left(\frac{nq}{n-k}\right)^{n-k}.\end{aligned}$ ▪

<a id="b39"></a>

### 练习

<a id="b40"></a>

<strong>C.4-1</strong> 验证几何分布满足概率公理中的公理 2。

<a id="b41"></a>

<strong>C.4-2</strong> 每次同时抛 6 枚均匀硬币，平均要抛多少次才能得到 3 个正面和 3 个反面？

<a id="b42"></a>

<strong>C.4-3</strong> 证明几何分布的方差为 <em>q</em>/<em>p</em><sup>2</sup>。（提示：使用第 1144 页的[练习 A.1-6](clrs-a-1.md#b66)。）

<a id="b43"></a>

<strong>C.4-4</strong> 证明 <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>) = <em>b</em>(<em>n</em> − <em>k</em>; <em>n</em>, <em>q</em>)，其中 <em>q</em> = 1 − <em>p</em>。

<a id="b44"></a>

<strong>C.4-5</strong> 证明二项分布 <em>b</em>(<em>k</em>; <em>n</em>, <em>p</em>) 的最大值约为 1/√(2πnpq)，其中 <em>q</em> = 1 − <em>p</em>。

<a id="b45"></a>

★ C.4-6 证明在 <em>n</em> 次伯努利试验中，若每次成功的概率为 <em>p</em> = 1/<em>n</em>，则一次也不成功的概率约为 1/<em>e</em>。证明恰好成功一次的概率也约为 1/<em>e</em>。

<a id="b46"></a>

★ C.4-7 Rosencrantz 教授抛一枚均匀硬币 <em>n</em> 次，Guildenstern 教授也这样做。证明两人得到相同正面次数的概率为 $\tbinom{2n}n/4^n$。（提示：对 Rosencrantz 教授，把得到正面算作成功，对 Guildenstern 教授，把得到反面算作成功。）用你的论证验证恒等式

<a id="b47"></a>

$$
\sum_{k=0}^n\binom nk^2=\binom{2n}n.
$$

<a id="b48"></a>

★ C.4-8 证明对 0 ≤ <em>k</em> ≤ <em>n</em>，有

<a id="b49"></a>

<em>b</em>(<em>k</em>; <em>n</em>, 1/2) ≤ 2<sup><em>n H</em>(<em>k</em>/<em>n</em>)−<em>n</em></sup>,

<a id="b50"></a>

其中，<em>H</em>(<em>x</em>) 是第 1182 页式 (C.8) 中的熵函数。

<a id="b51"></a>

★ C.4-9 考虑 <em>n</em> 次伯努利试验，对 <em>i</em> = 1, 2，…，<em>n</em>，第 <em>i</em> 次试验成功的概率为 <em>p</em><sub><em>i</em></sub>。令随机变量 <em>X</em> 表示成功的总次数。设对所有 <em>i</em> = 1, 2，…，<em>n</em> 都有 <em>p</em> ≥ <em>p</em><sub><em>i</em></sub>。证明当 1 ≤ <em>k</em> ≤ <em>n</em> 时，

<a id="b52"></a>

$$
\Pr\{X<k\}\ge\sum_{i=0}^{k-1}b(i;n,p).
$$

<a id="b53"></a>

★ C.4-10 设随机变量 <em>X</em> 表示一组 <em>n</em> 次伯努利试验 <em>A</em> 中的成功总次数，其中第 <em>i</em> 次试验成功的概率为 <em>p</em><sub><em>i</em></sub>。又设随机变量 <em>X</em>′ 表示另一组 <em>n</em> 次伯努利试验 <em>A</em>′ 中的成功总次数，其中第 <em>i</em> 次试验成功的概率为 p′<sub>i</sub> ≥ p<sub>i</sub>。证明当 0 ≤ <em>k</em> ≤ <em>n</em> 时，

<a id="b54"></a>

Pr {<em>X</em>′ ≥ <em>k</em>} ≥ Pr {<em>X</em> ≥ <em>k</em>}.

<a id="b55"></a>

（提示　说明如何通过涉及 <em>A</em> 中各次试验的一个实验得到 <em>A</em>′ 中的伯努利试验，并利用[练习 C.3-7](clrs-c-3.md#b66) 的结果。）
