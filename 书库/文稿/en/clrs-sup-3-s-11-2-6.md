# Solution to Exercise 11.2-6

Source pages 143–144 · [中文](../zh/clrs-sup-3-s-11-2-6.md) · [目录](../目录.md)

[Question](clrs-11-2.md#b60)

<a id="b0"></a>

We can view the hash table as if it had m rows and L columns; each row stores one chain. This imaginary array has mL entries storing n keys, and mL − n empty values. Suppose that we also have an array length\[0: m − 1\] giving the length of each chain. Randomly pick a row i ∈ {0, …, m − 1} and a column j ∈ {1, …, L} until j ≤ length\[i\], so that i and j represent an element that is in the j th position of the chain for slot i. Then, go to the chain in slot i, traverse j places down the chain, and return the key in the j th position.

<a id="b1"></a>

We can view the process of selecting row i and column j by a geometric distribution with the probability of success as n/mL = α/L. By equation (C.36), the expected number of trials is L/α. Then O(L) time is needed to traverse the chain to find the element, giving an expected time of O(L ⋅ (1 + 1/α)).
