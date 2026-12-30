# 思考题 9-2 解答

原版第 211 页 · [English](../en/clrs-sup-2-s-9-2.md) · [目录](../目录.md)

[原题](clrs-9-problems.md#b5)

<a id="b0"></a>

a. 若 `RANDOMIZED-PARTITION` 选择最大的元素作为主元，就会返回 q = r，此时第 6 行递归调用的参数为 A, p, r, i，与原始调用的参数完全相同。因此在最坏情况下，`RANDOMIZED-PARTITION` 总是选择最大的元素作为主元，过程就会无限递归下去。

<a id="b1"></a>

b. 这里也可以采用[第 9.2 节](clrs-9-2.md)的方法。区别在于有可能出现 |A<sub>j</sub>| = |A<sub>j −1</sub>|，但在每次调用 `RANDOMIZED-PARTITION` 时，这种情况出现的概率只有 1/n。考虑到有可能选中最大元素作为主元，我们可以把一次划分有助于缩小问题规模的概率从 1/2 降至比如说 1/3。这样一来，E\[X<sub>k</sub>\] 只是从 2 变为 3，因而期望比较次数的上界从 8n 变为 12n，仍为 O(n)。
