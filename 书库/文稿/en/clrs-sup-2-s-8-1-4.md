# Solution to Exercise 8.1-4

Source page 179 · [中文](../zh/clrs-sup-2-s-8-1-4.md) · [目录](../目录.md)

[Question](clrs-8-1.md#b22)

<a id="b0"></a>

To get a permutation, place each of the i mod 4 = 0 elements; there are 3<sup>n/4</sup> ways to do so. Now you can place each of the remaining 3n/4 items in any order in the remaining places, so that there are 3<sup>n/4</sup>(3n/4)! possible sorted orders and 3<sup>n/4</sup>(3n/4)! leaves in the decision tree. The height of this decision tree is at least lg(3<sup>n/4</sup>(3n/4)!), which is Ω(n lg n).
