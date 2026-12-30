# Solution to Exercise 3.3-2

Source page 27 · [中文](../zh/clrs-sup-3-s-3-3-2.md) · [目录](../目录.md)

[Question](clrs-3-3.md#b106)

<a id="b0"></a>

Equation (3.3) gives ⌊αn⌋ = − ⌈−αn⌉, so that ⌊αn⌋ + ⌈−αn⌉ = 0. Thus, we have

<a id="b1"></a>

$$
\lfloor \alpha n\rfloor  + \lceil (1 - \alpha )n\rceil  = \lfloor \alpha n\rfloor  + \lceil n - \alpha n\rceil
$$

<a id="b2"></a>

$$
=\lfloor\alpha n\rfloor+\lceil-\alpha n\rceil+n
$$

(by equation (3.10))

<a id="b3"></a>

= n (⌊αn⌋ + ⌈−αn⌉ = 0).
