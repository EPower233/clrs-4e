# Solution to Problem 9-2

Source page 211 · [中文](../zh/clrs-sup-2-s-9-2.md) · [目录](../目录.md)

[Question](clrs-9-problems.md#b5)

<a id="b0"></a>

<strong><em>a.</em></strong> If `RANDOMIZED-PARTITION` chooses the greatest element as the pivot, then it returns q = r, and the recursive call in line 6 has the parameters A, p, r, i, which are the same parameters as in the original call. In the worst case, therefore, `RANDOMIZED-PARTITION` always chooses the greatest element as the pivot, and the procedure infinitely recurses.

<a id="b1"></a>

<strong><em>b.</em></strong> The same technique as in [Section 9.2](clrs-9-2.md) works here. The difference is that it is possible that |A<sub>j</sub>| = |A<sub>j −1</sub>|, but the probability of this occuring is only 1/n in each call of `RANDOMIZED-PARTITION`. We can lower the probability that a partition is helpful from 1/2 to, say, 1/3 to accommodate the possibility of the greatest element being chosen as the pivot. That would just change E \[X<sub>k</sub>\] from 2 to 3, so that upper bound on the expected number of comparisons goes from 8n to 12n, which is still O(n).
