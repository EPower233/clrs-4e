# Solution to Exercise 4.5-4

Source page 92 · [中文](../zh/clrs-sup-2-s-4-5-4.md) · [目录](../目录.md)

[Question](clrs-4-5.md#b45)

<a id="b0"></a>

In order for af(n/b) ≤ cf(n) to hold with a = 1, b = 2, and f(n) = lg n, we would need to have (lg(n/2))/ lg n &lt; c. Since lg(n/2) = lg n − 1, we would need (lg n − 1)/ lg n &lt; c, and for any constant c &lt; 1, there exist an infinite number of values for n for which this inequality does not hold.

<a id="b1"></a>

Furthermore, since $n^{\log_{b}a}=n^{0}$, there is no constant ϵ &gt; 0 such that lg n = Ω(n<sup>ϵ</sup>).
