# 思考题

原版第 1158–1161 页 · [English](../en/clrs-30-problems.md) · [目录](../目录.md)

<a id="b0"></a>

30-1 分治乘法

<a id="b1"></a>

a. 说明如何只用三次乘法来计算两个一次多项式 <em>ax</em> + <em>b</em> 和 <em>cx</em> + <em>d</em> 的乘积。（提示　其中一次乘法为 (<em>a</em> + <em>b</em>) · (<em>c</em> + <em>d</em>)。）

<a id="b2"></a>

b. 给出两个分治算法，在 Θ(<em>n</em><sup>lg 3</sup>) 时间内将两个次数界为 <em>n</em> 的多项式相乘。第一个算法应将输入多项式的系数分成高次项和低次项两半，第二个算法则应按系数下标的奇偶性将其分成两组。

<a id="b3"></a>

c. 说明如何用 <em>O</em>(<em>n</em><sup>lg 3</sup>) 步将两个 <em>n</em> 位整数相乘，其中每一步至多对常数个 1 位值进行运算。

<a id="b4"></a>

30-2 多维快速傅里叶变换

<a id="b5"></a>

式 (30.8) 定义的一维离散傅里叶变换可以推广到 <em>d</em> 维。输入是一个 <em>d</em> 维数组 <em>A</em> = (<em>a</em><sub><em>j</em>1,<em>j</em>2,…,<em>j</em><sub><em>d</em></sub></sub>)，各维的大小分别为 <em>n</em><sub>1</sub>, <em>n</em><sub>2</sub>，…，<em>n</em><sub><em>d</em></sub>，其中 <em>n</em><sub>1</sub><em>n</em><sub>2</sub> ⋯ <em>n</em><sub><em>d</em></sub> = <em>n</em>。用下式定义 <em>d</em> 维离散傅里叶变换

<a id="b6"></a>

$$
y_{k_1,k_2,\ldots,k_d}=\sum_{j_1=0}^{n_1-1}\sum_{j_2=0}^{n_2-1}\cdots\sum_{j_d=0}^{n_d-1}a_{j_1,j_2,\ldots,j_d}\omega_{n_1}^{j_1 k_1}\omega_{n_2}^{j_2 k_2}\cdots\omega_{n_d}^{j_d k_d}
$$

<a id="b7"></a>

$\text{对 }0\le k_1<n_1,\ 0\le k_2<n_2,\ \ldots,\ 0\le k_d<n_d\text{ 成立。}$

<a id="b8"></a>

a. 说明如何依次沿每个维度计算 1 维 DFT，从而得到 <em>d</em> 维 DFT。也就是说，先沿第 1 维分别计算 <em>n</em>/<em>n</em><sub>1</sub> 个 1 维 DFT，再将沿第 1 维计算的各个 DFT 的结果作为输入，沿第 2 维分别计算 <em>n</em>/<em>n</em><sub>2</sub> 个 1 维 DFT。继续以这次的结果作为输入，沿第 3 维分别计算 <em>n</em>/<em>n</em><sub>3</sub> 个 1 维 DFT，依此类推，直到第 <em>d</em> 维。

<a id="b9"></a>

b. 证明各维度的处理顺序无关紧要，也就是说，按这 <em>d</em> 个维度的任意顺序计算各个 1 维 DFT，都能得到 <em>d</em> 维 DFT。

<a id="b10"></a>

c. 证明如果用快速傅里叶变换计算每个 1 维 DFT，那么计算 <em>d</em> 维 DFT 的总时间为 <em>O</em>(<em>n</em> lg <em>n</em>)，与 <em>d</em> 无关。

<a id="b11"></a>

30-3 计算多项式在一点处的所有阶导数

<a id="b12"></a>

给定一个次数界为 <em>n</em> 的多项式 <em>A</em>(<em>x</em>)，将它的 <em>t</em> 阶导数定义为

<a id="b13"></a>

$$
A^{(t)}(x)=\begin{cases}A(x)&\text{若 }t=0,\\\frac{d}{dx}A^{(t-1)}(x)&\text{若 }1\le t\le n-1,\\0&\text{若 }t\ge n.\end{cases}
$$

<a id="b14"></a>

在本题中，你将说明，给定 <em>A</em>(<em>x</em>) 的系数表示 (<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, … , <em>a</em><sub><em>n</em>−1</sub>) 和一个点 <em>x</em><sub>0</sub>，如何对 <em>t</em> = 0, 1，…，<em>n</em> − 1 求出 <em>A</em><sup>(<em>t</em>)</sup>(<em>x</em><sub>0</sub>)。

