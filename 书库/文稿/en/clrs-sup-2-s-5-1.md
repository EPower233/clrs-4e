# Solution to Problem 5-1

Source pages 122–124 · [中文](../zh/clrs-sup-2-s-5-1.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>a.</em></strong> To determine the expected value represented by the counter after n `INCREMENT` operations, we define some random variables:

<a id="b1"></a>

- For j = 1, 2, …, n, let X<sub>j</sub> denote the increase in the value represented by the counter due to the j th `INCREMENT` operation.

<a id="b2"></a>

- Let V<sub>n</sub> be the value represented by the counter after n `INCREMENT` operations.

<a id="b3"></a>

Then V<sub>n</sub> = X<sub>1</sub> + X<sub>2</sub> + ⋯ + X<sub>n</sub>. We want to compute E \[V<sub>n</sub>\]. By linearity of expectation,

<a id="b4"></a>

E \[V<sub>n</sub>\] = E \[X<sub>1</sub> + X<sub>2</sub> + ⋯ + X<sub>n</sub>\] = E \[X<sub>1</sub>\] + E \[X<sub>2</sub>\] + ⋯ + E \[X<sub>n</sub>\].

<a id="b5"></a>

We shall show that E \[X<sub>j</sub>\] = 1 for j = 1, 2, …, n, which will prove that

<a id="b6"></a>

E \[V<sub>n</sub>\] = n.

<a id="b7"></a>

We actually show that E \[X<sub>j</sub>\] = 1 in two ways, the second more rigorous than the first:

<a id="b8"></a>

1\. Suppose that at the start of the j th `INCREMENT` operation, the counter holds the value i, which represents n<sub>i</sub>. If the counter increases due to this `INCREMENT` operation, then the value it represents increases by n<sub>i +1</sub> − n<sub>i</sub>. The counter increases with probability 1/(n<sub>i +1</sub> − n<sub>i</sub>), and so

<a id="b9"></a>

E \[X<sub>j</sub>\] = (0 ⋅ Pr {counter does not increase})

<a id="b10"></a>

\+ ((n<sub>i +1</sub> − n<sub>i</sub>) ⋅ Pr {counter increases})

<a id="b11"></a>

$$
=\left(0\cdot\left(1-\frac1{n_{i+1}-n_i}\right)\right)+\left((n_{i+1}-n_i)\cdot\frac1{n_{i+1}-n_i}\right)
$$

<a id="b12"></a>

$$
= 1,\allowbreak
$$

<a id="b13"></a>

and so E \[X<sub>j</sub>\] = 1 regardless of the value held by the counter.

<a id="b14"></a>

2\. Let C<sub>j</sub> be the random variable denoting the value held in the counter at the start of the j th `INCREMENT` operation. Since we can ignore values of C<sub>j</sub> greater than 2<sup>b</sup> − 1, we use a formula for conditional expectation:

<a id="b15"></a>

$$
\begin{aligned}\mathrm{E}[X_j]&=\mathrm{E}[\mathrm{E}[X_j\mid C_j]]\\&=\sum_{i=0}^{2^b-1}\mathrm{E}[X_j\mid C_j=i]\cdot\Pr\{C_j=i\}.\end{aligned}
$$

<a id="b16"></a>

To compute E \[X<sub>j</sub> | C<sub>j</sub> = i\], we note that

<a id="b17"></a>

- Pr {X<sub>j</sub> = 0 | C<sub>j</sub> = i} = 1 − 1/(n<sub>i +1</sub> − n<sub>i</sub>),

<a id="b18"></a>

- Pr {X<sub>j</sub> = n<sub>i +1</sub> − n<sub>i</sub> | C<sub>j</sub> = i} = 1/(n<sub>i +1</sub> − n<sub>i</sub>), and

<a id="b19"></a>

- Pr {X<sub>j</sub> = k | C<sub>j</sub> = i} = 0 for all other k.

<a id="b20"></a>

Thus,

<a id="b21"></a>

$$
\begin{aligned}\mathrm{E}[X_j\mid C_j=i]&=\sum_k k\cdot\Pr\{X_j=k\mid C_j=i\}\\&=\left(0\cdot\left(1-\frac{1}{n_{i+1}-n_i}\right)\right)+\left((n_{i+1}-n_i)\cdot\frac{1}{n_{i+1}-n_i}\right)\end{aligned}
$$

<a id="b22"></a>

$$
= 1.
$$

<a id="b23"></a>

Therefore, noting that

<a id="b24"></a>

$$
\sum^{2^{b}-1}_{i=0}\Pr\{C_{j}=i\}=1,
$$

<a id="b25"></a>

we have

<a id="b26"></a>

$$
\mathrm{E}[X_{j}]=\sum^{2^{b}-1}_{i=0}1\cdot\Pr\{C_{j}=i\}
$$

<a id="b27"></a>

$$
= 1.
$$

<a id="b28"></a>

Why is the second way more rigorous than the first? Both ways condition on the value held in the counter, but only the second way incorporates the conditioning into the expression for E \[X<sub>j</sub>\].

<a id="b29"></a>

<strong><em>b.</em></strong> Defining V<sub>n</sub> and X<sub>j</sub> as in part (a), we want to compute Var \[V<sub>n</sub>\], where n<sub>i</sub> = 100i. The X<sub>j</sub> are pairwise independent, and so by equation (C.33), Var \[V<sub>n</sub>\] = Var \[X<sub>1</sub>\] + Var \[X<sub>2</sub>\] + ⋯ + Var \[X<sub>n</sub>\].

<a id="b30"></a>

Since n<sub>i</sub> = 100i, we see that n<sub>i +1</sub> − n<sub>i</sub> = 100(i + 1) − 100i = 100. Therefore, with probability 99/100, the increase in the value represented by the counter due to the j th `INCREMENT` operation is 0, and with probability 1/100, the value represented increases by 100. Thus, by equation (C.31), Var \[X<sub>j</sub>\] = E $\left[X_j^2\right]-$ E<sup>2</sup> \[X<sub>j</sub>\]

<a id="b31"></a>

$$
\begin{aligned}&=\left(\left(0^2\cdot\frac{99}{100}\right)+\left(100^2\cdot\frac{1}{100}\right)\right)-1^2\\&=100-1\\&=99.\end{aligned}
$$

<a id="b32"></a>

Summing up the variances of the X<sub>j</sub> gives Var \[V<sub>n</sub>\] = 99n.
