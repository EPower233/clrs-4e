# 31.1 数论基本概念

原版第 1166–1174 页 · [English](../en/clrs-31-1.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 31.1 基础数论概念 · 第 557 页

<a id="b0"></a>

本节简要回顾初等数论中与整数集 ℤ = {…, –2, –1, 0, 1, 2, …} 和自然数集 ℕ = {0, 1, 2, …} 有关的概念。

<a id="b1"></a>

### 整除性与因数

<a id="b2"></a>

一个整数能被另一个整数整除是数论中的关键概念。记号 <em>d</em> | <em>a</em>（读作“<em>d</em> 整除 <em>a</em>”）表示存在整数 <em>k</em>，使得 <em>a</em> = <em>kd</em>。每个整数都整除 0。若 <em>a</em> &gt; 0 且 <em>d</em> | <em>a</em>，则 |<em>d</em>| ≤ |<em>a</em>|。若 <em>d</em> | <em>a</em>，也称 <em>a</em> 是 <em>d</em> 的倍数。若 <em>d</em> 不能整除 <em>a</em>，就记作 <em>d</em> ∤ <em>a</em>。

<a id="b3"></a>

若 <em>d</em> | <em>a</em> 且 <em>d</em> ≥ 0，则 <em>d</em> 是 <em>a</em> 的一个因数。由于 <em>d</em> | <em>a</em> 当且仅当 −<em>d</em> | <em>a</em>，不失一般性，我们规定 <em>a</em> 的因数为非负数，同时须知 <em>a</em> 的任意因数的相反数也整除 <em>a</em>。非零整数 <em>a</em> 的因数至少为 1，且不大于 |<em>a</em>|。例如，24 的因数为 1、2、3、4、6、8、12 和 24。

<a id="b4"></a>

每个正整数 <em>a</em> 都能被平凡因数 1 和 <em>a</em> 整除。<em>a</em> 的非平凡因数称为 <em>a</em> 的因子。例如，20 的因子为 2、4、5 和 10。

<a id="b5"></a>

### 素数与合数

<a id="b6"></a>

若整数 <em>a</em> &gt; 1 的因数只有平凡因数 1 和 <em>a</em>，就称它为素数。素数有许多特殊的性质，在数论中起着至关重要的作用。前 20 个素数依次为

<a id="b7"></a>

2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71.

<a id="b8"></a>

[练习 31.1-2](clrs-31-1.md#b75) 要求你证明素数有无穷多个。若整数 <em>a</em> &gt; 1 不是素数，就称它为合数。例如，39 是合数，因为 3 | 39。我们称整数 1 为单位，它既不是素数，也不是合数。类似地，整数 0 和所有负整数也既不是素数，又不是合数。

<a id="b9"></a>

### 带余除法定理、余数与同余

<a id="b10"></a>

给定整数 <em>n</em>，可以将整数划分成两类，一类是 <em>n</em> 的倍数，另一类不是 <em>n</em> 的倍数。将不是 <em>n</em> 的倍数的那些整数按除以 <em>n</em> 的余数分类，就能细化这一划分，数论中的许多内容都建立在这种细分之上。下面的定理为这一细分提供了基础。这里省略证明（可参阅 Niven 和 Zuckerman [\[345\]](clrs-bibliography-301.md#b44) 等人的著作）。

<a id="b11"></a>

> 定理 31.1（带余除法定理）

<a id="b12"></a>

对于任意整数 <em>a</em> 和任意正整数 <em>n</em>，存在唯一的整数 <em>q</em> 和 <em>r</em>，使得 0 ≤ <em>r</em> &lt; <em>n</em> 且 <em>a</em> = <em>qn</em> + <em>r</em>。▪

<a id="b13"></a>

<em>q</em> = ⌊<em>a</em>/<em>n</em>⌋ 是除法的商，<em>r</em> = <em>a</em> mod <em>n</em> 是除法的余数（或称剩余），因此 <em>n</em> | <em>a</em> 当且仅当 <em>a</em> mod <em>n</em> = 0。

<a id="b14"></a>

根据模 <em>n</em> 的余数，可以将整数划分为 <em>n</em> 个等价类。包含整数 <em>a</em> 的模 n 等价类为

<a id="b15"></a>

$$
[a]_{n} = \{ a + kn : k \in  \mathbb{Z} \} .
$$

<a id="b16"></a>

例如，[\[3\]](clrs-bibliography.md#b2)<sub>7</sub> = {…, –11, –4, 3, 10, 17, …}，而 \[–4\]<sub>7</sub> 和 [\[10\]](clrs-bibliography.md#b9)<sub>7</sub> 也都表示这个集合。按照第 64 页定义的记号，写成 <em>a</em> ∈ \[<em>b</em>\]<sub><em>n</em></sub> 与写成 <em>a</em> = <em>b</em> (mod <em>n</em>) 含义相同。所有这类等价类组成的集合为

<a id="b17"></a>

$$
\mathbb{Z} _{n} = \{ [a]_{n} : 0 \le  a \le  n - 1\} .\tag{31.1}
$$

<a id="b18"></a>

当你看到定义

<a id="b19"></a>

$$
\mathbb{Z} _{n} = \{ 0,\allowbreak  1,\allowbreak  \ldots ,\allowbreak  n - 1\} ,\allowbreak \tag{31.2}
$$

<a id="b20"></a>

应将其理解为与式 (31.1) 等价，其中 0 代表 \[0\]<sub><em>n</em></sub>, 1 代表 [\[1\]](clrs-bibliography.md#b0)<sub><em>n</em></sub>，依此类推。每个等价类都用其中最小的非负元素来代表。不过，你应当始终记住这些记号背后的等价类。例如，当我们说 −1 是 ℤ<sub><em>n</em></sub> 的一个成员时，实际指的是 \[<em>n</em> – 1\]<sub><em>n</em></sub>，因为 −1 = <em>n</em> – 1 (mod <em>n</em>)。

<a id="b21"></a>

### 公因数与最大公因数

<a id="b22"></a>

如果 <em>d</em> 是 <em>a</em> 的因数，且 <em>d</em> 也是 <em>b</em> 的因数，那么 <em>d</em> 就是 <em>a</em> 和 <em>b</em> 的公因数。例如，30 的因数为 1、2、3、5、6、10、15 和 30，因此 24 和 30 的公因数为 1、2、3 和 6。任意两个整数都有公因数 1。

<a id="b23"></a>

公因数的一个重要性质是

<a id="b24"></a>

$$
if d ∣ a \mathrm{and} d ∣ b,\allowbreak  \mathrm{then} d ∣ (a + b) \mathrm{and} d ∣ (a - b).\tag{31.3}
$$

<a id="b25"></a>

更一般地，对任意整数 <em>x</em> 和 <em>y</em>，

<a id="b26"></a>

$$
if d ∣ a \mathrm{and} d ∣ b,\allowbreak  \mathrm{then} d ∣ (ax + by).\tag{31.4}
$$

<a id="b27"></a>

此外，若 <em>a</em> | <em>b</em>，则 |<em>a</em>| ≤ |<em>b</em>| 或 <em>b</em> = 0，从而可得

<a id="b28"></a>

$$
if a ∣ b \mathrm{and} b ∣ a,\allowbreak  \mathrm{then} a = ±b.\tag{31.5}
$$

<a id="b29"></a>

不全为 0 的两个整数 <em>a</em> 和 <em>b</em> 的最大公因数记为 gcd(<em>a</em>, <em>b</em>)，它是 <em>a</em> 和 <em>b</em> 的所有公因数中最大的一个。例如，gcd(24, 30) = 6，gcd(5, 7) = 1，gcd(0, 9) = 9。若 <em>a</em> 和 <em>b</em> 都非零，则 gcd(<em>a</em>, <em>b</em>) 是介于 1 与 min {|<em>a</em>|, |<em>b</em>|} 之间的整数。我们将 gcd(0, 0) 定义为 0，从而使 gcd 函数的标准性质（如下文的式 (31.9)）普遍成立。

<a id="b30"></a>

[练习 31.1-9](clrs-31-1.md#b86) 要求你证明 gcd 函数的以下基本性质。

<a id="b31"></a>

$$
\gcd (a,\allowbreak  b) = \gcd (b,\allowbreak  a),\allowbreak \tag{31.6}
$$



$$
\gcd (a,\allowbreak  b) = \gcd (-a,\allowbreak  b),\allowbreak \tag{31.7}
$$



$$
\gcd (a,\allowbreak  b) = \gcd (|a|,\allowbreak  |b|),\allowbreak \tag{31.8}
$$



$$
\gcd (a,\allowbreak  0) = |a|,\allowbreak \tag{31.9}
$$



$$
\gcd (a,\allowbreak  ka) = |a|\quad \mathrm{for} \mathrm{any} k \in  \mathbb{Z} .\tag{31.10}
$$

<a id="b32"></a>

下面的定理给出了刻画 gcd(<em>a</em>, <em>b</em>) 的另一种有用方式。

<a id="b33"></a>

> 定理 31.2

<a id="b34"></a>

如果 <em>a</em> 和 <em>b</em> 是任意两个不全为零的整数，那么 gcd(<em>a</em>, <em>b</em>) 就是 <em>a</em> 和 <em>b</em> 的线性组合构成的集合 {<em>ax</em> + by : <em>x</em>, <em>y</em> ∈ ℤ} 中最小的正元素。

<a id="b35"></a>

证明　设 <em>s</em> 为 <em>a</em> 和 <em>b</em> 的这类线性组合中的最小正值，并设对于某些 <em>x</em>, <em>y</em> ∈ ℤ，有 <em>s</em> = <em>ax</em> + by。令 <em>q</em> = ⌊<em>a</em>/<em>s</em>⌋。于是，由第 64 页的式 (3.11) 可得

<a id="b36"></a>

$$
\begin{aligned}a \bmod  s &= a - qs\\&= a - q(ax + by)\\&= a (1 - qx) + b (-qy),\allowbreak\end{aligned}
$$

<a id="b37"></a>

因而 <em>a</em> mod <em>s</em> 也是 <em>a</em> 和 <em>b</em> 的线性组合。由于 <em>s</em> 是这类线性组合中最小的正值，且 0 ≤ <em>a</em> mod <em>s</em> &lt; <em>s</em>（第 64 页的不等式 (3.12)），所以 <em>a</em> mod <em>s</em> 不可能为正。因此，<em>a</em> mod <em>s</em> = 0。于是有 <em>s</em> | <em>a</em>，类似地可得 <em>s</em> | <em>b</em>。可见 <em>s</em> 是 <em>a</em> 和 <em>b</em> 的公因数，从而 gcd(<em>a</em>, <em>b</em>) ≥ <em>s</em>。根据定义，gcd(<em>a</em>, <em>b</em>) 同时整除 <em>a</em> 和 <em>b</em>，而 <em>s</em> 按定义是 <em>a</em> 和 <em>b</em> 的线性组合。因此，式 (31.4) 意味着 gcd(<em>a</em>, <em>b</em>) | <em>s</em>。但由 gcd(<em>a</em>, <em>b</em>) | <em>s</em> 和 <em>s</em> &gt; 0 可知 gcd(<em>a</em>, <em>b</em>) ≤ <em>s</em>。结合 gcd(<em>a</em>, <em>b</em>) ≥ <em>s</em> 和 gcd(<em>a</em>, <em>b</em>) ≤ <em>s</em> 可得 gcd(<em>a</em>, <em>b</em>) = <em>s</em>。我们得出结论，<em>a</em> 和 <em>b</em> 的最小正线性组合 <em>s</em> 也是它们的最大公因数。▪

<a id="b38"></a>

[定理 31.2](clrs-31-1.md#b33) 导出三个有用的推论。

<a id="b39"></a>

> 推论 31.3

<a id="b40"></a>

对任意整数 <em>a</em> 和 <em>b</em>，若 <em>d</em> | <em>a</em> 且 <em>d</em> | <em>b</em>，则 <em>d</em> | gcd(<em>a</em>, <em>b</em>)。

<a id="b41"></a>

证明　由于 gcd(<em>a</em>, <em>b</em>) 是 <em>a</em> 和 <em>b</em> 的线性组合，由式 (31.4) 和[定理 31.2](clrs-31-1.md#b33) 即可得出本推论。▪

<a id="b42"></a>

> 推论 31.4

<a id="b43"></a>

对所有整数 <em>a</em> 和 <em>b</em> 以及任意非负整数 <em>n</em>，都有

<a id="b44"></a>

$$
\gcd (an,\allowbreak  bn) = n \gcd (a,\allowbreak  b).
$$

<a id="b45"></a>

证明　若 <em>n</em> = 0，推论显然成立。若 <em>n</em> &gt; 0，则 gcd(an, <em>bn</em>) 是集合 {anx + bny : <em>x</em>, <em>y</em> ∈ ℤ} 中最小的正元素，它又是集合 {<em>ax</em> + by : <em>x</em>, <em>y</em> ∈ ℤ} 中最小的正元素的 <em>n</em> 倍。▪

<a id="b46"></a>

> 推论 31.5

<a id="b47"></a>

对所有正整数 <em>n</em>, <em>a</em> 和 <em>b</em>，若 <em>n</em> | <em>ab</em> 且 gcd(<em>a</em>, <em>n</em>) = 1，则 <em>n</em> | <em>b</em>。

<a id="b48"></a>

证明　留作[练习 31.1-5](clrs-31-1.md#b78)。▪

<a id="b49"></a>

### 互素的整数

<a id="b50"></a>

若两个整数 <em>a</em> 和 <em>b</em> 的唯一公因数为 1，即 gcd(<em>a</em>, <em>b</em>) = 1，就称它们互素。例如，8 和 15 互素，因为 8 的因数为 1、2、4 和 8，15 的因数为 1、3、5 和 15。下面的定理指出，若两个整数分别与整数 <em>p</em> 互素，则它们的乘积也与 <em>p</em> 互素。

<a id="b51"></a>

> 定理 31.6

<a id="b52"></a>

对任意整数 <em>a</em>, <em>b</em> 和 <em>p</em>，gcd(<em>ab</em>, <em>p</em>) = 1 当且仅当 gcd(<em>a</em>, <em>p</em>) = 1 和 gcd(<em>b</em>, <em>p</em>) = 1 同时成立。

<a id="b53"></a>

证明　若 gcd(<em>a</em>, <em>p</em>) = 1 且 gcd(<em>b</em>, <em>p</em>) = 1，则由[定理 31.2](clrs-31-1.md#b33) 可知，存在整数 <em>x</em>, <em>y</em>, <em>x</em>′ 和 <em>y</em>′，使得

<a id="b54"></a>

$$
\begin{aligned}ax + py &= 1,\allowbreak\\bx' + py' &= 1.\end{aligned}
$$

<a id="b55"></a>

将这两个等式相乘并整理，得到

<a id="b56"></a>

<em>ab</em>(<em>xx</em>′) + <em>p</em> (ybx′ + <em>y</em>′<em>ax</em> + pyy′) = 1。

<a id="b57"></a>

因此，1 是 <em>ab</em> 和 <em>p</em> 的正线性组合，必定也是最小的正线性组合。由[定理 31.2](clrs-31-1.md#b33) 可得 gcd(<em>ab</em>, <em>p</em>) = 1，这就完成了这一方向的证明。

<a id="b58"></a>

反过来，如果 gcd(<em>ab</em>, <em>p</em>) = 1，那么由[定理 31.2](clrs-31-1.md#b33) 可知，存在整数 <em>x</em> 和 <em>y</em>，使得

<a id="b59"></a>

abx + <em>py</em> = 1。

<a id="b60"></a>

将 abx 写成 <em>a</em>(<em>bx</em>)，再次应用[定理 31.2](clrs-31-1.md#b33)，即可证明 gcd(<em>a</em>, <em>p</em>) = 1。类似地可证 gcd(<em>b</em>, <em>p</em>) = 1。▪

<a id="b61"></a>

若对于 1 ≤ <em>i</em> &lt; <em>j</em> ≤ <em>k</em> 都有 gcd(<em>n</em><sub><em>i</em></sub>, <em>n</em><sub><em>j</em></sub>) = 1，就称整数 <em>n</em><sub>1</sub>, <em>n</em><sub>2</sub>，…，<em>n</em><sub><em>k</em></sub> 两两互素。

<a id="b62"></a>

### 素因数分解的唯一性

<a id="b63"></a>

关于能否被素数整除，有以下一条基本而重要的事实。

<a id="b64"></a>

> 定理 31.7

<a id="b65"></a>

对于所有素数 <em>p</em> 和所有整数 <em>a</em>、<em>b</em>，若 <em>p</em> | <em>ab</em>，则 <em>p</em> | <em>a</em> 或 <em>p</em> | <em>b</em>（也可能两者都成立）。

<a id="b66"></a>

证明　用反证法。假设 <em>p</em> | <em>ab</em>，但 <em>p</em> ∤ <em>a</em> 且 <em>p</em> ∤ <em>b</em>。由于 <em>p</em> &gt; 1 且存在某个 <em>k</em> ∈ ℤ 使得 <em>ab</em> = <em>kp</em>，式 (31.10) 给出 gcd(<em>ab</em>, <em>p</em>) = <em>p</em>。又因为 <em>p</em> 的因数只有 1 和 <em>p</em>，且我们假设 <em>p</em> 既不能整除 <em>a</em>，也不能整除 <em>b</em>，所以 gcd(<em>a</em>, <em>p</em>) = 1 且 gcd(<em>b</em>, <em>p</em>) = 1。由[定理 31.6](clrs-31-1.md#b51) 可得 gcd(<em>ab</em>, <em>p</em>) = 1，这与 gcd(<em>ab</em>, <em>p</em>) = <em>p</em> 矛盾。证毕。▪

<a id="b67"></a>

[定理 31.7](clrs-31-1.md#b64) 的一个推论是，任一合数都能唯一地分解为素数的乘积。[练习 31.1-11](clrs-31-1.md#b89) 要求你给出证明。

<a id="b68"></a>

> 定理 31.8（素因数分解的唯一性）

<a id="b69"></a>

任一合数 <em>a</em> 都可以唯一地写成如下形式的乘积

<a id="b70"></a>

$$
a = p_{1}^{e_{1}} p_{2}^{e_{2}} \cdots  p_{r}^{e_{r}},\allowbreak
$$

<a id="b71"></a>

其中各 <em>p</em><sub><em>i</em></sub> 都是素数，<em>p</em><sub>1</sub> &lt; <em>p</em><sub>2</sub> &lt; … &lt; <em>p</em><sub><em>r</em></sub>，且各 <em>e</em><sub><em>i</em></sub> 都是正整数。▪

<a id="b72"></a>

例如，6000 的唯一素因数分解为 2<sup>4</sup> · 3<sup>1</sup> · 5<sup>3</sup>。

<a id="b73"></a>

### 练习

<a id="b74"></a>

<strong>31.1-1</strong> 证明若 <em>a</em> &gt; <em>b</em> &gt; 0 且 <em>c</em> = <em>a</em> + <em>b</em>，则 <em>c</em> mod <em>a</em> = <em>b</em>。

<a id="b75"></a>

<strong>31.1-2</strong> 证明素数有无穷多个。（提示：证明素数 <em>p</em><sub>1</sub>, <em>p</em><sub>2</sub>，…，<em>p</em><sub><em>k</em></sub> 中没有一个能整除 (<em>p</em><sub>1</sub><em>p</em><sub>2</sub> ⋯ <em>p</em><sub><em>k</em></sub>) + 1。）

<a id="b76"></a>

<strong>31.1-3</strong> 证明若 <em>a</em> | <em>b</em> 且 <em>b</em> | <em>c</em>，则 <em>a</em> | <em>c</em>。

<a id="b77"></a>

<strong>31.1-4</strong> 证明若 <em>p</em> 是素数且 0 &lt; <em>k</em> &lt; <em>p</em>，则 gcd(<em>k</em>, <em>p</em>) = 1。

<a id="b78"></a>

<strong>31.1-5</strong> 证明[推论 31.5](clrs-31-1.md#b46)。

<a id="b79"></a>

<strong>31.1-6</strong> 证明若 <em>p</em> 是素数且 0 &lt; <em>k</em> &lt; <em>p</em>，则 $\binom{p}{k}$。由此推出，对于所有整数 <em>a</em> 和 <em>b</em> 以及所有素数 <em>p</em>，

<a id="b80"></a>

$$
(a + b)^{p} = a^{p} + b^{p} (\bmod  p).
$$

<a id="b81"></a>

<strong>31.1-7</strong> 证明若 <em>a</em> 和 <em>b</em> 是满足 <em>a</em> | <em>b</em> 的任意正整数，则

<a id="b82"></a>

$$
(x \bmod  b) \bmod  a = x \bmod  a
$$

<a id="b83"></a>

对任意 <em>x</em> 都成立。在相同的假设下，证明

<a id="b84"></a>

对任意整数 <em>x</em> 和 <em>y</em>，由 <em>x</em> = <em>y</em> (mod <em>b</em>) 可推出 <em>x</em> = <em>y</em> (mod <em>a</em>)。

<a id="b85"></a>

<strong>31.1-8</strong> 对任意整数 <em>k</em> &gt; 0，若存在整数 <em>a</em> 使得 <em>a</em><sup><em>k</em></sup> = <em>n</em>，就称整数 <em>n</em> 为一个 k 次幂。进一步，若对某个整数 <em>k</em> &gt; 1，<em>n</em> &gt; 1 是一个 <em>k</em> 次幂，就称它为非平凡幂。说明如何在关于 <em>β</em> 的多项式时间内判定给定的 <em>β</em> 位整数 <em>n</em> 是否为非平凡幂。

<a id="b86"></a>

<strong>31.1-9</strong> 证明等式 (31.6)–(31.10)。

<a id="b87"></a>

<strong>31.1-10</strong> 证明 gcd 运算满足结合律。也就是说，证明对所有整数 <em>a</em>, <em>b</em> 和 <em>c</em>，都有

<a id="b88"></a>

$$
\gcd (a,\allowbreak  \gcd (b,\allowbreak  c)) = \gcd (\gcd (a,\allowbreak  b),\allowbreak  c).
$$

<a id="b89"></a>

★ 31.1-11 证明[定理 31.8](clrs-31-1.md#b68)。

<a id="b90"></a>

<strong>31.1-12</strong> 分别给出用一个较短整数除一个 <em>β</em> 位整数求商，以及用一个较短整数除一个 <em>β</em> 位整数求余数的高效算法。算法的运行时间应为 Θ(<em>β</em><sup>2</sup>)。

<a id="b91"></a>

<strong>31.1-13</strong> 给出一个高效算法，将给定的 <em>β</em> 位二进制整数转换为十进制表示。说明若对长度至多为 <em>β</em> 的整数做乘法或除法需要 <em>M</em>(<em>β</em>) 时间，其中 <em>M</em>(<em>β</em>) = Ω(<em>β</em>)，则可以在 <em>O</em>(<em>M</em>(<em>β</em>) lg <em>β</em>) 时间内完成从二进制到十进制的转换。（提示：采用分治法，分别递归求出结果的高位部分和低位部分，各占一半。）

<a id="b92"></a>

<strong>31.1-14</strong> Marshall 教授把 <em>n</em> 盏灯排成一行。每盏灯都有开关，按一下，原先灭的灯就会亮，原先亮的灯就会灭。最初所有的灯都灭着。对 <em>i</em> = 1, 2, 3，…，<em>n</em>，教授依次按下编号为 <em>i</em>, 2<em>i</em>, 3<em>i</em>，… 的灯。最后一次按完后，哪些灯亮着？证明你的答案。
