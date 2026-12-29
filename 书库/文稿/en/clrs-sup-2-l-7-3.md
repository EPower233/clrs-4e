# Performance of quicksort

Source pages 155–156 · [中文](../zh/clrs-sup-2-l-7-3.md) · [目录](../目录.md)

[Textbook](clrs-7-2.md#b0)

<a id="b0"></a>

The running time of quicksort depends on the partitioning of the subarrays:

<a id="b1"></a>

- If the subarrays are balanced, then quicksort can run as fast as mergesort.

<a id="b2"></a>

- If they are unbalanced, then quicksort can run as slowly as insertion sort.

<a id="b3"></a>

### Worst case

<a id="b4"></a>

- Occurs when the subarrays are completely unbalanced.

<a id="b5"></a>

- Have 0 elements in one subarray and n − 1 elements in the other subarray.

<a id="b6"></a>

- Get the recurrence

<a id="b7"></a>

$$
\begin{aligned}T(n)&=T(n-1)+T(0)+\Theta(n)\\&=T(n-1)+\Theta(n)\\&=\Theta(n^{2}).\end{aligned}
$$

<a id="b8"></a>

- Same worst-case running time as insertion sort.

<a id="b9"></a>

- In fact, the worst-case running time occurs when quicksort takes a sorted array as input, but insertion sort runs in O(n) time in this case.

<a id="b10"></a>

### Best case

<a id="b11"></a>

- Occurs when the subarrays are completely balanced every time.

<a id="b12"></a>

- Each subarray has ≤ n/2 elements.

<a id="b13"></a>

- For an upper bound, get the recurrence

<a id="b14"></a>

$$
\begin{aligned}T(n)&=2T\left(\frac{n}{2}\right)+\Theta(n)\\&=\Theta(n\lg n).\end{aligned}
$$

<a id="b15"></a>

### Balanced partitioning

<a id="b16"></a>

- Quicksort’s average running time is much closer to the best case than to the worst case.

<a id="b17"></a>

- Imagine that `PARTITION` always produces a 9-to-1 split.

<a id="b18"></a>

- Get the recurrence

<a id="b19"></a>

$$
\begin{aligned}T(n)&\le T\left(\frac{9n}{10}\right)+T\left(\frac{n}{10}\right)+\Theta(n)\\&=O(n\lg n).\end{aligned}
$$

<a id="b20"></a>

- Intuition: look at the recursion tree.

<a id="b21"></a>

- It’s like the one for T(n) = T(n/3) + T(2n/3) + O(n) in [Section 4.4](clrs-4-4.md).

<a id="b22"></a>

- Except that here the constants are different: log<sub>10</sub> n full levels and log<sub>10/9</sub> n levels that are nonempty.

<a id="b23"></a>

- As long as it’s a constant, the base of the log doesn’t matter in asymptotic notation.

<a id="b24"></a>

- Any split of constant proportionality will yield a recursion tree of depth

<a id="b25"></a>

$$
\Theta (\lg  n) .
$$

<a id="b26"></a>

### Intuition for the average case

<a id="b27"></a>

- Splits in the recursion tree will not always be constant.

<a id="b28"></a>

- There will usually be a mix of good and bad splits throughout the recursion tree.

<a id="b29"></a>

- To see that this doesn’t affect the asymptotic running time of quicksort, assume that levels alternate between best-case and worst-case splits.

<a id="b30"></a>

![Diagram from Performance of quicksort](../../assets/supfig/c019.svg)

<a id="b31"></a>

- The extra level in the left-hand figure only adds to the constant hidden in the Θ-notation.

<a id="b32"></a>

- There are still the same number of subarrays to sort, and only twice as much work was done to get to that point.

<a id="b33"></a>

- Both figures result in O(n lg n) time, though the constant for the figure on the left is higher than that of the figure on the right.
