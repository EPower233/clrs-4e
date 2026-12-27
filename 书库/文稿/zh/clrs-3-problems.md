# 思考题

原版第 113–117 页 · [English](../en/clrs-3-problems.md) · [目录](../目录.md)

<a id="b0"></a>

3-1 多项式的渐近行为

<a id="b1"></a>

令

<a id="b2"></a>

$$
p(n)=\sum_{i=0}^d a_i n^i\,,
$$

<a id="b3"></a>

是关于 <em>n</em> 的 <em>d</em> 次多项式，其中 <em>a</em><sub><em>d</em></sub> &gt; 0，并设 <em>k</em> 为常数。用渐近记号的定义证明以下性质。

<a id="b4"></a>

a. 如果 <em>k</em> ≥ <em>d</em>，那么 <em>p</em>(<em>n</em>) = <em>O</em>(<em>n</em><sup><em>k</em></sup>)。

<a id="b5"></a>

b. 如果 <em>k</em> ≤ <em>d</em>，那么 <em>p</em>(<em>n</em>) = Ω(<em>n</em><sup><em>k</em></sup>)。

<a id="b6"></a>

c. 如果 <em>k</em> = <em>d</em>，那么 <em>p</em>(<em>n</em>) = Θ(<em>n</em><sup><em>k</em></sup>)。

<a id="b7"></a>

d. 如果 <em>k</em> &gt; <em>d</em>，那么 <em>p</em>(<em>n</em>) = <em>o</em>(<em>n</em><sup><em>k</em></sup>)。

<a id="b8"></a>

e. 如果 <em>k</em> &lt; <em>d</em>，那么 <em>p</em>(<em>n</em>) = <em>ω</em>(<em>n</em><sup><em>k</em></sup>)。

<a id="b9"></a>

3-2 渐近增长速度的比较

[答案](clrs-sup-3-s-3-2.md#b0) · [手册](clrs-sup-2-s-3-2.md#b0)

<a id="b10"></a>

对于下表中的每一对表达式 (<em>A</em>, <em>B</em>)，分别指出 <em>A</em> 是否为 <em>B</em> 的 <em>O</em>, <em>o</em>, Ω, <em>ω</em> 或 Θ。假设 <em>k</em> ≥ 1, <em>ϵ</em> &gt; 0 和 <em>c</em> &gt; 1 均为常数。以表格形式作答，在每一格中填入“是”或“否”。

<a id="b11"></a>

|   | A | B | O | o | Ω | ω | Θ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| a. | lg<sup>k</sup> n | n<sup>ϵ</sup> |   |   |   |   |   |
| b. | n<sup>k</sup> | c<sup>n</sup> |   |   |   |   |   |
| c. | √n | n<sup>sin n</sup> |   |   |   |   |   |
| d. | 2<sup>n</sup> | 2<sup>n/2</sup> |   |   |   |   |   |
| e. | n<sup>lg c</sup> | c<sup>lg n</sup> |   |   |   |   |   |
| f. | lg(n!) | lg(n<sup>n</sup>) |   |   |   |   |   |

<a id="b12"></a>

3-3 按渐近增长率排序

[答案](clrs-sup-3-s-3-3.md#b0) · [手册](clrs-sup-2-s-3-3.md#b0)

<a id="b13"></a>

a. 将下列函数按增长量级排序。也就是说，找出这些函数的一种排列 <em>g</em><sub>1</sub>, <em>g</em><sub>2</sub>，…，<em>g</em><sub>30</sub>，使其满足 <em>g</em><sub>1</sub> = Ω(<em>g</em><sub>2</sub>), <em>g</em><sub>2</sub> = Ω(<em>g</em><sub>3</sub>)，…，<em>g</em><sub>29</sub> = Ω(<em>g</em><sub>30</sub>)。将排好序的函数划分成若干等价类，使函数 <em>f</em> (<em>n</em>) 和 <em>g</em>(<em>n</em>) 属于同一类当且仅当 <em>f</em> (<em>n</em>) = Θ(<em>g</em>(<em>n</em>))。

<a id="b14"></a>

|   |   |   |   |   |   |
| --- | --- | --- | --- | --- | --- |
| lg(lg<sup>\*</sup> <em>n</em>) | 2<sup>lg\* <em>n</em></sup> | (√2)<sup>lg n</sup> | <em>n</em><sup>2</sup> | <em>n</em>! | (lg <em>n</em>)! |
| (3/2)<sup><em>n</em></sup> | <em>n</em><sup>3</sup> | lg<sup>2</sup> <em>n</em> | lg(<em>n</em>!) | 2<sup>2<sup>n</sup></sup> | <em>n</em><sup>1/lg <em>n</em></sup> |
| ln ln <em>n</em> | lg<sup>\*</sup> <em>n</em> | <em>n</em> · 2<sup><em>n</em></sup> | <em>n</em><sup>lg lg <em>n</em></sup> | ln <em>n</em> | 1 |
| 2<sup>lg <em>n</em></sup> | (lg <em>n</em>)<sup>lg <em>n</em></sup> | <em>e</em><sup><em>n</em></sup> | 4<sup>lg <em>n</em></sup> | (<em>n</em> + 1)! | √(lg n) |
| lg<sup>\*</sup>(lg <em>n</em>) | 2<sup>√(2 lg n)</sup> | <em>n</em> | 2<sup><em>n</em></sup> | <em>n</em> lg <em>n</em> | 2<sup>2<sup>n</sup>+1</sup> |

<a id="b15"></a>

b. 举出一个非负函数 <em>f</em> (<em>n</em>)，使得对于 (a) 中的所有函数 <em>g</em><sub><em>i</em></sub>(<em>n</em>)，<em>f</em> (<em>n</em>) 既不是 <em>O</em>(<em>g</em><sub><em>i</em></sub>(<em>n</em>))，也不是 Ω(<em>g</em><sub><em>i</em></sub>(<em>n</em>))。

<a id="b16"></a>

3-4 渐近记号的性质

[答案](clrs-sup-3-s-3-4.md#b0) · [手册](clrs-sup-2-s-3-4.md#b0)

<a id="b17"></a>

设 <em>f</em> (<em>n</em>) 和 <em>g</em>(<em>n</em>) 是渐近为正的函数。逐一证明或反驳下列猜想。

<a id="b18"></a>

a. 由 <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) 可推出 <em>g</em>(<em>n</em>) = <em>O</em>(<em>f</em> (<em>n</em>))。

<a id="b19"></a>

<strong><em>b.</em></strong> <em>f</em> (<em>n</em>) + <em>g</em>(<em>n</em>) = Θ(min {<em>f</em> (<em>n</em>), <em>g</em>(<em>n</em>)}).

<a id="b20"></a>

c. 由 <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) 可推出 lg <em>f</em> (<em>n</em>) = <em>O</em>(lg <em>g</em>(<em>n</em>))，其中对于所有充分大的 <em>n</em>，都有 lg <em>g</em>(<em>n</em>) ≥ 1 且 <em>f</em> (<em>n</em>) ≥ 1。

<a id="b21"></a>

d. 由 <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) 可推出 2<sup><em>f</em>(<em>n</em>)</sup> = <em>O</em> (2<sup><em>g</em>(<em>n</em>)</sup>)。

