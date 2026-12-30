# Solution to Exercise 16.3-2

Source pages 239–240 · [中文](../zh/clrs-sup-3-s-16-3-2.md) · [目录](../目录.md)

[Question](clrs-16-3.md#b37)

<a id="b0"></a>

Define the potential of D<sub>i</sub> by

<a id="b1"></a>

$$
\Phi(D_i)=\begin{cases}0&\text{if }i=0,\\2i-2^{\lfloor\lg i\rfloor+1}&\text{if }i\ge1.\end{cases}
$$

<a id="b2"></a>

Since 2<sup>⌊lgi⌋</sup> ≤ i for i ≥ 1, the value of Φ(D<sub>i</sub>) is nonnegative for all i.

<a id="b3"></a>

If i is not a power of 2, then the amortized cost of the ith operation is

<a id="b4"></a><a id="b5"></a>

$$
\begin{aligned}\widehat c_i&=c_i+\Phi(D_i)-\Phi(D_{i-1})\\ &=1+(2i-2^{\lfloor\lg i\rfloor+1})-(2(i-1)-2^{\lfloor\lg(i-1)\rfloor+1})\\ &=1+(2i-2^{\lfloor\lg i\rfloor+1})-(2(i-1)-2^{\lfloor\lg i\rfloor+1})\\&= 3.\end{aligned}
$$

<a id="b6"></a>

If i = 2<sup>k</sup> for some nonnegative integer k, then the amortized cost of the ith operation is

<a id="b7"></a><a id="b8"></a>

$$
\begin{aligned}\widehat c_i&=c_i+\Phi(D_i)-\Phi(D_{i-1})\\ &=i+(2i-2^{\lfloor\lg i\rfloor+1})-(2(i-1)-2^{\lfloor\lg(i-1)\rfloor+1})\\ &=2^k+(2\cdot2^k-2^{\left\lfloor\lg 2^k\right\rfloor+1})-(2(2^k-1)-2^{\left\lfloor\lg(2^k-1)\right\rfloor+1})\\ &=2^k+(2^{k+1}-2^{k+1})-(2^{k+1}-2-2^{(k-1)+1})\\ &=2^k-(2^k-2)\\&= 2.\end{aligned}
$$
