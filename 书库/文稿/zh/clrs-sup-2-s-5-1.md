# 思考题 5-1 解答

原版第 122–124 页 · [English](../en/clrs-sup-2-s-5-1.md) · [目录](../目录.md)

<a id="b0"></a>

a. 为确定执行 n 次 `INCREMENT` 操作后计数器所表示的值的期望，我们定义以下随机变量：

<a id="b1"></a>

- 对于 j = 1, 2, …, n，令 X<sub>j</sub> 表示第 j 次 `INCREMENT` 操作使计数器所表示的值增加的量。

<a id="b2"></a>

- 令 V<sub>n</sub> 表示执行 n 次 `INCREMENT` 操作后计数器所表示的值。

<a id="b3"></a>

则 V<sub>n</sub> = X<sub>1</sub> + X<sub>2</sub> + ⋯ + X<sub>n</sub>。我们要求的是 E \[V<sub>n</sub>\]。由期望的线性性质，

<a id="b4"></a>

E \[V<sub>n</sub>\] = E \[X<sub>1</sub> + X<sub>2</sub> + ⋯ + X<sub>n</sub>\] = E \[X<sub>1</sub>\] + E \[X<sub>2</sub>\] + ⋯ + E \[X<sub>n</sub>\].

<a id="b5"></a>

我们将说明对 j = 1, 2, …, n 有 E \[X<sub>j</sub>\] = 1，从而证明

<a id="b6"></a>

E \[V<sub>n</sub>\] = n.

<a id="b7"></a>

实际上，我们将用两种方法证明 E \[X<sub>j</sub>\] = 1，第二种比第一种更严谨：

<a id="b8"></a>

1\. 假设在第 j 次 `INCREMENT` 操作开始时，计数器中存储的值为 i，表示 n<sub>i</sub>。如果这次 `INCREMENT` 操作使计数器递增，那么它所表示的值就增加 n<sub>i +1</sub> − n<sub>i</sub>。计数器递增的概率为 1/(n<sub>i +1</sub> − n<sub>i</sub>)，因此

<a id="b9"></a>

E \[X<sub>j</sub>\] = (0 ⋅ Pr { 计数器不递增})

<a id="b10"></a>

\+ ((n<sub>i +1</sub> − n<sub>i</sub>) ⋅ Pr { 计数器递增})

<a id="b11"></a>

$$
=\left(0\cdot\left(1-\frac1{n_{i+1}-n_i}\right)\right)+\left((n_{i+1}-n_i)\cdot\frac1{n_{i+1}-n_i}\right)
$$

<a id="b12"></a>

$$
= 1,\allowbreak
$$

<a id="b13"></a>

因此，无论计数器中存放什么值，都有 E \[X<sub>j</sub>\] = 1。

<a id="b14"></a>

2\. 设随机变量 C<sub>j</sub> 表示第 j 次 `INCREMENT` 操作开始时计数器中存放的值。由于可以忽略 C<sub>j</sub> 大于 2<sup>b</sup> − 1 的情况，我们使用一个条件期望公式。

<a id="b15"></a>

$$
\begin{aligned}\mathrm{E}[X_j]&=\mathrm{E}[\mathrm{E}[X_j\mid C_j]]\\&=\sum_{i=0}^{2^b-1}\mathrm{E}[X_j\mid C_j=i]\cdot\Pr\{C_j=i\}.\end{aligned}
$$

<a id="b16"></a>

为了计算 E \[X<sub>j</sub> | C<sub>j</sub> = i\]，注意到

<a id="b17"></a>

- Pr {X<sub>j</sub> = 0 | C<sub>j</sub> = i} = 1 − 1/(n<sub>i +1</sub> − n<sub>i</sub>),

<a id="b18"></a>

- Pr {X<sub>j</sub> = n<sub>i +1</sub> − n<sub>i</sub> | C<sub>j</sub> = i} = 1/(n<sub>i +1</sub> − n<sub>i</sub>)，并且

<a id="b19"></a>

- 对所有其他 k 都有 Pr {X<sub>j</sub> = k | C<sub>j</sub> = i} = 0。

<a id="b20"></a>

因此，

<a id="b21"></a>

$$
\begin{aligned}\mathrm{E}[X_j\mid C_j=i]&=\sum_k k\cdot\Pr\{X_j=k\mid C_j=i\}\\&=\left(0\cdot\left(1-\frac{1}{n_{i+1}-n_i}\right)\right)+\left((n_{i+1}-n_i)\cdot\frac{1}{n_{i+1}-n_i}\right)\end{aligned}
$$

<a id="b22"></a>

$$
= 1.
$$

<a id="b23"></a>

因此，注意到

<a id="b24"></a>

$$
\sum^{2^{b}-1}_{i=0}\Pr\{C_{j}=i\}=1,
$$

<a id="b25"></a>

可得

<a id="b26"></a>

$$
\mathrm{E}[X_{j}]=\sum^{2^{b}-1}_{i=0}1\cdot\Pr\{C_{j}=i\}
$$

<a id="b27"></a>

$$
= 1.
$$

<a id="b28"></a>

为什么第二种方法比第一种更严谨？两种方法都以计数器中存放的值为条件，但只有第二种方法把这一条件明确写入了 E \[X<sub>j</sub>\] 的表达式中。

<a id="b29"></a>

b. 沿用 (a) 中对 V<sub>n</sub> 和 X<sub>j</sub> 的定义，我们要计算 Var \[V<sub>n</sub>\]，其中 n<sub>i</sub> = 100i。各个 X<sub>j</sub> 两两独立，因此由式 (C.33) 得 Var \[V<sub>n</sub>\] = Var \[X<sub>1</sub>\] + Var \[X<sub>2</sub>\] + ⋯ + Var \[X<sub>n</sub>\]。

<a id="b30"></a>

由于 n<sub>i</sub> = 100i，可知 n<sub>i +1</sub> − n<sub>i</sub> = 100(i + 1) − 100i = 100。因此，第 j 次 `INCREMENT` 操作使计数器所表示的值以 99/100 的概率增加 0，以 1/100 的概率增加 100。于是，由式 (C.31) 得 Var \[X<sub>j</sub>\] = E $\left[X_j^2\right]-$ E<sup>2</sup> \[X<sub>j</sub>\]

<a id="b31"></a>

$$
\begin{aligned}&=\left(\left(0^2\cdot\frac{99}{100}\right)+\left(100^2\cdot\frac{1}{100}\right)\right)-1^2\\&=100-1\\&=99.\end{aligned}
$$

<a id="b32"></a>

将各个 X<sub>j</sub> 的方差相加，得到 Var \[V<sub>n</sub>\] = 99n。
