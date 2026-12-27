# 思考题

原版第 175–181 页 · [English](../en/clrs-4-problems.md) · [目录](../目录.md)

<a id="b0"></a>

4-1 递归式示例

[答案](clrs-sup-3-s-4-1.md#b0) · [手册](clrs-sup-2-s-4-1.md#b0)

<a id="b1"></a>

对下面每个算法递归式，给出 <em>T</em> (<em>n</em>) 的渐近紧确上界和下界，并说明理由。

<a id="b2"></a>

<strong><em>a.</em></strong> <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2) + <em>n</em><sup>3</sup>.

<a id="b3"></a>

<strong><em>b.</em></strong> <em>T</em> (<em>n</em>) = <em>T</em> (8<em>n</em>/11) + <em>n</em>.

<a id="b4"></a>

<strong><em>c.</em></strong> <em>T</em> (<em>n</em>) = 16<em>T</em> (<em>n</em>/4) + <em>n</em><sup>2</sup>.

<a id="b5"></a>

<strong><em>d.</em></strong> <em>T</em> (<em>n</em>) = 4<em>T</em> (<em>n</em>/2) + <em>n</em><sup>2</sup> lg <em>n</em>.

<a id="b6"></a>

<strong><em>e.</em></strong> <em>T</em> (<em>n</em>) = 8<em>T</em> (<em>n</em>/3) + <em>n</em><sup>2</sup>.

<a id="b7"></a>

<strong><em>f.</em></strong> <em>T</em> (<em>n</em>) = 7<em>T</em> (<em>n</em>/2) + <em>n</em><sup>2</sup> lg <em>n</em>.

<a id="b8"></a>

<strong><em>g.</em></strong> T(n) = 2T(n/4) + √n.

<a id="b9"></a>

<strong><em>h.</em></strong> <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em> –2) + <em>n</em><sup>2</sup>.

<a id="b10"></a>

4-2 参数传递的代价

<a id="b11"></a>

本书始终假设，过程调用时传递参数只需常量时间，即使传递的是含有 <em>N</em> 个元素的数组也是如此。这一假设在大多数系统中都成立，因为传递的是指向数组的指针，而非数组本身。本题考察以下三种参数传递策略的影响：

<a id="b12"></a>

1\. 通过指针传递数组。所需时间 = Θ(1)。

<a id="b13"></a>

2\. 通过复制传递数组。所需时间 = Θ(<em>N</em>)，其中 <em>N</em> 是数组的大小。

<a id="b14"></a>

3\. 传递数组时，只复制被调用过程可能访问的那段子数组。如果该子数组包含 <em>n</em> 个元素，则所需时间 = Θ(<em>n</em>)。

<a id="b15"></a>

考虑以下三种算法：

<a id="b16"></a>

