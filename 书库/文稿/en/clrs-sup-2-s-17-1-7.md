# Solution to Exercise 17.1-7

Source page 454 · [中文](../zh/clrs-sup-2-s-17-1-7.md) · [目录](../目录.md)

[Question](clrs-17-1.md#b44)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Let A\[1: n\] be the array of n distinct numbers.

<a id="b2"></a>

One way to count the inversions is to add up, for each element, the number of larger elements that precede it in the array:

<a id="b3"></a>

$$
\text{\# of inversions}=\sum_{j=1}^n|\mathit{Inv}(j)|,
$$

<a id="b4"></a>

where <em>Inv</em>(j) = {i: i &lt; j and A\[i\] &gt; A\[j\]}.

<a id="b5"></a>

Note that |<em>Inv</em>(j)| is related to A\[j\]’s rank in the subarray A\[1: j\] because the elements in <em>Inv</em>(j) are the reason that A\[j\] is not positioned according to its rank. Let r(j) be the rank of A\[j\] in A\[1: j\]. Then j = r(j) + |<em>Inv</em>(j)|, so that we can compute

<a id="b6"></a>

|<em>Inv</em>(j)| = j − r(j)

<a id="b7"></a>

by inserting A\[1\], …, A\[n\] into an order-statistic tree and using `OS-RANK` to find the rank of each A\[j\] in the tree immediately after it is inserted into the tree. (This `OS-RANK` value is r(j).)

<a id="b8"></a>

Insertion and `OS-RANK` each take O(lg n) time, and so the total time for n elements is O(n lg n).
