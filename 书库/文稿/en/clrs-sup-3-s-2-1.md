# Solution to Problem 2-1

Source pages 18–19 · [中文](../zh/clrs-sup-3-s-2-1.md) · [目录](../目录.md)

[Question](clrs-2-problems.md#b0)

<a id="b0"></a>

> \[It may be better to assign this problem after covering asymptotic notation in [Section 3.2](clrs-3-2.md); otherwise part (c) may be too difficult.\]

<a id="b1"></a>

<strong><em>a.</em></strong> Insertion sort takes Θ(k<sup>2</sup>) time per k-element list in the worst case. Therefore, sorting n/k lists of k elements each takes Θ(k<sup>2</sup>n/k) = Θ(nk) worst-case time.

<a id="b2"></a>

<strong><em>b.</em></strong> Just extending the 2-list merge to merge all the lists at once would take Θ(n ⋅ (n/k)) = Θ(n<sup>2</sup>/k) time (n from copying each element once into the result list, n/k from examining n/k lists at each step to select next item for result list).

<a id="b3"></a>

To achieve Θ(n lg(n/k))-time merging, merge the lists pairwise, then merge the resulting lists pairwise, and so on, until there’s just one list. The pairwise merging requires Θ(n) work at each level, since it is still working on n elements, even if they are partitioned among sublists. The number of levels, starting with n/k lists (with k elements each) and finishing with 1 list (with n elements), is ⌈lg(n/k)⌉. Therefore, the total running time for the merging is

<a id="b4"></a>

$$
\Theta \left(n \lg \left(\frac{n}{k}\right)\right) .
$$

<a id="b5"></a>

<strong><em>c.</em></strong> The modified algorithm has the same asymptotic running time as standard merge sort when Θ(nk + n lg(n/k)) = Θ(n lg n). The largest asymptotic value of k as a function of n that satisfies this condition is k = Θ(lg n).

<a id="b6"></a>

To see why, first observe that k cannot be more than Θ(lg n) (i.e., it can’t have a higher-order term than lg n), for otherwise the left-hand expression wouldn’t be Θ(n lg n) (because it would have a higher-order term than n lg n). So all we need to do is verify that k = Θ(lg n) works, which we can do by plugging k = lg n into Θ(nk + n lg(n/k)) = Θ(nk + n lg n − n lg k) to get

<a id="b7"></a>

Θ(n lg n + n lg n − n lg lg n) = Θ(2n lg n − n lg lg n), which, by taking just the high-order term and ignoring the constant coefficient, equals Θ(n lg n).

<a id="b8"></a>

<strong><em>d.</em></strong> In practice, k should be the largest list length on which insertion sort is faster than merge sort.
