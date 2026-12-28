# A.2 估计求和式的界

原版第 1475–1483 页 · [English](../en/clrs-a-2.md) · [目录](../目录.md)

参校 · 中文第 3 版 · A.2 确定求和时间的界 · 第 688 页

<a id="b0"></a>

对于描述算法运行时间的求和式，有多种技术可以用来估计它们的界。下面介绍几种最常用的方法。

<a id="b1"></a>

### 数学归纳法

<a id="b2"></a>

求级数的和，最基本的方法是用数学归纳法。例如，我们来证明等差级数 ∑<sub>k=1</sub><sup>n</sup> k 的和为 <em>n</em>(<em>n</em> + 1)/2。当 <em>n</em> = 1 时，有 <em>n</em>(<em>n</em> + 1)/2 = 1 · 2/2 = 1，恰好等于 ∑<sub>k=1</sub><sup>1</sup> k。以等式对 <em>n</em> 成立为归纳假设，下面证明它对 <em>n</em> + 1 也成立。我们有

<a id="b3"></a>

$$
\begin{aligned}\sum_{k=1}^{n+1}k&=\sum_{k=1}^n k+(n+1)\\&=\frac{n(n+1)}{2}+(n+1)\\&=\frac{n^2+n+2n+2}{2}\\&=\frac{(n+1)(n+2)}{2}.\end{aligned}
$$

<a id="b4"></a>

使用数学归纳法并不总要先猜出求和式的精确值，也可以用归纳法证明求和式的上界或下界。例如，我们来证明渐近上界 ∑<sub>k=0</sub><sup>n</sup> 3<sup>k</sup> = O(3<sup>n</sup>)。更具体地说，我们将证明对某个常数 <em>c</em> 有 ∑<sub>k=0</sub><sup>n</sup> 3<sup>k</sup> ≤ c 3<sup>n</sup>。在初始条件 <em>n</em> = 0 下，只要 <em>c</em> ≥ 1，就有 ∑<sub>k=0</sub><sup>0</sup> 3<sup>k</sup> = 1 ≤ c。假设这个界对 <em>n</em> 成立，下面证明它对 <em>n</em> + 1 也成立。我们有

<a id="b5"></a>

$$
\begin{aligned}\sum_{k=0}^{n+1}3^k&=\sum_{k=0}^n3^k+3^{n+1}\\&\le c3^n+3^{n+1}&&\text{(由归纳假设)}\\&=\left(\frac13+\frac1c\right)c3^{n+1}\\&\le c3^{n+1}\end{aligned}
$$

<a id="b6"></a>

只要 (1/3 + 1/<em>c</em>) ≤ 1，或者等价地，<em>c</em> ≥ 3/2 即可。因此，∑<sub>k=0</sub><sup>n</sup> 3<sup>k</sup> = O(3<sup>n</sup>)，正是所要证明的结论。

<a id="b7"></a>

用归纳法证明界时，使用渐近记号必须小心。考虑下面这个试图证明 ∑<sub>k=1</sub><sup>n</sup> k = O(n) 的错误论证。显然，∑<sub>k=1</sub><sup>1</sup> k = O(1)。假设这个界对 <em>n</em> 成立，现在来证明它对 <em>n</em> + 1 也成立：

<a id="b8"></a>

