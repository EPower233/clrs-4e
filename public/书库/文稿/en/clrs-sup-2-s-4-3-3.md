# Solution to Exercise 4.3-3

Source pages 85–86 · [中文](../zh/clrs-sup-2-s-4-3-3.md) · [目录](../目录.md)

[Question](clrs-4-3.md#b52)

<a id="b0"></a>

For the recurrence T(n) = 2T(n − 1) + 1, if we use the guess that T(n) ≤ c2<sup>n</sup>, the proof will fail:

<a id="b1"></a>

$$
\begin{aligned}T(n)&=2T(n-1)+1\\&\le2(c2^{n-1})+1\\&=c2^{n}+1,\end{aligned}
$$

<a id="b2"></a>

which is greater than c2<sup>n</sup>. Instead, subtract off a constant d, which we get to choose: T(n) ≤ c2<sup>n</sup> − d. Now, we have

<a id="b3"></a>

$$
\begin{aligned}T(n)&=2T(n-1)+1\\&\le2(c2^{n-1}-d)+1\\&=c2^{n}-2d+1,\end{aligned}
$$

<a id="b4"></a>

which is less than or equal to c2<sup>n</sup> − d if d ≥ 1.
