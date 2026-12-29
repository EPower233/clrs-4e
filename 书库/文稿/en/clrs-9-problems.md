# Problems

Source pages 332–336 · [中文](../zh/clrs-9-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>9-1 Largest i numbers in sorted order</em></strong>

[Solution](clrs-sup-3-s-9-1.md#b0) · [Manual](clrs-sup-2-s-9-1.md#b0)

<a id="b1"></a>

You are given a set of <em>n</em> numbers, and you wish to find the <em>i</em> largest in sorted order using a comparison-based algorithm. Describe the algorithm that implements each of the following methods with the best asymptotic worst-case running time, and analyze the running times of the algorithms in terms of <em>n</em> and <em>i</em>.

<a id="b2"></a>

<strong><em>a.</em></strong> Sort the numbers, and list the <em>i</em> largest.

<a id="b3"></a>

<strong><em>b.</em></strong> Build a max-priority queue from the numbers, and call EXTRACT-MAX <em>i</em> times.

<a id="b4"></a>

<strong><em>c.</em></strong> Use an order-statistic algorithm to find the <em>i</em>th largest number, partition around that number, and sort the <em>i</em> largest numbers.

<a id="b5"></a>

<strong><em>9-2 Variant of randomized selection</em></strong>

[Solution](clrs-sup-3-s-9-2.md#b0) · [Manual](clrs-sup-2-s-9-2.md#b0)

<a id="b6"></a>

Professor Mendel has proposed simplifying RANDOMIZED-SELECT by eliminating the check for whether <em>i</em> and <em>k</em> are equal. The simplified procedure is SIMPLER-RANDOMIZED-SELECT.

<a id="b7"></a>

```
SIMPLER-RANDOMIZED-SELECT(A, p, r, i)
1  if p == r
2      return A[p]   // 1 ≤ i ≤ r – p + 1 means that i = 1
3  q = RANDOMIZED-PARTITION(A, p, r)
4  k = q – p + 1
5  if i ≤ k
6      return SIMPLER-RANDOMIZED-SELECT(A, p, q, i)
7  else return SIMPLER-RANDOMIZED-SELECT(A, q + 1, r, i – k)
```

<a id="b8"></a>

<strong><em>a.</em></strong> Argue that in the worst case, SIMPLER-RANDOMIZED-SELECT never terminates.

<a id="b9"></a>

<strong><em>b.</em></strong> Prove that the expected running time of SIMPLER-RANDOMIZED-SELECT is still <em>O</em>(<em>n</em>).

<a id="b10"></a>

<strong><em>9-3 Weighted median</em></strong>

[Solution](clrs-sup-3-s-9-3.md#b0) · [Manual](clrs-sup-2-s-9-3.md#b0)

<a id="b11"></a>

Consider <em>n</em> elements <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub> with positive weights <em>w</em><sub>1</sub>, <em>w</em><sub>2</sub>, … , <em>w</em><sub><em>n</em></sub> such that ∑<sub>i=1</sub><sup>n</sup> w<sub>i</sub> = 1. The <strong><em>weighted (lower) median</em></strong> is an element <em>x</em><sub><em>k</em></sub> satisfying

<a id="b12"></a>

$$
\sum_{x_i<x_k}w_i<\frac12
$$

<a id="b13"></a>

and

<a id="b14"></a>

$$
\sum_{x_i>x_k}w_i\le\frac12\,.
$$

<a id="b15"></a>

For example, consider the following elements <em>x</em><sub><em>i</em></sub> and weights <em>w</em><sub><em>i</em></sub>:

<a id="b16"></a>

| <em>i</em> | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| <em>x</em><sub><em>i</em></sub> | 3 | 8 | 2 | 5 | 4 | 1 | 6 |
| <em>w</em><sub><em>i</em></sub> | 0.12 | 0.35 | 0.025 | 0.08 | 0.15 | 0.075 | 0.2 |

<a id="b17"></a>

For these elements, the median is <em>x</em><sub>5</sub> = 4, but the weighted median is <em>x</em><sub>7</sub> = 6. To see why the weighted median is <em>x</em><sub>7</sub>, observe that the elements less than <em>x</em><sub>7</sub> are <em>x</em><sub>1</sub>, <em>x</em><sub>3</sub>, <em>x</em><sub>4</sub>, <em>x</em><sub>5</sub>, and <em>x</em><sub>6</sub>, and the sum <em>w</em><sub>1</sub> + <em>w</em><sub>3</sub> + <em>w</em><sub>4</sub> + <em>w</em><sub>5</sub> + <em>w</em><sub>6</sub> = 0.45, which is less than 1/2. Furthermore, only element <em>x</em><sub>2</sub> is greater than <em>x</em><sub>7</sub>, and <em>w</em><sub>2</sub> = 0.35, which is no greater than 1/2.

<a id="b18"></a>

<strong><em>a.</em></strong> Argue that the median of <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub> is the weighted median of the <em>x</em><sub><em>i</em></sub> with weights <em>w</em><sub><em>i</em></sub> = 1/<em>n</em> for <em>i</em> = 1, 2, … , <em>n</em>.

<a id="b19"></a>

<strong><em>b.</em></strong> Show how to compute the weighted median of <em>n</em> elements in <em>O</em>(<em>n</em> lg <em>n</em>) worst-case time using sorting.

<a id="b20"></a>

<strong><em>c.</em></strong> Show how to compute the weighted median in Θ(<em>n</em>) worst-case time using a linear-time median algorithm such as SELECT from [Section 9.3](clrs-9-3.md).

<a id="b21"></a>

The <strong><em>post-office location problem</em></strong> is defined as follows. The input is <em>n</em> points <em>p</em><sub>1</sub>, <em>p</em><sub>2</sub>, … , <em>p</em><sub><em>n</em></sub> with associated weights <em>w</em><sub>1</sub>, <em>w</em><sub>2</sub>, … , <em>w</em><sub><em>n</em></sub>. A solution is a point <em>p</em> (not necessarily one of the input points) that minimizes the sum ∑<sub>i=1</sub><sup>n</sup> w<sub>i</sub> d(p, p<sub>i</sub>), where <em>d</em>(<em>a</em>, <em>b</em>) is the distance between points <em>a</em> and <em>b</em>.

<a id="b22"></a>

<strong><em>d.</em></strong> Argue that the weighted median is a best solution for the one-dimensional post-office location problem, in which points are simply real numbers and the distance between points <em>a</em> and <em>b</em> is <em>d</em>(<em>a</em>, <em>b</em>) = |<em>a</em> – <em>b</em>|.

<a id="b23"></a>

<strong><em>e.</em></strong> Find the best solution for the two-dimensional post-office location problem, in which the points are (<em>x</em>, <em>y</em>) coordinate pairs and the distance between points <em>a</em> = (<em>x</em><sub>1</sub>, <em>y</em><sub>1</sub>) and <em>b</em> = (<em>x</em><sub>2</sub>, <em>y</em><sub>2</sub>) is the <strong><em>Manhattan distance</em></strong> given by <em>d</em>(<em>a</em>, <em>b</em>) = |<em>x</em><sub>1</sub> – <em>x</em><sub>2</sub>| + |<em>y</em><sub>1</sub> – <em>y</em><sub>2</sub>|.

<a id="b24"></a>

<strong><em>9-4 Small order statistics</em></strong>

[Solution](clrs-sup-3-s-9-4.md#b0) · [Manual](clrs-sup-2-s-9-4.md#b0)

<a id="b25"></a>

Let’s denote by <em>S</em>(<em>n</em>) the worst-case number of comparisons used by SELECT to select the <em>i</em>th order statistic from <em>n</em> numbers. Although <em>S</em>(<em>n</em>) = Θ(<em>n</em>), the constant hidden by the Θ-notation is rather large. When <em>i</em> is small relative to <em>n</em>, there is an algorithm that uses SELECT as a subroutine but makes fewer comparisons in the worst case.

<a id="b26"></a>

<strong><em>a.</em></strong> Describe an algorithm that uses <em>U</em><sub><em>i</em></sub>(<em>n</em>) comparisons to find the <em>i</em>th smallest of <em>n</em> elements, where

<a id="b27"></a>

$$
U_i(n)=\begin{cases}S(n)&\text{if }i\ge \frac{n}{2}\,,\\\left\lfloor \frac{n}{2}\right\rfloor+U_i\left(\left\lceil \frac{n}{2}\right\rceil\right)+S(2i)&\text{otherwise}\,.\end{cases}
$$

<a id="b28"></a>

(<em>Hint:</em> Begin with ⌊<em>n</em>/2⌋ disjoint pairwise comparisons, and recurse on the set containing the smaller element from each pair.)

<a id="b29"></a>

<strong><em>b.</em></strong> Show that, if <em>i</em> &lt; <em>n</em>/2, then <em>U</em><sub><em>i</em></sub>(<em>n</em>) = <em>n</em> + <em>O</em>(<em>S</em>(2<em>i</em>) lg(<em>n</em>/<em>i</em>)).

<a id="b30"></a>

<strong><em>c.</em></strong> Show that if <em>i</em> is a constant less than <em>n</em>/2, then <em>U</em><sub><em>i</em></sub>(<em>n</em>) = <em>n</em> + <em>O</em>(lg <em>n</em>).

<a id="b31"></a>

<strong><em>d.</em></strong> Show that if <em>i</em> = <em>n</em>/<em>k</em> for <em>k</em> ≥ 2, then <em>U</em><sub><em>i</em></sub>(<em>n</em>) = <em>n</em> + <em>O</em>(<em>S</em>(2<em>n</em>/<em>k</em>) lg <em>k</em>).

<a id="b32"></a>

<strong><em>9-5 Alternative analysis of randomized selection</em></strong>

[Solution](clrs-sup-3-s-9-5.md#b0) · [Manual](clrs-sup-2-s-9-5.md#b0)

<a id="b33"></a>

In this problem, you will use indicator random variables to analyze the procedure RANDOMIZED-SELECT in a manner akin to our analysis of RANDOMIZED-QUICKSORT in [Section 7.4.2](clrs-7-4.md#b13).

<a id="b34"></a>

As in the quicksort analysis, we assume that all elements are distinct, and we rename the elements of the input array <em>A</em> as <em>z</em><sub>1</sub>, <em>z</em><sub>2</sub>, … , <em>z</em><sub><em>n</em></sub>, where <em>z</em><sub><em>i</em></sub> is the <em>i</em>th smallest element. Thus the call RANDOMIZED-SELECT(<em>A</em>, 1, <em>n</em>, <em>i</em>) returns <em>z</em><sub><em>i</em></sub>.

<a id="b35"></a>

For 1 ≤ <em>j</em> &lt; <em>k</em> ≤ <em>n</em>, let

<a id="b36"></a>

<em>X</em><sub><em>ijk</em></sub> = I {<em>z</em><sub><em>j</em></sub> is compared with <em>z</em><sub><em>k</em></sub> sometime during the execution of the algorithm to find <em>z</em><sub><em>i</em></sub>}.

<a id="b37"></a>

<strong><em>a.</em></strong> Give an exact expression for E \[<em>X</em><sub><em>ijk</em></sub>\]. (<em>Hint:</em> Your expression may have different values, depending on the values of <em>i</em>, <em>j</em>, and <em>k</em>.)

<a id="b38"></a>

<strong><em>b.</em></strong> Let <em>X</em><sub><em>i</em></sub> denote the total number of comparisons between elements of array <em>A</em> when finding <em>z</em><sub><em>i</em></sub>. Show that

<a id="b39"></a>

$$
\mathrm E[X_i]\le2\left(\sum_{j=1}^i\sum_{k=i}^n\frac1{k-j+1}+\sum_{k=i+1}^n\frac{k-i-1}{k-i+1}+\sum_{j=1}^{i-2}\frac{i-j-1}{i-j+1}\right)\,.
$$

<a id="b40"></a>

<strong><em>c.</em></strong> Show that E \[<em>X</em><sub><em>i</em></sub>\] ≤ 4<em>n</em>.

<a id="b41"></a>

<strong><em>d.</em></strong> Conclude that, assuming all elements of array <em>A</em> are distinct, RANDOMIZED-SELECT runs in <em>O</em>(<em>n</em>) expected time.

<a id="b42"></a>

<strong><em>9-6 Select with groups of 3</em></strong>

<a id="b43"></a>

[Exercise 9.3-1](clrs-9-3.md#b34) asks you to show that the SELECT algorithm still runs in linear time if the elements are divided into groups of 7. This problem asks about dividing into groups of 3.

<a id="b44"></a>

<strong><em>a.</em></strong> Show that SELECT runs in linear time if you divide the elements into groups whose size is any odd constant greater than 3.

<a id="b45"></a>

<strong><em>b.</em></strong> Show that SELECT runs in <em>O</em>(<em>n</em> lg <em>n</em>) time if you divide the elements into groups of size 3.

<a id="b46"></a>

Because the bound in part (b) is just an upper bound, we do not know whether the groups-of-3 strategy actually runs in <em>O</em>(<em>n</em>) time. But by repeating the groups-of-3 idea on the middle group of medians, we can pick a pivot that guarantees <em>O</em>(<em>n</em>) time. The [SELECT3](clrs-9-notes.md#b1) algorithm determines the <em>i</em>th smallest of an input array of <em>n</em> &gt; 1 distinct elements.

<a id="b47"></a>

<strong><em>c.</em></strong> Describe in English how the SELECT3 algorithm works. Include in your description one or more suitable diagrams.

<a id="b48"></a>

<strong><em>d.</em></strong> Show that SELECT3 runs in <em>O</em>(<em>n</em>) time in the worst case.
