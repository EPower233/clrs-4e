# Solution to Exercise 32.1-4

Source page 398 · [中文](../zh/clrs-sup-3-s-32-1-4.md) · [目录](../目录.md)

[Question](clrs-32-1.md#b13)

<a id="b0"></a>

Decompose the pattern P as $P_1\diamond P_2\allowbreak\diamond P_3\diamond\ldots\diamond P_k$. Look for the first occurrence of P<sub>1</sub> in the text. If found, start looking for the first occurrence of P<sub>2</sub> after the end of the first occurrence of P<sub>1</sub>. If P<sub>2</sub> is found, start looking for the first occurrence of P<sub>3</sub> after the end of the first occurrence of P<sub>2</sub>, and so on.

<a id="b1"></a>

Denote the length of subpattern P<sub>j</sub> by l<sub>j</sub>, so that l<sub>1</sub> + l<sub>2</sub> + ⋯ + l<sub>k</sub> = m. Then the running time is

<a id="b2"></a>

$$
O\left(\sum_{j=1}^k(n-m+1)l_j\right)=O((n-m+1)m),
$$

<a id="b3"></a>

the same as without gap characters.