<a id="b22"></a>

<strong><em>e.</em></strong> <em>f</em> (<em>n</em>) = <em>O</em> ((<em>f</em> (<em>n</em>))<sup>2</sup>).

<a id="b23"></a>

f. 由 <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) 可推出 <em>g</em>(<em>n</em>) = Ω(<em>f</em> (<em>n</em>))。

<a id="b24"></a>

<strong><em>g.</em></strong> <em>f</em> (<em>n</em>) = Θ(<em>f</em> (<em>n</em>/2)).

<a id="b25"></a>

<strong><em>h.</em></strong> <em>f</em> (<em>n</em>) + <em>o</em>(<em>f</em> (<em>n</em>)) = Θ(<em>f</em> (<em>n</em>)).

<a id="b26"></a>

3-5 渐近记号的运算

<a id="b27"></a>

设 <em>f</em> (<em>n</em>) 和 <em>g</em>(<em>n</em>) 是渐近为正的函数。证明下列恒等式：

<a id="b28"></a>

<strong><em>a.</em></strong> Θ(Θ(<em>f</em> (<em>n</em>))) = Θ(<em>f</em> (<em>n</em>)).

<a id="b29"></a>

<strong><em>b.</em></strong> Θ(<em>f</em> (<em>n</em>)) + <em>O</em>(<em>f</em> (<em>n</em>)) = Θ(<em>f</em> (<em>n</em>)).

<a id="b30"></a>

<strong><em>c.</em></strong> Θ(<em>f</em> (<em>n</em>)) + Θ(<em>g</em>(<em>n</em>)) = Θ(<em>f</em> (<em>n</em>) + <em>g</em>(<em>n</em>)).

<a id="b31"></a>

<strong><em>d.</em></strong> Θ(<em>f</em> (<em>n</em>)) · Θ(<em>g</em>(<em>n</em>)) = Θ(<em>f</em> (<em>n</em>) · <em>g</em>(<em>n</em>)).

<a id="b32"></a>

e. 论证对于任意实常数 <em>a</em><sub>1</sub>, <em>b</em><sub>1</sub> &gt; 0 和整数常数 <em>k</em><sub>1</sub>, <em>k</em><sub>2</sub>，下列渐近界都成立：

<a id="b33"></a>

(a<sub>1</sub>n)<sup>k<sub>1</sub></sup> lg<sup>k<sub>2</sub></sup>(a<sub>2</sub>n) = Θ(n<sup>k<sub>1</sub></sup> lg<sup>k<sub>2</sub></sup> n).

<a id="b34"></a>

★ f. 证明对于 <em>S</em> ⊆ Z，有

<a id="b35"></a>

$$
\sum_{k\in S}\Theta(f(k))=\Theta\left(\sum_{k\in S} f(k)\right)\,,
$$

<a id="b36"></a>

这里假设两个和式都收敛。

<a id="b37"></a>

