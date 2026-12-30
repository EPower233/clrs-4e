# Solution to Exercise 5.3-2

Source page 118 · [中文](../zh/clrs-sup-2-s-5-3-2.md) · [目录](../目录.md)

[Question](clrs-5-3.md#b32)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Along with the identity permutation, there are other permutations that `PERMUTE-WITHOUT-IDENTITY` fails to produce. For example, consider its operation when n = 3, when it should be able to produce the n! − 1 = 5 non-identity permutations. The <strong>for</strong> loop iterates for i = 1 and i = 2. When i = 1, the call to `RANDOM` returns one of two possible values (either 2 or 3), and when i = 2, the call to `RANDOM` returns just one value (3). Thus, `PERMUTE-WITHOUT-IDENTITY` can produce only 2 ⋅ 1 = 2 possible permutations, rather than the 5 that are required.
