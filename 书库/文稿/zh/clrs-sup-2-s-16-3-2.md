# 练习 16.3-2 解答

原版第 432–433 页 · [English](../en/clrs-sup-2-s-16-3-2.md) · [目录](../目录.md)

[原题](clrs-16-3.md#b37)

<a id="b0"></a>

将 D<sub>i</sub> 的势能定义为

<a id="b1"></a>

$$
\Phi(D_i)=\begin{cases}0&\text{若 }i=0,\\2i-2^{\lfloor\lg i\rfloor+1}&\text{若 }i\ge1.\end{cases}
$$

<a id="b2"></a>

由于对 i ≥ 1 有 2<sup>⌊lgi⌋</sup> ≤ i，故对所有 i，Φ(D<sub>i</sub>) 的值均非负。

<a id="b3"></a>

若 i 不是 2 的幂，则第 i 次操作的摊还代价为

<a id="b4"></a><a id="b5"></a>

$$
\begin{aligned}\widehat c_i&=c_i+\Phi(D_i)-\Phi(D_{i-1})\\ &=1+(2i-2^{\lfloor\lg i\rfloor+1})-(2(i-1)-2^{\lfloor\lg(i-1)\rfloor+1})\\ &=1+(2i-2^{\lfloor\lg i\rfloor+1})-(2(i-1)-2^{\lfloor\lg i\rfloor+1})\\&= 3.\end{aligned}
$$

<a id="b6"></a>

若对某个非负整数 k 有 i = 2<sup>k</sup>，则第 i 次操作的摊还代价为

<a id="b7"></a><a id="b8"></a>

$$
\begin{aligned}\widehat c_i&=c_i+\Phi(D_i)-\Phi(D_{i-1})\\ &=i+(2i-2^{\lfloor\lg i\rfloor+1})-(2(i-1)-2^{\lfloor\lg(i-1)\rfloor+1})\\ &=2^k+(2\cdot2^k-2^{\left\lfloor\lg 2^k\right\rfloor+1})-(2(2^k-1)-2^{\left\lfloor\lg(2^k-1)\right\rfloor+1})\\ &=2^k+(2^{k+1}-2^{k+1})-(2^{k+1}-2-2^{(k-1)+1})\\ &=2^k-(2^k-2)\\&= 2.\end{aligned}
$$
