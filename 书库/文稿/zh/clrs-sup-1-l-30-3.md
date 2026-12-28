# 离散傅里叶变换与快速傅里叶变换

原版第 297–302 页 · [English](../en/clrs-sup-1-l-30-3.md) · [目录](../目录.md)

<a id="b0"></a>

### 复单位根

<a id="b1"></a>

n 次复数单位根是满足 ω<sup>n</sup> = 1 的复数 ω。

<a id="b2"></a>

- n 次复数单位根恰有 n 个：e<sup>2πik/n</sup>，其中 k = 0, 1, …, n − 1。

<a id="b3"></a>

- 为了理解上式，使用复数指数函数的定义：e<sup>iu</sup> = cos(u) + i sin(u)。

<a id="b4"></a>

- 如下图所示，这 n 个复数单位根等距分布在复平面上以原点为圆心、半径为 1 的圆周上。

<a id="b5"></a>

- n 次主单位根为 ω<sub>n</sub> = e<sup>2πi/n</sup>。［许多介绍 FFT 的资料，特别是信号处理方面的资料，采用定义 ω<sub>n</sub> = e <sup>−2πi/n</sup>。两种约定背后的数学原理基本相同。］

<a id="b6"></a>

- 其余所有 n 次复数单位根都是 ω<sub>n</sub> 的幂。

<a id="b7"></a>

ω<sup>0</sup><sub>8</sub>, ω<sup>1</sup><sub>8</sub>, …, ω<sup>7</sup><sub>8</sub> 在复平面中的取值，其中 ω<sub>8</sub> = e<sup>2πi/8</sup> 是 8 次主单位根：

<a id="b8"></a>

![Diagram from The DFT and FFT](../../assets/supfig/c127.svg)

<a id="b9"></a>

n 个 n 次复数单位根 ω<sup>0</sup><sub>n</sub>, ω<sup>1</sup><sub>n</sub>, …, ω<sup>n−1</sup><sub>n</sub> 在乘法运算下构成一个群。这个群与模 n 的加法群 (ℤ<sub>n</sub>, +) 具有相同的结构，因为由 ω<sup>n</sup><sub>n</sub> = ω<sup>0</sup><sub>n</sub> = 1 可得 ω<sup>j</sup><sub>n</sub>ω<sup>k</sup><sub>n</sub> = ω<sup>j +k</sup><sub>n</sub> = ω<sup>(j +k)modn</sup><sub>n</sub>。类似地，

<a id="b10"></a>

$$
\omega  ^{-1}_{n} = \omega ^{n-1}_{n} .
$$

<a id="b11"></a>

下面的引理给出了 n 次复数单位根的一些基本性质。［可以考虑略去其中一些证明。］

<a id="b12"></a>

#### 引理（消去引理）

<a id="b13"></a>

对任意整数 n ≥ 0、k ≥ 0 和 d &gt; 0，有 ω<sup>dk</sup><sub>dn</sub> = ω<sup>k</sup><sub>n</sub>。

<a id="b14"></a>

#### 证明

<a id="b15"></a>

$$
\begin{aligned}\omega_{dn}^{dk}&=\left(e^{\frac{2\pi i}{dn}}\right)^{dk}\\&=\left(e^{\frac{2\pi i}{n}}\right)^k\\&=\omega_n^k.\qquad\qquad\blacksquare\end{aligned}
$$

<a id="b16"></a>

#### 推论

<a id="b17"></a>

对任意偶整数 n &gt; 0，有 ω<sup>n/2</sup><sub>n</sub> = ω<sub>2</sub> = −1。

<a id="b18"></a>

