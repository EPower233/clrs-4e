# Solution to Exercise 5.3-4

Source page 119 · [中文](../zh/clrs-sup-2-s-5-3-4.md) · [目录](../目录.md)

[Question](clrs-5-3.md#b36)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

`PERMUTE-BY-CYCLIC` chooses <em>offset</em> as a random integer in the range 1 ≤ <em>offset</em> ≤ n, and then it performs a cyclic rotation of the array. That is, B\[((i + <em>offset</em> − 1) mod n) + 1\] = A\[i\] for i = 1, 2, …, n. (The subtraction and addition of 1 in the index calculation is due to the 1-origin indexing. If we had used 0-origin indexing instead, the index calculation would have simplied to B\[(i + <em>offset</em>) mod n\] = A\[i\] for i = 0, 1, …, n − 1.)

<a id="b2"></a>

Thus, once <em>offset</em> is determined, so is the entire permutation. Since each value of <em>offset</em> occurs with probability 1/n, each element A\[i\] has a probability of ending up in position B\[j\] with probability 1/n.

<a id="b3"></a>

This procedure does not produce a uniform random permutation, however, since it can produce only n different permutations. Thus, n permutations occur with probability 1/n, and the remaining n! − n permutations occur with probability 0.
