# Solution to Exercise 16.1-2

Source page 429 · [中文](../zh/clrs-sup-2-s-16-1-2.md) · [目录](../目录.md)

[Question](clrs-16-1.md#b26)

<a id="b0"></a>

Let n be a power of 2, and consider the following sequence of n `INCREMENT` and `DECREMENT` operations on a counter with k = lg n bits. Start with n/2 `INCREMENT` operations, so that the counter’s value is n/2, with 1 in the leftmost bit and 0s in the rightmost k − 1 bits. Then perform an alternating sequence of n/2 `DECREMENT` and `INCREMENT` operations.

<a id="b1"></a>

The total cost of the first n/2 `INCREMENT` operations is Θ(n). But each subsequent operation has to flip all k bits each time, for a total cost of Θ(nk).
