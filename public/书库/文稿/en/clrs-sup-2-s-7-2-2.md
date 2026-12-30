# Solution to Exercise 7.2-2

Source page 161 · [中文](../zh/clrs-sup-2-s-7-2-2.md) · [目录](../目录.md)

[Question](clrs-7-2.md#b27)

<a id="b0"></a>

When all elements of array A have the same value, every split of partition yields a maximally unbalanced partition. The recurrence for the running time is then

<a id="b1"></a>

$$
T(n) = T(n - 1) + \Theta (n) = \Theta (n^{2}) .
$$
