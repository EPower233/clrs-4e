# Solution to Exercise 4.2-4

Source page 37 · [中文](../zh/clrs-sup-3-s-4-2-4.md) · [目录](../目录.md)

[Question](clrs-4-2.md#b42)

<a id="b0"></a>

Because Strassen’s algorithm has subproblems of size n/2 and requires 7 recursive multiplications, the recurrence for analyzing it is T(n) = 7T(n/2) + Θ(n<sup>2</sup>). To generalize, if the subproblems have size n/b and require a recursive multiplications, the recurrence is T(n) = aT(n/b) + Θ(n<sup>2</sup>). Using the master method in [Section 4.5](clrs-4-5.md) gives the following running times:

<a id="b1"></a>

- a = 132,464, b = 68: $\Theta(n^{\log_{68}\text{132,464}})=O(n^{2.795129})$.

<a id="b2"></a>

- a = 143,640, b = 70: $\Theta(n^{\log_{70}\text{143,640}})=O(n^{2.795123})$.

<a id="b3"></a>

- a = 155,424, b = 72: $\Theta(n^{\log_{72}\text{155,424}})=O(n^{2.795148})$.

<a id="b4"></a><a id="b5"></a>

Of the three methods that Pan discovered, the middle one—multiplying 70 × 70 matrices using 143,640 multiplications—has the best asymptotic running time. All three are asymptotically faster than Strassen’s method, because $\Theta(n^{\lg 7})=\Omega(n^{2.8})$.
