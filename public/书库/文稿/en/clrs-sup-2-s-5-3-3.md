# Solution to Exercise 5.3-3

Source page 119 · [中文](../zh/clrs-sup-2-s-5-3-3.md) · [目录](../目录.md)

[Question](clrs-5-3.md#b34)

<a id="b0"></a>

The `PERMUTE-WITH-ALL` procedure does not produce a uniform random permutation. Consider the permutations it produces when n = 3. The procedure makes 3 calls to `RANDOM`, each of which returns one of 3 values, and so calling `PERMUTE-WITH-ALL` has 27 possible outcomes. Since there are 3! = 6 permutations, if `PERMUTE-WITH-ALL` did produce a uniform random permutation, then each permutation would occur 1/6 of the time. That would mean that each permutation would have to occur an integer number m times, where m/27 = 1/6. No integer m satisfies this condition.

<a id="b1"></a>

In fact, if we were to work out the possible permutations of ⟨1, 2, 3⟩ and how often they occur with `PERMUTE-WITH-ALL`, we would get the following probabilities:

<a id="b2"></a>

| permutation | probability |
| --- | --- |
| ⟨1, 2, 3⟩ | 4/27 |
| ⟨1, 3, 2⟩ | 5/27 |
| ⟨2, 1, 3⟩ | 5/27 |
| ⟨2, 3, 1⟩ | 5/27 |
| ⟨3, 1, 2⟩ | 4/27 |
| ⟨3, 2, 1⟩ | 4/27 |

<a id="b3"></a>

Although these probabilities sum to 1, none are equal to 1/6.
