# 31.5 中国剩余定理

原版第 1196–1201 页 · [English](../en/clrs-31-5.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 31.5 中国余数定理 · 第 570 页

<a id="b0"></a>

大约在公元 100 年，中国数学家孙子解决了这样一个问题，即找出被 3、5 和 7 除时余数分别为 2、3 和 2 的整数 <em>x</em>。其中一个解为 <em>x</em> = 23，所有解都具有 23+105<em>k</em> 的形式，其中 <em>k</em> 是任意整数。“中国剩余定理”在以一组两两互素的数（例如 3、5 和 7）为模的方程组与以它们的乘积（例如 105）为模的一个方程之间建立了对应关系。

<a id="b1"></a>

中国剩余定理有两个主要用途。设整数 <em>n</em> 已分解为 <em>n</em> = <em>n</em><sub>1</sub><em>n</em><sub>2</sub> ⋯ <em>n</em><sub><em>k</em></sub>，其中各因子 <em>n</em><sub><em>i</em></sub> 两两互素。首先，中国剩余定理是一个描述性的“结构定理”，它说明 ℤ<sub><em>n</em></sub> 的结构与笛卡儿积 ℤ<sub>n<sub>1</sub></sub> × ℤ<sub>n<sub>2</sub></sub> × ⋯ × ℤ<sub>n<sub>k</sub></sub> 的结构相同，其中加法和乘法按分量进行，在第 <em>i</em> 个分量上进行模 <em>n</em><sub><em>i</em></sub> 的运算。其次，这种描述有助于设计高效算法，因为从位运算的角度看，分别在各个系统 ℤ<sub>n<sub>i</sub></sub> 中运算可能比直接做模 <em>n</em> 运算更高效。

<a id="b2"></a>

> 定理 31.27（中国剩余定理）

<a id="b3"></a>

设 <em>n</em> = <em>n</em><sub>1</sub><em>n</em><sub>2</sub> ⋯ <em>n</em><sub><em>k</em></sub>，其中各个 <em>n</em><sub><em>i</em></sub> 两两互素。考虑对应关系

<a id="b4"></a>

$$
a ↔ (a_{1},\allowbreak  a_{2},\allowbreak  \ldots ,\allowbreak  a_{k}),\allowbreak \tag{31.27}
$$

<a id="b5"></a>

其中 a ∈ ℤ<sub>n</sub>, a<sub>i</sub> ∈ ℤ<sub>n<sub>i</sub></sub>，且

<a id="b6"></a>

$$
a_{i} = a \bmod  n_{i}
$$

<a id="b7"></a>

对 <em>i</em> = 1, 2，…，<em>k</em> 成立。那么，映射 (31.27) 是 ℤ<sub><em>n</em></sub> 与笛卡儿积 ℤ<sub>n<sub>1</sub></sub> × ℤ<sub>n<sub>2</sub></sub> × ⋯ × ℤ<sub>n<sub>k</sub></sub> 之间的一一映射（双射）。对 ℤ<sub><em>n</em></sub> 中元素进行的运算，都可以等价地在对应的 <em>k</em> 元组上进行，只需在每个坐标位置上的相应系统中独立执行运算。也就是说，如果

<a id="b8"></a>

$$
a↔(a_{1},\allowbreak  a_{2},\allowbreak  \ldots ,\allowbreak  a_{k}),\allowbreak  b↔(b_{1},\allowbreak  b_{2},\allowbreak  \ldots ,\allowbreak  b_{k}) ,
$$

<a id="b9"></a>

则

<a id="b10"></a>

$$
(a + b) \bmod  n ↔ ((a_{1} + b_{1}) \bmod  n_{1},\allowbreak  \ldots ,\allowbreak  (a_{k} + b_{k}) \bmod  n_{k}),\allowbreak \tag{31.28}
$$



$$
(a - b) \bmod  n ↔ ((a_{1} - b_{1}) \bmod  n_{1},\allowbreak  \ldots ,\allowbreak  (a_{k} - b_{k}) \bmod  n_{k}),\allowbreak \tag{31.29}
$$



$$
(ab) \bmod  n ↔ (a_{1}b_{1} \bmod  n_{1},\allowbreak  \ldots ,\allowbreak  a_{k}b_{k} \bmod  n_{k}).\tag{31.30}
$$

<a id="b11"></a>

证明　来看这两种表示之间如何转换。从 <em>a</em> 到 (<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, …, <em>a</em><sub><em>k</em></sub>) 只需进行 <em>k</em> 次“mod”运算。反过来，根据输入 (<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, …, <em>a</em><sub><em>k</em></sub>) 计算 <em>a</em>，也只稍微复杂一点。

<a id="b12"></a>

首先，对于 <em>i</em> = 1, 2，…，<em>k</em>，定义 <em>m</em><sub><em>i</em></sub> = <em>n</em>/<em>n</em><sub><em>i</em></sub>。因此，<em>m</em><sub><em>i</em></sub> 是所有 <em>n</em><sub><em>j</em></sub> 中除去一个因子后的乘积，即除去 <em>n</em><sub><em>i</em></sub>: <em>m</em><sub><em>i</em></sub> = <em>n</em><sub>1</sub><em>n</em><sub>2</sub> ⋯ <em>n</em><sub><em>i</em>−1</sub><em>n</em><sub><em>i</em>+1</sub> ⋯ <em>n</em><sub><em>k</em></sub>。接着定义

<a id="b13"></a>

$$
c_{i} = m_{i}(m_{i}^{-1} \bmod  n_{i})\tag{31.31}
$$

<a id="b14"></a>

其中 <em>i</em> = 1, 2，…，<em>k</em>。式 (31.31) 的定义是合理的，因为 <em>m</em><sub><em>i</em></sub> 和 <em>n</em><sub><em>i</em></sub> 互素（由[定理 31.6](clrs-31-1.md#b51)），[推论 31.26](clrs-31-4.md#b42) 保证 m<sub>i</sub><sup>−1</sup> mod <em>n</em><sub><em>i</em></sub> 存在。下面说明如何由 <em>a</em><sub><em>i</em></sub> 和 <em>c</em><sub><em>i</em></sub> 算出 <em>a</em>。

<a id="b15"></a>

$$
a = (a_{1}c_{1} + a_{2}c_{2} + \cdots  + a_{k}c_{k})\quad (\bmod  n).\tag{31.32}
$$

<a id="b16"></a>

现在证明，式 (31.32) 保证对于 <em>i</em> = 1, 2，…，<em>k</em> 都有 <em>a</em> = <em>a</em><sub><em>i</em></sub> (mod <em>n</em><sub><em>i</em></sub>)。如果 <em>j</em> ≠ <em>i</em>，那么 <em>m</em><sub><em>j</em></sub> = 0 (mod <em>n</em><sub><em>i</em></sub>)，从而 <em>c</em><sub><em>j</em></sub> = <em>m</em><sub><em>j</em></sub> = 0 (mod <em>n</em><sub><em>i</em></sub>)。还要注意，由式 (31.31) 可知 <em>c</em><sub><em>i</em></sub> = 1 (mod <em>n</em><sub><em>i</em></sub>)。于是得到下面这个既优美又实用的对应关系

<a id="b17"></a>

$$
c_{i} ↔ (0,\allowbreak  0,\allowbreak  \ldots ,\allowbreak  0,\allowbreak  1,\allowbreak  0,\allowbreak  \ldots ,\allowbreak  0) ,
$$

<a id="b18"></a>

这是一个只有第 <em>i</em> 个坐标为 1、其余坐标都为 0 的向量。因此，在某种意义上，这些 <em>c</em><sub><em>i</em></sub> 构成了这种表示的一组“基”。所以，对于每个 <em>i</em>，都有

<a id="b19"></a>

$$
\begin{aligned}a &= a_{i}c_{i}\quad (\bmod  n_{i})\\&= a_{i}m_{i}(m_{i}^{-1} \bmod  n_{i})\quad (\bmod  n_{i})\\&= a_{i}\quad (\bmod  n_{i}),\allowbreak\end{aligned}
$$

<a id="b20"></a>

这正是我们要证明的，即由各个 <em>a</em><sub><em>i</em></sub> 计算 <em>a</em> 的方法所产生的结果 <em>a</em>，对于 <em>i</em> = 1, 2，…，<em>k</em> 都满足约束 <em>a</em> = <em>a</em><sub><em>i</em></sub> (mod <em>n</em><sub><em>i</em></sub>)。由于可以双向转换，这种对应关系是一一对应的。最后，对任意 <em>x</em> 和 <em>i</em> = 1, 2，…，<em>k</em> 都有 <em>x</em> mod <em>n</em><sub><em>i</em></sub> = (<em>x</em> mod <em>n</em>) mod <em>n</em><sub><em>i</em></sub>，因此由[练习 31.1-7](clrs-31-1.md#b81) 可直接得出式 (31.28)–(31.30)。▪

<a id="b21"></a>

本章稍后将用到以下推论。

<a id="b22"></a>

> 推论 31.28

<a id="b23"></a>

如果 <em>n</em><sub>1</sub>, <em>n</em><sub>2</sub>，…，<em>n</em><sub><em>k</em></sub> 两两互素且 <em>n</em> = <em>n</em><sub>1</sub><em>n</em><sub>2</sub> ⋯ <em>n</em><sub><em>k</em></sub>，那么对于任意整数 <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>，…，<em>a</em><sub><em>k</em></sub>，联立方程组

<a id="b24"></a>

$$
x = a_{i} (\bmod  n_{i}),\allowbreak
$$

<a id="b25"></a>

其中 <em>i</em> = 1, 2，…，<em>k</em>，关于未知数 <em>x</em> 在模 <em>n</em> 意义下有唯一解。▪

<a id="b26"></a>

> 推论 31.29

<a id="b27"></a>

如果 <em>n</em><sub>1</sub>, <em>n</em><sub>2</sub>，…，<em>n</em><sub><em>k</em></sub> 两两互素且 <em>n</em> = <em>n</em><sub>1</sub><em>n</em><sub>2</sub> ⋯ <em>n</em><sub><em>k</em></sub>，那么对于任意整数 <em>x</em> 和 <em>a</em>, <em>x</em> = <em>a</em> (mod <em>n</em><sub><em>i</em></sub>)

<a id="b28"></a>

对 <em>i</em> = 1, 2，…，<em>k</em> 均成立，当且仅当

<a id="b29"></a>

$$
x = a (\bmod  n). \blacksquare
$$

<a id="b30"></a>

作为应用中国剩余定理的例子，假设给定以下两个方程

<a id="b31"></a>

$$
\begin{aligned}a &= 2 (\bmod  5),\allowbreak\\a &= 3 (\bmod  13),\allowbreak\end{aligned}
$$

<a id="b32"></a>

于是 <em>a</em><sub>1</sub> = 2, <em>n</em><sub>1</sub> = <em>m</em><sub>2</sub> = 5, <em>a</em><sub>2</sub> = 3，且 <em>n</em><sub>2</sub> = <em>m</em><sub>1</sub> = 13。由于 <em>n</em> = <em>n</em><sub>1</sub><em>n</em><sub>2</sub> = 65，你希望求出 <em>a</em> mod 65。因为 13<sup>−1</sup> = 2 (mod 5) 且 5<sup>−1</sup> = 8 (mod 13)，可以算得

<a id="b33"></a>

$$
\begin{aligned}c_{1} &= 13 \cdot  (2 \bmod  5) = 26,\allowbreak\\c_{2} &= 5 \cdot  (8 \bmod  13) = 40,\allowbreak\end{aligned}
$$

<a id="b34"></a>

以及

<a id="b35"></a>

$$
\begin{aligned}a &= 2 \cdot  26 + 3 \cdot  40 (\bmod  65)\\&= 52 + 120 (\bmod  65)\\&= 42 (\bmod  65).\end{aligned}
$$

<a id="b36"></a>

|   | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 40 | 15 | 55 | 30 | 5 | 45 | 20 | 60 | 35 | 10 | 50 | 25 |
| 1 | 26 | 1 | 41 | 16 | 56 | 31 | 6 | 46 | 21 | 61 | 36 | 11 | 51 |
| 2 | 52 | 27 | 2 | 42 | 17 | 57 | 32 | 7 | 47 | 22 | 62 | 37 | 12 |
| 3 | 13 | 53 | 28 | 3 | 43 | 18 | 58 | 33 | 8 | 48 | 23 | 63 | 38 |
| 4 | 39 | 14 | 54 | 29 | 4 | 44 | 19 | 59 | 34 | 9 | 49 | 24 | 64 |

<a id="b37"></a>

<strong>[图 31.3](clrs-31-5.md#b36)</strong> <em>n</em><sub>1</sub> = 5 且 <em>n</em><sub>2</sub> = 13 时中国剩余定理的示意图。本例中，<em>c</em><sub>1</sub> = 26，<em>c</em><sub>2</sub> = 40。第 <em>i</em> 行第 <em>j</em> 列给出了满足 <em>a</em> mod 5 = <em>i</em> 和 <em>a</em> mod 13 = <em>j</em> 的 <em>a</em> 模 65 的值。注意，第 0 行第 0 列的值为 0。类似地，第 4 行第 12 列的值为 64（等价于 −1）。由于 <em>c</em><sub>1</sub> = 26，向下移动一行使 <em>a</em> 增加 26。同样，<em>c</em><sub>2</sub> = 40 意味着向右移动一列使 <em>a</em> 增加 40。将 <em>a</em> 加 1 对应于沿对角线向右下方移动，到达底部后绕回顶部，到达右端后绕回左端。

<a id="b38"></a>

[图 31.3](clrs-31-5.md#b36) 展示了模 65 时的中国剩余定理。

<a id="b39"></a>

因此，要进行模 <em>n</em> 运算，可以按需要选择直接进行模 <em>n</em> 运算，或使用变换后的表示分别进行模 <em>n</em><sub><em>i</em></sub> 运算。两种计算完全等价。

<a id="b40"></a>

### 练习

<a id="b41"></a>

<strong>31.5-1</strong> 求联立方程 <em>x</em> = 4 (mod 5) 和 <em>x</em> = 5 (mod 11) 的全部解。

<a id="b42"></a>

<strong>31.5-2</strong> 求被 9、8 和 7 除时余数分别为 1、2 和 3 的所有整数 <em>x</em>。

<a id="b43"></a>

<strong>31.5-3</strong> 在[定理 31.27](clrs-31-5.md#b2) 的定义下，说明若 gcd(<em>a</em>, <em>n</em>) = 1，则

<a id="b44"></a>

$$
(a^{-1} \bmod  n) ↔ ((a_{1}^{-1} \bmod  n_{1}),\allowbreak  (a_{2}^{-1} \bmod  n_{2}),\allowbreak  \ldots ,\allowbreak  (a_{k}^{-1} \bmod  n_{k})).
$$

<a id="b45"></a>

<strong>31.5-4</strong> 在[定理 31.27](clrs-31-5.md#b2) 的定义下，证明对任意多项式 <em>f</em>，方程 <em>f</em>(<em>x</em>) = 0 (mod <em>n</em>) 的根数等于方程 <em>f</em>(<em>x</em>) = 0 (mod <em>n</em><sub>1</sub>), <em>f</em>(<em>x</em>) = 0 (mod <em>n</em><sub>2</sub>)，…，<em>f</em>(<em>x</em>) = 0 (mod <em>n</em><sub><em>k</em></sub>) 各自的根数之积。
