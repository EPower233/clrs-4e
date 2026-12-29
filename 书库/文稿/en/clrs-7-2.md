# 7.2 Performance of quicksort

Source pages 261–267 · [中文](../zh/clrs-7-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-7-3.md#b0) · [Manual](clrs-sup-2-l-7-3.md#b0)

参校 · 中文第 3 版 · 7.2 快速排序的性能 · 第 111 页

<a id="b0"></a>

The running time of quicksort depends on how balanced each partitioning is, which in turn depends on which elements are used as pivots. If the two sides of a partition are about the same size—the partitioning is balanced—then the algorithm runs asymptotically as fast as merge sort. If the partitioning is unbalanced, however, it can run asymptotically as slowly as insertion sort. To allow you to gain some intuition before diving into a formal analysis, this section informally investigates how quicksort performs under the assumptions of balanced versus unbalanced partitioning.

<a id="b1"></a>

But first, let’s briefly look at the maximum amount of memory that quicksort requires. Although quicksort sorts in place according to the definition on page 158, the amount of memory it uses—aside from the array being sorted—is not constant. Since each recursive call requires a constant amount of space on the runtime stack, outside of the array being sorted, quicksort requires space proportional to the maximum depth of the recursion. As we’ll see now, that could be as bad as Θ(<em>n</em>) in the worst case.

<a id="b2"></a>

### Worst-case partitioning

<a id="b3"></a>

The worst-case behavior for quicksort occurs when the partitioning produces one subproblem with <em>n</em> – 1 elements and one with 0 elements. (See [Section 7.4.1](clrs-7-4.md#b1).) Let us assume that this unbalanced partitioning arises in each recursive call. The partitioning costs Θ(<em>n</em>) time. Since the recursive call on an array of size 0 just returns without doing anything, <em>T</em> (0) = Θ(1), and the recurrence for the running time is

<a id="b4"></a>

$$
\begin{aligned}T (n) &= T (n - 1) + T (0) + \Theta (n)\\&= T (n - 1) + \Theta (n).\end{aligned}
$$

<a id="b5"></a>

By summing the costs incurred at each level of the recursion, we obtain an arithmetic series (equation (A.3) on page 1141), which evaluates to Θ(<em>n</em><sup>2</sup>). Indeed, the substitution method can be used to prove that the recurrence <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em> – 1) + Θ(<em>n</em>) has the solution <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>2</sup>). (See [Exercise 7.2-1](clrs-7-2.md#b26).)

<a id="b6"></a>

Thus, if the partitioning is maximally unbalanced at every recursive level of the algorithm, the running time is Θ(<em>n</em><sup>2</sup>). The worst-case running time of quicksort is therefore no better than that of insertion sort. Moreover, the Θ(<em>n</em><sup>2</sup>) running time occurs when the input array is already completely sorted—a situation in which insertion sort runs in <em>O</em>(<em>n</em>) time.

<a id="b7"></a>

### Best-case partitioning

<a id="b8"></a>

In the most even possible split, PARTITION produces two subproblems, each of size no more than <em>n</em>/2, since one is of size ⌊(<em>n</em> – 1)/2⌋ ≤ <em>n</em>/2 and one of size ⌈(<em>n</em> – 1)/2⌉ – 1 ≤ <em>n</em>/2. In this case, quicksort runs much faster. An upper bound on the running time can then be described by the recurrence

<a id="b9"></a>

$$
T (n) = 2T \left(\frac{n}{2}\right) + \Theta (n).
$$

<a id="b10"></a>

By case 2 of the master theorem ([Theorem 4.1](clrs-4-5.md#b8) on page 102), this recurrence has the solution <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>). Thus, if the partitioning is equally balanced at every level of the recursion, an asymptotically faster algorithm results.

<a id="b11"></a>

### Balanced partitioning

<a id="b12"></a>

As the analyses in [Section 7.4](clrs-7-4.md) will show, the average-case running time of quicksort is much closer to the best case than to the worst case. By appreciating how the balance of the partitioning affects the recurrence describing the running time, we can gain an understanding of why.

<a id="b13"></a>

Suppose, for example, that the partitioning algorithm always produces a 9-to-1 proportional split, which at first blush seems quite unbalanced. We then obtain the recurrence

<a id="b14"></a>

$$
T (n) = T \left(\frac{9n}{10}\right) + T \left(\frac{n}{10}\right) + \Theta (n),
$$

<a id="b15"></a>

on the running time of quicksort. [Figure 7.4](clrs-7-2.md#b16) shows the recursion tree for this recurrence, where for simplicity the Θ(<em>n</em>) driving function has been replaced by <em>n</em>, which won’t affect the asymptotic solution of the recurrence (as [Exercise 4.7-1](clrs-4-7.md#b28) on page 118 justifies). Every level of the tree has cost <em>n</em>, until the recursion bottoms out in a base case at depth log<sub>10</sub> <em>n</em> = Θ(lg <em>n</em>), and then the levels have cost at most <em>n</em>. The recursion terminates at depth log<sub>10/9</sub> <em>n</em> = Θ(lg <em>n</em>). Thus, with a 9-to-1 proportional split at every level of recursion, which intuitively seems highly unbalanced, quicksort runs in <em>O</em>(<em>n</em> lg <em>n</em>) time—asymptotically the same as if the split were right down the middle. Indeed, even a 99-to-1 split yields an <em>O</em>(<em>n</em> lg <em>n</em>) running time. In fact, any split of <em>constant</em> proportionality yields a recursion tree of depth Θ(lg <em>n</em>), where the cost at each level is <em>O</em>(<em>n</em>). The running time is therefore <em>O</em>(<em>n</em> lg <em>n</em>) whenever the split has constant proportionality. The ratio of the split affects only the constant hidden in the <em>O</em>-notation.

<a id="b16"></a>

![Figure 7.4 A recursion tree for QUICKSORT in which PARTITION always produces a 9-to-1](../../assets/credC1/fig-7-4.svg)

<a id="b17"></a>

<strong>[Figure 7.4](clrs-7-2.md#b16)</strong> A recursion tree for QUICKSORT in which PARTITION always produces a 9-to-1 split, yielding a running time of <em>O</em>(<em>n</em> lg <em>n</em>). Nodes show subproblem sizes, with per-level costs on the right.

<a id="b18"></a>

### Intuition for the average case

<a id="b19"></a>

To develop a clear notion of the expected behavior of quicksort, we must assume something about how its inputs are distributed. Because quicksort determines the sorted order using only comparisons between input elements, its behavior depends on the relative ordering of the values in the array elements given as the input, not on the particular values in the array. As in the probabilistic analysis of the hiring problem in [Section 5.2](clrs-5-2.md), assume that all permutations of the input numbers are equally likely and that the elements are distinct.

<a id="b20"></a>

When quicksort runs on a random input array, the partitioning is highly unlikely to happen in the same way at every level, as our informal analysis has assumed. We expect that some of the splits will be reasonably well balanced and that some will be fairly unbalanced. For example, [Exercise 7.2-6](clrs-7-2.md#b31) asks you to show that about 80% of the time PARTITION produces a split that is at least as balanced as 9 to 1, and about 20% of the time it produces a split that is less balanced than 9 to 1.

<a id="b21"></a>

![Figure 7.5 · Comparing quicksort partitions](../../assets/art4/i4545-en.svg)

<a id="b22"></a>

<strong>[Figure 7.5](clrs-7-2.md#b21) (a)</strong> Two levels of a recursion tree for quicksort. The partitioning at the root costs <em>n</em> and produces a “bad” split: two subarrays of sizes 0 and <em>n</em> – 1. The partitioning of the subarray of size <em>n</em> – 1 costs <em>n</em> – 1 and produces a “good” split: subarrays of size (<em>n</em> – 1)/2 – 1 and (<em>n</em> – 1)/2. <strong>(b)</strong> A single level of a recursion tree that is well balanced. In both parts, the partitioning cost for the subproblems shown with blue shading is Θ(<em>n</em>). Yet the subproblems remaining to be solved in (a), shown with tan shading, are no larger than the corresponding subproblems remaining to be solved in (b).

<a id="b23"></a>

In the average case, PARTITION produces a mix of “good” and “bad” splits. In a recursion tree for an average-case execution of PARTITION, the good and bad splits are distributed randomly throughout the tree. Suppose for the sake of intuition that the good and bad splits alternate levels in the tree, and that the good splits are best-case splits and the bad splits are worst-case splits. [Figure 7.5](clrs-7-2.md#b21)(a) shows the splits at two consecutive levels in the recursion tree. At the root of the tree, the cost is <em>n</em> for partitioning, and the subarrays produced have sizes <em>n</em> – 1 and 0: the worst case. At the next level, the subarray of size <em>n</em> – 1 undergoes best-case partitioning into subarrays of size (<em>n</em> – 1)/2 – 1 and (<em>n</em> – 1)/2. Let’s assume that the base-case cost is 1 for the subarray of size 0.

<a id="b24"></a>

The combination of the bad split followed by the good split produces three subarrays of sizes 0, (<em>n</em> – 1)/2 – 1, and (<em>n</em> – 1)/2 at a combined partitioning cost of Θ(<em>n</em>) + Θ(<em>n</em> – 1) = Θ(<em>n</em>). This situation is at most a constant factor worse than that in [Figure 7.5](clrs-7-2.md#b21)(b), namely, where a single level of partitioning produces two subarrays of size (<em>n</em> – 1)/2, at a cost of Θ(<em>n</em>). Yet this latter situation is balanced! Intuitively, the Θ(<em>n</em> – 1) cost of the bad split in [Figure 7.5](clrs-7-2.md#b21)(a) can be absorbed into the Θ(<em>n</em>) cost of the good split, and the resulting split is good. Thus, the running time of quicksort, when levels alternate between good and bad splits, is like the running time for good splits alone: still <em>O</em>(<em>n</em> lg <em>n</em>), but with a slightly larger constant hidden by the <em>O</em>-notation. We’ll analyze the expected running time of a randomized version of quicksort rigorously in [Section 7.4.2](clrs-7-4.md#b13).

<a id="b25"></a>

### Exercises

<a id="b26"></a>

<strong>7.2-1</strong> Use the substitution method to prove that the recurrence <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em> – 1) + Θ(<em>n</em>) has the solution <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>2</sup>), as claimed at the beginning of Section 7.2.

[Solution](clrs-sup-3-s-7-2-1.md#b0) · [Manual](clrs-sup-2-s-7-2-1.md#b0)

<a id="b27"></a>

<strong>7.2-2</strong> What is the running time of QUICKSORT when all elements of array <em>A</em> have the same value?

[Solution](clrs-sup-3-s-7-2-2.md#b0) · [Manual](clrs-sup-2-s-7-2-2.md#b0)

<a id="b28"></a>

<strong>7.2-3</strong> Show that the running time of QUICKSORT is Θ(<em>n</em><sup>2</sup>) when the array <em>A</em> contains distinct elements and is sorted in decreasing order.

[Solution](clrs-sup-3-s-7-2-3.md#b0) · [Manual](clrs-sup-2-s-7-2-3.md#b0)

<a id="b29"></a>

<strong>7.2-4</strong> Banks often record transactions on an account in order of the times of the transactions, but many people like to receive their bank statements with checks listed in order by check number. People usually write checks in order by check number, and merchants usually cash them with reasonable dispatch. The problem of converting time-of-transaction ordering to check-number ordering is therefore the problem of sorting almost-sorted input. Explain persuasively why the procedure INSERTION-SORT might tend to beat the procedure QUICKSORT on this problem.

[Solution](clrs-sup-3-s-7-2-4.md#b0) · [Manual](clrs-sup-2-s-7-2-4.md#b0)

<a id="b30"></a>

<strong>7.2-5</strong> Suppose that the splits at every level of quicksort are in the constant proportion <em>α</em> to <em>β</em>, where <em>α</em> + <em>β</em> = 1 and 0 &lt; <em>α</em> ≤ <em>β</em> &lt; 1. Show that the minimum depth of a leaf in the recursion tree is approximately log<sub>1/<em>α</em></sub> <em>n</em> and that the maximum depth is approximately log<sub>1/<em>β</em></sub> <em>n</em>. (Don’t worry about integer round-off.)

[Solution](clrs-sup-3-s-7-2-5.md#b0) · [Manual](clrs-sup-2-s-7-2-5.md#b0)

<a id="b31"></a>

<strong>7.2-6</strong> Consider an array with distinct elements and for which all permutations of the elements are equally likely. Argue that for any constant 0 &lt; <em>α</em> ≤ 1/2, the probability is approximately 1 – 2<em>α</em> that PARTITION produces a split at least as balanced as 1 – <em>α</em> to <em>α</em>.

[Solution](clrs-sup-3-s-7-2-6.md#b0) · [Manual](clrs-sup-2-s-7-2-6.md#b0)