a. 在有序数组中查找某个数的递归二分查找算法（见[练习 2.3-6](clrs-2-3.md#b60)）。

<a id="b17"></a>

b. [第 2.3.1 节](clrs-2-3.md#b2)的 MERGE-SORT 过程。

<a id="b18"></a>

c. [第 4.1 节](clrs-4-1.md)的 MATRIX-MULTIPLY-RECURSIVE 过程。

<a id="b19"></a>

对以上三种算法，分别采用上述三种参数传递策略来传递数组和矩阵，写出描述其最坏情况运行时间的 9 个递归式 <em>T</em><sub><em>a</em>1</sub>(<em>N, n</em>), <em>T</em><sub><em>a</em>2</sub>(<em>N, n</em>)，…，<em>T</em><sub><em>c</em>3</sub>(<em>N, n</em>)。求解这些递归式，给出紧确的渐近界。

<a id="b20"></a>

4-3 用变量代换法求解递归式

[答案](clrs-sup-3-s-4-3.md#b0) · [手册](clrs-sup-2-s-4-3.md#b0)

<a id="b21"></a>

有时，稍做代数变换，就能使一个陌生的递归式变得与见过的某个递归式相似。下面来求解递归式

<a id="b22"></a>

T(n) = 2T(√n) + Θ(lg n)  (4.25)

<a id="b23"></a>

所用的方法是变量代换法。

<a id="b24"></a>

a. 定义 <em>m</em> = lg <em>n</em> 和 <em>S</em>(<em>m</em>) = <em>T</em> (2<sup><em>m</em></sup>)。用 <em>m</em> 和 <em>S</em>(<em>m</em>) 改写递归式 (4.25)。

<a id="b25"></a>

b. 求解你写出的关于 <em>S</em>(<em>m</em>) 的递归式。

<a id="b26"></a>

c. 利用求得的 <em>S</em>(<em>m</em>) 的解，推出 <em>T</em> (<em>n</em>) = Θ(lg <em>n</em> lg lg <em>n</em>)。

<a id="b27"></a>

d. 画出递归式 (4.25) 的递归树草图，并据此直观地解释为什么解是 <em>T</em> (<em>n</em>) = Θ(lg <em>n</em> lg lg <em>n</em>)。

<a id="b28"></a>

用变量代换法求解下列递归式：

<a id="b29"></a>

<strong><em>e.</em></strong> T(n) = 2T(√n) + Θ(1).

<a id="b30"></a>

<strong><em>f.</em></strong> T(n) = 3T(∛n) + Θ(n).

<a id="b31"></a>

4-4 更多递归式示例

[答案](clrs-sup-3-s-4-4.md#b0) · [手册](clrs-sup-2-s-4-4.md#b0)

<a id="b32"></a>

对下面每个递归式，给出 <em>T</em> (<em>n</em>) 的渐近紧确上界和下界，并说明理由。

<a id="b33"></a>

<strong><em>a.</em></strong> <em>T</em> (<em>n</em>) = 5<em>T</em> (<em>n</em>/3) + <em>n</em> lg <em>n</em>.

<a id="b34"></a>

<strong><em>b.</em></strong> <em>T</em> (<em>n</em>) = 3<em>T</em> (<em>n</em>/3) + <em>n</em>/lg <em>n</em>.

<a id="b35"></a>

<strong><em>c.</em></strong> T(n) = 8T(n/2) + n<sup>3</sup>√n.

<a id="b36"></a>

<strong><em>d.</em></strong> <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2 –2) + <em>n</em>/2.

<a id="b37"></a>

<strong><em>e.</em></strong> <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2) + <em>n</em>/lg <em>n</em>.

<a id="b38"></a>

<strong><em>f.</em></strong> <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em>/2) + <em>T</em> (<em>n</em>/4) + <em>T</em> (<em>n</em>/8) + <em>n</em>.

<a id="b39"></a>

<strong><em>g.</em></strong> <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em> – 1) + 1/<em>n</em>.

<a id="b40"></a>

<strong><em>h.</em></strong> <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em> – 1) + lg <em>n</em>.

<a id="b41"></a>

<strong><em>i.</em></strong> <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em> – 2) + 1/lg <em>n</em>.

<a id="b42"></a>

<strong><em>j.</em></strong> T(n) = √n T(√n) + n.

<a id="b43"></a>

4-5 斐波那契数

