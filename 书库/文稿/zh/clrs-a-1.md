# A.1 求和公式与性质

原版第 1469–1475 页 · [English](../en/clrs-a-1.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · A.1 求和公式及其性质](../../references/clrs.pdf#page=686)

<a id="b0"></a>

给定数列 <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>，…，<em>a</em><sub><em>n</em></sub>，其中 <em>n</em> 是非负整数，可以把有限和 <em>a</em><sub>1</sub> + <em>a</em><sub>2</sub> + … + <em>a</em><sub><em>n</em></sub> 表示为 ∑<sub>k=1</sub><sup>n</sup> a<sub>k</sub>。如果 <em>n</em> = 0，则规定这个求和式的值为 0。有限级数的值总是有明确定义的，各项相加的次序无关紧要。

<a id="b1"></a>

给定无穷数列 <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>，…，可以把它们的无穷和 <em>a</em><sub>1</sub> + <em>a</em><sub>2</sub> + … 写成 ∑<sub>k=1</sub><sup>∞</sup> a<sub>k</sub>，表示 lim<sub>n→∞</sub> ∑<sub>k=1</sub><sup>n</sup> a<sub>k</sub>。若极限不存在，就称级数发散，否则称级数收敛。收敛级数的各项并不总能按任意次序相加。不过，绝对收敛级数的各项可以任意重排。所谓绝对收敛级数，是指这样的级数 ∑<sub>k=1</sub><sup>∞</sup> a<sub>k</sub>，使得级数 ∑<sub>k=1</sub><sup>∞</sup> |a<sub>k</sub>| 也收敛。

<a id="b2"></a>

### 线性性

<a id="b3"></a>

对任意实数 <em>c</em> 和任意两个有限数列 <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>，…，<em>a</em><sub><em>n</em></sub> 与 <em>b</em><sub>1</sub>, <em>b</em><sub>2</sub>，…，<em>b</em><sub><em>n</em></sub>，有

<a id="b4"></a>

$$
\sum_{k=1}^n(ca_k+b_k)=c\sum_{k=1}^n a_k+\sum_{k=1}^n b_k.
$$

<a id="b5"></a>

线性性质也适用于收敛的无穷级数。

<a id="b6"></a>

线性性质还适用于含渐近记号的求和式。例如，

<a id="b7"></a>

$$
\sum_{k=1}^n\Theta(f(k))=\Theta\left(\sum_{k=1}^n f(k)\right).
$$

<a id="b8"></a>

在这个等式中，左边的 Θ 记号作用于变量 <em>k</em>，右边则作用于 <em>n</em>。这样的变换也适用于收敛的无穷级数。

<a id="b9"></a>

### 等差级数

<a id="b10"></a>

求和式

<a id="b11"></a>

$$
\sum_{k=1}^n k=1+2+\cdots+n,
$$

<a id="b12"></a>

是一个等差级数，其值为

<a id="b13"></a>

$$
\begin{aligned}\sum_{k=1}^n k&=\frac{n(n+1)}{2}&&\text{(A.1)}\\&=\Theta(n^2).&&\text{(A.2)}\end{aligned}
$$

<a id="b14"></a>

一般的等差级数每一项都有一个加法常数 <em>a</em> ≥ 0 和一个常系数 <em>b</em> &gt; 0，但其和的渐近量级不变，即

<a id="b15"></a>

$$
\sum_{k=1}^n(a+bk)=\Theta(n^2).\tag{A.3}
$$

<a id="b16"></a>

### 平方和与立方和

<a id="b17"></a>

平方和与立方和可用下列公式计算。

<a id="b18"></a>

$$
\begin{aligned}\sum_{k=0}^n k^2&=\frac{n(n+1)(2n+1)}{6},&&\text{(A.4)}\\\sum_{k=0}^n k^3&=\frac{n^2(n+1)^2}{4}.&&\text{(A.5)}\end{aligned}
$$

<a id="b19"></a>

### 等比级数

<a id="b20"></a>

对实数 <em>x</em> ≠ 1，求和式

<a id="b21"></a>

$$
\sum_{k=0}^n x^k=1+x+x^2+\cdots+x^n
$$

<a id="b22"></a>

是一个等比级数，其值为

<a id="b23"></a>

$$
\sum_{k=0}^n x^k=\frac{x^{n+1}-1}{x-1}.\tag{A.6}
$$

<a id="b24"></a>

当求和项数无限且 |<em>x</em>| &lt; 1 时，就得到无穷递减等比级数，即

<a id="b25"></a>

$$
\sum_{k=0}^\infty x^k=\frac{1}{1-x}.\tag{A.7}
$$

<a id="b26"></a>

如果约定 0<sup>0</sup> = 1，那么即使 <em>x</em> = 0，这些公式也成立。

<a id="b27"></a>

### 调和级数

<a id="b28"></a>

对正整数 <em>n</em>，第 <em>n</em> 个调和数为

<a id="b29"></a>

$$
\begin{aligned}H_n&=1+\frac12+\frac13+\frac14+\cdots+\frac1n\\&=\sum_{k=1}^n\frac1k&&\text{(A.8)}\\&=\ln n+O(1).&&\text{(A.9)}\end{aligned}
$$

<a id="b30"></a>

第 1150 页的不等式 (A.20) 和 (A.21) 给出了更紧的界

<a id="b31"></a>

ln(n + 1) ≤ H<sub>n</sub> ≤ ln n + 1.  (A.10)

<a id="b32"></a>

### 级数的积分与求导

<a id="b33"></a>

对上述公式积分或求导，可以得到更多公式。例如，对无穷等比级数公式 (A.7) 两边求导，再乘以 <em>x</em>，就得到

<a id="b34"></a>

$$
\begin{aligned}&\sum_{k=0}^{\infty}kx^k=\frac{x}{(1-x)^2}\\&\text{其中 }|x|<1.\end{aligned}\tag{A.11}
$$

<a id="b35"></a>

### 伸缩级数

<a id="b36"></a>

对任意数列 <em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>，…，<em>a</em><sub><em>n</em></sub>，有

<a id="b37"></a>

$$
\sum_{k=1}^n(a_k-a_{k-1})=a_n-a_0,\tag{A.12}
$$

<a id="b38"></a>

因为 <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>，…，<em>a</em><sub><em>n</em>−1</sub> 中的每一项都恰好加了一次又减了一次。我们称这种求和为伸缩求和。类似地，

<a id="b39"></a>

$$
\sum_{k=0}^{n-1}(a_k-a_{k+1})=a_0-a_n.
$$

<a id="b40"></a>

作为伸缩求和的一个例子，考虑级数

<a id="b41"></a>

$$
\sum_{k=1}^{n-1}\frac1{k(k+1)}.
$$

<a id="b42"></a>

将每一项改写成

<a id="b43"></a>

$$
\frac1{k(k+1)}=\frac1k-\frac1{k+1},
$$

<a id="b44"></a>

就得到

<a id="b45"></a>

$$
\begin{aligned}\sum_{k=1}^{n-1}\frac1{k(k+1)}&=\sum_{k=1}^{n-1}\left(\frac1k-\frac1{k+1}\right)\\&=1-\frac1n.\end{aligned}
$$

<a id="b46"></a>

### 变换求和下标

<a id="b47"></a>

有时可以通过变换求和下标来化简级数，常用的做法是颠倒求和次序。考虑级数 ∑<sub>k=0</sub><sup>n</sup> a<sub>n−k</sub>。由于这个求和式中的各项为 <em>a</em><sub><em>n</em></sub>, <em>a</em><sub><em>n</em>−1</sub>，…，<em>a</em><sub>0</sub>，可以令 <em>j</em> = <em>n</em> − <em>k</em> 来颠倒下标的次序，把求和式改写成

<a id="b48"></a>

$$
\sum_{k=0}^n a_{n-k}=\sum_{j=0}^n a_j.\tag{A.13}
$$

<a id="b49"></a>

一般来说，如果求和下标在被加项中带负号，就值得考虑变换求和下标。

<a id="b50"></a>

例如，考虑求和式

<a id="b51"></a>

$$
\sum_{k=1}^n\frac{1}{n-k+1}.
$$

<a id="b52"></a>

下标 <em>k</em> 在 1/(<em>n</em> − <em>k</em> + 1) 中带负号。这个求和式果然可以化简，这次令 <em>j</em> = <em>n</em> − <em>k</em> + 1，得到

<a id="b53"></a>

$$
\sum_{k=1}^n\frac{1}{n-k+1}=\sum_{j=1}^n\frac1j,\tag{A.14}
$$

<a id="b54"></a>

这正是调和级数 (A.8)。

<a id="b55"></a>

### 连乘积

<a id="b56"></a>

有限乘积 <em>a</em><sub>1</sub><em>a</em><sub>2</sub> … <em>a</em><sub><em>n</em></sub> 可以表示为

<a id="b57"></a>

$$
\prod_{k=1}^n a_k.
$$

<a id="b58"></a>

如果 <em>n</em> = 0，则规定乘积的值为 1。利用下列恒等式，可以将含有连乘的公式转换为含有求和的公式

<a id="b59"></a>

$$
\lg\left(\prod_{k=1}^n a_k\right)=\sum_{k=1}^n\lg a_k.
$$

<a id="b60"></a>

### 练习

<a id="b61"></a>

<strong>A.1-1</strong> 利用求和的线性性质证明 ∑<sub>k=1</sub><sup>n</sup> O(f<sub>k</sub>(i)) = O(∑<sub>k=1</sub><sup>n</sup> f<sub>k</sub>(i))。

<a id="b62"></a>

<strong>A.1-2</strong> 求 ∑<sub>k=1</sub><sup>n</sup> (2k − 1) 的一个简单公式。

<a id="b63"></a>

<strong>A.1-3</strong> 结合式 (A.6) 解释十进制数 111,111,111。

<a id="b64"></a>

<strong>A.1-4</strong> 求无穷级数 1 − ½ + ¼ − ⅛ + 1/16 − ⋯ 的和。

<a id="b65"></a>

<strong>A.1-5</strong> 设 <em>c</em> ≥ 0 为常数。证明 ∑<sub>k=1</sub><sup>n</sup> k<sup>c</sup> = Θ(n<sup>c+1</sup>)。

<a id="b66"></a>

<strong>A.1-6</strong> 证明当 |<em>x</em>| &lt; 1 时有 ∑<sub>k=0</sub><sup>∞</sup> k<sup>2</sup>x<sup>k</sup> = x(1 + x)/(1 − x)<sup>3</sup>。

<a id="b67"></a>

<strong>A.1-7</strong> 证明 ∑<sub>k=1</sub><sup>n</sup> √(k lg k) = Θ(n<sup>3/2</sup> lg<sup>1/2</sup> n)。（提示：分别证明渐近上界和渐近下界。）

<a id="b68"></a>

★ A.1-8 通过对调和级数做变换，证明 ∑<sub>k=1</sub><sup>n</sup> 1/(2k − 1) = ln(√n) + O(1)。

<a id="b69"></a>

★ A.1-9 证明 ∑<sub>k=0</sub><sup>∞</sup> (k − 1)/2<sup>k</sup> = 0。

<a id="b70"></a>

★ A.1-10 求下式的和：∑<sub>k=1</sub><sup>∞</sup> (2k + 1)x<sup>2k</sup> for |x| &lt; 1。

<a id="b71"></a>

★ A.1-11 求乘积 ∏<sub>k=2</sub><sup>n</sup> (1 − 1/k<sup>2</sup>) 的值。
