# 31.4 求解线性同余方程

原版第 1190–1196 页 · [English](../en/clrs-31-4.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 31.4 求解模线性方程](../../references/clrs.pdf#page=568)

<a id="b0"></a>

现在考虑求下列方程的解的问题：

<a id="b1"></a>

ax = b (mod n),  (31.26)

<a id="b2"></a>

其中 <em>a</em> &gt; 0 且 <em>n</em> &gt; 0。这个问题有多种应用。例如，在[第 31.7 节](clrs-31-7.md)中，我们将在 RSA 公钥密码系统生成密钥的过程中用到它。假设给定 <em>a</em>, <em>b</em> 和 <em>n</em>，我们希望求出模 <em>n</em> 意义下满足式 (31.26) 的 <em>x</em> 的所有取值。该方程可能无解、有唯一解或有多个解。

<a id="b3"></a>

设 〈<em>a</em>〉 表示 ℤ<sub><em>n</em></sub> 中由 <em>a</em> 生成的子群。由于 〈<em>a</em>〉 = {<em>a</em><sup>(<em>x</em>)</sup> : <em>x</em> &gt; 0} = {<em>ax</em> mod <em>n</em> : <em>x</em> &gt; 0}，方程 (31.26) 有解当且仅当 \[<em>b</em>\] ∈ 〈<em>a</em>〉。拉格朗日定理（[定理 31.15](clrs-31-3.md#b60)）告诉我们，|〈<em>a</em>〉| 必须是 <em>n</em> 的约数。下面的定理精确刻画了 〈<em>a</em>〉。

<a id="b4"></a>

> 定理 31.20

<a id="b5"></a>

对任意正整数 <em>a</em> 和 <em>n</em>，若 <em>d</em> = gcd(<em>a</em>, <em>n</em>)，则有

<a id="b6"></a>

〈<em>a</em>〉 = 〈<em>d</em>〉<br>= {0, <em>d</em>, 2<em>d</em>, …, ((<em>n</em>/<em>d</em>) – 1)<em>d</em>}

<a id="b7"></a>

在 ℤ<sub><em>n</em></sub> 中成立，因此

<a id="b8"></a>

|〈<em>a</em>〉| = <em>n</em>/<em>d</em>.

<a id="b9"></a>

证明　先证明 <em>d</em> ∈ 〈<em>a</em>〉。回忆一下，EXTENDED-EUCLID(<em>a</em>, <em>n</em>) 返回一个满足 <em>ax</em> + <em>ny</em> = <em>d</em> 的三元组 (<em>d</em>, <em>x</em>, <em>y</em>)。因此，<em>ax</em> = <em>d</em> (mod <em>n</em>)，从而 <em>d</em> ∈ 〈<em>a</em>〉。换言之，在 ℤ<sub><em>n</em></sub> 中，<em>d</em> 是 <em>a</em> 的倍数。

<a id="b10"></a>

由于 <em>d</em> ∈ 〈<em>a</em>〉，<em>d</em> 的每个倍数都属于 〈<em>a</em>〉，因为 <em>a</em> 的倍数的任意倍数本身也是 <em>a</em> 的倍数。因此，〈<em>a</em>〉 包含 {0, <em>d</em>, 2<em>d</em>, …, ((<em>n</em>/<em>d</em>) – 1)<em>d</em>} 中的每个元素。也就是说，〈<em>d</em>〉 ⊆ 〈<em>a</em>〉。

<a id="b11"></a>

现在证明 〈<em>a</em>〉 ⊆ 〈<em>d</em>〉。如果 <em>m</em> ∈ 〈<em>a</em>〉，那么存在整数 <em>x</em> 使得 <em>m</em> = <em>ax</em> mod <em>n</em>，因而存在整数 <em>y</em> 使得 <em>m</em> = <em>ax</em> + <em>ny</em>。由于 <em>d</em> = gcd(<em>a</em>, <em>n</em>)，故 <em>d</em> | <em>a</em> 且 <em>d</em> | <em>n</em>，再根据式 (31.4) 可知 <em>d</em> | <em>m</em>。因此，<em>m</em> ∈ 〈<em>d</em>〉。

<a id="b12"></a>

综合以上结果，得到 〈<em>a</em>〉 = 〈<em>d</em>〉。要说明 |〈<em>a</em>〉| = <em>n</em>/<em>d</em>，只需注意到在 0 与 <em>n</em> – 1 之间（含两个端点）恰好有 <em>n</em>/<em>d</em> 个 <em>d</em> 的倍数。▪

<a id="b13"></a>

> 推论 31.21

<a id="b14"></a>

关于未知数 <em>x</em> 的方程 <em>ax</em> = <em>b</em> (mod <em>n</em>) 有解，当且仅当 <em>d</em> | <em>b</em>，其中 <em>d</em> = gcd(<em>a</em>, <em>n</em>)。

<a id="b15"></a>

证明　方程 <em>ax</em> = <em>b</em> (mod <em>n</em>) 有解，当且仅当 \[<em>b</em>\] ∈ 〈<em>a</em>〉，根据[定理 31.20](clrs-31-4.md#b4)，这等价于

<a id="b16"></a>

(<em>b</em> mod <em>n</em>) ∈ {0, <em>d</em>, 2<em>d</em>, …, ((<em>n</em>/<em>d</em>) – 1)<em>d</em>},

<a id="b17"></a>

如果 0 ≤ <em>b</em> &lt; <em>n</em>，那么 <em>b</em> ∈ 〈<em>a</em>〉 当且仅当 <em>d</em> | <em>b</em>，因为 〈<em>a</em>〉 的元素恰好是 <em>d</em> 的各个倍数。如果 <em>b</em> &lt; 0 或 <em>b</em> ≥ <em>n</em>，只要注意到 <em>d</em> | <em>b</em> 当且仅当 <em>d</em> | (<em>b</em> mod <em>n</em>)，推论即得证。这是因为 <em>b</em> 和 <em>b</em> mod <em>n</em> 相差 <em>n</em> 的一个倍数，而模数本身又是 <em>d</em> 的倍数。▪

<a id="b18"></a>

> 推论 31.22

<a id="b19"></a>

方程 <em>ax</em> = <em>b</em> (mod <em>n</em>) 在模 <em>n</em> 意义下要么恰好有 <em>d</em> 个不同的解，其中 <em>d</em> = gcd(<em>a</em>, <em>n</em>)，要么无解。

<a id="b20"></a>

证明　如果 <em>ax</em> = <em>b</em> (mod <em>n</em>) 有解，那么 <em>b</em> ∈ 〈<em>a</em>〉。由[定理 31.17](clrs-31-3.md#b79) 可知 ord(<em>a</em>) = |〈<em>a</em>〉|，因此由[推论 31.18](clrs-31-3.md#b82) 和[定理 31.20](clrs-31-4.md#b4) 可知，序列 <em>ai</em> mod <em>n</em>（<em>i</em> = 0, 1，…）是周期序列，周期为 |〈<em>a</em>〉| = <em>n</em>/<em>d</em>。如果 <em>b</em> ∈ 〈<em>a</em>〉，那么 <em>b</em> 在序列 <em>ai</em> mod <em>n</em>（<em>i</em> = 0, 1，…，<em>n</em> – 1）中恰好出现 <em>d</em> 次，因为当 <em>i</em> 从 0 增加到 <em>n</em>–1 时，由 〈<em>a</em>〉 中各个值组成的长度为 (<em>n</em>/<em>d</em>) 的一段序列恰好重复 <em>d</em> 次。满足 <em>ax</em> mod <em>n</em> = <em>b</em> 的 <em>d</em> 个位置的下标 <em>x</em> 就是方程 <em>ax</em> = <em>b</em> (mod <em>n</em>) 的解。▪

<a id="b21"></a>

> 定理 31.23

<a id="b22"></a>

设 <em>d</em> = gcd(<em>a</em>, <em>n</em>)，并假设存在整数 <em>x</em>′ 和 <em>y</em>′（例如，可由 EXTENDED-EUCLID 算出）使得 <em>d</em> = <em>ax</em>′ + <em>ny</em>′。如果 <em>d</em> | <em>b</em>，那么 <em>x</em><sub>0</sub> 是方程 <em>ax</em> = <em>b</em> (mod <em>n</em>) 的一个解，其中

<a id="b23"></a>

<em>x</em><sub>0</sub> = <em>x</em>′(<em>b</em>/<em>d</em>) mod <em>n</em>.

<a id="b24"></a>

证明　有

<a id="b25"></a>

<em>ax</em><sub>0</sub> = <em>ax</em>′(<em>b</em>/<em>d</em>) (mod <em>n</em>) <br> = <em>d</em>(<em>b</em>/<em>d</em>) (mod <em>n</em>)（因为 <em>ax</em>′ = <em>d</em> (mod <em>n</em>)）<br> = <em>b</em> (mod <em>n</em>)，

<a id="b26"></a>

因此 <em>x</em><sub>0</sub> 是 <em>ax</em> = <em>b</em> (mod <em>n</em>) 的一个解。▪

<a id="b27"></a>

> 定理 31.24

<a id="b28"></a>

假设方程 <em>ax</em> = <em>b</em> (mod <em>n</em>) 有解（即 <em>d</em> | <em>b</em>，其中 <em>d</em> = gcd(<em>a</em>, <em>n</em>)），并设 <em>x</em><sub>0</sub> 是该方程的任意一个解。那么该方程在模 <em>n</em> 意义下恰有 <em>d</em> 个不同的解，分别为 <em>x</em><sub><em>i</em></sub> = <em>x</em><sub>0</sub> + <em>i</em>(<em>n</em>/<em>d</em>)，其中 <em>i</em> = 0, 1，…，<em>d</em> – 1。

<a id="b29"></a>

证明　由于 <em>n</em>/<em>d</em> &gt; 0，且对于 <em>i</em> = 0, 1，…，<em>d</em> – 1 有 0 ≤ <em>i</em>(<em>n</em>/<em>d</em>) &lt; <em>n</em>，故 <em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>，…，<em>x</em><sub><em>d</em>–1</sub> 在模 <em>n</em> 意义下互不相同。由于 <em>x</em><sub>0</sub> 是 <em>ax</em> = <em>b</em> (mod <em>n</em>) 的一个解，有 <em>ax</em><sub>0</sub> mod <em>n</em> = <em>b</em> (mod <em>n</em>)。因此，对于 <em>i</em> = 0, 1，…，<em>d</em> – 1，有

<a id="b30"></a>

<em>ax</em><sub><em>i</em></sub> mod <em>n</em> = <em>a</em> (<em>x</em><sub>0</sub> + in/<em>d</em>) mod <em>n</em>

<a id="b31"></a>

= (<em>ax</em><sub>0</sub> + ain/<em>d</em>) mod <em>n</em> = <em>ax</em><sub>0</sub> mod <em>n</em>（因为由 <em>d</em> | <em>a</em> 可知 ain/<em>d</em> 是 <em>n</em> 的倍数）= <em>b</em> (mod <em>n</em>)，

<a id="b32"></a>

因此 <em>ax</em><sub><em>i</em></sub> = <em>b</em> (mod <em>n</em>)，故 <em>x</em><sub><em>i</em></sub> 也是一个解。根据[推论 31.22](clrs-31-4.md#b18)，方程 <em>ax</em> = <em>b</em> (mod <em>n</em>) 恰有 <em>d</em> 个解，所以 <em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>，…，<em>x</em><sub><em>d</em>–1</sub> 必定是它的全部解。▪

<a id="b33"></a>

至此，求解方程 <em>ax</em> = <em>b</em> (mod <em>n</em>) 所需的数学知识已经齐备。过程 MODULAR-LINEAR-EQUATION-SOLVER 打印出该方程的全部解。输入 <em>a</em> 和 <em>n</em> 是任意正整数，<em>b</em> 是任意整数。

<a id="b34"></a>

```
MODULAR-LINEAR-EQUATION-SOLVER(a, b, n)
1  (d, x′, y′) = EXTENDED-EUCLID(a, n)
2  if d | b
3      x₀ = x′(b/d) mod n
4      for i = 0 to d – 1
5          print (x₀ + i(n/d)) mod n
6  else print “no solutions”
```

<a id="b35"></a>

为说明 MODULAR-LINEAR-EQUATION-SOLVER 的执行过程，考虑方程 14<em>x</em> = 30 (mod 100)（于是 <em>a</em> = 14, <em>b</em> = 30，且 <em>n</em> = 100）。第 1 行调用 EXTENDED-EUCLID 得到 (<em>d</em>, <em>x</em>′, <em>y</em>′) = (2, –7, 1)。由于 2 | 30，执行第 3–5 行。第 3 行算出 <em>x</em><sub>0</sub> = (–7)(15) mod 100 = 95。第 4–5 行的 <strong>for</strong> 循环打印出两个解 95 和 45。

<a id="b36"></a>

过程 MODULAR-LINEAR-EQUATION-SOLVER 的工作原理如下。第 1 行调用 EXTENDED-EUCLID 返回三元组 (<em>d</em>, <em>x</em>′, <em>y</em>′)，使得 <em>d</em> = gcd(<em>a</em>, <em>n</em>) 且 <em>d</em> = <em>ax</em>′ + <em>ny</em>′。因此，<em>x</em>′ 是方程 <em>ax</em>′ = <em>d</em> (mod <em>n</em>) 的一个解。如果 <em>d</em> 不能整除 <em>b</em>，那么根据[推论 31.21](clrs-31-4.md#b13)，方程 <em>ax</em> = <em>b</em> (mod <em>n</em>) 无解。第 2 行检查是否有 <em>d</em> | <em>b</em>，如果不成立，第 6 行就报告无解。否则，第 3 行按[定理 31.23](clrs-31-4.md#b21) 提示的方法计算 <em>ax</em> = <em>b</em> (mod <em>n</em>) 的一个解 <em>x</em><sub>0</sub>。根据[定理 31.24](clrs-31-4.md#b27)，已知一个解，在模 <em>n</em> 意义下加上 (<em>n</em>/<em>d</em>) 的各个倍数，就能得到其余 <em>d</em> – 1 个解。第 4–5 行的 <strong>for</strong> 循环打印出全部 <em>d</em> 个解，它们从 <em>x</em><sub>0</sub> 开始，在模 <em>n</em> 意义下相隔 <em>n</em>/<em>d</em>。

<a id="b37"></a>

MODULAR-LINEAR-EQUATION-SOLVER 执行 <em>O</em>(lg <em>n</em> + gcd(<em>a</em>, <em>n</em>)) 次算术运算，因为 EXTENDED-EUCLID 执行 <em>O</em>(lg <em>n</em>) 次算术运算，而第 4–5 行的 <strong>for</strong> 循环每次迭代执行常数次算术运算。

<a id="b38"></a>

以下几个推论给出了[定理 31.24](clrs-31-4.md#b27) 中一些特别值得关注的特殊情形。

<a id="b39"></a>

> 推论 31.25

<a id="b40"></a>

对于任意 <em>n</em> &gt; 1，若 gcd(<em>a</em>, <em>n</em>) = 1，则方程 <em>ax</em> = <em>b</em> (mod <em>n</em>) 在模 <em>n</em> 意义下有唯一解。▪

<a id="b41"></a>

一种常见且非常值得关注的情形是 <em>b</em> = 1，此时方程的解 <em>x</em> 是 <em>a</em> 模 <em>n</em> 的一个乘法逆元。

<a id="b42"></a>

> 推论 31.26

<a id="b43"></a>

对于任意 <em>n</em> &gt; 1，如果 gcd(<em>a</em>, <em>n</em>) = 1，那么方程 <em>ax</em> = 1 (mod <em>n</em>) 在模 <em>n</em> 意义下有唯一解。否则，该方程无解。▪

<a id="b44"></a>

根据[推论 31.26](clrs-31-4.md#b42)，当 <em>a</em> 和 <em>n</em> 互素时，可以用记号 <em>a</em><sup>−1</sup> mod <em>n</em> 表示 <em>a</em> 模 <em>n</em> 的乘法逆元。如果 gcd(<em>a</em>, <em>n</em>) = 1，那么方程 <em>ax</em> = 1 (mod <em>n</em>) 的唯一解就是 EXTENDED-EUCLID 返回的整数 <em>x</em>，因为由等式

<a id="b45"></a>

gcd(<em>a</em>, <em>n</em>) = 1 = <em>ax</em> + <em>ny</em>

<a id="b46"></a>

可得 <em>ax</em> = 1 (mod <em>n</em>)。因此，EXTENDED-EUCLID 能够高效地计算 <em>a</em><sup>−1</sup> mod <em>n</em>。

<a id="b47"></a>

### 练习

<a id="b48"></a>

<strong>31.4-1</strong> 求方程 35<em>x</em> = 10 (mod 50) 的全部解。

<a id="b49"></a>

<strong>31.4-2</strong> 证明当 gcd(<em>a</em>, <em>n</em>) = 1 时，从等式 <em>ax</em> = <em>ay</em> (mod <em>n</em>) 可以推出 <em>x</em> = <em>y</em> (mod <em>n</em>)。举出一个满足 gcd(<em>a</em>, <em>n</em>) &gt; 1 的反例，说明条件 gcd(<em>a</em>, <em>n</em>) = 1 是必要的。

<a id="b50"></a>

<strong>31.4-3</strong> 考虑将过程 MODULAR-LINEAR-EQUATION-SOLVER 的第 3 行改为

<a id="b51"></a>

3 <em>x</em><sub>0</sub> = <em>x</em>′(<em>b</em>/<em>d</em>) mod (<em>n</em>/<em>d</em>) 这样修改之后，这个过程还能正确工作吗？请说明理由。

<a id="b52"></a>

★ 31.4-4 设 <em>p</em> 为素数，<em>f</em>(<em>x</em>) = (<em>f</em><sub>0</sub> + <em>f</em><sub>1</sub><em>x</em> + ⋯ + <em>f</em><sub><em>t</em></sub><em>x</em><sup><em>t</em></sup>) (mod <em>p</em>) 是一个 <em>t</em> 次多项式，其系数 <em>f</em><sub><em>i</em></sub> 取自 ℤ<sub><em>p</em></sub>。如果 <em>f</em>(<em>a</em>) = 0 (mod <em>p</em>)，则称 <em>a</em> ∈ ℤ<sub><em>p</em></sub> 是 <em>f</em> 的一个零点。证明如果 <em>a</em> 是 <em>f</em> 的一个零点，那么存在一个 <em>t</em> – 1 次多项式 <em>g</em>(<em>x</em>)，使得 <em>f</em>(<em>x</em>) = (<em>x</em> – <em>a</em>)<em>g</em>(<em>x</em>) (mod <em>p</em>)。对 <em>t</em> 进行归纳，证明如果 <em>p</em> 是素数，那么 <em>t</em> 次多项式 <em>f</em>(<em>x</em>) 在模 <em>p</em> 意义下至多有 <em>t</em> 个不同的零点。