[答案](clrs-sup-3-s-4-5.md#b0) · [手册](clrs-sup-2-s-4-5.md#b0)

<a id="b44"></a>

本题研究斐波那契数的性质。斐波那契数由第 69 页的递归式 (3.31) 定义。我们将探讨用生成函数求解斐波那契递归式的技术。定义生成函数（或称形式幂级数）ℱ 如下：

<a id="b45"></a>

$$
\begin{aligned}\mathcal F(z)&=\sum_{i=0}^{\infty}F_i z^i\\&=0+z+z^2+2z^3+3z^4+5z^5+8z^6+13z^7+21z^8+\cdots\,,\end{aligned}
$$

<a id="b46"></a>

其中 <em>F</em><sub><em>i</em></sub> 是第 <em>i</em> 个斐波那契数。

<a id="b47"></a>

a. 证明 ℱ (<em>z</em>) = <em>z</em> + <em>z</em>ℱ (<em>z</em>) + <em>z</em><sup>2</sup>ℱ (<em>z</em>)。

<a id="b48"></a>

b. 证明

<a id="b49"></a>

$$
\begin{aligned}\mathcal F(z)&=\frac{z}{1-z-z^2}\\&=\frac{z}{(1-\phi z)(1-\widehat\phi z)}\\&=\frac1{\sqrt5}\left(\frac1{1-\phi z}-\frac1{1-\widehat\phi z}\right)\,,\end{aligned}
$$

<a id="b50"></a>

其中 <em>ϕ</em> 是黄金分割比，ϕ̂ 是它的共轭数（见第 69 页）。

<a id="b51"></a>

c. 证明

<a id="b52"></a>

$$
\mathcal F(z)=\sum_{i=0}^{\infty}\frac1{\sqrt5}(\phi^i-\widehat\phi^i)z^i\,.
$$

<a id="b53"></a>

可以直接使用第 1142 页式 (A.7) 的生成函数形式 ∑<sub>k=0</sub><sup>∞</sup> x<sup>k</sup> = 1/(1 − x)，无须证明。由于这个等式涉及生成函数，<em>x</em> 是形式变量，并非实值变量，因此你不必考虑求和式的收敛性，也不必顾及式 (A.7) 中 |<em>x</em>| &lt; 1 这一要求，因为它在这里没有意义。

<a id="b54"></a>

d. 利用 (c) 部分证明，对 <em>i</em> &gt; 0，有 F<sub>i</sub> = ϕ<sup>i</sup>/√5，其中右端取最接近的整数。（提示　注意 |ϕ̂| &lt; 1。）

<a id="b55"></a>

e. 证明当 <em>i</em> ≥ 0 时，<em>F</em><sub><em>i</em>+2</sub> ≥ <em>ϕ</em><sup><em>i</em></sup>。

<a id="b56"></a>

4-6 芯片测试

[答案](clrs-sup-3-s-4-6.md#b0) · [手册](clrs-sup-2-s-4-6.md#b0)

<a id="b57"></a>

第欧根尼教授有 <em>n</em> 块按理说完全相同的集成电路芯片，原则上它们可以相互测试。教授的测试夹具一次可以装入两块芯片。装入后，每块芯片都会测试另一块，并报告对方是好是坏。好芯片总能准确报告另一块芯片的好坏，但坏芯片的回答则不可信。因此，一次测试有以下四种可能的结果：

<a id="b58"></a>

| 芯片 <em>A</em> 报告 | 芯片 <em>B</em> 报告 | 结论 |
| --- | --- | --- |
| <em>B</em> 是好芯片 | <em>A</em> 是好芯片 | 两块都好，或两块都坏 |
| <em>B</em> 是好芯片 | <em>A</em> 是坏芯片 | 至少有一块坏芯片 |
| <em>B</em> 是坏芯片 | <em>A</em> 是好芯片 | 至少有一块坏芯片 |
| <em>B</em> 是坏芯片 | <em>A</em> 是坏芯片 | 至少有一块坏芯片 |

<a id="b59"></a>

a. 证明若至少有 <em>n</em>/2 块坏芯片，那么无论采用何种基于这种两两测试的策略，教授都未必能确定哪些是好芯片。假设坏芯片可以串通起来欺骗教授。

<a id="b60"></a>

现在，假设好芯片超过 <em>n</em>/2 块，请你设计一个算法，辨别哪些是好芯片，哪些是坏芯片。首先，确定如何找出一块好芯片。

<a id="b61"></a>

b. 证明只需进行 ⌊<em>n</em>/2⌋ 次两两测试，就能把问题规模缩减到原来的一半左右。也就是说，说明如何通过 ⌊<em>n</em>/2⌋ 次两两测试得到一个至多包含 ⌈<em>n</em>/2⌉ 块芯片的集合，并且仍然保持好芯片过半这一性质。

<a id="b62"></a>

c. 说明如何递归地应用（b）的解法找出一块好芯片。写出描述找出一块好芯片所需测试次数的递归式，并求解。

<a id="b63"></a>

现在你已经知道怎样找出一块好芯片了。

<a id="b64"></a>

d. 说明如何再进行 Θ(<em>n</em>) 次两两测试，找出所有好芯片。

<a id="b65"></a>

4-7 蒙日数组

<a id="b66"></a>

对于一个 <em>m</em> × <em>n</em> 的实数数组 <em>A</em>，如果对所有满足 1 ≤ <em>i</em> &lt; <em>k</em> ≤ <em>m</em> 和 1 ≤ <em>j</em> &lt; <em>l</em> ≤ <em>n</em> 的 <em>i</em>, <em>j</em>, <em>k</em> 和 <em>l</em>，都有下式成立，就称它为蒙日数组：

<a id="b67"></a>

<em>A</em>\[<em>i</em>, <em>j</em>\] + <em>A</em>\[<em>k, l</em>\] ≤ <em>A</em>\[<em>i, l</em>\] + <em>A</em>\[<em>k</em>, <em>j</em>\].

<a id="b68"></a>

换句话说，在蒙日数组中任取两行和两列，考察这些行与列相交处的四个元素，左上角和右下角的元素之和总是小于或等于左下角和右上角的元素之和。例如，下面就是一个蒙日数组：

<a id="b69"></a>

|   |   |   |   |   |
| --- | --- | --- | --- | --- |
| 10 | 17 | 13 | 28 | 23 |
| 17 | 22 | 16 | 29 | 23 |
| 24 | 28 | 22 | 34 | 24 |
| 11 | 13 | 6 | 17 | 7 |
| 45 | 44 | 32 | 37 | 23 |
| 36 | 33 | 19 | 21 | 6 |
| 75 | 66 | 51 | 53 | 34 |

<a id="b70"></a>

a. 证明一个数组是蒙日数组，当且仅当对所有 <em>i</em> = 1, 2，…，<em>m</em> – 1 和 <em>j</em> = 1, 2，…，<em>n</em> – 1，都有

<a id="b71"></a>

<em>A</em>\[<em>i</em>, <em>j</em>\] + <em>A</em>\[<em>i</em> + 1, <em>j</em> + 1\] ≤ <em>A</em>\[<em>i</em>, <em>j</em> + 1\] + <em>A</em>\[<em>i</em> + 1, <em>j</em>\].

<a id="b72"></a>

（提示：证明充分性时，分别对行和列使用归纳法。）

<a id="b73"></a>

b. 以下数组不是蒙日数组。修改其中一个元素，使它成为蒙日数组。（提示：利用（a）的结论。）

<a id="b74"></a>

|   |   |   |   |
| --- | --- | --- | --- |
| 37 | 23 | 22 | 32 |
| 21 | 6 | 7 | 10 |
| 53 | 34 | 30 | 31 |
| 32 | 13 | 9 | 6 |
| 43 | 21 | 15 | 8 |

<a id="b75"></a>

c. 设 <em>f</em> (<em>i</em>) 为第 <em>i</em> 行最靠左的最小元素所在列的下标。证明对任意 <em>m</em> × <em>n</em> 蒙日数组都有 <em>f</em> (1) ≤ <em>f</em> (2) ≤ ⋯ ≤ <em>f</em> (<em>m</em>)。

<a id="b76"></a>

d. 下面描述一种分治算法，它求出 <em>m</em> × <em>n</em> 蒙日数组 <em>A</em> 中每行最靠左的最小元素：

<a id="b77"></a>

> 取 <em>A</em> 中所有偶数行，构成 <em>A</em> 的子矩阵 <em>A</em><sup>′</sup>。递归地确定 <em>A</em><sup>′</sup> 中每行最靠左的最小元素，再求出 <em>A</em> 的各奇数行中最靠左的最小元素。

<a id="b78"></a>

假设已知各偶数行中最靠左的最小元素，说明如何在 <em>O</em>(<em>m</em> + <em>n</em>) 时间内求出 <em>A</em> 的各奇数行中最靠左的最小元素。

<a id="b79"></a>

e. 写出（d）中算法的运行时间递归式。证明其解为 <em>O</em>(<em>m</em> + <em>n</em> log <em>m</em>)。
