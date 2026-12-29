# Solution to Exercise 4.5-3

Source page 45 · [中文](../zh/clrs-sup-3-s-4-5-3.md) · [目录](../目录.md)

[Question](clrs-4-5.md#b44)

<a id="b0"></a>

Here, we have $n^{\log_{b}a}=n^{\lg1}=n^{0}$. Since the driving function is Θ(n<sup>0</sup>), case 2 of the master theorem applies with k = 0. The solution is T(n) = Θ(lg n).
