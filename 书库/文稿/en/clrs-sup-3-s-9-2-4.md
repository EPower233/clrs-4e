# Solution to Exercise 9.2-4

Source pages 115–116 · [中文](../zh/clrs-sup-3-s-9-2-4.md) · [目录](../目录.md)

[Question](clrs-9-2.md#b38)

<a id="b0"></a>

As suggested, we provide an argument by induction on the length of the input array. The base cases (n ≤ 1) are trivial.

<a id="b1"></a>

We first observe that for a given set of n input elements, the randomly chosen pivot element x is equally likely to be any one of the n input elements. This is true by construction, independent of the order in which the input elements appear in the input array A\[p: r\]. The running time for choosing x is constant, independent of the input order.

<a id="b2"></a>

Second, the algorithm partitions the input array into three parts:

<a id="b3"></a>

- The set L containing all elements less than x.

<a id="b4"></a>

- The set {x} containing just the pivot element x.

<a id="b5"></a>

- The set G containing all elements greater than x.

<a id="b6"></a>

The running time of the partition routine is a fixed linear function of n, independent of the input order. The sizes of the sets L and G do not depend on the input order, but only on the number of input elements that are respectively smaller than or greater than x.

<a id="b7"></a>

The algorithm then either stops (if x is the desired answer), or recurses on L or G (as stored in the array now as A\[p: q − 1\] or as A\[q + 1: r\]). The decision as to whether to stop or to recurse (and on which side to recurse) does not depend on the input order, but only on the sizes of L and G and on the input i saying which element is to be selected. (Otherwise, changing the input order could change the answer.)

<a id="b8"></a>

By induction, then, for any given input array A\[p: r\], `RANDOMIZED-SELECT` has the same probability (independent of the input order) for any sequence of choices of pivot elements and recursive calls on subarrays. Thus, the expected running time is unchanged by a change of the order of the input elements.