> 证明见[练习 30.2-1](clrs-30-2.md#b91)，用到了消去引理：

<a id="b19"></a>

$$
\begin{aligned}\omega_n^{\frac n2}&=\omega_{2n}^{\frac{2n}2}=\omega_{2n}^n\\&=\omega_2=e^{\frac{2\pi i}2}=e^{\pi i}=-1.\end{aligned}
$$

<a id="b20"></a>

#### 引理（折半引理）

<a id="b21"></a>

若 n &gt; 0 且为偶数，则 n 个复数域上的 n 次单位根的平方恰好构成 n/2 个复数域上的 (n/2) 次单位根。

<a id="b22"></a>

证明　［这是教材中给出的另一种证明。］

<a id="b23"></a>

$$
\omega ^{\frac{n}{2}}_{n} = -1 ⇒ \omega ^{k +\frac{n}{2}}_{n} = \omega ^{k}_{n}\omega ^{\frac{n}{2}}_{n} = -\omega ^{k}_{n} ⇒ \left(\omega ^{k +\frac{n}{2}}_{n} \right)^{2} = (-\omega ^{k}_{n})^{2} = (\omega ^{k}_{n})^{2} . \blacksquare
$$

<a id="b24"></a>

#### 引理（求和引理）

<a id="b25"></a>

对任意整数 n ≥ 1 和不能被 n 整除的非零整数 k，有 $\sum_{j=0}^{n-1}\left(\omega_n^k\right)^j=0$。

<a id="b26"></a>

证明　等比级数求和公式对复数和实数都适用 ⇒

<a id="b27"></a>

$$
\begin{aligned}\sum_{j=0}^{n-1}\left(\omega_n^k\right)^j&=\frac{(\omega_n^k)^n-1}{\omega_n^k-1}\\&=\frac{(\omega_n^n)^k-1}{\omega_n^k-1}\\&=\frac{(1)^k-1}{\omega_n^k-1}\end{aligned}
$$

<a id="b28"></a>

$$
= 0.
$$

<a id="b29"></a>

只有当 k 能被 n 整除时才有 ω<sup>k</sup><sub>n</sub> = 1，而引理的条件排除了这种情况 ⇒ 分母不为 0。∎

<a id="b30"></a>

### 离散傅里叶变换

<a id="b31"></a>

目标：对如下多项式求值

<a id="b32"></a>

$$
A(x)=\sum^{n-1}_{j=0}a_{j}x^{j}
$$

<a id="b33"></a>

其次数界为 n，求值点为 ω<sup>0</sup><sub>n</sub>, ω<sup>1</sup><sub>n</sub>, ω<sup>2</sup><sub>n</sub>, …, ω<sup>n−1</sup><sub>n</sub>（即 n 个 n 次复数单位根）。给定的是系数表示 a = (a<sub>0</sub>, a<sub>1</sub>, …, a<sub>n−1</sub>)。

<a id="b34"></a>

结果为 y<sub>k</sub>，其中 k = 0, 1, …, n − 1：

<a id="b35"></a>

$$
\begin{aligned}y_k&=A(\omega_n^k)\\&=\sum_{j=0}^{n-1}a_j\omega_n^{kj}.\end{aligned}
$$

<a id="b36"></a>

向量 y = (y<sub>0</sub>, y<sub>1</sub>, …, y<sub>n−1</sub>) 是系数向量 a = (a<sub>0</sub>, a<sub>1</sub>, …, a<sub>n−1</sub>) 的离散傅里叶变换（DFT）。记作 y = DFT<sub>n</sub>(a)。

<a id="b37"></a>

### 快速傅里叶变换

<a id="b38"></a>

快速傅里叶变换（FFT）利用复数单位根的性质，在 Θ(n lg n) 时间内计算 DFT<sub>n</sub>(a)。

<a id="b39"></a>

> ［始终假设 n 恰好是 2 的幂。也有办法处理规模不是 2 的幂的情形，但本书不予讨论。］

<a id="b40"></a>

使用分治策略：将 A(x) 的偶数下标系数和奇数下标系数分开，定义两个次数界为 n/2 的新多项式 A<sup>even</sup>(x) 和 A<sup>odd</sup>(x)：

<a id="b41"></a>

$$
\begin{aligned}A^{\mathrm{even}}(x)&=a_0+a_2 x+a_4 x^2+\cdots+a_{n-2}x^{\frac{n}{2}-1},\\A^{\mathrm{odd}}(x)&=a_1+a_3 x+a_5 x^2+\cdots+a_{n-1}x^{\frac{n}{2}-1}.\end{aligned}
$$

<a id="b42"></a>

- A<sup>even</sup> 包含 A 中下标的二进制表示以 0 结尾的所有系数。

<a id="b43"></a>

- A<sup>odd</sup> 包含下标的二进制表示以 1 结尾的所有系数。

<a id="b44"></a>

$$
A(x) = A^{\mathrm{even}}(x^{2}) + xA^{\mathrm{odd}}(x^{2}),\allowbreak
$$

<a id="b45"></a>

因此，在 ω<sup>0</sup><sub>n</sub>, ω<sup>1</sup><sub>n</sub>, …, ω<sup>n−1</sup><sub>n</sub> 处对 A(x) 求值就转化为

<a id="b46"></a>

1\. 在下列各点处对次数界为 n/2 的多项式 A<sup>even</sup>(x) 和 A<sup>odd</sup>(x) 求值：

<a id="b47"></a>

$$
(\omega ^{0}_{n})^{2},\allowbreak  (\omega ^{1}_{n})^{2},\allowbreak  \ldots ,\allowbreak  (\omega ^{n-1}_{n})^{2} .
$$

<a id="b48"></a>

2\. 根据 A(x) = A<sup>even</sup>(x<sup>2</sup>) + xA<sup>odd</sup>(x<sup>2</sup>) 合并结果。

<a id="b49"></a>

FFT 过程的思路：

<a id="b50"></a>

- 由折半引理可知，数列 (ω<sup>0</sup><sub>n</sub>)<sup>2</sup>, (ω<sup>1</sup><sub>n</sub>)<sup>2</sup>, …, (ω<sup>n−1</sup><sub>n</sub>)<sup>2</sup> 中并没有 n 个互不相同的值，其中只有 n/2 个 (n/2) 次复数单位根，每个根恰好出现两次。

<a id="b51"></a>

- FFT 递归地求次数界为 n/2 的多项式 A<sup>even</sup> 和 A<sup>odd</sup> 在 n/2 个 (n/2) 次复数单位根处的值。

<a id="b52"></a>

- 这些子问题与原问题的形式完全相同，但规模仅为原来的一半。这样就将一次含 n 个元素的 DFT<sub>n</sub> 计算分解为两次各含 n/2 个元素的 DFT<sub>n/2</sub> 计算。

<a id="b53"></a>

- 这种分解是 FFT 过程的基础。该过程计算含 n 个元素的向量 a = (a<sub>0</sub>, a<sub>1</sub>, …, a<sub>n−1</sub>) 的 DFT，其中 n 是 2 的幂。

<a id="b54"></a>

### FFT 过程

<a id="b55"></a>

```
FFT(a, n)
  if n == 1
    return a  // 1 个元素的 DFT 就是该元素本身
  ω_{n} = e^{2πi/n}
  ω = 1
  a^{even} = (a₀, a₂, …, a_{n−2})
  a^{odd} = (a₁, a₃, …, a_{n−1})
  y^{even} = FFT(a^{even}, n/2)
  y^{odd} = FFT(a^{odd}, n/2)
  for k = 0 to n/2 − 1  // 此时 ω = ω^{k}_{n}
    y_{k} = y^{even}_{k}  + ω y^{odd}_{k}
    y_{k +(n/2)} = y^{even}_{k}  − ω y^{odd}_{k}
    ω = ω ω_{n}
  return y
```

<a id="b56"></a>

#### 过程说明：

<a id="b57"></a>

- 前两行处理递归的基本情形，因为单个元素的 DFT 就是该元素本身。

<a id="b58"></a>

- a<sup>even</sup> = (a<sub>0</sub>, a<sub>2</sub>, …, a<sub>n−2</sub>) 和 a<sup>odd</sup> = (a<sub>1</sub>, a<sub>3</sub>, …, a<sub>n−1</sub>) 这两行分别定义了多项式 A<sup>even</sup> 和 A<sup>odd</sup> 的系数向量。

<a id="b59"></a>

- ω<sub>n</sub> = e<sup>2πi/n</sup>、ω = 1 和 ω = ω ω<sub>n</sub> 这几行正确地设置并更新了 ω。

<a id="b60"></a>

- y<sup>even</sup> = `RECURSIVE-FFT` (a<sup>even</sup>) y<sup>odd</sup> = `RECURSIVE-FFT` (a<sup>odd</sup>) 这两行递归地计算 DFT<sub>n/2</sub>。

<a id="b61"></a>

$$
\begin{aligned}\Rightarrow\quad y^{\mathrm{even}}_k&=A^{\mathrm{even}}(\omega_{\frac{n}{2}}^k)\\\text{且}\quad y^{\mathrm{odd}}_k&=A^{\mathrm{odd}}(\omega_{\frac{n}{2}}^k).\end{aligned}
$$

<a id="b62"></a>

- y<sub>k</sub> = y<sup>even</sup><sub>k</sub> + ω y<sup>odd</sup><sub>k</sub> 和 y<sub>k +(n/2)</sub> = y<sup>even</sup><sub>k</sub> − ω y<sup>odd</sup><sub>k</sub> 这两行合并递归计算 DFT<sub>n/2</sub> 的结果。

<a id="b63"></a>

根据消去引理，ω<sup>k</sup><sub>n/2</sub> = ω<sup>2k</sup><sub>n</sub>，因此 y<sup>even</sup><sub>k</sub> = A<sup>even</sup>(ω<sup>k</sup><sub>n/2</sub>) = A<sup>even</sup>(ω<sup>2k</sup><sub>n</sub>)，

<a id="b64"></a>

$$
\text{且}\quad y^{\mathrm{odd}}_k=A^{\mathrm{odd}}(\omega_{\frac n2}^k)=A^{\mathrm{odd}}(\omega_n^{2k}).
$$

<a id="b65"></a>

对于前 n/2 个结果 y<sub>0</sub>, y<sub>1</sub>, …, y<sub>n/2−1</sub>，由 y<sub>k</sub> = y<sup>even</sup><sub>k</sub> + ω y<sup>odd</sup><sub>k</sub> 这一行得到

<a id="b66"></a>

$$
\begin{aligned}y_{k}&=y^{\text{even}}_{k}+\omega^{k}_{n}y^{\text{odd}}_{k}\\&=A^{\text{even}}(\omega^{2k}_{n})+\omega^{k}_{n}A^{\text{odd}}(\omega^{2k}_{n})\\&=A(\omega^{k}_{n}).\end{aligned}
$$

<a id="b67"></a>

对于 y<sub>n/2</sub>, y<sub>n/2+1</sub>, …, y<sub>n−1</sub>，令 k = 0, 1, …, n/2 − 1，由 y<sub>k +(n/2)</sub> = y<sup>even</sup><sub>k</sub> − ω y<sup>odd</sup><sub>k</sub> 这一行得到

<a id="b68"></a>

$$
y_{k +\left(\frac{n}{2}\right)} = y^{\mathrm{even}}_{k} - \omega ^{k}_{n}y^{\mathrm{odd}}_{k}
$$

<a id="b69"></a>

= y<sup>even</sup><sub>k</sub> + ω<sup>k +(n/2)</sup><sub>n</sub> y<sup>odd</sup><sub>k</sub>（因为 ω<sup>k +(n/2)</sup><sub>n</sub> = −ω<sup>k</sup><sub>n</sub>）

<a id="b70"></a>

$$
= A^{\mathrm{even}}(\omega ^{2k}_{n}) + \omega ^{k +\left(\frac{n}{2}\right)}_{n} A^{\mathrm{odd}}(\omega ^{2k}_{n})
$$

<a id="b71"></a>

= A<sup>even</sup>(ω<sup>2k +n</sup><sub>n</sub> ) + ω<sup>k +(n/2)</sup><sub>n</sub> A<sup>odd</sup>(ω<sup>2k +n</sup><sub>n</sub> )（因为 ω<sup>2k +n</sup><sub>n</sub> = ω<sup>2k</sup><sub>n</sub>）

<a id="b72"></a>

$$
= A\left(\omega ^{k +\left(\frac{n}{2}\right)}_{n} \right).
$$

<a id="b73"></a>

因此，FFT 返回的向量 y 就是输入向量 a 的 DFT。

<a id="b74"></a>

因子 ω<sup>k</sup><sub>n</sub> 称为旋转因子，因为每个因子 ω<sup>k</sup><sub>n</sub> 都以正、负两种形式出现。

<a id="b75"></a>

运行时间：<strong>for</strong> 循环需要 Θ(n) 时间。有两次递归调用，每次的输入规模为 n/2。⇒ 运行时间的递归式为 T(n) = 2T(n/2) + Θ(n)。由主定理的情形 2，运行时间为 Θ(n lg n)。

<a id="b76"></a>

### 在复单位根上插值

<a id="b77"></a>

做多项式乘法时，需要先在复数单位根处对多项式求值，将系数形式转换为点值形式，逐点相乘后再通过插值将点值形式转换回系数形式。如何插值呢？

<a id="b78"></a>

为进行插值，将 DFT 写成矩阵方程 y = V<sub>n</sub>a，其中 V<sub>n</sub> 是由 ω<sub>n</sub> 的相应各次幂构成的范德蒙德矩阵：

<a id="b79"></a>

$$
\begin{bmatrix}y_0\\y_1\\y_2\\y_3\\\vdots\\y_{n-1}\end{bmatrix}=\begin{bmatrix}1&1&1&1&\cdots&1\\1&\omega_n&\omega_n^2&\omega_n^3&\cdots&\omega_n^{n-1}\\1&\omega_n^2&\omega_n^4&\omega_n^6&\cdots&\omega_n^{2(n-1)}\\1&\omega_n^3&\omega_n^6&\omega_n^9&\cdots&\omega_n^{3(n-1)}\\\vdots&\vdots&\vdots&\vdots&\ddots&\vdots\\1&\omega_n^{n-1}&\omega_n^{2(n-1)}&\omega_n^{3(n-1)}&\cdots&\omega_n^{(n-1)(n-1)}\end{bmatrix}\begin{bmatrix}a_0\\a_1\\a_2\\a_3\\\vdots\\a_{n-1}\end{bmatrix}.
$$

<a id="b80"></a>

对于 j, k = 0, 1, …, n − 1，V<sub>n</sub> 的 (k, j) 元素为 ω<sup>kj</sup><sub>n</sub>。V<sub>n</sub> 各元素的指数构成了一张因数从 0 到 n − 1 的乘法表。

<a id="b81"></a>

要进行逆运算 a = DFT<sup>−1</sup><sub>n</sub>(y)，用矩阵 V <sup>−1</sup><sub>n</sub> 左乘 y，其中该矩阵是 V<sub>n</sub> 的逆矩阵。

<a id="b82"></a>

#### 定理

<a id="b83"></a>

对于 j, k = 0, 1, …, n − 1，V <sup>−1</sup><sub>n</sub> 的 (j, k) 元素为 ω <sup>−jk</sup><sub>n</sub> /n。

<a id="b84"></a>

证明　只需证明 V <sup>−1</sup><sub>n</sub> V<sub>n</sub> = I（即 n × n 单位矩阵）。

<a id="b85"></a>

V <sup>−1</sup><sub>n</sub> V<sub>n</sub> 的 (k, k′) 元素为

<a id="b86"></a>

$$
\begin{aligned}{}[V_n^{-1}V_n]_{kk'}&=\sum_{j=0}^{n-1}\left(\frac{\omega_n^{-jk}}{n}\right)(\omega_n^{jk'})\\&=\sum_{j=0}^{n-1}\frac{\omega_n^{j(k'-k)}}{n}.\end{aligned}
$$

<a id="b87"></a>

根据求和引理，当 k′ ≠ k 时，这个和为 0。注意，若 k′ ≠ k，则 −(n − 1) ≤ k′ − k &lt; 0 或 0 &lt; k′ − k ≤ n − 1，因此可以应用求和引理。若 k′ = k，则

<a id="b88"></a>

$$
\sum^{n-1}_{j=0}\frac{\omega^{j(k^{\prime}-k)}_{n}}{n}=\sum^{n-1}_{j=0}\frac{\omega^{0}_{n}}{n}
$$

<a id="b89"></a>

$$
\begin{aligned}&=\sum_{j=0}^{n-1}\frac{1}{n}\\&=n\cdot\left(\frac{1}{n}\right)\\&=1.\qquad\qquad\blacksquare\end{aligned}
$$

<a id="b90"></a>

定义了逆矩阵 V <sup>−1</sup><sub>n</sub> 之后，DFT<sup>−1</sup><sub>n</sub>(y) 可由下式给出：

<a id="b91"></a>

$$
\begin{array}{l}\begin{aligned}a_j&=\sum_{k=0}^{n-1}y_k\frac{\omega^{-jk}}{n}\\&=\frac1n\sum_{k=0}^{n-1}y_k\omega_n^{-kj}\end{aligned}\\\text{其中 }j=0,1,\ldots,n-1.\end{array}
$$

<a id="b92"></a>

比较等式 $y_{k}=\sum^{n-1}_{j=0}a_{j}\omega^{kj}_{n}$ 和 $a_{j}=(1/n)\sum^{n-1}_{k=0}y_{k}\omega^{-kj}_{n}$ 可知，只需对 FFT 算法稍做修改，交换 a 和 y 的角色，用 ω <sup>−1</sup><sub>n</sub> 替换 ω<sub>n</sub>，再将结果的每个元素除以 n，所得结果就是逆 DFT。因此，可在 Θ(n lg n) 时间内计算 DFT<sup>−1</sup><sub>n</sub>。

<a id="b93"></a>

借助 FFT 及逆 FFT，只需 Θ(n lg n) 时间就能在次数界为 n 的多项式的系数表示和点值表示之间进行双向转换：

<a id="b94"></a>

#### 定理（卷积定理）

<a id="b95"></a>

对于任意两个长度为 n 的向量 a 和 b，其中 n 为 2 的幂，有

<a id="b96"></a>

a ⊗ b = DFT<sup>−1</sup><sub>2n</sub>( DFT<sub>2n</sub>(a) ⋅ DFT<sub>2n</sub>(b)),

<a id="b97"></a>

其中向量 a 和 b 都补 0 至长度 2n，⋅ 表示两个含 2n 个元素的向量的逐分量乘积。∎
