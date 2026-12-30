# Solution to Exercise 30.2-7

Source pages 692–693 · [中文](../zh/clrs-sup-2-s-30-2-7.md) · [目录](../目录.md)

[Question](clrs-30-2.md#b97)

<a id="b0"></a>

From the hint, we know that the polynomial P(x) has a zero at z<sub>j</sub> if and only if P(x) is a multiple of (x − z<sub>j</sub>). Therefore, let P(x) = (x − z<sub>0</sub>)(x − z<sub>1</sub>) ⋯(x − z<sub>n−1</sub>).

<a id="b1"></a>

In order to perform the multiplications in O(n lg<sup>2</sup> n) time, use a divide-and-conquer approach.

<a id="b2"></a>

At each recursive step, divide the input in the form of (x − z<sub>0</sub>)(x − z<sub>1</sub>) ⋯(x − z<sub>n−1</sub>) in half and recursively multiply each half. To combine the two halves, multiply them in Θ(n lg n) time using the FFT multiplication method. The output will be a polynomial in coefficient form.

<a id="b3"></a>

The recurrence for the running time of this approach is T(n) = 2T(n/2) + Θ(n lg n), which is O(n lg<sup>2</sup> n) by case 2 of the master theorem.
