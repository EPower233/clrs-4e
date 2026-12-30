# 练习 3.3-2 解答

原版第 27 页 · [English](../en/clrs-sup-3-s-3-3-2.md) · [目录](../目录.md)

[原题](clrs-3-3.md#b106)

<a id="b0"></a>

由式 (3.3) 得 ⌊αn⌋ = − ⌈−αn⌉，从而 ⌊αn⌋ + ⌈−αn⌉ = 0。于是有

<a id="b1"></a>

$$
\lfloor \alpha n\rfloor  + \lceil (1 - \alpha )n\rceil  = \lfloor \alpha n\rfloor  + \lceil n - \alpha n\rceil
$$

<a id="b2"></a>

$$
=\lfloor\alpha n\rfloor+\lceil-\alpha n\rceil+n
$$

（由式 (3.10)）

<a id="b3"></a>

= n (⌊αn⌋ + ⌈−αn⌉ = 0).
