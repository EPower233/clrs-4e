# Solution to Exercise 4.2-3

Source pages 36–37 · [中文](../zh/clrs-sup-3-s-4-2-3.md) · [目录](../目录.md)

[Question](clrs-4-2.md#b41)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

If you can multiply 3 × 3 matrices using k multiplications, then you can multiply n × n matrices by recursively multiplying n/3 × n/3 matrices, in time

<a id="b2"></a>

$$
T(n)=kT\left(\frac n3\right)+\Theta(n^2).
$$

<a id="b3"></a>

Using the master method to solve this recurrence, consider the ratio of $n^{\log_{3}k}$ and n<sup>2</sup>:

<a id="b4"></a><a id="b5"></a>

- If log<sub>3</sub> k = 2, case 2 applies and T(n) = Θ(n<sup>2</sup> lg n). In this case, k = 9 and $T(n) = o(n^{\lg 7})$.

<a id="b6"></a>

- If log<sub>3</sub> k &lt; 2, case 3 applies and T(n) = Θ(n<sup>2</sup>). In this case, k &lt; 9 and

<a id="b7"></a>

$$
T(n) = o(n^{\lg 7}) .
$$

<a id="b8"></a>

- If log<sub>3</sub> k &gt; 2, case 1 applies and $T(n)=\Theta(n^{\log_{3}k})$. In this case, k &gt; 9. T(n) = o(n<sup>lg7</sup>) when log<sub>3</sub> k &lt; lg 7, i.e., when k &lt; 3<sup>lg7</sup> ≈ 21.85. The largest such integer k is 21.

<a id="b9"></a><a id="b10"></a>

Thus, k = 21 and the running time is $\Theta(n^{\log_{3}k})=\Theta(n^{\log_{3}21})=O(n^{2.80})$ (since log<sub>3</sub> 21 ≈ 2.77).
