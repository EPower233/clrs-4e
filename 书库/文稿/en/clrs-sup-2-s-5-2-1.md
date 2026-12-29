# Solution to Exercise 5.2-1

Source page 114 · [中文](../zh/clrs-sup-2-s-5-2-1.md) · [目录](../目录.md)

[Question](clrs-5-2.md#b40)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Since `HIRE-ASSISTANT` always hires candidate 1, it hires exactly once if and only if no candidates other than candidate 1 are hired. This event occurs when candidate 1 is the best candidate of the n, which occurs with probability 1/n.

<a id="b2"></a>

`HIRE-ASSISTANT` hires n times if each candidate is better than all those who were interviewed (and hired) before. This event occurs precisely when the list of ranks given to the algorithm is ⟨1, 2, …, n⟩, which occurs with probability 1/n!.
