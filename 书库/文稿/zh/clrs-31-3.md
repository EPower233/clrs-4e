# 31.3 模运算

原版第 1181–1190 页 · [English](../en/clrs-31-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 31.3 模运算](../../references/clrs.pdf#page=564)

<a id="b0"></a>

非形式化地说，可以把模运算看作通常的整数运算，区别只是在做模 <em>n</em> 运算时，要把每个结果 <em>x</em> 替换为 {0, 1, …, <em>n</em> – 1} 中与 <em>x</em> 模 <em>n</em> 同余的元素（即将 <em>x</em> 替换为 <em>x</em> mod <em>n</em>）。如果只进行加法、减法和乘法，这种非形式化的模型就足够了。下面将给出一个更形式化的模运算模型，最适合在群论框架中描述。

<a id="b1"></a>

### 有限群

<a id="b2"></a>

群 (<em>S</em>, ⊕) 由集合 <em>S</em> 和定义在 <em>S</em> 上的二元运算 ⊕ 构成，并满足以下性质。

<a id="b3"></a>

1\. 封闭性。对所有 <em>a</em>, <em>b</em> ∈ <em>S</em>，都有 <em>a</em> ⊕ <em>b</em> ∈ <em>S</em>。

<a id="b4"></a>

2\. 单位元。存在一个称为群的单位元的元素 <em>e</em> ∈ <em>S</em>，使得对所有 <em>a</em> ∈ <em>S</em> 都有 <em>e</em> ⊕ <em>a</em> = <em>a</em> ⊕ <em>e</em> = <em>a</em>。

<a id="b5"></a>

3\. 结合律。对所有 <em>a</em>, <em>b</em>, <em>c</em> ∈ <em>S</em>，都有 (<em>a</em> ⊕ <em>b</em>) ⊕ <em>c</em> = <em>a</em> ⊕ (<em>b</em> ⊕ <em>c</em>)。

<a id="b6"></a>

4\. 逆元。对每个 <em>a</em> ∈ <em>S</em>，都存在唯一的元素 <em>b</em> ∈ <em>S</em>，使得 <em>a</em> ⊕ <em>b</em> = <em>b</em> ⊕ <em>a</em> = <em>e</em>。称这个元素为 <em>a</em> 的逆元。

<a id="b7"></a>

例如，考虑熟悉的整数集 ℤ 在加法运算下构成的群 (ℤ, +)，其中 0 是单位元，<em>a</em> 的逆元是 –<em>a</em>。阿贝尔群 (<em>S</em>, ⊕) 对所有 <em>a</em>, <em>b</em> ∈ <em>S</em> 都满足交换律 <em>a</em> ⊕ <em>b</em> = <em>b</em> ⊕ <em>a</em>。群 (<em>S</em>, ⊕) 的大小为 |<em>S</em>|，若 |<em>S</em>| &lt; ∞，就称 (<em>S</em>, ⊕) 为有限群。

<a id="b8"></a>

### 模加法和模乘法定义的群

<a id="b9"></a>

对于正整数 <em>n</em>，利用模 <em>n</em> 的加法和乘法可以构造两个有限阿贝尔群。这两个群都以[第 31.1 节](clrs-31-1.md)定义的整数模 <em>n</em> 的等价类为基础。

<a id="b10"></a>

要在 ℤ<sub><em>n</em></sub> 上定义群，需要合适的二元运算。我们通过重新定义普通的加法和乘法来得到这些运算。之所以能在 ℤ<sub><em>n</em></sub> 上定义加法和乘法，是因为两个整数所属的等价类唯一确定了它们的和或积所属的等价类。也就是说，若 <em>a</em> = <em>a</em>′ (mod <em>n</em>) 且 <em>b</em> = <em>b</em>′ (mod <em>n</em>)，则

<a id="b11"></a>

<em>a</em> + <em>b</em> = <em>a</em>′ + <em>b</em>′ (mod <em>n</em>),<br><em>ab</em> = <em>a</em>′<em>b</em>′ (mod <em>n</em>).

<a id="b12"></a>

因此，将模 <em>n</em> 的加法和乘法分别记为 +<sub><em>n</em></sub> 和 ·<sub><em>n</em></sub>，定义如下：

<a id="b13"></a>

\[a\]<sub>n</sub> +<sub>n</sub> \[b\]<sub>n</sub> = \[a + b\]<sub>n</sub>,  (31.19)<br>\[a\]<sub>n</sub> ·<sub>n</sub> \[b\]<sub>n</sub> = \[ab\]<sub>n</sub>.

<a id="b14"></a>

（类似地，可以用 \[<em>a</em>\]<sub><em>n</em></sub> –<sub><em>n</em></sub> \[<em>b</em>\]<sub><em>n</em></sub> = \[<em>a</em> – <em>b</em>\]<sub><em>n</em></sub> 在 ℤ<sub><em>n</em></sub> 上定义减法，但除法更复杂，下面会看到这一点。）在 ℤ<sub><em>n</em></sub> 中进行计算时，一种常见且方便的做法是用每个等价类中最小的非负元素作为该类的代表元。上述事实为这种做法提供了依据。我们对代表元照常进行加、减、乘运算，但要用每个结果 <em>x</em> 所属等价类的代表元，即 <em>x</em> mod <em>n</em>，替换该结果。

<a id="b15"></a>

(a)

| +<sub>6</sub> | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 1 | 2 | 3 | 4 | 5 |
| 1 | 1 | 2 | 3 | 4 | 5 | 0 |
| 2 | 2 | 3 | 4 | 5 | 0 | 1 |
| 3 | 3 | 4 | 5 | 0 | 1 | 2 |
| 4 | 4 | 5 | 0 | 1 | 2 | 3 |
| 5 | 5 | 0 | 1 | 2 | 3 | 4 |



(b)

| ⋅<sub>15</sub> | 1 | 2 | 4 | 7 | 8 | 11 | 13 | 14 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 2 | 4 | 7 | 8 | 11 | 13 | 14 |
| 2 | 2 | 4 | 8 | 14 | 1 | 7 | 11 | 13 |
| 4 | 4 | 8 | 1 | 13 | 2 | 14 | 7 | 11 |
| 7 | 7 | 14 | 13 | 4 | 11 | 2 | 1 | 8 |
| 8 | 8 | 1 | 2 | 11 | 4 | 13 | 14 | 7 |
| 11 | 11 | 7 | 14 | 2 | 13 | 1 | 8 | 4 |
| 13 | 13 | 11 | 7 | 1 | 14 | 8 | 4 | 2 |
| 14 | 14 | 13 | 11 | 8 | 7 | 4 | 2 | 1 |

<a id="b16"></a>

<strong>[图 31.2](clrs-31-3.md#b15)</strong> 两个有限群。各等价类用其代表元表示。(a) 群 (ℤ<sub>6</sub>, +<sub>6</sub>)。(b) 群 (ℤ<sub>15</sub><sup>\*</sup>, ·<sub>15</sub>)。

<a id="b17"></a>

利用上述模 <em>n</em> 加法的定义，将模 n 的加法群定义为 (ℤ<sub><em>n</em></sub>, +<sub><em>n</em></sub>)。模 <em>n</em> 的加法群的大小为 |ℤ<sub><em>n</em></sub>| = <em>n</em>。[图 31.2](clrs-31-3.md#b15)(a) 给出了群 (ℤ<sub>6</sub>, +<sub>6</sub>) 的运算表。

<a id="b18"></a>

> 定理 31.12

<a id="b19"></a>

系统 (ℤ<sub><em>n</em></sub>, +<sub><em>n</em></sub>) 是一个有限阿贝尔群。

<a id="b20"></a>

证明　式 (31.19) 表明 (ℤ<sub><em>n</em></sub>, +<sub><em>n</em></sub>) 具有封闭性。+<sub><em>n</em></sub> 的结合律和交换律可由 + 的结合律和交换律推出：

<a id="b21"></a>

(\[<em>a</em>\]<sub><em>n</em></sub> +<sub><em>n</em></sub> \[<em>b</em>\]<sub><em>n</em></sub>) +<sub><em>n</em></sub> \[<em>c</em>\]<sub><em>n</em></sub> = \[<em>a</em> + <em>b</em>\]<sub><em>n</em></sub> +<sub><em>n</em></sub> \[<em>c</em>\]<sub><em>n</em></sub><br>= \[(<em>a</em> + <em>b</em>) + <em>c</em>\]<sub><em>n</em></sub><br>= \[<em>a</em> + (<em>b</em> + <em>c</em>)\]<sub><em>n</em></sub><br>= \[<em>a</em>\]<sub><em>n</em></sub> +<sub><em>n</em></sub> \[<em>b</em> + <em>c</em>\]<sub><em>n</em></sub><br>= \[<em>a</em>\]<sub><em>n</em></sub> +<sub><em>n</em></sub> (\[<em>b</em>\]<sub><em>n</em></sub> +<sub><em>n</em></sub> \[<em>c</em>\]<sub><em>n</em></sub>),

<a id="b22"></a>

\[<em>a</em>\]<sub><em>n</em></sub> +<sub><em>n</em></sub> \[<em>b</em>\]<sub><em>n</em></sub> = \[<em>a</em> + <em>b</em>\]<sub><em>n</em></sub><br>= \[<em>b</em> + <em>a</em>\]<sub><em>n</em></sub><br>= \[<em>b</em>\]<sub><em>n</em></sub> +<sub><em>n</em></sub> \[<em>a</em>\]<sub><em>n</em></sub>.

<a id="b23"></a>

(ℤ<sub><em>n</em></sub>, +<sub><em>n</em></sub>) 的单位元是 0（即 \[0\]<sub><em>n</em></sub>）。元素 <em>a</em>（即 \[<em>a</em>\]<sub><em>n</em></sub>）的（加法）逆元是元素 –<em>a</em>（即 \[–<em>a</em>\]<sub><em>n</em></sub> 或 \[<em>n</em> – <em>a</em>\]<sub><em>n</em></sub>），因为 \[<em>a</em>\]<sub><em>n</em></sub> +<sub><em>n</em></sub> \[–<em>a</em>\]<sub><em>n</em></sub> = \[<em>a</em> – <em>a</em>\]<sub><em>n</em></sub> = \[0\]<sub><em>n</em></sub>。▪

<a id="b24"></a>

利用模 <em>n</em> 的乘法的定义，将模 n 的乘法群定义为 (ℤ<sub>n</sub><sup>\*</sup>, ·<sub>n</sub>)。该群的元素组成集合 ℤ<sub>n</sub><sup>\*</sup>，即 ℤ<sub><em>n</em></sub> 中与 <em>n</em> 互素的所有元素构成的集合，因此每个元素在模 <em>n</em> 下都有唯一的逆元：

<a id="b25"></a>

ℤ<sub>n</sub><sup>\*</sup> = {\[a\]<sub>n</sub> ∈ ℤ<sub>n</sub> : gcd(a, n) = 1}.

<a id="b26"></a>

要说明 ℤ<sub>n</sub><sup>\*</sup> 有明确定义，注意当 0 ≤ <em>a</em> &lt; <em>n</em> 时，对所有整数 <em>k</em> 都有 <em>a</em> = (<em>a</em> + <em>kn</em>) (mod <em>n</em>)。因此，由[练习 31.2-3](clrs-31-2.md#b55) 可知，若 gcd(<em>a</em>, <em>n</em>) = 1，则对所有整数 <em>k</em> 都有 gcd(<em>a</em> + <em>kn</em>, <em>n</em>) = 1。由于 \[<em>a</em>\]<sub><em>n</em></sub> = {<em>a</em> + <em>kn</em> : <em>k</em> ∈ ℤ}，集合 ℤ<sub>n</sub><sup>\*</sup> 有明确定义。下面是这种群的一个例子

<a id="b27"></a>

ℤ<sub>15</sub><sup>\*</sup> = {1, 2, 4, 7, 8, 11, 13, 14},

<a id="b28"></a>

其中，群运算是模 15 乘法。（我们把元素 \[<em>a</em>\]<sub>15</sub> 记作 <em>a</em>，例如把 [\[7\]](clrs-bibliography.md#b6)<sub>15</sub> 记作 7。）[图 31.2](clrs-31-3.md#b15)(b) 给出了群 (ℤ<sub>15</sub><sup>\*</sup>, ·<sub>15</sub>)。例如，在 ℤ<sub>15</sub><sup>\*</sup> 中有 8 · 11 = 13 (mod 15)。这个群的单位元为 1。

<a id="b29"></a>

> 定理 31.13

<a id="b30"></a>

系统 (ℤ<sub>n</sub><sup>\*</sup>, ·<sub>n</sub>) 是有限阿贝尔群。

<a id="b31"></a>

证明 由[定理 31.6](clrs-31-1.md#b51) 可知，(ℤ<sub>n</sub><sup>\*</sup>, ·<sub>n</sub>) 具有封闭性。对 ·<sub><em>n</em></sub> 的结合性和交换性的证明与[定理 31.12](clrs-31-3.md#b18) 的证明中对 +<sub><em>n</em></sub> 的证明类似。单位元是 [\[1\]](clrs-bibliography.md#b0)<sub><em>n</em></sub>。为证明逆元存在，设 <em>a</em> 是 ℤ<sub>n</sub><sup>\*</sup> 的一个元素，且 EXTENDED-EUCLID(<em>a</em>, <em>n</em>) 返回 (<em>d</em>, <em>x</em>, <em>y</em>)。由于 a ∈ ℤ<sub>n</sub><sup>\*</sup>，有 <em>d</em> = 1，且

<a id="b32"></a>

ax + ny = 1,  (31.20)

<a id="b33"></a>

或者等价地，<em>ax</em> = 1 (mod <em>n</em>)。

<a id="b34"></a>

因此，\[<em>x</em>\]<sub><em>n</em></sub> 是 \[<em>a</em>\]<sub><em>n</em></sub> 模 <em>n</em> 的一个乘法逆元。此外，我们断言 \[x\]<sub>n</sub> ∈ ℤ<sub>n</sub><sup>\*</sup>。这是因为式 (31.20) 表明 <em>x</em> 和 <em>n</em> 的最小正线性组合必定为 1。于是由[定理 31.2](clrs-31-1.md#b33) 得 gcd(<em>x</em>, <em>n</em>) = 1。逆元唯一性的证明留到[第 31.4 节](clrs-31-4.md)的[推论 31.26](clrs-31-4.md#b42) 中给出。▪

<a id="b35"></a>

下面举例说明如何计算乘法逆元。设 <em>a</em> = 5 且 <em>n</em> = 11。那么 EXTENDED-EUCLID(<em>a</em>, <em>n</em>) 返回 (<em>d</em>, <em>x</em>, <em>y</em>) = (1, –2, 1)，故 1 = 5 · (–2) + 11 · 1。因此，\[–2\]<sub>11</sub>（即 [\[9\]](clrs-bibliography.md#b8)<sub>11</sub>）就是 [\[5\]](clrs-bibliography.md#b4)<sub>11</sub> 的乘法逆元。

<a id="b36"></a>

在本章余下部分讨论群 (ℤ<sub><em>n</em></sub>, +<sub><em>n</em></sub>) 和 (ℤ<sub>n</sub><sup>\*</sup>, ·<sub>n</sub>) 时，为方便起见，沿用以代表元表示等价类的做法，并分别用通常的算术记号 + 和 ·（或并置两个元素，即 <em>ab</em> = <em>a</em> · <em>b</em>）表示运算 +<sub><em>n</em></sub> 和 ·<sub><em>n</em></sub>。另外，模 <em>n</em> 的同余式也可以理解为 ℤ<sub><em>n</em></sub> 中的等式。例如，下面两种说法等价。

<a id="b37"></a>

<em>ax</em> = <em>b</em> (mod <em>n</em>)

<a id="b38"></a>

以及

<a id="b39"></a>

\[<em>a</em>\]<sub><em>n</em></sub> ·<sub><em>n</em></sub> \[<em>x</em>\]<sub><em>n</em></sub> = \[<em>b</em>\]<sub><em>n</em></sub>.

<a id="b40"></a>

为进一步简化记号，如果从上下文可以知道运算 ⊕ 是什么，有时就把群 (<em>S</em>, ⊕) 简称为 <em>S</em>。因此，可以将群 (ℤ<sub><em>n</em></sub>, +<sub><em>n</em></sub>) 和 (ℤ<sub>n</sub><sup>\*</sup>, ·<sub>n</sub>) 分别简称为 ℤ<sub><em>n</em></sub> 和 ℤ<sub>n</sub><sup>\*</sup>。

<a id="b41"></a>

用 (<em>a</em><sup>−1</sup> mod <em>n</em>) 表示元素 <em>a</em> 的（乘法）逆元。ℤ<sub>n</sub><sup>\*</sup> 中的除法用等式 <em>a</em>/<em>b</em> = <em>ab</em><sup>−1</sup> (mod <em>n</em>) 定义。例如，在 ℤ<sub>15</sub><sup>\*</sup> 中，由于 7 · 13 = 91 = 1 (mod 15)，有 7<sup>−1</sup> = 13 (mod 15)，因而 2/7 = 2 · 13 = 11 (mod 15)。

<a id="b42"></a>

ℤ<sub>n</sub><sup>\*</sup> 的大小记为 <em>ϕ</em>(<em>n</em>)。这个函数称为欧拉函数，满足等式

<a id="b43"></a>

$$
\phi(n)=n\prod_{p\text{ 为素数且 }p\mid n}\left(1-\frac1p\right),\tag{31.21}
$$

<a id="b44"></a>

其中 <em>p</em> 遍取整除 <em>n</em> 的所有素数（若 <em>n</em> 是素数，则包括 <em>n</em> 本身）。这里不证明这一公式。直观地看，先列出 <em>n</em> 个余数 {0, 1, …, <em>n</em> – 1}，再对整除 <em>n</em> 的每个素数 <em>p</em>，从表中划去所有 <em>p</em> 的倍数。例如，由于 45 的素因子是 3 和 5，

<a id="b45"></a>

$$
\begin{aligned}\phi(45)&=45\left(1-\frac13\right)\left(1-\frac15\right)\\&=45\left(\frac23\right)\left(\frac45\right)\\&=24.\end{aligned}
$$

<a id="b46"></a>

若 <em>p</em> 为素数，则 ℤ<sub>p</sub><sup>\*</sup> = {1, 2, …, p − 1}，且

<a id="b47"></a>

$$
\begin{aligned}\phi(p)&=p\left(1-\frac1p\right)\\&=p-1.\end{aligned}\tag{31.22}
$$

<a id="b48"></a>

若 <em>n</em> 是合数，则 <em>ϕ</em>(<em>n</em>) &lt; <em>n</em> – 1，不过可以证明

<a id="b49"></a>

$$
\phi(n)>\frac{n}{e^\gamma\ln\ln n+3/\ln\ln n}\tag{31.23}
$$

<a id="b50"></a>

其中 <em>n</em> ≥ 3，<em>γ</em> = 0.5772156649 … 是欧拉常数。当 <em>n</em> &gt; 5 时，一个较简单（但较松）的下界为

<a id="b51"></a>

$$
\phi(n)>\frac{n}{6\ln\ln n}.\tag{31.24}
$$

<a id="b52"></a>

下界 (31.23) 基本上已经是可能达到的最好下界，因为

<a id="b53"></a>

$$
\liminf_{n\to\infty}\frac{\phi(n)}{n/\ln\ln n}=e^{-\gamma}.\tag{31.25}
$$

<a id="b54"></a>

### 子群

<a id="b55"></a>

若 (<em>S</em>, ⊕) 是群，<em>S</em>′ ⊆ <em>S</em>，且 (<em>S</em>′, ⊕) 也是群，则 (<em>S</em>′, ⊕) 是 (<em>S</em>, ⊕) 的子群。例如，在加法运算下，偶数集构成整数集的一个子群。下面的定理为识别子群提供了一个有用的工具，证明留作[练习 31.3-3](clrs-31-3.md#b92)。

<a id="b56"></a>

> 定理 31.14（有限群的非空封闭子集是子群）

<a id="b57"></a>

若 (<em>S</em>, ⊕) 是有限群，<em>S</em>′ 是 <em>S</em> 的任意非空子集，且对所有 <em>a</em>, <em>b</em> ∈ <em>S</em>′ 都有 <em>a</em> ⊕ <em>b</em> ∈ <em>S</em>′，则 (<em>S</em>′, ⊕) 是 (<em>S</em>, ⊕) 的子群。▪

<a id="b58"></a>

例如，集合 {0, 2, 4, 6} 构成 ℤ<sub>8</sub> 的一个子群，因为它非空且对运算 + 封闭（即对 +<sub>8</sub> 封闭）。

<a id="b59"></a>

下面的定理对子群的大小给出了一个极为有用的限制条件，这里略去证明。

<a id="b60"></a>

> 定理 31.15（拉格朗日定理）

<a id="b61"></a>

若 (<em>S</em>, ⊕) 是有限群，(<em>S</em>′, ⊕) 是 (<em>S</em>, ⊕) 的子群，则 |<em>S</em>′| 是 |<em>S</em>| 的约数。▪

<a id="b62"></a>

群 <em>S</em> 的子群 <em>S</em>′ 若满足 <em>S</em>′ ≠ <em>S</em>，则称之为真子群。[第 31.8 节](clrs-31-8.md)分析 Miller-Rabin 素性测试过程时将用到下面的推论。

<a id="b63"></a>

> 推论 31.16

<a id="b64"></a>

若 <em>S</em>′ 是有限群 <em>S</em> 的真子群，则 |<em>S</em>′| ≤ |<em>S</em>|/2。▪

<a id="b65"></a>

### 由单个元素生成的子群

<a id="b66"></a>

[定理 31.14](clrs-31-3.md#b56) 提供了构造有限群 (<em>S</em>, ⊕) 的子群的一种直接方法：选取一个元素 <em>a</em>，取出利用群运算从 <em>a</em> 能生成的所有元素。具体来说，对 <em>k</em> ≥ 1，将 <em>a</em><sup>(<em>k</em>)</sup> 定义为

<a id="b67"></a>

$$
a^{(k)}=\bigoplus_{i=1}^k a=\underbrace{a\oplus a\oplus\cdots\oplus a}_{k}.
$$

<a id="b68"></a>

例如，在群 ℤ<sub>6</sub> 中取 <em>a</em> = 2，得到序列

<a id="b69"></a>

<em>a</em><sup>(1)</sup>, <em>a</em><sup>(2)</sup>, <em>a</em><sup>(3)</sup>, … = 2, 4, 0, 2, 4, 0, 2, 4, 0, ….

<a id="b70"></a>

在群 ℤ<sub><em>n</em></sub> 中有 <em>a</em><sup>(<em>k</em>)</sup> = <em>ka</em> mod <em>n</em>，在群 ℤ<sub>n</sub><sup>\*</sup> 中有 <em>a</em><sup>(<em>k</em>)</sup> = <em>a</em><sup><em>k</em></sup> mod <em>n</em>。由 a 生成的子群记为 〈<em>a</em>〉 或 (〈<em>a</em>〉, ⊕)，定义为

<a id="b71"></a>

〈<em>a</em>〉 = {<em>a</em><sup>(<em>k</em>)</sup> : <em>k</em> ≥ 1}.

<a id="b72"></a>

我们说 <em>a</em> 生成子群 〈<em>a</em>〉，或者说 <em>a</em> 是 〈<em>a</em>〉 的一个生成元。由于 <em>S</em> 是有限的，〈<em>a</em>〉 是 <em>S</em> 的有限子集，可能包含 <em>S</em> 的全部元素。由于 ⊕ 的结合律意味着

<a id="b73"></a>

<em>a</em><sup>(<em>i</em>)</sup> ⊕ <em>a</em><sup>(<em>j</em>)</sup> = <em>a</em><sup>(<em>i</em>+<em>j</em>)</sup>,

<a id="b74"></a>

因此 〈<em>a</em>〉 是封闭的，从而由定理 31.14, 〈<em>a</em>〉 是 <em>S</em> 的子群。例如，在 ℤ<sub>6</sub> 中有

<a id="b75"></a>

〈0〉 = {0},<br>〈1〉 = {0, 1, 2, 3, 4, 5},<br>〈2〉 = {0, 2, 4}.

<a id="b76"></a>

类似地，在 ℤ<sub>7</sub><sup>\*</sup> 中有

<a id="b77"></a>

〈1〉 = {1},<br>〈2〉 = {1, 2, 4},<br>〈3〉 = {1, 2, 3, 4, 5, 6}.

<a id="b78"></a>

<em>a</em>（在群 <em>S</em> 中）的阶记为 ord(<em>a</em>)，定义为使 <em>a</em><sup>(<em>t</em>)</sup> = <em>e</em> 成立的最小正整数 <em>t</em>。（回顾一下，<em>e</em> ∈ <em>S</em> 是群的单位元。）

<a id="b79"></a>

> 定理 31.17

<a id="b80"></a>

对任意有限群 (<em>S</em>, ⊕) 和任意 <em>a</em> ∈ <em>S</em>，<em>a</em> 的阶等于它所生成的子群的大小，即 ord(<em>a</em>) = |〈<em>a</em>〉|。

<a id="b81"></a>

证明　设 <em>t</em> = ord(<em>a</em>)。由于 <em>a</em><sup>(<em>t</em>)</sup> = <em>e</em> 且对 <em>k</em> ≥ 1 有 <em>a</em><sup>(<em>t</em>+<em>k</em>)</sup> = <em>a</em><sup>(<em>t</em>)</sup> ⊕ <em>a</em><sup>(<em>k</em>)</sup> = <em>a</em><sup>(<em>k</em>)</sup>，若 <em>i</em> &gt; <em>t</em>，就存在某个 <em>j</em> &lt; <em>i</em> 使得 <em>a</em><sup>(<em>i</em>)</sup> = <em>a</em><sup>(<em>j</em>)</sup>。因此，用 <em>a</em> 生成元素时，在 <em>a</em><sup>(<em>t</em>)</sup> 之后不会再出现新元素。于是 〈<em>a</em>〉 = {<em>a</em><sup>(1)</sup>, <em>a</em><sup>(2)</sup>, …, <em>a</em><sup>(<em>t</em>)</sup>}，故 |〈<em>a</em>〉| ≤ <em>t</em>。为了证明 |〈<em>a</em>〉| ≥ <em>t</em>，我们来证明序列 <em>a</em><sup>(1)</sup>, <em>a</em><sup>(2)</sup>, …, <em>a</em><sup>(<em>t</em>)</sup> 的各个元素互不相同。用反证法，假设存在满足 1 ≤ <em>i</em> &lt; <em>j</em> ≤ <em>t</em> 的 <em>i</em> 和 <em>j</em>，使 <em>a</em><sup>(<em>i</em>)</sup> = <em>a</em><sup>(<em>j</em>)</sup> 成立。那么，对 <em>k</em> ≥ 0 有 <em>a</em><sup>(<em>i</em>+<em>k</em>)</sup> = <em>a</em><sup>(<em>j</em>+<em>k</em>)</sup>。但由此等式可得 <em>a</em><sup>(<em>i</em>+(<em>t</em>–<em>j</em>))</sup> = <em>a</em><sup>(<em>j</em>+(<em>t</em>–<em>j</em>))</sup> = <em>e</em>，产生矛盾，因为 <em>i</em> + (<em>t</em> – <em>j</em>) &lt; <em>t</em>，而 <em>t</em> 是满足 <em>a</em><sup>(<em>t</em>)</sup> = <em>e</em> 的最小正整数。因此，序列 <em>a</em><sup>(1)</sup>, <em>a</em><sup>(2)</sup>, …, <em>a</em><sup>(<em>t</em>)</sup> 的各个元素互不相同，且 |〈<em>a</em>〉| ≥ <em>t</em>。由此可知 ord(<em>a</em>) = |〈<em>a</em>〉|。▪

<a id="b82"></a>

> 推论 31.18

<a id="b83"></a>

序列 <em>a</em><sup>(1)</sup>, <em>a</em><sup>(2)</sup>, … 是周期序列，周期为 <em>t</em> = ord(<em>a</em>)，也就是说，<em>a</em><sup>(<em>i</em>)</sup> = <em>a</em><sup>(<em>j</em>)</sup> 当且仅当 <em>i</em> = <em>j</em> (mod <em>t</em>)。▪

<a id="b84"></a>

与上述推论一致，我们将 <em>a</em><sup>(0)</sup> 定义为 <em>e</em>，并对所有整数 <em>i</em> 将 <em>a</em><sup>(<em>i</em>)</sup> 定义为 <em>a</em><sup>(<em>i</em> mod <em>t</em>)</sup>，其中 <em>t</em> = ord(<em>a</em>)。

<a id="b85"></a>

> 推论 31.19

<a id="b86"></a>

若 (<em>S</em>, ⊕) 是单位元为 <em>e</em> 的有限群，则对所有 <em>a</em> ∈ <em>S</em>，有

<a id="b87"></a>

<em>a</em><sup>(|<em>S</em>|)</sup> = <em>e</em>.

<a id="b88"></a>

证明　由拉格朗日定理（[定理 31.15](clrs-31-3.md#b60)）可知 ord(<em>a</em>) | |<em>S</em>|，因此 |<em>S</em>| = 0 (mod <em>t</em>)，其中 <em>t</em> = ord(<em>a</em>)。故 <em>a</em><sup>(|<em>S</em>|)</sup> = <em>a</em><sup>(0)</sup> = <em>e</em>。▪

<a id="b89"></a>

### 练习

<a id="b90"></a>

<strong>31.3-1</strong> 列出群 (ℤ<sub>4</sub>, +<sub>4</sub>) 和 (ℤ<sub>5</sub><sup>\*</sup>, ·<sub>5</sub>) 的群运算表。在 ℤ<sub>4</sub> 和 ℤ<sub>5</sub><sup>\*</sup> 之间给出一个一一对应 <em>f</em>，使得 <em>a</em>+<em>b</em> = <em>c</em> (mod 4) 当且仅当 <em>f</em>(<em>a</em>)·<em>f</em>(<em>b</em>) = <em>f</em>(<em>c</em>) (mod 5)，从而证明这两个群同构。

<a id="b91"></a>

<strong>31.3-2</strong> 列出 ℤ<sub>9</sub> 和 ℤ<sub>13</sub><sup>\*</sup> 的所有子群。

<a id="b92"></a>

<strong>31.3-3</strong> 证明[定理 31.14](clrs-31-3.md#b56)。

<a id="b93"></a>

<strong>31.3-4</strong> 证明若 <em>p</em> 为素数且 <em>e</em> 为正整数，则

<a id="b94"></a>

<em>ϕ</em>(<em>p</em><sup><em>e</em></sup>) = <em>p</em><sup><em>e</em>–1</sup>(<em>p</em> – 1).

<a id="b95"></a>

<strong>31.3-5</strong> 证明对任意整数 <em>n</em> &gt; 1 和任意 a ∈ ℤ<sub>n</sub><sup>\*</sup>，由 <em>f</em><sub><em>a</em></sub>(<em>x</em>) = <em>ax</em> mod <em>n</em> 定义的函数 f<sub>a</sub> : ℤ<sub>n</sub><sup>\*</sup> → ℤ<sub>n</sub><sup>\*</sup> 是 ℤ<sub>n</sub><sup>\*</sup> 上的一个置换。
