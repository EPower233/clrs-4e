# 30.2 离散傅里叶变换与快速傅里叶变换

原版第 1142–1152 页 · [English](../en/clrs-30-2.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-30-3.md#b0) · [手册](clrs-sup-2-l-30-3.md#b0)

参校 · 中文第 3 版 · 30.2 DFT与FFT · 第 545 页

<a id="b0"></a>

在[第 30.1 节](clrs-30-1.md)中，我们声称，借助 FFT 计算 DFT 及其逆变换，可以在 Θ(<em>n</em> lg <em>n</em>) 时间内完成 <em>n</em> 次多项式在复单位根处的求值和插值。本节先定义复单位根并研究其性质，再定义 DFT，最后说明如何用 FFT 在 Θ(<em>n</em> lg <em>n</em>) 时间内计算 DFT 及其逆变换。

<a id="b1"></a>

### 复单位根

<a id="b2"></a>

n 次复单位根是满足下式的复数 <em>ω</em>：

<a id="b3"></a>

$$
\omega ^{n} = 1.
$$

<a id="b4"></a>

<em>n</em> 次复单位根恰有 <em>n</em> 个，即 <em>e</em><sup>2<em>πik</em>/<em>n</em></sup>，其中 <em>k</em> = 0, 1，…，<em>n</em> − 1。要理解这个公式，可以利用复数指数函数的定义：

<a id="b5"></a>

$$
e^{iu} = \cos (u) + i \sin (u) .
$$

<a id="b6"></a>

[图 30.2](clrs-30-2.md#b7) 表明，这 <em>n</em> 个复单位根等间距地分布在复平面上以原点为圆心、半径为 1 的圆周上。数值

<a id="b7"></a>

![Figure 30.2 The values of @16897 in the complex plane, where ω8 = e2πi/8 is the princip…](../../assets/credC3/fig-155.svg)

<a id="b8"></a>

<strong>[图 30.2](clrs-30-2.md#b7)</strong> 复平面上的各个值 ω<sub>8</sub><sup>0</sup>, ω<sub>8</sub><sup>1</sup>, …, ω<sub>8</sub><sup>7</sup>，其中 <em>ω</em><sub>8</sub> = <em>e</em><sup>2<em>πi</em>/8</sup> 是 8 次主单位根。

<a id="b9"></a>

$$
\omega _{n} = e^{\frac{2\pi i}{n}}\tag{30.6}
$$

<a id="b10"></a>

是 n 次主单位根。[<sup>2</sup>](clrs-30-notes.md#b6) 其余所有 <em>n</em> 次复单位根都是 <em>ω</em><sub><em>n</em></sub> 的幂。

<a id="b11"></a>

这 <em>n</em> 个 <em>n</em> 次复单位根

<a id="b12"></a>

$$
\omega _{n}^{0},\allowbreak  \omega _{n}^{1},\allowbreak  \ldots ,\allowbreak  \omega _{n}^{n-1},\allowbreak
$$

<a id="b13"></a>

在乘法下构成一个群（见 [31.3 节](clrs-31-3.md)）。这个群与模 <em>n</em> 的加法群 (ℤ<sub><em>n</em></sub>, +) 具有相同的结构，因为由 ω<sub>n</sub><sup>n</sup> = ω<sub>n</sub><sup>0</sup> = 1 可推出 ω<sub>n</sub><sup>j</sup>ω<sub>n</sub><sup>k</sup> = ω<sub>n</sub><sup>j+k</sup> = ω<sub>n</sub><sup>(j+k) mod n</sup>。类似地，有 ω<sub>n</sub><sup>−1</sup> = ω<sub>n</sub><sup>n−1</sup>。下面的引理给出了 <em>n</em> 次复单位根的若干重要性质。

<a id="b14"></a>

> 引理 30.3（消去引理）

<a id="b15"></a>

对任意整数 <em>n</em> &gt; 0, <em>k</em> ≥ 0 和 <em>d</em> &gt; 0，有

<a id="b16"></a>

$$
\omega _{dn}^{dk} = \omega _{n}^{k}.\tag{30.7}
$$

<a id="b17"></a>

证明　由式 (30.6) 可直接推出本引理，因为

<a id="b18"></a>

$$
\begin{aligned}\omega_{dn}^{dk}&=\left(e^{\frac{2\pi i}{dn}}\right)^{dk}\\&=\left(e^{\frac{2\pi i}{n}}\right)^k\\&=\omega_n^k.\end{aligned}
$$

▪

<a id="b19"></a>

> 推论 30.4

<a id="b20"></a>

对任意偶数 <em>n</em> &gt; 0，有

<a id="b21"></a>

$$
\omega _{n}^{\frac{n}{2}} = \omega _{2} = -1.
$$

<a id="b22"></a>

证明　证明留作[练习 30.2-1](clrs-30-2.md#b91)。▪

<a id="b23"></a>

> 引理 30.5（折半引理）

<a id="b24"></a>

若 <em>n</em> &gt; 0 且为偶数，则 <em>n</em> 个复数域上的 <em>n</em> 次单位根的平方恰好构成 <em>n</em>/2 个复数域上的 (<em>n</em>/2) 次单位根。

<a id="b25"></a>

证明　根据消去引理，对任意非负整数 <em>k</em> 都有 (ω<sub>n</sub><sup>k</sup>)<sup>2</sup> = ω<sub>n/2</sub><sup>k</sup>。将所有复 <em>n</em> 次单位根分别平方，每个 (<em>n</em>/2) 次单位根都恰好出现两次，因为

<a id="b26"></a>

$$
\begin{aligned}\left(\omega_n^{k+\frac{n}{2}}\right)^2&=\omega_n^{2k+n}\\&=\omega_n^{2k}\omega_n^n\\&=\omega_n^{2k}\\&=(\omega_n^k)^2.\end{aligned}
$$

<a id="b27"></a>

因而 ω<sub>n</sub><sup>k</sup> 和 ω<sub>n</sub><sup>k+n/2</sup> 的平方相同。这一性质也可以用[推论 30.4](clrs-30-2.md#b19) 来证明，因为 ω<sub>n</sub><sup>n/2</sup> = −1 蕴含 ω<sub>n</sub><sup>k+n/2</sup> = ω<sub>n</sub><sup>k</sup>ω<sub>n</sub><sup>n/2</sup> = −ω<sub>n</sub><sup>k</sup>，从而 (ω<sub>n</sub><sup>k+n/2</sup>)<sup>2</sup> = (−ω<sub>n</sub><sup>k</sup>)<sup>2</sup> = (ω<sub>n</sub><sup>k</sup>)<sup>2</sup>。▪

<a id="b28"></a>

我们将看到，折半引理对于用分治法在多项式的系数表示和点值表示之间进行转换至关重要，因为它保证递归子问题的规模只有原来的一半。

<a id="b29"></a>

> 引理 30.6（求和引理）

<a id="b30"></a>

对任意整数 <em>n</em> ≥ 1 和不能被 <em>n</em> 整除的非零整数 <em>k</em>，有

<a id="b31"></a>

$$
\sum_{j=0}^{n-1}(\omega_n^k)^j=0.
$$

<a id="b32"></a>

证明　第 1142 页的式 (A.6) 对复数和实数都适用，故有

<a id="b33"></a>

$$
\begin{aligned}\sum_{j=0}^{n-1}(\omega_n^k)^j&=\frac{(\omega_n^k)^n-1}{\omega_n^k-1}\\&=\frac{(\omega_n^n)^k-1}{\omega_n^k-1}\\&=\frac{(1)^k-1}{\omega_n^k-1}\\&=0.\end{aligned}
$$

<a id="b34"></a>

分母之所以不为 0，是因为只有当 <em>k</em> 能被 <em>n</em> 整除时，才有 ω<sub>n</sub><sup>k</sup> = 1，而引理的条件排除了这种情况。▪

<a id="b35"></a>

### 离散傅里叶变换

<a id="b36"></a>

回顾一下，我们的目标是求多项式

<a id="b37"></a>

$$
A(x)=\sum_{j=0}^{n-1}a_j x^j
$$

<a id="b38"></a>

在 ω<sub>n</sub><sup>0</sup>, ω<sub>n</sub><sup>1</sup>, ω<sub>n</sub><sup>2</sup>, …, ω<sub>n</sub><sup>n−1</sup>（也就是 <em>n</em> 个 <em>n</em> 次复单位根）处的值，其中多项式的次数界为 <em>n</em>。[<sup>3</sup>](clrs-30-notes.md#b7) 给定的是多项式 <em>A</em> 的系数表示 <em>a</em> = (<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, …, <em>a</em><sub><em>n</em>−1</sub>)。对 <em>k</em> = 0, 1，…，<em>n</em> − 1，按下式定义求值结果 <em>y</em><sub><em>k</em></sub>：

<a id="b39"></a>

$$
\begin{aligned}y_k&=A(\omega_n^k)\\&=\sum_{j=0}^{n-1}a_j\omega_n^{kj}.\end{aligned}\tag{30.8}
$$

<a id="b40"></a>

向量 <em>y</em> = (<em>y</em><sub>0</sub>, <em>y</em><sub>1</sub>, … , <em>y</em><sub><em>n</em>−1</sub>) 是系数向量 <em>a</em> = (<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, … , <em>a</em><sub><em>n</em>−1</sub>) 的离散傅里叶变换（DFT）。我们也记作 <em>y</em> = DFT<sub><em>n</em></sub>(<em>a</em>)。

<a id="b41"></a>

### 快速傅里叶变换

<a id="b42"></a>

快速傅里叶变换（FFT）利用复单位根的特殊性质，在 Θ(<em>n</em> lg <em>n</em>) 时间内计算 DFT<sub><em>n</em></sub>(<em>a</em>)，而直接计算的方法需要 Θ(<em>n</em><sup>2</sup>) 时间。以下始终假定 <em>n</em> 恰为 2 的整数次幂。对于规模并非 2 的整数次幂的情形，虽然已有处理方法，但它们超出了本书的范围。

<a id="b43"></a>

FFT 方法采用分治策略，分别利用 <em>A</em>(<em>x</em>) 中下标为偶数和下标为奇数的系数，定义两个次数界为 <em>n</em>/2 的新多项式 <em>A</em><sup>even</sup>(<em>x</em>) 和 <em>A</em><sup>odd</sup>(<em>x</em>)：

<a id="b44"></a>

$$
A^{\mathrm{even}}(x) = a_{0} + a_{2}x + a_{4}x^{2} + \cdots + a_{n-2}x^{\frac{n}{2}-1} ,
$$

<a id="b45"></a>

$$
A^{\mathrm{odd}}(x) = a_{1} + a_{3}x + a_{5}x^{2} + \cdots + a_{n-1}x^{\frac{n}{2}-1} .
$$

<a id="b46"></a>

注意，<em>A</em><sup>even</sup> 包含 <em>A</em> 中所有下标为偶数的系数（下标的二进制表示以 0 结尾），而 <em>A</em><sup>odd</sup> 包含所有下标为奇数的系数（下标的二进制表示以 1 结尾）。由此得到

<a id="b47"></a>

$$
A(x) = A^{\mathrm{even}}(x^{2}) + xA^{\mathrm{odd}}(x^{2}),\allowbreak \tag{30.9}
$$

<a id="b48"></a>

因此，在 ω<sub>n</sub><sup>0</sup>, ω<sub>n</sub><sup>1</sup>, …, ω<sub>n</sub><sup>n−1</sup> 处求 <em>A</em>(<em>x</em>) 的值这一问题就归结为

<a id="b49"></a>

1\. 在下列各点处对次数界为 <em>n</em>/2 的多项式 <em>A</em><sup>even</sup>(<em>x</em>) 和 <em>A</em><sup>odd</sup>(<em>x</em>) 求值

<a id="b50"></a>

$$
(\omega _{n}^{0})^{2},\allowbreak  (\omega _{n}^{1})^{2},\allowbreak  \ldots ,\allowbreak  (\omega _{n}^{n-1})^{2},\allowbreak \tag{30.10}
$$

<a id="b51"></a>

然后

<a id="b52"></a>

2\. 根据式 (30.9) 合并结果。

<a id="b53"></a>

根据折半引理，式 (30.10) 所列的值并非 <em>n</em> 个互不相同的值，而只是 <em>n</em>/2 个 (<em>n</em>/2) 次复单位根，每个根恰好出现两次。因此，FFT 递归地对次数界为 <em>n</em>/2 的多项式 <em>A</em><sup>even</sup> 和 <em>A</em><sup>odd</sup> 在 <em>n</em>/2 个 (<em>n</em>/2) 次复单位根处求值。这些子问题与原问题的形式完全相同，规模却只有一半，从而把一个含 <em>n</em> 个元素的 DFT<sub><em>n</em></sub> 计算分解成了两个各含 <em>n</em>/2 个元素的 DFT<sub><em>n</em>/2</sub> 计算。这一分解是 [FFT](clrs-30-2.md#b57) 过程的基础。该过程计算含 <em>n</em> 个元素的向量 <em>a</em> = (<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, … , <em>a</em><sub><em>n</em>−1</sub>) 的 DFT，其中 <em>n</em> 恰为 2 的整数次幂。

<a id="b54"></a>

FFT 过程的工作原理如下。第 1～2 行处理递归的基本情形。单个元素的 DFT 就是该元素本身，因为此时

<a id="b55"></a>

$$
\begin{aligned}y_{0} &= a_{0} \omega _{1}^{0}\\&= a_{0} \cdot  1\\&= a_{0}.\end{aligned}
$$

<a id="b56"></a>

第 5～6 行定义多项式 <em>A</em><sup>even</sup> 和 <em>A</em><sup>odd</sup> 的系数向量。第 3、4 和 12 行保证正确更新 <em>ω</em>，使得每次执行第 10～11 行时都有 ω = ω<sub>n</sub><sup>k</sup>。（在相邻两次迭代之间保留并更新 <em>ω</em> 的值，比每次执行 <strong>for</strong> 循环都从头计算 ω<sub>n</sub><sup>k</sup> 更省时。[<sup>4</sup>](clrs-30-notes.md#b8)）第 7～8 行递归计算 DFT<sub><em>n</em>/2</sub>，对 <em>k</em> = 0, 1，…，<em>n</em>/2 − 1，令

<a id="b57"></a>

```
FFT(a, n)
 1  if n == 1
 2      return a   // 1 个元素的 DFT 就是该元素本身
 3  ω_{n} = e^{2πi/n}
 4  ω = 1
 5  a^{even} = (a₀, a₂, … , a_{n−2})
 6  a^{odd} = (a₁, a₃, … , a_{n−1})
 7  y^{even} = FFT(a^{even}, n/2)
 8  y^{odd} = FFT(a^{odd}, n/2)
 9  for k = 0 to n/2 − 1   // at this point, ω = ω_{n}^{k}
10      y_{k} = y_{k}^{even} + ω y_{k}^{odd}
11      y_{k+(n/2)} = y_{k}^{even} − ω y_{k}^{odd}
12      ω = ωω_{n}
13  return y
```

<a id="b58"></a>

$$
\begin{aligned}y_k^{\mathrm{even}}&=A^{\mathrm{even}}\left(\omega_{\frac{n}{2}}^k\right),\\y_k^{\mathrm{odd}}&=A^{\mathrm{odd}}\left(\omega_{\frac{n}{2}}^k\right),\end{aligned}
$$

<a id="b59"></a>

或者，因消去引理给出 ω<sub>n/2</sub><sup>k</sup> = ω<sub>n</sub><sup>2k</sup>，也可以写成

<a id="b60"></a>

$$
\begin{aligned}y_k^{\mathrm{even}}&=A^{\mathrm{even}}(\omega_n^{2k}),\\y_k^{\mathrm{odd}}&=A^{\mathrm{odd}}(\omega_n^{2k}).\end{aligned}
$$

<a id="b61"></a>

第 10～11 行合并递归计算 DFT<sub><em>n</em>/2</sub> 的结果。对于前 <em>n</em>/2 个结果 <em>y</em><sub>0</sub>, <em>y</em><sub>1</sub>，…，<em>y</em><sub><em>n</em>/2−1</sub>，由第 10 行得到

<a id="b62"></a>

$$
\begin{aligned}y_k&=y_k^{\mathrm{even}}+\omega_n^k y_k^{\mathrm{odd}}\\&=A^{\mathrm{even}}(\omega_n^{2k})+\omega_n^k A^{\mathrm{odd}}(\omega_n^{2k})\\&=A(\omega_n^k)\qquad\text{(由式 (30.9))}.\end{aligned}
$$

<a id="b63"></a>

对于 <em>y</em><sub><em>n</em>/2</sub>, <em>y</em><sub><em>n</em>/2+1</sub>，…，<em>y</em><sub><em>n</em>−1</sub>，令 <em>k</em> = 0, 1，…，<em>n</em>/2 − 1，由第 11 行得到

<a id="b64"></a>

$$
\begin{aligned}y_{k+\left(\frac{n}{2}\right)}&=y_k^{\mathrm{even}}-\omega_n^k y_k^{\mathrm{odd}}\\&=y_k^{\mathrm{even}}+\omega_n^{k+\left(\frac{n}{2}\right)}y_k^{\mathrm{odd}}&&\text{(因为 }\omega_n^{k+\left(\frac{n}{2}\right)}=-\omega_n^k)\\&=A^{\mathrm{even}}(\omega_n^{2k})+\omega_n^{k+\left(\frac{n}{2}\right)} A^{\mathrm{odd}}(\omega_n^{2k})\\&=A^{\mathrm{even}}(\omega_n^{2k+n})+\omega_n^{k+\left(\frac{n}{2}\right)} A^{\mathrm{odd}}(\omega_n^{2k+n})&&\text{(因为 }\omega_n^{2k+n}=\omega_n^{2k})\\&=A\left(\omega_n^{k+\left(\frac{n}{2}\right)}\right)&&\text{(由式 (30.9))}.\end{aligned}
$$

<a id="b65"></a>

因此，FFT 返回的向量 <em>y</em> 确实是输入向量 <em>a</em> 的 DFT。

<a id="b66"></a>

对 <em>k</em> = 0, 1，…，<em>n</em>/2 − 1，第 10 行和第 11 行将每个 y<sub>k</sub><sup>odd</sup> 都乘以 ω<sub>n</sub><sup>k</sup>。

<a id="b67"></a>

第 10 行把这个乘积加到 y<sub>k</sub><sup>even</sup> 上，第 11 行则从中减去这个乘积。由于每个因子 ω<sub>n</sub><sup>k</sup> 都以正、负两种形式出现，我们称这些因子 ω<sub>n</sub><sup>k</sup> 为旋转因子。

<a id="b68"></a>

要确定 FFT 过程的运行时间，注意到除去递归调用，每次调用都需要 Θ(<em>n</em>) 时间，其中 <em>n</em> 是输入向量的长度。因此，运行时间的递归式为

<a id="b69"></a>

$$
\begin{aligned}T(n) &= 2T\left(\frac{n}{2}\right) + \Theta (n)\\&= \Theta (n \lg  n),\allowbreak\end{aligned}
$$

<a id="b70"></a>

这是由主定理（[定理 4.1](clrs-4-5.md#b8)）的情形 2 得出的。因此，FFT 可以在 Θ(<em>n</em> lg <em>n</em>) 时间内对次数界为 <em>n</em> 的多项式在各个 <em>n</em> 次复单位根处求值。

<a id="b71"></a>

### 在复单位根上插值

<a id="b72"></a>

多项式相乘的方案是，先在复单位根处对多项式求值，将系数表示转换为点值表示，再逐点相乘，最后通过插值将点值表示转换回系数表示。刚才我们已经看到如何求值，现在来看如何在复单位根处用多项式进行插值。为了进行插值，我们将把 DFT 写成矩阵方程，然后考察其逆矩阵的形式。

<a id="b73"></a>

根据式 (30.4)，可以将 DFT 写成矩阵乘积 <em>y</em> = <em>V</em><sub><em>n</em></sub><em>a</em>，其中 <em>V</em><sub><em>n</em></sub> 是一个范德蒙德矩阵，其元素是 <em>ω</em><sub><em>n</em></sub> 的相应次幂：

<a id="b74"></a>

$$
\begin{bmatrix}y_0\\y_1\\y_2\\y_3\\\vdots\\y_{n-1}\end{bmatrix}=\begin{bmatrix}1&1&1&1&\cdots&1\\1&\omega_n&\omega_n^2&\omega_n^3&\cdots&\omega_n^{n-1}\\1&\omega_n^2&\omega_n^4&\omega_n^6&\cdots&\omega_n^{2(n-1)}\\1&\omega_n^3&\omega_n^6&\omega_n^9&\cdots&\omega_n^{3(n-1)}\\\vdots&\vdots&\vdots&\vdots&\ddots&\vdots\\1&\omega_n^{n-1}&\omega_n^{2(n-1)}&\omega_n^{3(n-1)}&\cdots&\omega_n^{(n-1)(n-1)}\end{bmatrix}\begin{bmatrix}a_0\\a_1\\a_2\\a_3\\\vdots\\a_{n-1}\end{bmatrix}.
$$

<a id="b75"></a>

对 <em>j</em>, <em>k</em> = 0, 1，…，<em>n</em> − 1，<em>V</em><sub><em>n</em></sub> 的第 (<em>k</em>, <em>j</em>) 个元素为 ω<sub>n</sub><sup>kj</sup>。<em>V</em><sub><em>n</em></sub> 各元素的指数构成了因数从 0 到 <em>n</em> − 1 的乘法表。

<a id="b76"></a>

要做逆运算，记作 a = DFT<sub>n</sub><sup>−1</sup>(y)，只需用矩阵 V<sub>n</sub><sup>−1</sup> 左乘 <em>y</em>，其中该矩阵是 <em>V</em><sub><em>n</em></sub> 的逆矩阵。

<a id="b77"></a>

> 定理 30.7

<a id="b78"></a>

对 <em>j</em>, <em>k</em> = 0, 1，…，<em>n</em> − 1，V<sub>n</sub><sup>−1</sup> 的第 (<em>j</em>, <em>k</em>) 个元素为 ω<sub>n</sub><sup>−jk</sup>/n。

<a id="b79"></a>

证明　我们来证明 V<sub>n</sub><sup>−1</sup>V<sub>n</sub> = I<sub>n</sub>，即乘积为 <em>n</em> × <em>n</em> 单位矩阵。考虑 V<sub>n</sub><sup>−1</sup>V<sub>n</sub> 的第 (<em>k</em>, <em>k</em>′) 个元素：

<a id="b80"></a>

$$
\begin{aligned}[V_n^{-1}V_n]_{kk'}&=\sum_{j=0}^{n-1}\left(\frac{\omega_n^{-jk}}{n}\right)(\omega_n^{jk'})\\&=\sum_{j=0}^{n-1}\frac{\omega_n^{j(k'-k)}}{n}.\end{aligned}
$$

<a id="b81"></a>

若 <em>k</em>′ = <em>k</em>，则这个和等于 1；否则，由求和引理（[引理 30.6](clrs-30-2.md#b29)）可知它等于 0。注意，要使求和引理适用，<em>k</em>′ − <em>k</em> 必须不能被 <em>n</em> 整除。由于 −(<em>n</em> − 1) ≤ <em>k</em>′ − <em>k</em> ≤ <em>n</em> − 1，这一条件的确满足。▪

<a id="b82"></a>

定义了逆矩阵 V<sub>n</sub><sup>−1</sup> 后，DFT<sub>n</sub><sup>−1</sup>(y) 就可表示为

<a id="b83"></a>

$$
\begin{aligned}a_j&=\sum_{k=0}^{n-1}y_k\frac{\omega^{-jk}}{n}\\&=\frac1n\sum_{k=0}^{n-1}y_k\omega_n^{-kj}\end{aligned}\tag{30.11}
$$

<a id="b84"></a>

其中 <em>j</em> = 0, 1，…，<em>n</em> − 1。比较式 (30.8) 和式 (30.11) 可以看出，只需对 FFT 算法做如下修改，就可以得到逆 DFT：互换 <em>a</em> 和 <em>y</em> 的角色，将 <em>ω</em><sub><em>n</em></sub> 替换为 ω<sub>n</sub><sup>−1</sup>，再把结果中的每个元素都除以 <em>n</em>（见[练习 30.2-4](clrs-30-2.md#b94)）。因此，DFT<sub>n</sub><sup>−1</sup> 也可以在 Θ(<em>n</em> lg <em>n</em>) 时间内算出。

<a id="b85"></a>

因此，利用 FFT 和逆 FFT，可以在仅 Θ(<em>n</em> lg <em>n</em>) 的时间内将一个次数界为 <em>n</em> 的多项式在系数表示与点值表示之间相互转换。在多项式乘法的背景下，关于向量 <em>a</em> 和 <em>b</em> 的卷积 <em>a</em> ⊗ <em>b</em>，我们已经证明了如下结论。

<a id="b86"></a>

> 定理 30.8（卷积定理）

<a id="b87"></a>

对于任意两个长度为 <em>n</em> 的向量 <em>a</em> 和 <em>b</em>，其中 <em>n</em> 恰为 2 的幂，有

<a id="b88"></a>

$$
a ⊗ b = \mathrm{DFT}_{2n}^{-1}(\mathrm{DFT}_{2n}(a) \cdot  \mathrm{DFT}_{2n}(b)),\allowbreak
$$

<a id="b89"></a>

其中向量 <em>a</em> 和 <em>b</em> 均补 0 至长度 2<em>n</em>，· 表示两个含 2<em>n</em> 个元素的向量按分量相乘。▪

<a id="b90"></a>

### 练习

<a id="b91"></a>

<strong>30.2-1</strong> 证明[推论 30.4](clrs-30-2.md#b19)。

[答案](clrs-sup-3-s-30-2-1.md#b0) · [手册](clrs-sup-2-s-30-2-1.md#b0)

<a id="b92"></a>

<strong>30.2-2</strong> 计算向量 (0, 1, 2, 3) 的 DFT。

[答案](clrs-sup-3-s-30-2-2.md#b0) · [手册](clrs-sup-2-s-30-2-2.md#b0)

<a id="b93"></a>

<strong>30.2-3</strong> 采用时间复杂度为 Θ(<em>n</em> lg <em>n</em>) 的方案完成[练习 30.1-1](clrs-30-1.md#b56)。

<a id="b94"></a>

<strong>30.2-4</strong> 写出在 Θ(<em>n</em> lg <em>n</em>) 时间内计算 DFT<sub>n</sub><sup>−1</sup> 的伪代码。

<a id="b95"></a>

<strong>30.2-5</strong> 描述如何将 FFT 过程推广到 <em>n</em> 恰为 3 的幂的情形。给出运行时间的递归式并求解。

<a id="b96"></a>

★ 30.2-6 考虑对 <em>n</em> 个元素做 FFT，其中 <em>n</em> 恰为 2 的幂。现在把运算环境从复数域改为模 <em>m</em> 的整数环 ℤ<sub><em>m</em></sub>，其中 <em>m</em> = 2<sup><em>tn</em>/2</sup> + 1，<em>t</em> 是任意正整数。可以用 <em>ω</em> = 2<sup><em>t</em></sup> 代替 <em>ω</em><sub><em>n</em></sub>，作为模 <em>m</em> 意义下的一个 <em>n</em> 次主单位根。证明在这个系统中，DFT 和逆 DFT 都有良好的定义。

<a id="b97"></a>

<strong>30.2-7</strong> 给定一列值 <em>z</em><sub>0</sub>, <em>z</em><sub>1</sub>, … , <em>z</em><sub><em>n</em>−1</sub>（可以重复），说明如何求出一个次数界为 <em>n</em> + 1 的多项式 <em>P</em>(<em>x</em>) 的系数，使它仅以 <em>z</em><sub>0</sub>, <em>z</em><sub>1</sub>, … , <em>z</em><sub><em>n</em>−1</sub> 为零点（可以有重根）。你的过程应在 <em>O</em>(<em>n</em> lg<sup>2</sup> <em>n</em>) 时间内完成。（提示：多项式 <em>P</em>(<em>x</em>) 在 <em>z</em><sub><em>j</em></sub> 处有一个零点，当且仅当 <em>P</em>(<em>x</em>) 是 (<em>x</em> − <em>z</em><sub><em>j</em></sub>) 的倍式。）

[答案](clrs-sup-3-s-30-2-7.md#b0) · [手册](clrs-sup-2-s-30-2-7.md#b0)

<a id="b98"></a>

★ 30.2-8 向量 <em>a</em> = (<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, … , <em>a</em><sub><em>n</em>−1</sub>) 的啁啾变换是向量 <em>y</em> = (<em>y</em><sub>0</sub>, <em>y</em><sub>1</sub>, … , <em>y</em><sub><em>n</em>−1</sub>)，其中 y<sub>k</sub> = ∑<sub>j=0</sub><sup>n−1</sup> a<sub>j</sub>z<sub>k</sub><sup>j</sup>，<em>z</em> 为任意复数。因此，DFT 是取 <em>z</em> = <em>ω</em><sub><em>n</em></sub> 时得到的啁啾变换的特例。说明对于任意复数 <em>z</em>，如何在 <em>O</em>(<em>n</em> lg <em>n</em>) 时间内计算啁啾变换。（提示：利用等式

<a id="b99"></a>

$$
y_k=z^{\frac{k^2}{2}}\sum_{j=0}^{n-1}\left(a_j z^{\frac{j^2}{2}}\right)\left(z^{-\frac{(k-j)^2}{2}}\right)
$$

<a id="b100"></a>

将啁啾变换看作卷积。）
