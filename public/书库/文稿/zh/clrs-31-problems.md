# 思考题

原版第 1229–1231 页 · [English](../en/clrs-31-problems.md) · [目录](../目录.md)

<a id="b0"></a>

31-1 二进制最大公因数算法

<a id="b1"></a>

在大多数计算机上，减法、判断二进制整数的奇偶性以及将数减半都比求余运算快。本题研究二进制最大公因数算法，它避免了欧几里得算法中的求余运算。

<a id="b2"></a>

a. 证明若 <em>a</em> 和 <em>b</em> 都是偶数，则 gcd(<em>a</em>, <em>b</em>) = 2 · gcd(<em>a</em>/2, <em>b</em>/2)。

<a id="b3"></a>

b. 证明若 <em>a</em> 为奇数，<em>b</em> 为偶数，则 gcd(<em>a</em>, <em>b</em>) = gcd(<em>a</em>, <em>b</em>/2)。

<a id="b4"></a>

c. 证明若 <em>a</em> 和 <em>b</em> 都是奇数，则 gcd(<em>a</em>, <em>b</em>) = gcd((<em>a</em> – <em>b</em>)/2, <em>b</em>)。

<a id="b5"></a>

d. 对于满足 <em>a</em> ≥ <em>b</em> 的输入整数 <em>a</em> 和 <em>b</em>，设计一个高效的二进制最大公因数算法，使其运行时间为 <em>O</em>(lg <em>a</em>)。假设每次减法、奇偶性判断和减半操作都需要一个单位时间。

<a id="b6"></a>

31-2 欧几里得算法的位运算分析

<a id="b7"></a>

a. 考虑普通的纸笔长除法，用 <em>a</em> 除以 <em>b</em>，得到商 <em>q</em> 和余数 <em>r</em>。证明这种方法需要 <em>O</em>((1 + lg <em>q</em>)lg <em>b</em>) 次位运算。

<a id="b8"></a>

b. 定义 <em>μ</em>(<em>a</em>, <em>b</em>) = (1 + lg <em>a</em>)(1 + lg <em>b</em>)。证明对于某个充分大的常数 <em>c</em> &gt; 0，EUCLID 将计算 gcd(<em>a</em>, <em>b</em>) 的问题归约为计算 gcd(<em>b</em>, <em>a</em> mod <em>b</em>) 的问题时，所执行的位运算至多有 <em>c</em>(<em>μ</em>(<em>a</em>, <em>b</em>) – <em>μ</em>(<em>b</em>, <em>a</em> mod <em>b</em>)) 次。

<a id="b9"></a>

c. 证明 EUCLID(<em>a</em>, <em>b</em>) 一般需要 <em>O</em>(<em>μ</em>(<em>a</em>, <em>b</em>)) 次位运算，而当两个输入都是 <em>β</em> 位数时，需要 <em>O</em>(<em>β</em><sup>2</sup>) 次位运算。

<a id="b10"></a>

31-3 计算斐波那契数的三种算法

<a id="b11"></a>

给定 <em>n</em>，本题比较计算第 <em>n</em> 个斐波那契数 <em>F</em><sub><em>n</em></sub> 的三种方法的效率。假设两个数相加、相减或相乘的代价都为 <em>O</em>(1)，与数的大小无关。

<a id="b12"></a>

a. 证明根据第 69 页的递归式 (3.31) 直接用递归方法计算 <em>F</em><sub><em>n</em></sub>，所需的运行时间随 <em>n</em> 呈指数增长。（例如，参见第 751 页的 FIB 过程。）

<a id="b13"></a>

b. 说明如何利用记忆化在 <em>O</em>(<em>n</em>) 时间内计算 <em>F</em><sub><em>n</em></sub>。

<a id="b14"></a>

c. 说明如何只用整数加法和乘法在 <em>O</em>(lg <em>n</em>) 时间内计算 <em>F</em><sub><em>n</em></sub>。（提示：考虑矩阵 $\begin{bmatrix}0&1\\1&1\end{bmatrix}$ 及其各次幂。）

<a id="b15"></a>

d. 现在假设两个 <em>β</em> 位数相加需要 Θ(<em>β</em>) 时间，两个 <em>β</em> 位数相乘需要 Θ(<em>β</em><sup>2</sup>) 时间。在这种更为合理的基本算术运算代价度量下，这三种方法的运行时间分别是多少？

<a id="b16"></a>

31-4 二次剩余

<a id="b17"></a>

设 <em>p</em> 是一个奇素数。如果关于未知数 <em>x</em> 的方程 <em>x</em><sup>2</sup> = <em>a</em> (mod <em>p</em>) 有解，就称数 a ∈ ℤ<sub>p</sub><sup>\*</sup> 为模 <em>p</em> 的二次剩余。

<a id="b18"></a>

a. 证明模 <em>p</em> 的二次剩余恰好有 (<em>p</em> – 1)/2 个。

<a id="b19"></a>

b. 若 <em>p</em> 是素数，则对 a ∈ ℤ<sub>p</sub><sup>\*</sup>，勒让德符号 $\left(\frac{a}{p}\right)$ 定义如下。若 <em>a</em> 是模 <em>p</em> 的二次剩余，则取值为 1，否则取值为 –1。证明若 a ∈ ℤ<sub>p</sub><sup>\*</sup>，则

<a id="b20"></a>

$$
\left(\frac{a}{p}\right)=a^{\frac{(p-1)}{2}}\pmod p.
$$

<a id="b21"></a>

给出一个高效算法，判断给定的数 <em>a</em> 是否为模 <em>p</em> 的二次剩余。分析算法的效率。

<a id="b22"></a>

c. 证明如果 <em>p</em> 是形如 4<em>k</em> + 3 的素数，且 <em>a</em> 是 ℤ<sub>p</sub><sup>\*</sup> 中的二次剩余，那么 <em>a</em><sup><em>k</em>+1</sup> mod <em>p</em> 是 <em>a</em> 模 <em>p</em> 的一个平方根。求模 <em>p</em> 的二次剩余 <em>a</em> 的一个平方根需要多少时间？

<a id="b23"></a>

d. 描述一种高效的随机化算法，求模任意素数 <em>p</em> 的一个二次非剩余，即 ℤ<sub>p</sub><sup>\*</sup> 中不是二次剩余的一个元素。你的算法平均需要多少次算术运算？
