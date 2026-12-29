# Solution to Exercise 3.2-3

Source page 57 · [中文](../zh/clrs-sup-2-s-3-2-3.md) · [目录](../目录.md)

[Question](clrs-3-2.md#b93)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

2<sup>n+1</sup> = O(2<sup>n</sup>), but 2<sup>2n</sup> ≠ O(2<sup>n</sup>).

<a id="b2"></a>

To show that 2<sup>n+1</sup> = O(2<sup>n</sup>), we must find constants c, n<sub>0</sub> &gt; 0 such that

<a id="b3"></a>

0 ≤ 2<sup>n+1</sup> ≤ c ⋅ 2<sup>n</sup> for all n ≥ n<sub>0</sub>.

<a id="b4"></a>

Since 2<sup>n+1</sup> = 2 ⋅ 2<sup>n</sup> for all n, we can satisfy the definition with c = 2 and n<sub>0</sub> = 1.

<a id="b5"></a>

To show that $2^{2n}\ne O(2^{n})$, assume there exist constants c, n<sub>0</sub> &gt; 0 such that

<a id="b6"></a>

0 ≤ 2<sup>2n</sup> ≤ c ⋅ 2<sup>n</sup> for all n ≥ n<sub>0</sub>.

<a id="b7"></a>

Then 2<sup>2n</sup> = 2<sup>n</sup> ⋅ 2<sup>n</sup> ≤ c ⋅ 2<sup>n</sup> ⇒ 2<sup>n</sup> ≤ c. But no constant is greater than all 2<sup>n</sup>, and so the assumption leads to a contradiction.
