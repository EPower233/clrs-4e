# Selection in worst-case linear time

Source pages 200–203 · [中文](../zh/clrs-sup-2-l-9-4.md) · [目录](../目录.md)

[Textbook](clrs-9-3.md#b0)

<a id="b0"></a>

We can find the ith smallest element in O(n) time <em>in the worst case</em>. We’ll describe a procedure `SELECT` that does so. It’s not terribly practical—primarily of theoretical interest.

<a id="b1"></a>

<strong><em>Idea:</em></strong> Like `RANDOMIZED-SELECT`, recursively partition the input array. But instead of picking a pivot randomly, guarantee a good split by picking a provably good pivot. How? Recursively!

<a id="b2"></a>

`SELECT` uses a simple variant of the `PARTITION` algorithm that takes as an additional parameter the value of the pivot. Call it `PARTITION-AROUND`.

<a id="b3"></a>

Input to `SELECT` is the same as for `RANDOMIZED-SELECT`.

<a id="b4"></a>

```
SELECT(A, p, r, i)
  while (r − p + 1) mod 5 ≠ 0
    for j = p + 1 to r  // put the minimum into A[p]
      if A[p] > A[j]
        exchange A[p] with A[j]
    // If we want the minimum of A[p : r], we’re done.
    if i == 1
      return A[p]
    // Otherwise, we want the (i − 1)st element of A[p + 1 : r].
    p = p + 1
    i = i − 1
  g = (r − p + 1)/5  // the number of 5-element groups
  for j = p to p + g − 1  // sort each group
    sort ⟨A[j], A[j + g], A[j + 2g], A[j + 3g], A[j + 4g]⟩ in place
  // All group medians now lie in the middle fifth of A[p : r].
  // Find the pivot x recursively as the median of the group medians.
  x = SELECT(A, p + 2g, p + 3g − 1, ⌈g/2⌉)
  q = PARTITION-AROUND(A, p, r, x) // partition around the pivot
  // The rest is just like the end of RANDOMIZED-SELECT.
  k = q − p + 1
  if i == k
    return A[q]  // the pivot value is the answer
  elseif i < k
    return SELECT(A, p, q − 1, i)
  else return SELECT(A, q + 1, r, i − k)
```

<a id="b5"></a>

The algorithm works with groups of 5 elements. If n is not a multiple of 5, the beginning <strong>while</strong> loop removes n mod 5 elements from consideration. If i ≤ n mod 5, then the ith iteration of the <strong>while</strong> loop identifes and returns the ith smallest element. Each iteration puts the smallest element into A\[p\]. If i = 1, then done. Otherwise, increment p, so that A\[p\] is no longer in play, and decrement i, so that this minimum element doesn’t matter any longer.

<a id="b6"></a>

After the <strong>while</strong> loop, size of the subarray A\[p: r\] is divisible by 5. From there:

<a id="b7"></a>

- Compute g = (r − p + 1)/5 = the number of groups of 5 elements.

<a id="b8"></a>

- Compose the groups of 5 elements by taking every 5th one:

> 校注　每组有 5 个元素。按下文的列分组，组内下标步长应为 g，原页写成了 5。第一组末项应为 A\[p + 4g\]，原页把 p 印成了 3。末组的起始偏移量为 g − 1，按从 1 开始的组号计是第 g 组。

<a id="b9"></a>

- First group is ⟨A\[p\], A\[p + g\], A\[p + 2g\], A\[p + 3g\], A\[3 + 4g\]⟩.

<a id="b10"></a><a id="b11"></a>

- Second group is ⟨A\[p + 1\], A\[p + g + 1\], A\[p + 2g + 1\], A\[p + 3g + 1\], A\[p + 4g + 1\]⟩.

<a id="b12"></a><a id="b13"></a>

- And so on. Last group ((g − 1)st group) is ⟨A\[p + g − 1\], A\[p + 2g − 1\], A\[p + 3g − 1\], A\[p + 4g − 1\], A\[r\]⟩. (r = p + 5g − 1.)

<a id="b14"></a>

![Diagram from Selection in worst-case linear time](../../assets/supfig/c024.svg)

<a id="b15"></a>

> \[Each column is a group of 5 elements. Arrows point from smaller elements to larger elements. The group medians are the middle fifth of the array, shown in the figure with heavy outlines in the middle row.\]

<a id="b16"></a>

- Sort each group of 5 to find its median.

<a id="b17"></a>

- Recursively call `SELECT` on the medians to find the median of the group medians. That value will be the pivot x. In the middle row, all medians to the left of x are ≤ x, and all medians to the right of x are ≥ x. We don’t know the ordering of the medians to the left of x relative to each other, and same for to the right of x.

<a id="b18"></a>

- From there, it’s the same as `RANDOMIZED-SELECT`:

<a id="b19"></a>

- Partition the entire subarray A\[p: r\] around x. The call of `PARTITION-AROUND` returns the index q of where the pivot x ends up. Compute the relative index k of q within the subarray A\[p: r\].

<a id="b20"></a>

- If i = k, done. A\[q\] is the ith smallest element in A\[p: r\].

<a id="b21"></a>

- Otherwise, recurse on either the elements preceding A\[q\] or the elements following A\[q\]. In the latter case, want the (i − k)th smallest element.

<a id="b22"></a>

### Analysis

<a id="b23"></a>

Will show that `SELECT` runs in worst-case time Θ(n).

<a id="b24"></a>

The lower bound of Ω(n) comes from each iteration of the <strong>while</strong> loop and also sorting the g groups of 5 elements. (Note: g ≥ (n − 4)/5.)

<a id="b25"></a>

For the upper bound of O(n):

<a id="b26"></a>

- Define T(n) as the worst-case time for `SELECT` on a subarray of size at most n. T(n) monotonically increases.

<a id="b27"></a>

- The <strong>while</strong> loop executes at most 4 times, each iteration taking O(n) time ⇒ O(n) time for the <strong>while</strong> loop.

<a id="b28"></a>

- Sorting the g groups of 5 takes O(n) time because sorting 5 elements takes constant time (even using insertion sort) and g ≤ n/5.

<a id="b29"></a>

- Time for `PARTITION-AROUND` to partition around the pivot x is Θ(n).

<a id="b30"></a>

- The code contains three recursive calls, of which at most two execute. The first recursive call to find the median of the medians always executes, taking time T(g) ≤ T(n/5). At most one of the two other recursive calls executes.

<a id="b31"></a>

- Claim: Whichever of the latter two calls of `SELECT` executes, it is on a subarray of at most 7n/10 elements.

<a id="b32"></a>

- Proof of claim: \[Refer to the previous figure.\]

<a id="b33"></a>

- There are g ≤ n/5 groups of 5 elements, each group shown as a column, sorted bottom to top. Arrows go from smaller to larger elements.

<a id="b34"></a>

- Groups are ordered left to right, with all groups to the left of the pivot x having a median smaller than x and all groups to the right of x having a median greater than x.

<a id="b35"></a>

- The upper-right region contains elements known to be ≥ x. The lower-left region contains elements known to be ≤ x. Pivot x is in both regions.

<a id="b36"></a>

- The upper-right region contains ⌊g/2⌋ + 1 groups ⇒ as least 3(⌊g/2⌋ + 1) ≥ 3g/2 elements are ≥ x.

<a id="b37"></a>

- The lower-left region contains ⌈g/2⌉ groups ⇒ at least 3 ⌈g/2⌉ elements are ≤ x.

<a id="b38"></a>

- Either way, the recursive call excludes ≥ 3g/2 elements, leaving at most 5g − 3g/2 = 7g/2 ≤ 7n/10 elements.

<a id="b39"></a>

- Get the recurrence T(n) ≤ T(n/5) + T(7n/10) + Θ(n).

<a id="b40"></a>

- Prove that T(n) ≤ cn by substitution for suitably large constant c.

<a id="b41"></a>

- Assuming that n ≥ 5 gives

<a id="b42"></a><a id="b43"></a>

$$
\begin{aligned}T(n)&\le c\left(\frac{n}{5}\right)+c\left(\frac{7n}{10}\right)+\Theta(n)\\&\le\frac{9cn}{10}+\Theta(n)\\&=cn-\frac{cn}{10}+\Theta(n)\\&\le  cn\end{aligned}
$$

<a id="b44"></a>

if cn/10 dominates the constant in the Θ(n) term. Also need to pick c large enough so that T(n) ≤ cn for n ≤ 4 (base case).

<a id="b45"></a>

- Therefore, T(n) = O(n). Conclude that T(n) = Θ(n).

<a id="b46"></a>

Notice that `SELECT` and `RANDOMIZED-SELECT` determine information about the relative order of elements only by comparing elements.

<a id="b47"></a>

- Sorting requires Ω(n lg n) time in the comparison model.

<a id="b48"></a>

- Sorting algorithms that run in linear time need to make assumptions about their input.

<a id="b49"></a>

- Linear-time <em>selection</em> algorithms do not require any assumptions about their input.

<a id="b50"></a>

- Linear-time selection algorithms solve the selection problem without sorting and therefore are not subject to the Ω(n lg n) lower bound.