<a id="b15"></a>

a. 给定系数 <em>b</em><sub>0</sub>, <em>b</em><sub>1</sub>，…，<em>b</em><sub><em>n</em>−1</sub>，满足

<a id="b16"></a>

$$
A(x)=\sum_{j=0}^{n-1}b_j(x-x_0)^j,
$$

<a id="b17"></a>

说明如何在 <em>O</em>(<em>n</em>) 时间内对 <em>t</em> = 0, 1，…，<em>n</em> − 1 计算出 <em>A</em><sup>(<em>t</em>)</sup>(<em>x</em><sub>0</sub>)。

<a id="b18"></a>

b. 已知 <em>k</em> = 0, 1，…，<em>n</em> − 1 时 A(x<sub>0</sub> + ω<sub>n</sub><sup>k</sup>) 的值，说明如何在 <em>O</em>(<em>n</em> lg <em>n</em>) 时间内求出 <em>b</em><sub>0</sub>, <em>b</em><sub>1</sub>，…，<em>b</em><sub><em>n</em>−1</sub>。

<a id="b19"></a>

c. 证明

<a id="b20"></a>

$$
A(x_0+\omega_n^k)=\sum_{r=0}^{n-1}\left(\frac{\omega_n^{kr}}{r!}\sum_{j=0}^{n-1}f(j)g(r-j)\right),
$$

<a id="b21"></a>

其中 <em>f</em>(<em>j</em>) = <em>a</em><sub><em>j</em></sub> · <em>j</em>!，且

<a id="b22"></a>

$$
g(l)=\begin{cases}x_0^{-l}/(-l)!&\text{若 }-(n-1)\le l\le0,\\0&\text{若 }1\le l\le n-1.\end{cases}
$$

<a id="b23"></a>

d. 说明如何在 <em>O</em>(<em>n</em> lg <em>n</em>) 时间内求出 <em>k</em> = 0, 1，…，<em>n</em> − 1 时 A(x<sub>0</sub> + ω<sub>n</sub><sup>k</sup>) 的值。由此得出结论，可以在 <em>O</em>(<em>n</em> lg <em>n</em>) 时间内求出 <em>A</em>(<em>x</em>) 在 <em>x</em><sub>0</sub> 处所有非平凡导数的值。

<a id="b24"></a>

30-4 多项式的多点求值

<a id="b25"></a>

