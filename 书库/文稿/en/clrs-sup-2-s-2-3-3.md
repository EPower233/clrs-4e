# Solution to Exercise 2.3-3

Source pages 35–36 · [中文](../zh/clrs-sup-2-s-2-3-3.md) · [目录](../目录.md)

[Question](clrs-2-3.md#b55)

<a id="b0"></a>

> <strong>Loop invariant:</strong> At the start of each iteration of the <strong>while</strong> loop of lines 12–18, the subarray A\[p: k − 1\] contains the i + j smallest elements of L\[0: n<sub>L</sub> − 1\] and R\[0: n<sub>R</sub> − 1\], in sorted order. Moreover, L\[i\] and R\[j\] are the smallest elements of their arrays that have not been copied back into A.

<a id="b1"></a>

We must show that this loop invariant holds prior to the first iteration of the <strong>while</strong> loop of lines 12–18, that each iteration of the loop maintains the invariant, that the loop terminates, and that the invariant provides a useful property to show correctness when the loop terminates. In fact, we will consider as well the <strong>while</strong> loops of lines 20–23 and lines 24–27 to show that the `MERGE` procedure works correctly.

<a id="b2"></a>

<strong>Initialization:</strong> Prior to the first iteration of the loop, we have k = p so that the subarray A\[p: k − 1\] is empty. Since i = j = 0, this empty subarray contains the i + j = 0 smallest elements of L and R, and both L\[i\] and R\[j\] are the smallest elements of their arrays that have not been copied back into A.

<a id="b3"></a>

<strong>Maintenance:</strong> To see that each iteration maintains the loop invariant, let us first suppose that L\[i\] ≤ R\[j\]. Then L\[i\] is the smallest element not yet copied back into A. Because A\[p: k − 1\] contains the i + j smallest elements, after line 14 copies L\[i\] into A\[k\], the subarray A\[p: k\] will contain the i + j + 1 smallest elements. Incrementing i in line 15 and k in line 18 reestablishes the loop invariant for the next iteration. If it was instead the case that L\[i\] &gt; R\[j\], then lines 16–18 perform the appropriate action to maintain the loop invariant.

<a id="b4"></a>

<strong>Termination:</strong> Each iteration of the loop increments either i or j. Eventually, either i ≥ n<sub>L</sub>, so that all elements in L have been copied back into A, or j ≥ n<sub>R</sub>, so that all elements in R have been copied back into A. By the loop invariant, when the loop terminates, the subarray A\[p: k − 1\] contains the i + j smallest elements of L\[0: n<sub>L</sub> −1\] and R\[0: n<sub>R</sub> −1\], in sorted order. The subarray A\[p: r\] consists of r − p + 1 positions, the last r − p + 1 −(i + j) which have yet to be copied back into.

<a id="b5"></a>

Suppose that the loop terminated because i ≥ n<sub>L</sub>. Then the <strong>while</strong> loop of lines 20–23 iterates 0 times, and the <strong>while</strong> loop of lines 24–27 copies the remaining n<sub>R</sub> − j elements of R into the rightmost n<sub>R</sub> − j positions of A\[p: r\]. These elements of R must be the n<sub>R</sub> − j greatest values in L and R. Thus, we just need to show that the correct number of elements in R are copied back into A\[p: r\], that is, r − p + 1 −(i + j) = n<sub>R</sub> − j. We use two facts to do so. First, because the number of positions in A\[p: r\] equals the combined sizes of the L and R arrays, we have r − p + 1 = n<sub>L</sub> + n<sub>R</sub>, or n<sub>L</sub> = r − p + 1 − n<sub>R</sub>. Second, because i ≥ n<sub>L</sub> and the <strong>while</strong> loop of lines 12–18 increases i by at most 1 in each iteration, we must have that i = n<sub>L</sub> when this loop terminated. Thus, we have

<a id="b6"></a>

$$
\begin{aligned}r-p+1-(i+j)&=r-p+1-n_{L}-j\\&=r-p+1-(r-p+1-n_{R})-j\\&=n_{R}-j.\end{aligned}
$$

<a id="b7"></a>

If instead the loop terminated because j ≥ n<sub>R</sub>, then you can show that the remaining n<sub>L</sub> − i elements of L are the greatest values in L and R, and that the <strong>while</strong> loop of lines 20–23 copies them into the last r − p + 1 −(i + j) positions of A\[p: r\]. In either case, we have shown that the `MERGE` procedure merges the two sorted subarrays A\[p: q\] and A\[q + 1: r\] correctly.
