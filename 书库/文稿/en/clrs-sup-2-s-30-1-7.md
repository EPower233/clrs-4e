# Solution to Exercise 30.1-7

Source page 692 · [中文](../zh/clrs-sup-2-s-30-1-7.md) · [目录](../目录.md)

[Question](clrs-30-1.md#b64)

<a id="b0"></a><a id="b1"></a>

Construct a polynomial $A(x)=\sum^{10n-1}_{j=0}a_{j}x^{j}$ of degree-bound 10n, where a<sub>j</sub> = 1 if j ∈ A, otherwise a<sub>j</sub> = 0.

<a id="b2"></a><a id="b3"></a>

Construct B(x) in the same way: $B(x)=\sum^{10n-1}_{j=0}b_{j}x^{j}$, where b<sub>j</sub> = 1 if j ∈ B, otherwise b<sub>j</sub> = 0.

<a id="b4"></a>

Multiply A(x) and B(x) to get the product C(x) in time O(n lg n), using the method described in [Section 30.1](clrs-30-1.md).

<a id="b5"></a>

To find the elements of C, look at each term c<sub>j</sub>x<sup>j</sup> in C(x). If c<sub>j</sub> is positive, then j ∈ C. The number of times each element of C is realized as a sum of elements in A and B is c<sub>j</sub>, since the number of multiplications that led to the coefficient c<sub>j</sub> capture every possible way that elements in A and B could sum up to an element in C.
