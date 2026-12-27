# 29.3 对偶性

原版第 1118–1127 页 · [English](../en/clrs-29-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 29.4 对偶性](../../references/clrs.pdf#page=530)

<a id="b0"></a>

现在介绍一个强有力的概念，称为线性规划对偶性。一般来说，给定一个最大化问题，利用对偶性可以构造出一个相关的最小化问题，二者的最优目标值相同。实际上，对偶性这一思想的适用范围比线性规划更广，但本节仅讨论线性规划。

<a id="b1"></a>

利用对偶性，我们可以证明一个解确实是最优的。[第 24 章](clrs-24.md)的[定理 24.6](clrs-24-2.md#b83)，即最大流最小割定理，就给出了对偶性的一个例子。假设对于给定的最大流问题实例，你找到了一个流 <em>f</em>，其值为 |<em>f</em> |。怎样知道 <em>f</em> 是否为最大流？根据最大流最小割定理，如果能找到一个值也为 |<em>f</em> | 的割，就验证了 <em>f</em> 确实是最大流。这种关系是对偶性的一个例子，即给定一个最大化问题，定义一个相关的最小化问题，使两个问题的最优目标值相同。

<a id="b2"></a>

给定一个目标为最大化的标准型线性规划，下面来看如何构造一个目标为最小化的对偶线性规划，使其最优值与原线性规划的最优值相同。讨论互为对偶的线性规划时，我们把原来的线性规划称为原问题。

<a id="b3"></a>

给定原线性规划

<a id="b4"></a>

$$
\text{最大化}\quad\sum_{j=1}^n c_j x_j\tag{29.31}
$$

<a id="b5"></a>

约束条件为

<a id="b6"></a>

$$
\begin{aligned}\sum_{j=1}^n a_{ij}x_j&\le b_i&&\text{对于 }i=1,2,\ldots,m&&\quad(29.32)\\x_j&\ge0&&\text{对于 }j=1,2,\ldots,n,&&\quad(29.33)\end{aligned}
$$

<a id="b7"></a>

它的对偶线性规划为

<a id="b8"></a>

$$
\text{最小化}\quad\sum_{i=1}^m b_i y_i\tag{29.34}
$$

<a id="b9"></a>

约束条件为

<a id="b10"></a>

$$
\begin{aligned}\sum_{i=1}^m a_{ij}y_i&\ge c_j&&\text{对于 }j=1,2,\ldots,n&&\quad(29.35)\\y_i&\ge0&&\text{对于 }i=1,2,\ldots,m.&&\quad(29.36)\end{aligned}
$$

<a id="b11"></a>

从形式上看，要构造对偶问题，只需将最大化改为最小化，交换各约束右端的系数与目标函数中系数的角色，并将每个 ≤ 替换为 ≥。原问题中的 <em>m</em> 个约束各对应于对偶问题中的一个变量 <em>y</em><sub><em>i</em></sub>。类似地，对偶问题中的 <em>n</em> 个约束各对应于原问题中的一个变量 <em>x</em><sub><em>j</em></sub>。例如，考虑以下原线性规划：

<a id="b12"></a>

maximize 3x<sub>1</sub> + x<sub>2</sub> + 4x<sub>3</sub>  (29.37)

<a id="b13"></a>

约束条件为

<a id="b14"></a>

x<sub>1</sub> + x<sub>2</sub> + 3x<sub>3</sub> ≤ 30  (29.38)<br>2x<sub>1</sub> + 2x<sub>2</sub> + 5x<sub>3</sub> ≤ 24  (29.39)<br>4x<sub>1</sub> + x<sub>2</sub> + 2x<sub>3</sub> ≤ 36  (29.40)<br>x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub> ≥ 0.  (29.41)

<a id="b15"></a>

它的对偶线性规划为

<a id="b16"></a>

minimize 30y<sub>1</sub> + 24y<sub>2</sub> + 36y<sub>3</sub>  (29.42)

<a id="b17"></a>

约束条件为

<a id="b18"></a>

y<sub>1</sub> + 2y<sub>2</sub> + 4y<sub>3</sub> ≥ 3  (29.43)<br>y<sub>1</sub> + 2y<sub>2</sub> + y<sub>3</sub> ≥ 1  (29.44)<br>3y<sub>1</sub> + 5y<sub>2</sub> + 2y<sub>3</sub> ≥ 4  (29.45)<br>y<sub>1</sub>, y<sub>2</sub>, y<sub>3</sub> ≥ 0.  (29.46)

<a id="b19"></a>

虽然可以把构造对偶问题看作一种机械操作，但也可以给出直观的解释。考虑最大化原问题 (29.37)–(29.41)。每个约束都给出了目标函数的一个上界。此外，任选一个或多个约束，分别乘以非负数再相加，仍能得到一个有效的约束。例如，将约束 (29.38) 和 (29.39) 相加可得约束 3<em>x</em><sub>1</sub> + 3<em>x</em><sub>2</sub> + 8<em>x</em><sub>3</sub> ≤ 54。原问题的任一可行解都必须满足这个新约束，但它还有一个有趣的特点。将新约束与目标函数 (29.37) 比较，可以看到，每个变量在新约束中的系数都至少与它在目标函数中的系数一样大。因此，由于变量 <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub> 和 <em>x</em><sub>3</sub> 均非负，有

<a id="b20"></a>

3<em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> + 4<em>x</em><sub>3</sub> ≤ 3<em>x</em><sub>1</sub> + 3<em>x</em><sub>2</sub> + 8<em>x</em><sub>3</sub> ≤ 54,

<a id="b21"></a>

所以原问题的解的目标值至多为 54。换言之，将这两个约束相加就得到了目标值的一个上界。

<a id="b22"></a>

一般来说，对于任意非负乘子 <em>y</em><sub>1</sub>, <em>y</em><sub>2</sub> 和 <em>y</em><sub>3</sub>，可以由原问题的约束得到约束

<a id="b23"></a>

<em>y</em><sub>1</sub>(<em>x</em><sub>1</sub>+<em>x</em><sub>2</sub>+3<em>x</em><sub>3</sub>)+<em>y</em><sub>2</sub>(2<em>x</em><sub>1</sub>+2<em>x</em><sub>2</sub>+5<em>x</em><sub>3</sub>)+<em>y</em><sub>3</sub>(4<em>x</em><sub>1</sub>+<em>x</em><sub>2</sub>+2<em>x</em><sub>3</sub>) ≤ 30<em>y</em><sub>1</sub>+24<em>y</em><sub>2</sub>+36<em>y</em><sub>3</sub>，或者应用分配律并重新合并各项，得到

<a id="b24"></a>

(<em>y</em><sub>1</sub>+2<em>y</em><sub>2</sub>+4<em>y</em><sub>3</sub>)<em>x</em><sub>1</sub>+(<em>y</em><sub>1</sub>+2<em>y</em><sub>2</sub>+<em>y</em><sub>3</sub>)<em>x</em><sub>2</sub>+(3<em>y</em><sub>1</sub>+5<em>y</em><sub>2</sub>+2<em>y</em><sub>3</sub>)<em>x</em><sub>3</sub> ≤ 30<em>y</em><sub>1</sub>+24<em>y</em><sub>2</sub>+36<em>y</em><sub>3</sub>.

<a id="b25"></a>

现在，只要这个约束中 <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub> 和 <em>x</em><sub>3</sub> 的系数分别不小于它们在目标函数中的系数，就得到了一个有效的上界。也就是说，只要

<a id="b26"></a>

<em>y</em><sub>1</sub> + 2<em>y</em><sub>2</sub> + 4<em>y</em><sub>3</sub> ≥ 3,<br><em>y</em><sub>1</sub> + 2<em>y</em><sub>2</sub> + <em>y</em><sub>3</sub> ≥ 1,<br>3<em>y</em><sub>1</sub> + 5<em>y</em><sub>2</sub> + 2<em>y</em><sub>3</sub> ≥ 4,

<a id="b27"></a>

就有一个有效上界 30<em>y</em><sub>1</sub>+24<em>y</em><sub>2</sub>+36<em>y</em><sub>3</sub>。乘子 <em>y</em><sub>1</sub>, <em>y</em><sub>2</sub> 和 <em>y</em><sub>3</sub> 必须非负，否则无法这样合并各个不等式。当然，我们希望这个上界尽可能小，因此要选择 <em>y</em>，使 30<em>y</em><sub>1</sub> + 24<em>y</em><sub>2</sub> + 36<em>y</em><sub>3</sub> 最小。请注意，刚才我们已经把对偶线性规划描述为寻找原问题的最小可能上界的问题。

<a id="b28"></a>

我们将把这一思想形式化，并在[定理 29.4](clrs-29-3.md#b43) 中证明，如果线性规划及其对偶问题都可行且有界，那么对偶线性规划的最优值总等于原线性规划的最优值。首先证明弱对偶性，即原线性规划的任何可行解的目标值都不大于对偶线性规划的任何可行解的目标值。

<a id="b29"></a>

> 引理 29.1（线性规划弱对偶性）

<a id="b30"></a>

设 <span style="text-decoration:overline"><em>x</em></span> 是原线性规划 (29.31)– (29.33) 的任一可行解，<span style="text-decoration:overline"><em>y</em></span> 是其对偶线性规划 (29.34)–(29.36) 的任一可行解。则

<a id="b31"></a>

$$
\sum_{j=1}^n c_j\bar{x}_j\le\sum_{i=1}^m b_i\bar{y}_i.
$$

<a id="b32"></a>

证明　有

<a id="b33"></a>

$\begin{aligned}\sum_{j=1}^n c_j\bar{x}_j&\le\sum_{j=1}^n\left(\sum_{i=1}^m a_{ij}\bar{y}_i\right)\bar{x}_j&&\text{(由不等式组 (29.35))}\\&=\sum_{i=1}^m\left(\sum_{j=1}^n a_{ij}\bar{x}_j\right)\bar{y}_i\\&\le\sum_{i=1}^m b_i\bar{y}_i&&\text{(由不等式组 (29.32))}.\end{aligned}$ ▪

<a id="b34"></a>

> 推论 29.2

<a id="b35"></a>

设 <span style="text-decoration:overline"><em>x</em></span> 是原线性规划 (29.31)– (29.33) 的一个可行解，<span style="text-decoration:overline"><em>y</em></span> 是其对偶线性规划 (29.34)–(29.36) 的一个可行解。若

<a id="b36"></a>

$$
\sum_{j=1}^n c_j\bar{x}_j=\sum_{i=1}^m b_i\bar{y}_i,
$$

<a id="b37"></a>

则 <span style="text-decoration:overline"><em>x</em></span> 和 <span style="text-decoration:overline"><em>y</em></span> 分别是原线性规划和对偶线性规划的最优解。

<a id="b38"></a>

证明　根据[引理 29.1](clrs-29-3.md#b29)，原问题可行解的目标值不能超过对偶问题可行解的目标值。原线性规划是最大化问题，对偶线性规划是最小化问题。因此，若可行解 <span style="text-decoration:overline"><em>x</em></span> 和 <span style="text-decoration:overline"><em>y</em></span> 的目标值相同，就无法再改进其中任何一个解。▪

<a id="b39"></a>

现在证明，达到最优时，原问题与对偶问题的目标值确实相等。为了证明线性规划对偶性，需要用到线性代数中的一个引理，称为 Farkas 引理，[思考题 29-4](clrs-29-problems.md#b21) 要求你给出它的证明。Farkas 引理有几种形式，每一种都涉及一组线性等式在什么条件下有解。叙述引理时，我们采用 <em>m</em> + 1 作为维数，以便与下文的用法相符。

<a id="b40"></a>

> 引理 29.3（Farkas 引理）

<a id="b41"></a>

给定 <em>M</em> ∈ ℝ<sup>(<em>m</em>+1)×<em>n</em></sup> 和 <em>g</em> ∈ ℝ<sup><em>m</em>+1</sup>，以下两个命题中恰有一个为真：1. 存在 <em>v</em> ∈ ℝ<sup><em>n</em></sup>，使得 <em>Mv</em> ≤ <em>g</em>，

<a id="b42"></a>

2\. 存在 <em>w</em> ∈ ℝ<sup><em>m</em>+1</sup>，使得 <em>w</em> ≥ 0, <em>w</em><sup>T</sup><em>M</em> = 0（一个各分量均为零的 <em>n</em> 维向量），且 <em>w</em><sup>T</sup> g &lt; 0。▪

<a id="b43"></a>

> 定理 29.4（线性规划对偶性）

<a id="b44"></a>

给定原线性规划 (29.31)–(29.33) 及其相应的对偶线性规划 (29.34)–(29.36)，若二者均可行且有界，则对它们的最优解 <em>x</em><sup>\*</sup> 和 <em>y</em><sup>\*</sup>，有 <em>c</em><sup>T</sup><em>x</em><sup>\*</sup> = <em>b</em><sup>T</sup><em>y</em><sup>\*</sup>。

<a id="b45"></a>

证明　设 <em>μ</em> = <em>b</em><sup>T</sup><em>y</em><sup>\*</sup> 为对偶线性规划 (29.34)–(29.36) 的最优值。考虑一组增广的原问题约束，即在 (29.31)–(29.33) 中加入一个要求目标值至少为 <em>μ</em> 的约束。将这个增广的原问题写成

<a id="b46"></a>

Ax ≤ b,  (29.47)<br>c<sup>T</sup>x ≥ μ.  (29.48)

<a id="b47"></a>

将式 (29.48) 两边同乘 −1，就能把式 (29.47)–(29.48) 改写为

<a id="b48"></a>

$$
\begin{pmatrix}A\\-c^{\mathrm T}\end{pmatrix}x\le\begin{pmatrix}b\\-\mu\end{pmatrix}.\tag{29.49}
$$

<a id="b49"></a>

这里，$\begin{pmatrix}A\\-c^{\mathrm T}\end{pmatrix}$ 表示一个 (<em>m</em>+1)×<em>n</em> 矩阵，<em>x</em> 是一个 <em>n</em> 维向量，$\begin{pmatrix}b\\-\mu\end{pmatrix}$ 表示一个 (<em>m</em> + 1) 维向量。

<a id="b50"></a>

我们断言，只要增广的原问题有一个可行解 <span style="text-decoration:overline"><em>x</em></span>，定理就得证了。为证明这一断言，注意 <span style="text-decoration:overline"><em>x</em></span> 也是未增广的原问题的一个可行解，且其目标值至少为 <em>μ</em>。再应用[引理 29.1](clrs-29-3.md#b29)，原问题的目标值至多为 <em>μ</em>，于是就完成了定理的证明。

<a id="b51"></a>

因此，只剩下证明增广后的原问题有可行解。用反证法，假设增广后的原问题不可行，即不存在满足 $\begin{pmatrix}A\\-c^{\mathrm T}\end{pmatrix}v\le\begin{pmatrix}b\\-\mu\end{pmatrix}$ 的 <em>v</em> ∈ ℝ<sup><em>n</em></sup>。可以对不等式 (29.49) 应用法尔卡斯引理（[引理 29.3](clrs-29-3.md#b40)），其中取

<a id="b52"></a>

$$
M=\begin{pmatrix}A\\-c^{\mathrm T}\end{pmatrix}\quad\text{和}\quad g=\begin{pmatrix}b\\-\mu\end{pmatrix}.
$$

<a id="b53"></a>

由于增广后的原问题不可行，法尔卡斯引理的条件 1 不成立。因此条件 2 必须成立，也就必定存在 <em>w</em> ∈ ℝ<sup><em>m</em>+1</sup>，使得 <em>w</em> ≥ 0, <em>w</em><sup>T</sup><em>M</em> = 0 且 <em>w</em><sup>T</sup><em>g</em> &lt; 0。将 <em>w</em> 写成 $w=\begin{pmatrix}\bar{y}\\\lambda\end{pmatrix}$ 的形式，其中 <span style="text-decoration:overline"><em>y</em></span> ∈ ℝ<sup><em>m</em></sup>，<em>λ</em> ∈ ℝ，且 <span style="text-decoration:overline"><em>y</em></span> ≥ 0，<em>λ</em> ≥ 0。将 <em>w</em>, <em>M</em> 和 <em>g</em> 代入条件 2，得到

<a id="b54"></a>

$$
\begin{pmatrix}\bar{y}\\\lambda\end{pmatrix}^{\mathrm T}\begin{pmatrix}A\\-c^{\mathrm T}\end{pmatrix}=0\quad\text{且}\quad\begin{pmatrix}\bar{y}\\\lambda\end{pmatrix}^{\mathrm T}\begin{pmatrix}b\\-\mu\end{pmatrix}<0.
$$

<a id="b55"></a>

将矩阵记号展开，得到

<a id="b56"></a>

$\bar y^{\mathrm T}A-\lambda c^{\mathrm T}=0\quad\text{且}\quad\bar y^{\mathrm T}b-\lambda\mu<0\,.\tag{29.50}$

<a id="b57"></a>

现在证明，(29.50) 中的要求与 <em>μ</em> 是对偶线性规划的最优目标值这一假设矛盾。分两种情况讨论。

<a id="b58"></a>

第一种情况是 <em>λ</em> = 0。此时，(29.50) 简化为

<a id="b59"></a>

$\bar y^{\mathrm T}A=0\quad\text{且}\quad\bar y^{\mathrm T}b<0\,.\tag{29.51}$

<a id="b60"></a>

现在构造一个目标值小于 <em>b</em><sup>T</sup><em>y</em><sup>\*</sup> 的对偶可行解 <em>y</em>′。对任意 <em>ϵ</em> &gt; 0，令 <em>y</em>′ = <em>y</em><sup>\*</sup> + <em>ϵ ȳ</em>。由于

<a id="b61"></a>

$\begin{aligned}(y')^{\mathrm T}A&=(y^*+\epsilon\bar y)^{\mathrm T}A\\&=(y^*)^{\mathrm T}A+\epsilon\bar y^{\mathrm T}A\\&=(y^*)^{\mathrm T}A&&\text{（根据式 (29.51)）}\\&\ge c^{\mathrm T}&&\text{（因为 }y^*\text{ 是可行解），}\end{aligned}$

<a id="b62"></a>

因此 <em>y</em>′ 是可行的。现在考虑目标值

<a id="b63"></a>

$\begin{aligned}b^{\mathrm T}y'&=b^{\mathrm T}(y^*+\epsilon\bar y)\\&=b^{\mathrm T}y^*+\epsilon b^{\mathrm T}\bar y\\&<b^{\mathrm T}y^*,\end{aligned}$

<a id="b64"></a>

其中最后一个不等式成立，是因为 <em>ϵ</em> &gt; 0，且由式 (29.51), <span style="text-decoration:overline"><em>y</em></span><sup>T</sup><em>b</em> = <em>b</em><sup>T</sup><span style="text-decoration:overline"><em>y</em></span> &lt; 0（因为 <span style="text-decoration:overline"><em>y</em></span><sup>T</sup><em>b</em> 和 <em>b</em><sup>T</sup><span style="text-decoration:overline"><em>y</em></span> 都是 <em>b</em> 与 <span style="text-decoration:overline"><em>y</em></span> 的内积），所以两者的乘积为负。这样就得到了一个目标值小于 <em>μ</em> 的对偶可行解，与 <em>μ</em> 是最优目标值矛盾。

<a id="b65"></a>

现在考虑第二种情况，即 <em>λ</em> &gt; 0。此时，将 (29.50) 中各式同除以 <em>λ</em>，得到

<a id="b66"></a>

$(\bar y^{\mathrm T}/\lambda)A-(\lambda/\lambda)c^{\mathrm T}=0\quad\text{且}\quad(\bar y^{\mathrm T}/\lambda)b-(\lambda/\lambda)\mu<0\,.\tag{29.52}$

<a id="b67"></a>

现在在 (29.52) 中令 <em>y</em>′ = <span style="text-decoration:overline"><em>y</em></span>/<em>λ</em>，得到

<a id="b68"></a>

$(y')^{\mathrm T}A=c^{\mathrm T}\quad\text{且}\quad (y')^{\mathrm T}b<\mu\,.$

<a id="b69"></a>

因此，<em>y</em>′ 是一个目标值严格小于 <em>μ</em> 的对偶可行解，产生矛盾。由此得出，增广后的原问题存在可行解，定理得证。▪

<a id="b70"></a>

### 线性规划基本定理

<a id="b71"></a>

本章最后给出线性规划基本定理，它将[定理 29.4](clrs-29-3.md#b43) 推广到线性规划可能可行或无界的情形。[练习 29.3-8](clrs-29-3.md#b90) 要求你给出证明。

<a id="b72"></a>

> 定理 29.5（线性规划基本定理）

<a id="b73"></a>

任何以标准形式给出的线性规划都属于以下三种情形之一。

<a id="b74"></a>

1\. 存在目标值有限的最优解。

<a id="b75"></a>

2\. 不可行。

<a id="b76"></a>

3\. 无界。▪

<a id="b77"></a>

### 练习

<a id="b78"></a>

<strong>29.3-1</strong> 写出第 852 页式 (29.6)–(29.10) 给出的线性规划的对偶问题。

<a id="b79"></a>

<strong>29.3-2</strong> 给定一个非标准形式的线性规划，可以先将其转换为标准形式，再求对偶。不过，直接求出对偶问题会更方便。说明如何直接求任意线性规划的对偶问题。

<a id="b80"></a>

<strong>29.3-3</strong> 写出第 862 页式 (29.25)–(29.28) 给出的最大流线性规划的对偶问题。说明如何将这个对偶问题解释为最小割问题。

<a id="b81"></a>

<strong>29.3-4</strong> 写出第 864 页式 (29.29)–(29.30) 给出的最小费用流线性规划的对偶问题。说明如何用图和流来解释这个问题。

<a id="b82"></a>

<strong>29.3-5</strong> 证明一个线性规划的对偶问题的对偶就是原线性规划。

<a id="b83"></a>

<strong>29.3-6</strong> [第 24 章](clrs-24.md)的哪一个结果可以解释为最大流问题的弱对偶性？

<a id="b84"></a>

<strong>29.3-7</strong> 考虑以下只有 1 个变量的原线性规划。

<a id="b85"></a>

在满足 <em>rx</em> ≤ <em>s x</em> ≥ 0 的约束下最大化 <em>tx</em>，其中 <em>r</em>, <em>s</em> 和 <em>t</em> 是任意实数。指出 <em>r</em>, <em>s</em> 和 <em>t</em> 分别取哪些值时，可以断定下列各项成立。

<a id="b86"></a>

1\. 原线性规划及其对偶问题都存在目标值有限的最优解。

<a id="b87"></a>

2\. 原问题可行，但对偶问题不可行。

<a id="b88"></a>

3\. 对偶问题可行，但原问题不可行。

<a id="b89"></a>

4\. 原问题和对偶问题均不可行。

<a id="b90"></a>

<strong>29.3-8</strong> 证明线性规划基本定理，即[定理 29.5](clrs-29-3.md#b72)。
