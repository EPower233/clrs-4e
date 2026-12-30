# Solution to Exercise 7.2-6

Source page 163 · [中文](../zh/clrs-sup-2-s-7-2-6.md) · [目录](../目录.md)

[Question](clrs-7-2.md#b31)

<a id="b0"></a>

Let the array have n elements. The split is less balanced than 1 − α to α if the pivot occurs in the smallest αn elements or in the largest αn elements. The split is balanced if the pivot occurs anywhere else, i.e., in the middle n − 2αn elements, taken by size. The probability of that happening—any of the middle n − 2αn elements being in the last position, where the pivot is selected—is

<a id="b1"></a>

$$
\frac{n-2\alpha n}{n}=1-2\alpha.
$$
