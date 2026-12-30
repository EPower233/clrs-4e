# Solution to Problem 19-1

Source pages 272–273 · [中文](../zh/clrs-sup-3-s-19-1.md) · [目录](../目录.md)

[Question](clrs-19-problems.md#b0)

<a id="b0"></a>

<strong><em>a.</em></strong> For the input sequence

<a id="b1"></a>

4, 8, E, 3, E, 9, 2, 6, E, E, E, 1, 7, E, 5,

<a id="b2"></a>

the values in the <em>extracted</em> array would be 4, 3, 2, 6, 8, 1.

<a id="b3"></a>

The following table shows the situation after the ith iteration of the <strong>for</strong> loop when we use `OFFLINE-MINIMUM` on the same input. (For this input, n = 9 and m—the number of extractions—is 6).

<a id="b4"></a>

| i | K<sub>1</sub> | K<sub>2</sub> | K<sub>3</sub> | K<sub>4</sub> | K<sub>5</sub> | K<sub>6</sub> | K<sub>7</sub> | extracted\[1\] | extracted\[2\] | extracted\[3\] | extracted\[4\] | extracted\[5\] | extracted\[6\] |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | {4, 8} | {3} | {9, 2, 6} | {} | {} | {1, 7} | {5} |   |   |   |   |   |   |
| 1 | {4, 8} | {3} | {9, 2, 6} | {} | {} |   | {5, 1, 7} |   |   |   |   |   | 1 |
| 2 | {4, 8} | {3} |   | {9, 2, 6} | {} |   | {5, 1, 7} |   |   | 2 |   |   | 1 |
| 3 | {4, 8} |   |   | {9, 2, 6, 3} | {} |   | {5, 1, 7} |   | 3 | 2 |   |   | 1 |
| 4 |   |   |   | {9, 2, 6, 3, 4, 8} | {} |   | {5, 1, 7} | 4 | 3 | 2 |   |   | 1 |
| 5 |   |   |   | {9, 2, 6, 3, 4, 8} | {} |   | {5, 1, 7} | 4 | 3 | 2 |   |   | 1 |
| 6 |   |   |   |   | {9, 2, 6, 3, 4, 8} |   | {5, 1, 7} | 4 | 3 | 2 | 6 |   | 1 |
| 7 |   |   |   |   | {9, 2, 6, 3, 4, 8} |   | {5, 1, 7} | 4 | 3 | 2 | 6 |   | 1 |
| 8 |   |   |   |   |   |   | {5, 1, 7, 9, 2, 6, 3, 4, 8} | 4 | 3 | 2 | 6 | 8 | 1 |

<a id="b5"></a>

Because j = m + 1 in the iterations for i = 5 and i = 7, no changes occur in these iterations.

<a id="b6"></a>

<strong><em>b.</em></strong> We want to show that the array <em>extracted</em> returned by `OFFLINE-MINIMUM` is correct, meaning that for i = 1, 2, …, m, <em>extracted</em>\[j\] is the key returned by the j th `EXTRACT-MIN` call.

<a id="b7"></a>

We start with n `INSERT` operations and m `EXTRACT-MIN` operations. The smallest of all the elements will be extracted in the first `EXTRACT-MIN` after its insertion. So we find j such that the minimum element is in K<sub>j</sub>, and put the minimum element in <em>extracted</em>\[j\], which corresponds to the `EXTRACT-MIN` after the minimum element insertion.

<a id="b8"></a>

Now we reduce to a similar problem with n − 1 `INSERT` operations and m − 1 `EXTRACT-MIN` operations in the following way: the `INSERT` operations are the same but without the insertion of the smallest that was extracted, and the `EXTRACT-MIN` operations are the same but without the extraction that extracted the smallest element.

<a id="b9"></a>

Conceptually, we unite I<sub>j</sub> and I<sub>j +1</sub>, removing the extraction between them and also removing the insertion of the minimum element from I<sub>j</sub> ∪ I<sub>j +1</sub>. Uniting I<sub>j</sub> and I<sub>j +1</sub> is accomplished by line 6. We need to determine which set is K<sub>l</sub>, rather than just using K<sub>j +1</sub> unconditionally, because K<sub>j +1</sub> may have been destroyed when it was united into a higher-indexed set by a previous execution of line 6.

<a id="b10"></a>

Because we process extractions in increasing order of the minimum value found, the remaining iterations of the <strong>for</strong> loop correspond to solving the reduced problem.

<a id="b11"></a>

There are two other points worth making. First, if the smallest remaining element had been inserted after the last `EXTRACT-MIN` (i.e., j = m + 1), then no changes occur, because this element is not extracted. Second, there may be smaller elements within the K<sub>j</sub> sets than the the one we are currently looking for. These elements do not affect the result, because they correspond to elements that were already extracted, and their effect on the algorithm’s execution is over.

<a id="b12"></a>

<strong><em>c.</em></strong> To implement this algorithm, place each element in a disjoint-set forest. Each root has a pointer to its K<sub>i</sub> set, and each K<sub>i</sub> set has a pointer to the root of the tree representing it. All the valid sets K<sub>i</sub> are in a linked list.

<a id="b13"></a>

Before `OFFLINE-MINIMUM`, there is initialization that builds the initial sets K<sub>i</sub> according to the I<sub>i</sub> sequences.

<a id="b14"></a>

- Line 2 (“determine j such that i ∈ K<sub>j</sub>”) turns into j = `FIND-SET`(i).

<a id="b15"></a>

- Line 5 (“let l be the smallest value greater than j for which set K<sub>l</sub> exists”) turns into K<sub>l</sub> = K<sub>j</sub>.next.

<a id="b16"></a>

- Line 6 (“K<sub>l</sub> = K<sub>j</sub> ∪ K<sub>l</sub>, destroying K<sub>j</sub>”) turns into l = `LINK`(j, l) and remove K<sub>j</sub> from the linked list.

<a id="b17"></a>

To analyze the running time, note that there are n elements and that we have the following disjoint-set operations:

<a id="b18"></a>

- n `MAKE-SET` operations

<a id="b19"></a>

- at most n − 1 `UNION` operations before starting

<a id="b20"></a>

- n `FIND-SET` operations

<a id="b21"></a>

- at most n `LINK` operations

<a id="b22"></a>

Thus the number m of overall operations is O(n). The total running time is

<a id="b23"></a>

$$
O(m \alpha (n)) = O(n \alpha (n)) .
$$
