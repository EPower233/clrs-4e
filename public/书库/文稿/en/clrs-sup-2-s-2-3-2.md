# Solution to Exercise 2.3-2

Source pages 34–35 · [中文](../zh/clrs-sup-2-s-2-3-2.md) · [目录](../目录.md)

[Question](clrs-2-3.md#b54)

<a id="b0"></a>

In order for p ≠ r to suffice, we need to show that a call of `MERGE-SORT`(A, 1, n) with n ≥ 1 will never result in a recursive call that leads to p &gt; r. In this initial call, p ≤ r. We’ll look at any call with p ≤ r and show that it cannot lead to a recursive call with p &gt; r.

<a id="b1"></a>

If p = r, then in the call `MERGE-SORT`(A, p, r), the test p ≠ r evaluates to `FALSE`, and the code makes no recursive calls.

<a id="b2"></a>

If p &lt; r, then we will show that p ≤ q in the first recursive call in line 4 and q + 1 ≤ r in the second recursive call in line 5. Because p &lt; r, we have p = 2p/2 = ⌊(p + p)/2⌋ ≤ ⌊(p + r)/2⌋ = q, so that p ≤ q in line 4. Because r &gt; ⌊(r + p)/2⌋ and both r and ⌊(r + p)/2⌋ are integers, r ≥ ⌊(r + p)/2⌋ + 1 = q + 1. Therefore, we have q + 1 ≤ r in line 5.

<a id="b3"></a>

Since an initial call of `MERGE-SORT`(A, 1, n) with n ≥ 1 will always result in calls to `MERGE-SORT` with p ≤ r, changing the condition on line 1 to say p ≠ r will suffice.
