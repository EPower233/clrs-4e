# 31.2 最大公因数

原版第 1174–1181 页 · [English](../en/clrs-31-2.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 31.2 最大公约数](../../references/clrs.pdf#page=561)

<a id="b0"></a>

本节介绍高效计算两个整数的最大公约数的欧几里得算法。在分析运行时间时，我们会看到它与斐波那契数之间一个令人惊讶的联系：斐波那契数给出了欧几里得算法的最坏情况输入。

<a id="b1"></a>

本节只考虑非负整数。这样做的依据是式 (31.8)，即 gcd(<em>a</em>, <em>b</em>) = gcd(|<em>a</em>|, |<em>b</em>|)。

<a id="b2"></a>

原则上，对于正整数 <em>a</em> 和 <em>b</em>，知道它们的素因数分解就足以计算 gcd(<em>a</em>, <em>b</em>)。事实上，若

<a id="b3"></a>

a = p<sub>1</sub><sup>e<sub>1</sub></sup> p<sub>2</sub><sup>e<sub>2</sub></sup> ⋯ p<sub>r</sub><sup>e<sub>r</sub></sup>,  (31.11)<br>b = p<sub>1</sub><sup>f<sub>1</sub></sup> p<sub>2</sub><sup>f<sub>2</sub></sup> ⋯ p<sub>r</sub><sup>f<sub>r</sub></sup>,  (31.12)

<a id="b4"></a>

其中，为使 <em>a</em> 和 <em>b</em> 的素因数集合 <em>p</em><sub>1</sub>, <em>p</em><sub>2</sub>，…，<em>p</em><sub><em>r</em></sub> 相同，允许使用为 0 的指数，那么正如[练习 31.2-1](clrs-31-2.md#b53) 要求你证明的那样，有

<a id="b5"></a>

$$
\gcd(a,b)=p_1^{\min\{e_1,f_1\}}p_2^{\min\{e_2,f_2\}}\cdots p_r^{\min\{e_r,f_r\}}.\tag{31.13}
$$

<a id="b6"></a>

迄今最好的因数分解算法也不能在多项式时间内运行。因此，用这种方法计算最大公约数，似乎不大可能得到高效的算法。

<a id="b7"></a>

欧几里得算法计算最大公约数的依据是以下定理。

<a id="b8"></a>

> 定理 31.9（最大公约数递归定理）

<a id="b9"></a>

对任意非负整数 <em>a</em> 和任意正整数 <em>b</em>，有

<a id="b10"></a>

gcd(<em>a</em>, <em>b</em>) = gcd(<em>b</em>, <em>a</em> mod <em>b</em>).

<a id="b11"></a>

证明　我们将证明 gcd(<em>a</em>, <em>b</em>) 与 gcd(<em>b</em>, <em>a</em> mod <em>b</em>) 互相整除。由于两者都是非负数，根据式 (31.5)，它们必定相等。

<a id="b12"></a>

先证明 gcd(<em>a</em>, <em>b</em>) | gcd(<em>b</em>, <em>a</em> mod <em>b</em>)。令 <em>d</em> = gcd(<em>a</em>, <em>b</em>)，则 <em>d</em> | <em>a</em> 且 <em>d</em> | <em>b</em>。根据第 64 页的式 (3.11)，有 <em>a</em> mod <em>b</em> = <em>a</em> – <em>qb</em>，其中 <em>q</em> = ⌊<em>a</em>/<em>b</em>⌋。由于 <em>a</em> mod <em>b</em> 是 <em>a</em> 和 <em>b</em> 的线性组合，故由式 (31.4) 可知 <em>d</em> | (<em>a</em> mod <em>b</em>)。因此，由于 <em>d</em> | <em>b</em> 且 <em>d</em> | (<em>a</em> mod <em>b</em>)，根据[推论 31.3](clrs-31-1.md#b39) 可得 <em>d</em> | gcd(<em>b</em>, <em>a</em> mod <em>b</em>)，即

<a id="b13"></a>

gcd(a, b) ∣ gcd(b, a mod b).  (31.14)

<a id="b14"></a>

证明 gcd(<em>b</em>, <em>a</em> mod <em>b</em>) | gcd(<em>a</em>, <em>b</em>) 的方法几乎相同。现在令 <em>d</em> = gcd(<em>b</em>, <em>a</em> mod <em>b</em>)，则 <em>d</em> | <em>b</em> 且 <em>d</em> | (<em>a</em> mod <em>b</em>)。由于 <em>a</em> = <em>qb</em> + (<em>a</em> mod <em>b</em>)，其中 <em>q</em> = ⌊<em>a</em>/<em>b</em>⌋，故 <em>a</em> 是 <em>b</em> 和 (<em>a</em> mod <em>b</em>) 的线性组合。由式 (31.4) 得 <em>d</em> | <em>a</em>。由于 <em>d</em> | <em>b</em> 且 <em>d</em> | <em>a</em>，由[推论 31.3](clrs-31-1.md#b39) 得 <em>d</em> | gcd(<em>a</em>, <em>b</em>)，从而

<a id="b15"></a>

gcd(b, a mod b) ∣ gcd(a, b).  (31.15)

<a id="b16"></a>

利用式 (31.5)，结合式 (31.14) 和式 (31.15)，即完成证明。▪

<a id="b17"></a>

### 欧几里得算法

<a id="b18"></a>

欧几里得的《几何原本》（约公元前 300 年）中记载了下面求最大公约数的算法，但该算法的起源可能更早。递归过程 EUCLID 直接依据[定理 31.9](clrs-31-2.md#b8) 实现了欧几里得算法。输入 <em>a</em> 和 <em>b</em> 为任意非负整数。

<a id="b19"></a>

```
EUCLID(a, b)
1  if b == 0
2      return a
3  else return EUCLID(b, a mod b)
```

<a id="b20"></a>

例如，该过程计算 gcd(30, 21) 的步骤如下：

<a id="b21"></a>

EUCLID(30, 21) = EUCLID(21, 9) <br> = EUCLID(9, 3) <br> = EUCLID(3, 0) <br> = 3。

<a id="b22"></a>

这次计算递归调用了 EUCLID 三次。

<a id="b23"></a>

EUCLID 的正确性由[定理 31.9](clrs-31-2.md#b8) 和以下性质保证：若算法在第 2 行返回 <em>a</em>，则 <em>b</em> = 0，因而由式 (31.9) 可知 gcd(<em>a</em>, <em>b</em>) = gcd(<em>a</em>, 0) = <em>a</em>。由于每次递归调用时第二个实参都严格减小且始终非负，算法不可能无限递归。因此，EUCLID 总会终止并给出正确答案。

<a id="b24"></a>

### 欧几里得算法的运行时间

<a id="b25"></a>

下面分析 EUCLID 的最坏情况运行时间与 <em>a</em> 和 <em>b</em> 的大小之间的关系。EUCLID 的总运行时间与递归调用次数成正比。分析时假定 <em>a</em> &gt; <em>b</em> ≥ 0，即第一个实参大于第二个实参。为什么可以这样假设？若 <em>b</em> = <em>a</em> &gt; 0，则 <em>a</em> mod <em>b</em> = 0，过程递归调用一次后就终止。若 <em>b</em> &gt; <em>a</em> ≥ 0，则过程只比 <em>a</em> &gt; <em>b</em> 时多做一次递归调用，因为在这种情况下，EUCLID(<em>a</em>, <em>b</em>) 会立即递归调用 EUCLID(<em>b</em>, <em>a</em>)，此时第一个实参就大于第二个实参了。

<a id="b26"></a>

我们的分析要用到由第 69 页递归式 (3.31) 定义的斐波那契数 <em>F</em><sub><em>k</em></sub>。

<a id="b27"></a>

> 引理 31.10

<a id="b28"></a>

若 <em>a</em> &gt; <em>b</em> ≥ 1 且调用 EUCLID(<em>a</em>, <em>b</em>) 时进行了 <em>k</em> ≥ 1 次递归调用，则 <em>a</em> ≥ <em>F</em><sub><em>k</em>+2</sub> 且 <em>b</em> ≥ <em>F</em><sub><em>k</em>+1</sub>。

<a id="b29"></a>

证明　对 <em>k</em> 用归纳法证明。对于归纳的基本情形，令 <em>k</em> = 1。此时 <em>b</em> ≥ 1 = <em>F</em><sub>2</sub>，又由于 <em>a</em> &gt; <em>b</em>，必有 <em>a</em> ≥ 2 = <em>F</em><sub>3</sub>。由于 <em>b</em> &gt; (<em>a</em> mod <em>b</em>)，每次递归调用时第一个实参都严格大于第二个实参。因此，<em>a</em> &gt; <em>b</em> 这一假设对每次递归调用都成立。

<a id="b30"></a>

归纳地假设，当过程做 <em>k</em> – 1 次递归调用时引理成立，下面证明做 <em>k</em> 次递归调用时引理也成立。由于 <em>k</em> &gt; 0，有 <em>b</em> &gt; 0，且 EUCLID(<em>a</em>, <em>b</em>) 递归调用 EUCLID(<em>b</em>, <em>a</em> mod <em>b</em>)，后者又做 <em>k</em> – 1 次递归调用。于是由归纳假设可知 <em>b</em> ≥ <em>F</em><sub><em>k</em>+1</sub>（从而证明了引理的一部分），并且 <em>a</em> mod <em>b</em> ≥ <em>F</em><sub><em>k</em></sub>。有

<a id="b31"></a>

<em>b</em> + (<em>a</em> mod <em>b</em>) = <em>b</em> + (<em>a</em> – <em>b</em> ⌊<em>a</em>/<em>b</em>⌋)（由式 (3.11) 得）<br> ≤ <em>a</em>，

<a id="b32"></a>

因为由 <em>a</em> &gt; <em>b</em> &gt; 0 可得 ⌊<em>a</em>/<em>b</em>⌋ ≥ 1。因此，

<a id="b33"></a>

<em>a</em> ≥ <em>b</em> + (<em>a</em> mod <em>b</em>) ≥ <em>F</em><sub><em>k</em>+1</sub> + <em>F</em><sub><em>k</em></sub> = <em>F</em><sub><em>k</em>+2</sub>. ▪

<a id="b34"></a>

下面的定理是这个引理的直接推论。

<a id="b35"></a>

> 定理 31.11（拉梅定理）

<a id="b36"></a>

对任意整数 <em>k</em> ≥ 1，若 <em>a</em> &gt; <em>b</em> ≥ 1 且 <em>b</em> &lt; <em>F</em><sub><em>k</em>+1</sub>，则调用 EUCLID(<em>a</em>, <em>b</em>) 所做的递归调用少于 <em>k</em> 次。▪

<a id="b37"></a>

为了说明[定理 31.11](clrs-31-2.md#b35) 的上界已是最佳可能的上界，我们将证明，当 <em>k</em> ≥ 2 时，调用 EUCLID(<em>F</em><sub><em>k</em>+1</sub>, <em>F</em><sub><em>k</em></sub>) 恰好执行 <em>k</em> – 1 次递归调用。对 <em>k</em> 用归纳法证明。在基本情形下，<em>k</em> = 2，调用 EUCLID(<em>F</em><sub>3</sub>, <em>F</em><sub>2</sub>) 恰好做一次递归调用，即调用 EUCLID(1, 0)。（必须从 <em>k</em> = 2 开始，因为在 <em>k</em> = 1 时，<em>F</em><sub>2</sub> &gt; <em>F</em><sub>1</sub> 不成立。）对于归纳步，假设 EUCLID(<em>F</em><sub><em>k</em></sub>, <em>F</em><sub><em>k</em>−1</sub>) 恰好执行 <em>k</em> – 2 次递归调用。当 <em>k</em> &gt; 2 时，有 <em>F</em><sub><em>k</em></sub> &gt; <em>F</em><sub><em>k</em>−1</sub> &gt; 0 且 <em>F</em><sub><em>k</em>+1</sub> = <em>F</em><sub><em>k</em></sub> + <em>F</em><sub><em>k</em>−1</sub>，因此由[练习 31.1-1](clrs-31-1.md#b74) 得 <em>F</em><sub><em>k</em>+1</sub> mod <em>F</em><sub><em>k</em></sub> = <em>F</em><sub><em>k</em>−1</sub>。由于 <em>b</em> &gt; 0 时 EUCLID(<em>a</em>, <em>b</em>) 调用 EUCLID(<em>b</em>, <em>a</em> mod <em>b</em>)，故调用 EUCLID(<em>F</em><sub><em>k</em>+1</sub>, <em>F</em><sub><em>k</em></sub>) 比调用 EUCLID(<em>F</em><sub><em>k</em></sub>, <em>F</em><sub><em>k</em>−1</sub>) 多做一次递归调用，即恰好做 <em>k</em> – 1 次，达到了[定理 31.11](clrs-31-2.md#b35) 给出的上界。

<a id="b38"></a>

由于 <em>F</em><sub><em>k</em></sub> 近似等于 ϕ<sup>k</sup>/√5，其中 <em>ϕ</em> 是由第 69 页的式 (3.32) 定义的黄金分割比 (1 + √5)/2，因此 EUCLID 的递归调用次数为 <em>O</em>(lg <em>b</em>)。（更紧的界见[练习 31.2-5](clrs-31-2.md#b59)。）所以，对两个 <em>β</em> 位数调用 EUCLID 会执行 <em>O</em>(<em>β</em>) 次算术运算和 <em>O</em>(<em>β</em><sup>3</sup>) 次位运算（假设两个 <em>β</em> 位数的乘法和除法需要 <em>O</em>(<em>β</em><sup>2</sup>) 次位运算）。[思考题 31-2](clrs-31-problems.md#b6) 要求你证明位运算次数有一个 <em>O</em>(<em>β</em><sup>2</sup>) 的界。

<a id="b39"></a>

### 扩展欧几里得算法

<a id="b40"></a>

改写欧几里得算法可以获得一些额外的有用信息。具体来说，我们扩展该算法，使它还能计算满足下式的整数系数 <em>x</em> 和 <em>y</em>：

<a id="b41"></a>

d = gcd(a, b) = ax + by,  (31.16)

<a id="b42"></a>

其中 <em>x</em> 和 <em>y</em> 之一或两者都可以为零或负数。稍后计算模乘法逆元时，这些系数将会派上用场。过程 EXTENDED-EUCLID 以一对非负整数为输入，返回一个形如 (<em>d</em>, <em>x</em>, <em>y</em>) 且满足式 (31.16) 的三元组。作为示例，[图 31.1](clrs-31-2.md#b47) 跟踪了调用 EXTENDED-EUCLID (99, 78) 的执行过程。

<a id="b43"></a>

```
EXTENDED-EUCLID(a, b)
1  if b == 0
2      return (a, 1, 0)
3  else (d′, x′, y′) = EXTENDED-EUCLID(b, a mod b)
4      (d, x, y) = (d′, y′, x′ – ⌊a/b⌋ y′)
5      return (d, x, y)
```

<a id="b44"></a>

EXTENDED-EUCLID 过程是 EUCLID 过程的一个变体。第 1 行等价于 EUCLID 第 1 行中的测试“<em>b</em> == 0”。若 <em>b</em> = 0，则 EXTENDED-EUCLID 在第 2 行除返回 <em>d</em> = <em>a</em> 外，还返回系数 <em>x</em> = 1 和 <em>y</em> = 0，使得 <em>a</em> = <em>ax</em> + by。若 <em>b</em> ≠ 0，则 EXTENDED-EUCLID 首先计算 (<em>d</em>′, <em>x</em>′, <em>y</em>′)，使得 <em>d</em>′ = gcd(<em>b</em>, <em>a</em> mod <em>b</em>) 且

<a id="b45"></a>

d′ = bx′ + (a mod b)y′.  (31.17)

<a id="b46"></a>

与 EUCLID 过程一样，有 <em>d</em> = gcd(<em>a</em>, <em>b</em>) = <em>d</em>′ = gcd(<em>b</em>, <em>a</em> mod <em>b</em>)。为了求出满足 <em>d</em> = <em>ax</em> + by 的 <em>x</em> 和 <em>y</em>，令 <em>d</em> = <em>d</em>′ 并利用式 (3.11)，将式 (31.17) 改写为

<a id="b47"></a>

| a | b | ⌊a/b⌋ | d | x | y |
| --- | --- | --- | --- | --- | --- |
| 99 | 78 | 1 | 3 | −11 | 14 |
| 78 | 21 | 1 | 3 | 3 | −11 |
| 21 | 15 | 1 | 3 | −2 | 3 |
| 15 | 6 | 2 | 3 | 1 | −2 |
| 6 | 3 | 2 | 3 | 0 | 1 |
| 3 | 0 | — | 3 | 1 | 0 |

<a id="b48"></a>

<strong>[图 31.1](clrs-31-2.md#b47)</strong> EXTENDED-EUCLID 计算 gcd(99, 78) 的过程。每行展示一层递归中的各个值，包括输入 <em>a</em> 和 <em>b</em> 的值、计算得到的 ⌊<em>a</em>/<em>b</em>⌋，以及返回值 <em>d</em>, <em>x</em> 和 <em>y</em>。返回的三元组 (<em>d</em>, <em>x</em>, <em>y</em>) 成为上一层递归中使用的三元组 (<em>d</em>′, <em>x</em>′, <em>y</em>′)。调用 EXTENDED-EUCLID (99, 78) 返回 (3, –11, 14)，因此 gcd(99, 78) = 3 = 99 · (–11) + 78 · 14。

<a id="b49"></a>

<em>d</em> = <em>bx</em>′ + (<em>a</em> – <em>b</em> ⌊<em>a</em>/<em>b</em>⌋)<em>y</em>′<br>= <em>ay</em>′ + <em>b</em>(<em>x</em>′ – ⌊<em>a</em>/<em>b</em>⌋ <em>y</em>′).

<a id="b50"></a>

因此，取 <em>x</em> = <em>y</em>′ 和 <em>y</em> = <em>x</em>′ – ⌊<em>a</em>/<em>b</em>⌋ <em>y</em>′ 就能满足等式 <em>d</em> = <em>ax</em> + by，从而证明了 EXTENDED-EUCLID 的正确性。

<a id="b51"></a>

由于 EUCLID 与 EXTENDED-EUCLID 执行的递归调用次数相等，EUCLID 和 EXTENDED-EUCLID 的运行时间至多相差一个常数因子。也就是说，当 <em>a</em> &gt; <em>b</em> &gt; 0 时，递归调用次数为 <em>O</em>(lg <em>b</em>)。

<a id="b52"></a>

### 练习

<a id="b53"></a>

<strong>31.2-1</strong> 证明，由式 (31.11) 和式 (31.12) 可以推出式 (31.13)。

<a id="b54"></a>

<strong>31.2-2</strong> 计算调用 EXTENDED-EUCLID (899, 493) 所返回的值 (<em>d</em>, <em>x</em>, <em>y</em>)。

<a id="b55"></a>

<strong>31.2-3</strong> 证明，对任意整数 <em>a</em>, <em>k</em> 和 <em>n</em>，都有

<a id="b56"></a>

gcd(a, n) = gcd(a + kn, n).  (31.18)

<a id="b57"></a>

利用式 (31.18) 证明，由 <em>a</em> = 1 (mod <em>n</em>) 可以推出 gcd(<em>a</em>, <em>n</em>) = 1。

<a id="b58"></a>

<strong>31.2-4</strong> 将 EUCLID 改写为只使用常数大小内存的迭代形式（即只存储常数个整数值）。

<a id="b59"></a>

<strong>31.2-5</strong> 若 <em>a</em> &gt; <em>b</em> ≥ 0，证明调用 EUCLID (<em>a</em>, <em>b</em>) 至多执行 1 + log<sub><em>ϕ</em></sub> <em>b</em> 次递归调用。将这一上界改进为 1 + log<sub><em>ϕ</em></sub> (<em>b</em> /gcd(<em>a</em>, <em>b)</em>)。

<a id="b60"></a>

<strong>31.2-6</strong> EXTENDED-EUCLID (<em>F</em><sub><em>k</em>+1</sub>, <em>F</em><sub><em>k</em></sub>) 返回什么？证明你的答案是正确的。

<a id="b61"></a>

<strong>31.2-7</strong> 对参数个数超过两个的情形，用递归式 gcd(<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, …, <em>a</em><sub><em>n</em></sub>) = gcd(<em>a</em><sub>0</sub>, gcd(<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, …, <em>a</em><sub><em>n</em></sub>)) 定义 gcd 函数。证明，不论指定参数的次序如何，gcd 函数总会返回相同的答案。再说明如何求出整数 <em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>，…，<em>x</em><sub><em>n</em></sub>，使得 gcd(<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, …, <em>a</em><sub><em>n</em></sub>) = <em>a</em><sub>0</sub><em>x</em><sub>0</sub> + <em>a</em><sub>1</sub><em>x</em><sub>1</sub> + ⋯ + <em>a</em><sub><em>n</em></sub><em>x</em><sub><em>n</em></sub>。证明你的算法所执行的除法次数为 <em>O</em>(<em>n</em> + lg(max {<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, …, <em>a</em><sub><em>n</em></sub>}))。

<a id="b62"></a>

<strong>31.2-8</strong> 整数 <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>，…，<em>a</em><sub><em>n</em></sub> 的最小公倍数 lcm(<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, …, <em>a</em><sub><em>n</em></sub>) 是同时为每个 <em>a</em><sub><em>i</em></sub> 的倍数的最小非负整数。说明如何将双参数 gcd 运算用作子程序，高效地计算 lcm(<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, …, <em>a</em><sub><em>n</em></sub>)。

<a id="b63"></a>

<strong>31.2-9</strong> 证明，<em>n</em><sub>1</sub>, <em>n</em><sub>2</sub>, <em>n</em><sub>3</sub> 和 <em>n</em><sub>4</sub> 两两互素当且仅当

<a id="b64"></a>

gcd(<em>n</em><sub>1</sub><em>n</em><sub>2</sub>, <em>n</em><sub>3</sub><em>n</em><sub>4</sub>) = gcd(<em>n</em><sub>1</sub><em>n</em><sub>3</sub>, <em>n</em><sub>2</sub><em>n</em><sub>4</sub>) = 1.

<a id="b65"></a>

更一般地，证明 <em>n</em><sub>1</sub>, <em>n</em><sub>2</sub>，…，<em>n</em><sub><em>k</em></sub> 两两互素当且仅当从各个 <em>n</em><sub><em>i</em></sub> 导出的 ⌈lg <em>k</em>⌉ 对数中，每一对数都互素。