$$
\begin{aligned}\sum_{k=1}^{n+1}k&=\sum_{k=1}^n k+(n+1)\\&=O(n)+(n+1)&&\textcolor{#AB3544}{\Longleftarrow\textit{ 错误！}}\\&=O(n+1).\end{aligned}
$$

<a id="b9"></a>

这个论证的错误在于，大 O 记号中隐藏的“常数”随 <em>n</em> 增长，因而并非常数。我们并没有证明同一个常数对所有 n 都适用。

<a id="b10"></a>

### 估计各项的界

<a id="b11"></a>

有时，可以通过对级数逐项估计上界，得到整个级数的一个不错的上界。通常，只要用最大项作为其他各项的上界就够了。例如，等差级数 (A.1) 的一个很容易得到的上界为

<a id="b12"></a>

$$
\begin{aligned}\sum_{k=1}^n k&\le\sum_{k=1}^n n\\&=n^2.\end{aligned}
$$

<a id="b13"></a>

一般地，对于级数 ∑<sub>k=1</sub><sup>n</sup> a<sub>k</sub>，若令 <em>a</em><sub>max</sub> = max {<em>a</em><sub><em>k</em></sub> : 1 ≤ <em>k</em> ≤ <em>n</em>}，则

<a id="b14"></a>

$$
\sum_{k=1}^n a_k\le n\cdot a_{\max}.
$$

<a id="b15"></a>

如果实际上可以用一个等比级数作为某个级数的上界，那么用最大项作为各项上界的方法就显得不够有力。给定级数 ∑<sub>k=0</sub><sup>n</sup> a<sub>k</sub>，假设对所有 <em>k</em> ≥ 0 都有 <em>a</em><sub><em>k</em>+1</sub>/<em>a</em><sub><em>k</em></sub> ≤ <em>r</em>，其中 0 &lt; <em>r</em> &lt; 1 为常数。由于 <em>a</em><sub><em>k</em></sub> ≤ <em>a</em><sub>0</sub><em>r</em><sup><em>k</em></sup>，因此可以用一个递减的无穷等比级数给出该和式的上界，从而

<a id="b16"></a>

$$
\begin{aligned}\sum_{k=0}^n a_k&\le \sum_{k=0}^\infty a_0r^k\\&=a_0\sum_{k=0}^\infty r^k&&\text{(A.15)}\\&=a_0\frac{1}{1-r}.&&\text{(A.16)}\end{aligned}
$$

<a id="b17"></a>

可以用这个方法估计求和式 ∑<sub>k=0</sub><sup>∞</sup> (k/3<sup>k</sup>) 的界。为使求和从 <em>k</em> = 0 开始，将其改写为 ∑<sub>k=0</sub><sup>∞</sup> ((k + 1)/3<sup>k+1</sup>)。首项 (<em>a</em><sub>0</sub>) 为 1/3，相邻两项之比 (<em>r</em>) 为

<a id="b18"></a>

$$
\begin{aligned}\frac{\frac{(k+2)}{3^{k+2}}}{\frac{(k+1)}{3^{k+1}}}&=\frac13\cdot\frac{k+2}{k+1}\\&\le\frac23\end{aligned}
$$

<a id="b19"></a>

对所有 <em>k</em> ≥ 0 都成立。因此有

<a id="b20"></a>

$$
\begin{aligned}\sum_{k=1}^\infty\frac{k}{3^k}&=\sum_{k=0}^\infty\frac{k+1}{3^{k+1}}\\&\le\frac13\cdot\frac1{1-\frac{2}{3}}\\&=1.\end{aligned}
$$

<a id="b21"></a>

应用这种方法时，一个常见的错误是证明相邻两项之比小于 1 后，就以为可以用等比级数作为求和式的上界。无穷调和级数就是一个反例，它是发散的，因为

<a id="b22"></a>

$$
\begin{aligned}\sum_{k=1}^\infty\frac1k&=\lim_{n\to\infty}\sum_{k=1}^n\frac1k\\&=\lim_{n\to\infty}\Theta(\lg n)\\&=\infty.\end{aligned}
$$

<a id="b23"></a>

这个级数的第 (<em>k</em>+1) 项与第 <em>k</em> 项之比为 <em>k</em>/(<em>k</em>+1) &lt; 1，但它并不以某个递减的等比级数为上界。要用等比级数作为一个级数的上界，就要证明存在一个常数 <em>r</em> &lt; 1，使得任意相邻两项之比都不超过 <em>r</em>。调和级数中不存在这样的 <em>r</em>，因为相邻两项之比可以任意接近 1。

<a id="b24"></a>

### 拆分求和式

<a id="b25"></a>

对于难以处理的求和式，一种估计其界的方法是划分下标的取值范围，把级数表示为两个或多个级数之和，再分别估计所得各级数的界。例如，我们来找出等差级数 ∑<sub>k=1</sub><sup>n</sup> k 的一个下界。前面已经看到，它有一个上界 <em>n</em><sup>2</sup>。你也许想用最小项作为求和式中各项的下界，但由于最小项为 1，这样得到的和式下界为 <em>n</em>，与上界 <em>n</em><sup>2</sup> 相去甚远。

<a id="b26"></a>

先拆分求和式，就能得到一个更好的下界。为方便起见，假设 <em>n</em> 是偶数，于是

<a id="b27"></a>

$$
\begin{aligned}\sum_{k=1}^n k&=\sum_{k=1}^{\frac{n}{2}}k+\sum_{k=\frac{n}{2}+1}^n k\\&\ge\sum_{k=1}^{\frac{n}{2}}0+\sum_{k=\frac{n}{2}+1}^n\frac n2\\&=\left(\frac n2\right)^2\\&=\Omega(n^2),\end{aligned}
$$

<a id="b28"></a>

这是一个渐近紧确界，因为 ∑<sub>k=1</sub><sup>n</sup> k = O(n<sup>2</sup>)。

<a id="b29"></a>

对于分析算法时出现的求和式，有时可以拆分求和式，略去开头的若干项，其中略去的项数为常数。一般地，这种技术适用于求和式 ∑<sub>k=0</sub><sup>n</sup> a<sub>k</sub> 中各项 <em>a</em><sub><em>k</em></sub> 都与 <em>n</em> 无关的情形。此时，对任意常数 <em>k</em><sub>0</sub> &gt; 0，可以写成

<a id="b30"></a>

$$
\begin{aligned}\sum_{k=0}^n a_k&=\sum_{k=0}^{k_0-1}a_k+\sum_{k=k_0}^n a_k\\&=\Theta(1)+\sum_{k=k_0}^n a_k,\end{aligned}
$$

<a id="b31"></a>

因为求和式开头的这些项都是常数，而且项数也是常数。接下来可以用其他方法估计 ∑<sub>k=k<sub>0</sub></sub><sup>n</sup> a<sub>k</sub> 的界。这一技术也适用于无穷求和式。例如，我们来求 ∑<sub>k=0</sub><sup>∞</sup> k<sup>2</sup>/2<sup>k</sup> 的一个渐近上界。相邻两项之比为

<a id="b32"></a>

$$
\begin{aligned}\frac{\frac{(k+1)^2}{2^{k+1}}}{\frac{k^2}{2^k}}&=\frac{(k+1)^2}{2k^2}\\&\le \frac{8}{9}\end{aligned}
$$

<a id="b33"></a>

其中 <em>k</em> ≥ 3。因此，可以将求和式拆分为

<a id="b34"></a>

$$
\begin{aligned}\sum_{k=0}^\infty\frac{k^2}{2^k}&=\sum_{k=0}^2\frac{k^2}{2^k}+\sum_{k=3}^\infty\frac{k^2}{2^k}\\&=\sum_{k=0}^2\frac{k^2}{2^k}+\sum_{k=0}^\infty\frac{(k+3)^2}{2^{k+3}}&&\text{(重新编号)}\\&\le\sum_{k=0}^2\frac{k^2}{2^k}+\frac98\sum_{k=0}^\infty\left(\frac89\right)^k&&\text{(由不等式（A.15）)}\\&=\left(0+\frac{1}{2}+1\right)+\frac{\frac{9}{8}}{1-\frac{8}{9}}&&\text{(由式（A.16）)}\\&=O(1).\end{aligned}
$$

<a id="b35"></a>

在复杂得多的情况下，拆分求和式的技术也有助于确定渐近界。例如，下面给出一种求得调和级数 (A.9) 的上界 <em>O</em>(lg <em>n</em>) 的方法：

<a id="b36"></a>

$$
H_n=\sum_{k=1}^n\frac1k.
$$

<a id="b37"></a>

思路是将 1 到 <em>n</em> 的范围分成 ⌊lg <em>n</em>⌋ + 1 段，并用 1 作为每一段对总和的贡献的上界。对 <em>i</em> = 0, 1，…，⌊lg <em>n</em>⌋，第 <em>i</em> 段包含从 1/2<sup><em>i</em></sup> 开始到 1/2<sup><em>i</em>+1</sup> 之前的各项，不含后者。最后一段可能包含原调和级数中没有的项，从而得到

<a id="b38"></a>

$$
\begin{aligned}\sum_{k=1}^n\frac1k&\le\sum_{i=0}^{\lfloor\lg n\rfloor}\sum_{j=0}^{2^i-1}\frac1{2^i+j}\\&\le\sum_{i=0}^{\lfloor\lg n\rfloor}\sum_{j=0}^{2^i-1}\frac1{2^i}\\&=\sum_{i=0}^{\lfloor\lg n\rfloor}\left(2^i\cdot\frac1{2^i}\right)\\&=\sum_{i=0}^{\lfloor\lg n\rfloor}1\\&\le\lg n+1.\end{aligned}\tag{A.17}
$$

<a id="b39"></a>

### 用积分近似

<a id="b40"></a>

当求和式具有 ∑<sub>k=m</sub><sup>n</sup> f(k) 的形式，且 <em>f</em> (<em>k</em>) 是单调递增函数时，可以用积分来近似该求和式：

<a id="b41"></a>

$$
\int_{m-1}^{n}f(x)\,dx\le\sum_{k=m}^n f(k)\le\int_m^{n+1}f(x)\,dx.\tag{A.18}
$$

<a id="b42"></a>

[图 A.1](clrs-a-2.md#b52) 说明了这种近似的依据。图中各矩形的面积之和表示求和式的值，曲线下方蓝色区域的面积表示积分的值。当 <em>f</em> (<em>k</em>) 是单调递减函数时，可以用类似的方法给出以下界

<a id="b43"></a>

$$
\int_m^{n+1}f(x)\,dx\le\sum_{k=m}^n f(k)\le\int_{m-1}^{n}f(x)\,dx.\tag{A.19}
$$

<a id="b44"></a>

利用积分近似式 (A.19)，可以证明不等式 (A.10) 中第 <em>n</em> 个调和数的紧确界。其下界为

<a id="b45"></a>

$$
\begin{aligned}\sum_{k=1}^n\frac1k&\ge\int_1^{n+1}\frac{dx}{x}\\&=\ln(n+1),\end{aligned}\tag{A.20}
$$

<a id="b46"></a>

对于上界，由积分近似可得

<a id="b47"></a>

$$
\begin{aligned}\sum_{k=1}^n\frac1k&=\sum_{k=2}^n\frac1k+1\\&\le\int_1^n\frac{dx}{x}+1\\&=\ln n+1.\end{aligned}\tag{A.21}
$$

<a id="b48"></a>

### 练习

<a id="b49"></a>

<strong>A.2-1</strong> 证明 ∑<sub>k=1</sub><sup>n</sup> 1/k<sup>2</sup> 以某个常数为上界。

<a id="b50"></a>

<strong>A.2-2</strong> 求下列求和式的一个渐近上界

<a id="b51"></a>

$$
\sum_{k=0}^{\lfloor\lg n\rfloor}\left\lceil \frac{n}{2^k}\right\rceil.
$$

<a id="b52"></a>

![Figure A.1 Approximation of @21103 by integrals. The area of each rectangle is shown wi…](../../assets/clrs/i21102.jpg)

<a id="b53"></a>

[图 A.1](clrs-a-2.md#b52) 用积分近似 ∑<sub>k=m</sub><sup>n</sup> f(k)。每个矩形的面积标在矩形内，所有矩形的总面积表示求和式的值。曲线下方蓝色区域的面积表示积分的值。比较图 (a) 中的面积，得到下界 ∫<sub>m−1</sub><sup>n</sup> f(x) dx ≤ ∑<sub>k=m</sub><sup>n</sup> f(k)。把各矩形向右平移一个单位，就得到图 (b) 中的上界 ∑<sub>k=m</sub><sup>n</sup> f(k) ≤ ∫<sub>m</sub><sup>n+1</sup> f(x) dx。

<a id="b54"></a>

<strong>A.2-3</strong> 通过拆分求和式，证明第 <em>n</em> 个调和数为 Ω(lg <em>n</em>)。

<a id="b55"></a>

<strong>A.2-4</strong> 用积分近似 ∑<sub>k=1</sub><sup>n</sup> k<sup>3</sup>。

<a id="b56"></a>

<strong>A.2-5</strong> 为什么不能直接对 ∑<sub>k=1</sub><sup>n</sup> 1/k 使用积分近似式 (A.19) 来得到第 <em>n</em> 个调和数的上界？
