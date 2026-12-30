# Solution to Exercise 9.1-2

Source pages 114–115 · [中文](../zh/clrs-sup-3-s-9-1-2.md) · [目录](../目录.md)

[Question](clrs-9-1.md#b12)

<a id="b0"></a>

It takes 3 comparisons. Let the numbers be x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>. If n = 3, compare x<sub>1</sub> with x<sub>2</sub>, then compare the smaller one with x<sub>3</sub>. If x<sub>3</sub> is less than the smaller number from the first comparison, that smaller number from the first comparison is the middle one. Otherwise, compare x<sub>3</sub> with the greater number from the first comparison, and the smaller number is the middle one. If n ≥ 4, compare x<sub>1</sub> with x<sub>2</sub>, then compare x<sub>3</sub> with x<sub>4</sub>, and then compare the two numbers found to be smaller in the comparisons. The larger of the two is neither the minimum nor the maximum.