[思考题 2-3](clrs-2-problems.md#b16) 说明了如何利用霍纳法则在 <em>O</em>(<em>n</em>) 时间内计算一个次数界为 <em>n</em> 的多项式在单个点处的值。本章介绍了如何利用 FFT 在 <em>O</em>(<em>n</em> lg <em>n</em>) 时间内计算这种多项式在全部 <em>n</em> 个复单位根处的值。现在，你将说明如何在 <em>O</em>(<em>n</em> lg<sup>2</sup> <em>n</em>) 时间内计算一个次数界为 <em>n</em> 的多项式在任意 <em>n</em> 个点处的值。

<a id="b26"></a>

为此，假设可以在 <em>O</em>(<em>n</em> lg <em>n</em>) 时间内计算一个这样的多项式除以另一个这样的多项式所得的余式。例如，3<em>x</em><sup>3</sup> + <em>x</em><sup>2</sup> − 3<em>x</em> + 1 除以 <em>x</em><sup>2</sup> + <em>x</em> + 2 所得的余式为

<a id="b27"></a>

(3<em>x</em><sup>3</sup> + <em>x</em><sup>2</sup> − 3<em>x</em> + 1) mod (<em>x</em><sup>2</sup> + <em>x</em> + 2) = −7<em>x</em> + 5.

<a id="b28"></a>

给定多项式 A(x) = ∑<sub>k=0</sub><sup>n−1</sup> a<sub>k</sub>x<sup>k</sup> 的系数表示及 <em>n</em> 个点 <em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>，…，<em>x</em><sub><em>n</em>−1</sub>，目标是计算 <em>n</em> 个值 <em>A</em>(<em>x</em><sub>0</sub>), <em>A</em>(<em>x</em><sub>1</sub>)，…，<em>A</em>(<em>x</em><sub><em>n</em>−1</sub>)。对 0 ≤ <em>i</em> ≤ <em>j</em> ≤ <em>n</em> − 1，定义多项式 P<sub>ij</sub>(x) = ∏<sub>k=i</sub><sup>j</sup> (x − x<sub>k</sub>) 和 <em>Q</em><sub><em>ij</em></sub>(<em>x</em>) = <em>A</em>(<em>x</em>) mod <em>P</em><sub><em>ij</em></sub>(<em>x</em>)。注意，<em>Q</em><sub><em>ij</em></sub>(<em>x</em>) 的次数至多为 <em>j</em> − <em>i</em>。

<a id="b29"></a>

a. 证明对任意点 <em>z</em> 都有 <em>A</em>(<em>x</em>) mod (<em>x</em> − <em>z</em>) = <em>A</em>(<em>z</em>)。

<a id="b30"></a>

b. 证明 <em>Q</em><sub><em>kk</em></sub>(<em>x</em>) = <em>A</em>(<em>x</em><sub><em>k</em></sub>) 且 <em>Q</em><sub>0,<em>n</em>−1</sub>(<em>x</em>) = <em>A</em>(<em>x</em>)。

<a id="b31"></a>

c. 证明对于 <em>i</em> ≤ <em>k</em> ≤ <em>j</em>，<em>Q</em><sub><em>ik</em></sub>(<em>x</em>) = <em>Q</em><sub><em>ij</em></sub>(<em>x</em>) mod <em>P</em><sub><em>ik</em></sub>(<em>x</em>) 和 <em>Q</em><sub><em>kj</em></sub>(<em>x</em>) = <em>Q</em><sub><em>ij</em></sub>(<em>x</em>) mod <em>P</em><sub><em>kj</em></sub>(<em>x</em>) 均成立。

<a id="b32"></a>

d. 给出一个运行时间为 <em>O</em>(<em>n</em> lg<sup>2</sup> <em>n</em>) 的算法，计算 <em>A</em>(<em>x</em><sub>0</sub>), <em>A</em>(<em>x</em><sub>1</sub>)，…，<em>A</em>(<em>x</em><sub><em>n</em>−1</sub>)。

<a id="b33"></a>

30-5 使用模运算的 FFT

<a id="b34"></a>

按照定义，离散傅里叶变换需要进行复数运算，这可能会因舍入误差而损失精度。对于某些问题，已知答案只包含整数，这时，基于模运算的 FFT 变体可以保证精确地算出答案。两个整系数多项式相乘就是这样的问题。[练习 30.2-6](clrs-30-2.md#b96) 给出了一种方法，使用长度为 Ω(<em>n</em>) 比特的模数来处理 <em>n</em> 点 DFT。本题探讨另一种方法，使用长度更合理的模数，其长度为 <em>O</em>(lg <em>n</em>)，但需要你理解[第 31 章](clrs-31.md)的内容。设 <em>n</em> 恰为 2 的整数次幂。

<a id="b35"></a>

a. 要找出使 <em>p</em> = <em>kn</em> + 1 为素数的最小的 <em>k</em>。给出一个简单的启发式论证，说明为什么可以预期 <em>k</em> 大约为 ln <em>n</em>。（<em>k</em> 的值可能大得多或小得多，但合理的预期是平均需要检查 <em>k</em> 的 <em>O</em>(lg <em>n</em>) 个候选值。）<em>p</em> 的期望长度与 <em>n</em> 的长度相比如何？

<a id="b36"></a>

设 <em>g</em> 为 ℤ<sub>p</sub><sup>\*</sup> 的一个生成元，并令 <em>w</em> = <em>g</em><sup><em>k</em></sup> mod <em>p</em>。

<a id="b37"></a>

b. 论证以 <em>w</em> 作为 <em>n</em> 次主单位根时，模 <em>p</em> 意义下的 DFT 和逆 DFT 具有良好定义，且互为逆运算。

<a id="b38"></a>

c. 说明如何在 <em>O</em>(<em>n</em> lg <em>n</em>) 时间内完成模 <em>p</em> 的 FFT 及其逆变换，其中对 <em>O</em>(lg <em>n</em>) 位字进行运算需要单位时间。假设已将 <em>p</em> 和 <em>w</em> 提供给算法。

<a id="b39"></a>

d. 计算向量 (0, 5, 3, 7, 7, 2, 1, 6) 在模 <em>p</em> = 17 下的 DFT。（提示：验证并利用 <em>g</em> = 3 是 ℤ<sub>17</sub><sup>\*</sup> 的一个生成元这一事实。）
