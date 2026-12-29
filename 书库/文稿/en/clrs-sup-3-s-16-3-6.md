# Solution to Exercise 16.3-6

Source pages 243–244 · [中文](../zh/clrs-sup-3-s-16-3-6.md) · [目录](../目录.md)

[Question](clrs-16-3.md#b41)

<a id="b0"></a>

The data structure is as simple as it gets: an unsorted array. The `INSERT` operation takes O(1) actual worst-case time. Outputting the elements of multiset S consists of just printing the elements in the array, taking O(|S|) time. To perform `DELETE-LARGER-HALF`, first use the linear-time median-finding algorithm to find the median. Then use the `PARTITION` procedure to partition the array around the median, and just delete the larger side.

<a id="b1"></a>

We can use the accounting method or the potential method for the amortized analysis. In the accounting method, charge $3 per insertion. One dollar pays for the insertion, and the other $2 sits on the inserted element. During a `DELETE-LARGER-HALF` operation, spend $1 per element for finding the median and partitioning. Each element that is deleted gives its remaining dollar to one of the elements that is not deleted, so that each element still has $2 of credit after the `DELETE-LARGER-HALF` operation.

<a id="b2"></a>

With the potential method, let n<sub>i</sub> be the number of elements after the ith `INSERT` or `DELETE-LARGER-HALF` operation, and let the constant k be the time spent per element during `DELETE-LARGER-HALF`. Assume that the time to insert one element is at most k. Define the potential function after the ith `INSERT` or `DELETE-LARGER-HALF` operation to be Φ<sub>i</sub> = 2kn<sub>i</sub>. For `INSERT`, we have c<sub>i</sub> ≤ k and n<sub>i</sub> = n<sub>i −1</sub> + 1, so that

<a id="b3"></a>

$$
\begin{aligned}\hat{c}_{i}&=c_{i}+\Phi_{i}-\Phi_{i-1}\\&=k+2kn_{i}-2k(n_{i}-1)\\&=3k.\end{aligned}
$$

<a id="b4"></a>

For the `DELETE-LARGER-HALF` operation, we have c<sub>i</sub> = kn<sub>i −1</sub> and n<sub>i</sub> = n<sub>i −1</sub>/2, so that

<a id="b5"></a><a id="b6"></a>

$$
\begin{aligned}\hat{c}_{i}&=c_{i}+\Phi_{i}-\Phi_{i-1}\\&=kn_{i-1}+2k\left(\frac{n_{i-1}}{2}\right)-2kn_{i-1}\\&= 0.\end{aligned}
$$

<a id="b7"></a>

Since the amortized costs of the operations are each O(1), any sequence of m `INSERT` and `DELETE-LARGER-HALF` operations runs in O(m) time.
