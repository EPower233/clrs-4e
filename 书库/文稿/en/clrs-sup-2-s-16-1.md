# Solution to Problem 16-1

Source page 439 · [中文](../zh/clrs-sup-2-s-16-1.md) · [目录](../目录.md)

[Question](clrs-16-problems.md#b0)

<a id="b0"></a>

<strong><em>a.</em></strong> The bit that flips is the rightmost 1 in the binary representation of i.

<a id="b1"></a>

<strong><em>b.</em></strong> Let B(k) denote the number of bits examined when finding the rightmost 1 in the numbers 1 through 2<sup>k</sup> − 1. For k = 1, we have B(1) = 1. When you count from 1 to 2<sup>k</sup> − 1, you count from 1 to 2<sup>k −1</sup> − 1, then you have 2<sup>k −1</sup>, and then 2<sup>k −1</sup> + 1 to 2<sup>k</sup> − 1. The pattern of rightmost 1s in the first and last 2<sup>k −1</sup> − 1 numbers is the same. For the number 2<sup>k −1</sup>, all k bits must be examined to find the rightmost 1. Thus, we get the recurrence B(k) = 2B(k − 1) + k. We’ll show by substitution that this recurrence has the solution B(k) = 2<sup>k +1</sup> −(k + 2). For the base case, we have B(1) = 1 = 2<sup>2</sup> − 3. For the inductive step, the inductive hypothesis is that B(k − 1) = 2<sup>k</sup> − (k + 1). We have

<a id="b2"></a>

$$
\begin{aligned}B(k)&=2B(k-1)+k\\&=2(2^k-(k+1))+k\\&=2^{k+1}-2k-2+k\\&=2^{k+1}-(k+2).\end{aligned}
$$

<a id="b3"></a>

Therefore, over all 2<sup>k</sup> numbers, the total number of bits examined is Θ(2<sup>k</sup>). Since 2<sup>k</sup> − 1 bits are flipped altogether and each bit flip takes constant time, the total time is Θ(2<sup>k</sup>).