★ g. 举出一个反例说明，对于 <em>S</em> ⊆ Z，即使假设两个乘积都收敛，下列渐近界也未必成立：

<a id="b38"></a>

$$
\prod_{k\in S}\Theta(f(k))=\Theta\left(\prod_{k\in S} f(k)\right)\,.
$$

<a id="b39"></a>

3-6 O 和 <strong><em>Ω</em></strong> 的变体

<a id="b40"></a>

有些作者对 Ω 记号的定义与本书略有不同。我们用记号 $\overset{\infty}{\Omega}$（读作“欧米伽无穷”）表示这一定义。如果存在正常数 <em>c</em>，使得对无穷多个整数 <em>n</em> 都有 <em>f</em> (<em>n</em>) ≥ <em>cg</em>(<em>n</em>) ≥ 0，就称 $f(n)=\overset{\infty}{\Omega}(g(n))$。

<a id="b41"></a>

a. 证明对于任意两个渐近非负函数 <em>f</em> (<em>n</em>) 和 <em>g</em>(<em>n</em>)，都有 <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) 或 $f(n)=\overset{\infty}{\Omega}(g(n))$ 成立（也可能两者都成立）。

<a id="b42"></a>

b. 证明存在两个渐近非负函数 <em>f</em> (<em>n</em>) 和 <em>g</em>(<em>n</em>)，使得 <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) 和 <em>f</em> (<em>n</em>) = Ω(<em>g</em>(<em>n</em>)) 都不成立。

<a id="b43"></a>

c. 在刻画程序的运行时间时，用 $\overset{\infty}{\Omega}$ 记号代替 Ω 记号可能有哪些优缺点？

<a id="b44"></a>

有些作者对 <em>O</em> 的定义也略有不同。我们用 <em>O</em><sup>′</sup> 来表示这种定义：<em>f</em> (<em>n</em>) = <em>O</em><sup>′</sup>(<em>g</em>(<em>n</em>)) 当且仅当 |<em>f</em> (<em>n</em>)| = <em>O</em>(<em>g</em>(<em>n</em>))。

<a id="b45"></a>

d. 如果把 <em>O</em> 换成 <em>O</em><sup>′</sup>，但仍使用 Ω，第 56 页[定理 3.1](clrs-3-2.md#b24) 中“当且仅当”的两个方向各会发生什么变化？

<a id="b46"></a>

有些作者用 Õ（读作“软 O”）表示忽略对数因子的 <em>O</em> 记号，即

<a id="b47"></a>

Õ(g(n)) = {f(n)：存在正常数 <em>c</em>, <em>k</em> 和 <em>n</em><sub>0</sub>，使得对所有 <em>n</em> ≥ <em>n</em><sub>0</sub> 都有 0 ≤ <em>f</em> (<em>n</em>) ≤ <em>cg</em>(<em>n</em>) lg<sup><em>k</em></sup>(<em>n</em>)}。

<a id="b48"></a>

e. 用类似的方式定义 Ω̃ 和 Θ̃。证明与[定理 3.1](clrs-3-2.md#b24) 相应的结论。

<a id="b49"></a>

3-7 迭代函数

[答案](clrs-sup-3-s-3-7.md#b0) · [手册](clrs-sup-2-s-3-7.md#b0)

<a id="b50"></a>

函数 lg<sup>\*</sup> 中所用的迭代运算符 <sup>\*</sup> 可以应用于实数上的任意单调递增函数 <em>f</em> (<em>n</em>)。给定常数 <em>c</em> ∈ R，定义迭代函数 f<sub>c</sub><sup>\*</sup> 如下

<a id="b51"></a>

$$
f_c^*(n)=\min\{i\ge0:f^{(i)}(n)\le c\}\,,
$$

<a id="b52"></a>

这个定义并非在所有情况下都有意义。换句话说，f<sub>c</sub><sup>\*</sup>(n) 是把函数 <em>f</em> 反复作用于其自变量，使自变量的值降至不超过 <em>c</em> 所需的最少次数。

<a id="b53"></a>

对下表中每一组函数 <em>f</em> (<em>n</em>) 和常数 <em>c</em>，给出 f<sub>c</sub><sup>\*</sup>(n) 尽可能紧的界。如果不存在使 <em>f</em><sup>(<em>i</em>)</sup>(<em>n</em>) ≤ <em>c</em> 成立的 <em>i</em>，就在答案中写“未定义”。

<a id="b54"></a>

|   | <em>f</em> (<em>n</em>) | <em>c</em> | f<sub>c</sub><sup>\*</sup>(n) |
| --- | --- | --- | --- |
| <strong><em>a.</em></strong> | <em>n</em> – 1 | 0 |   |
| <strong><em>b.</em></strong> | lg <em>n</em> | 1 |   |
| <strong><em>c.</em></strong> | <em>n</em>/2 | 1 |   |
| <strong><em>d.</em></strong> | <em>n</em>/2 | 2 |   |
| <strong><em>e.</em></strong> | √n | 2 |   |
| <strong><em>f.</em></strong> | √n | 1 |   |
| <strong><em>g.</em></strong> | <em>n</em><sup>1/3</sup> | 2 |   |
