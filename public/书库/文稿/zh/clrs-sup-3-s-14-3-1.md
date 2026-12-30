# 练习 14.3-1 解答

原版第 185–186 页 · [English](../en/clrs-sup-3-s-14-3-1.md) · [目录](../目录.md)

[原题](clrs-14-3.md#b63)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

与枚举乘积的所有加括号方案并逐一计算乘法次数相比，运行 `RECURSIVE-MATRIX-CHAIN` 的渐近效率更高。

<a id="b2"></a>

考察这两种方法如何处理子问题。

<a id="b3"></a>

- 对矩阵链的每个可能的分割位置，枚举法找出左半部分的所有加括号方案，再找出右半部分的所有加括号方案，并考察左右两半的所有可能组合。因此，考察左右两半子问题结果的所有组合所需的工作量，等于左半部分的方案数与右半部分的方案数之积。

<a id="b4"></a>

- 对矩阵链的每个可能的分割位置，`RECURSIVE-MATRIX-CHAIN` 找出左半部分的最优加括号方案，再找出右半部分的最优加括号方案，仅将这两个结果组合起来。因此，组合左右两半子问题结果所需的工作量为 O(1)。

<a id="b5"></a>

[第 14.2 节](clrs-14-2.md)已论证枚举法的运行时间为 Ω(4<sup>n</sup>/n<sup>3/2</sup>)。我们将证明 `RECURSIVE-MATRIX-CHAIN` 的运行时间为 O(n3<sup>n−1</sup>)。

<a id="b6"></a>

为求出 `RECURSIVE-MATRIX-CHAIN` 运行时间的上界，我们将沿用[第 14.2 节](clrs-14-2.md)中求下界的方法，即导出形如 T(n) ≤ … 的递归式，再用代入法求解。对于下界递归式，书中假设执行第 1～2 行和第 6～7 行各需至少一个单位的时间。对于上界递归式，我们假设执行这两组语句所需的时间都至多为常数 c。于是得到递归式

<a id="b7"></a>

$$
T(n)\le\begin{cases}c&\text{若 }n=1,\\c+\displaystyle\sum_{k=1}^{n-1}(T(k)+T(n-k)+c)&\text{若 }n\ge2.\end{cases}
$$

<a id="b8"></a>

这与书中用 ≥ 表示的递归式一样，只是将 1 换成了 c，因而可以改写为

<a id="b9"></a>

$$
T(n)\le2\sum^{n-1}_{i=1}T(i)+cn.
$$

<a id="b10"></a>

我们将用代入法证明 T(n) = O(n3<sup>n−1</sup>)。（注意，只要能证明 T(n) 的某个上界为 o(4<sup>n</sup>/n<sup>3/2</sup>) 即可。你也可以选择证明一个更容易想到的上界，如 T(n) = O(3.5<sup>n</sup>)。）具体来说，我们将证明对所有 n ≥ 1 都有 T(n) ≤ cn3<sup>n−1</sup>。基本情况很容易验证，因为 T(1) ≤ c = c ⋅ 1 ⋅ 3<sup>1−1</sup>。在归纳步骤中，对于 n ≥ 2，有

<a id="b11"></a>

$$
\begin{aligned}T(n)&\le2\sum_{i=1}^{n-1}T(i)+cn\\ &\le2\sum_{i=1}^{n-1}ci\,3^{i-1}+cn\\ &=c\cdot\left(2\sum_{i=1}^{n-1}i\,3^{i-1}+n\right)\\ &=c\cdot\left(2\cdot\left(\frac{n3^{n-1}}{3-1}+\frac{1-3^n}{(3-1)^2}\right)+n\right)\qquad\text{（见下文）}\\ &=cn3^{n-1}+c\cdot\left(\frac{1-3^n}2+n\right)\\ &=cn3^{n-1}+\frac c2(2n+1-3^n)\end{aligned}
$$

<a id="b12"></a>

$$
\le cn3^{n-1}\qquad\text{对所有 }c>0,\ n\ge1\text{ 均成立。}
$$

<a id="b13"></a>

运行 `RECURSIVE-MATRIX-CHAIN` 需要 O(n3<sup>n−1</sup>) 时间，枚举所有加括号方案需要 Ω(4<sup>n</sup>/n<sup>3/2</sup>) 时间，故 `RECURSIVE-MATRIX-CHAIN` 比枚举法更高效。

<a id="b14"></a>

注意，上述代入过程利用了以下事实：

<a id="b15"></a>

$$
\sum_{i=1}^{n-1}ix^{i-1}=\frac{nx^{n-1}}{x-1}+\frac{1-x^n}{(x-1)^2}.
$$

<a id="b16"></a>

对式（A.6）求导即可得到这一等式。令

<a id="b17"></a>

$$
f(x)=\sum_{i=1}^{n-1}x^i=\frac{x^n-1}{x-1}-1.
$$

<a id="b18"></a>

那么

<a id="b19"></a>

$$
\sum_{i=1}^{n-1}ix^{i-1}=f'(x)=\frac{nx^{n-1}}{x-1}+\frac{1-x^n}{(x-1)^2}.
$$
