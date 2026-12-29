# Solution to Exercise 4.4-2

Source page 43 · [中文](../zh/clrs-sup-3-s-4-4-2.md) · [目录](../目录.md)

[Question](clrs-4-4.md#b46)

<a id="b0"></a>

We guess that L(n) ≥ dn, where d &gt; 0 is a constant that we will choose. We have

<a id="b1"></a>

$$
\begin{aligned}L(n)&=L\left(\frac{n}{3}\right)+L\left(\frac{2n}{3}\right)\\&\ge \frac{dn}{3}+\frac{2dn}{3}\\&=dn.\end{aligned}
$$

<a id="b2"></a>

Choosing d &gt; 0 so that L(n) ≥ dn for all n &lt; n<sub>0</sub> finishes the proof.
