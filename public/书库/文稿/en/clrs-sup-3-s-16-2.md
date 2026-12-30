# Solution to Problem 16-2

Source pages 246–248 · [中文](../zh/clrs-sup-3-s-16-2.md) · [目录](../目录.md)

[Question](clrs-16-problems.md#b7)

<a id="b0"></a>

<strong><em>a.</em></strong> The `SEARCH` operation can be performed by searching each of the individually sorted arrays. Since all the individual arrays are sorted, searching one of them using a binary search algorithm takes O(lg m) time, where m is the size of the array. In an unsuccessful search, the time is Θ(lg m). In the worst case, we may assume that all the arrays A<sub>0</sub>, A<sub>1</sub>, …, A<sub>k −1</sub> are full, k = ⌈lg(n + 1)⌉, and we perform an unsuccessful search. The total time taken is

<a id="b1"></a>

$$
\begin{aligned}T(n)&=\Theta(\lg 2^{k-1}+\lg 2^{k-2}+\cdots+\lg 2^1+\lg 2^0)\\ &=\Theta((k-1)+(k-2)+\cdots+1+0)\\ &=\Theta\left(\frac{k(k-1)}{2}\right)\\ &=\Theta\left(\frac{\lceil\lg(n+1)\rceil\,(\lceil\lg(n+1)\rceil-1)}{2}\right)\\ &=\Theta\left(\lg^2 n\right).\end{aligned}
$$

<a id="b2"></a>

Thus, the worst-case running time is Θ(lg<sup>2</sup> n).

<a id="b3"></a>

<strong><em>b.</em></strong> Create a new sorted array of size 1 containing the new element to be inserted. If array A<sub>0</sub> (which has size 1) is empty, then replace A<sub>0</sub> with the new sorted array. Otherwise, merge sort the two arrays into another sorted array of size 2. If A<sub>1</sub> is empty, then replace A<sub>1</sub> with the new array; otherwise merge sort the arrays as before and continue. Since array A<sub>i</sub> has size 2<sup>i</sup>, merge sorting two arrays of size 2<sup>i</sup> each produces one of size 2<sup>i +1</sup>, which is the size of A<sub>i +1</sub>. Thus, this method will result in another list of arrays with the same structure as before.

<a id="b4"></a>

Let us analyze its worst-case running time. Assume that merge sort takes time 2m to merge two sorted lists of size m each. If all the arrays A<sub>0</sub>, A<sub>1</sub>, …, A<sub>k −2</sub> are full, then the running time to fill array A<sub>k −1</sub> would be

<a id="b5"></a>

$$
\begin{aligned}T(n)&=2\left(2^0+2^1+\cdots+2^{k-2}\right)\\&=2(2^{k-1}-1)\\&=2^k-2\\&=\Theta(n).\end{aligned}
$$

<a id="b6"></a>

Therefore, the worst-case time to insert an element into this data structure is Θ(n).

<a id="b7"></a>

Let us now analyze the amortized running time. Using the aggregate method, we compute the total cost of a sequence of n inserts, starting with the empty data structure. Let r be the position of the rightmost 0 in the binary representation ⟨n<sub>k −1</sub>, n<sub>k −2</sub>, …, n<sub>0</sub>⟩ of n, so that n<sub>j</sub> = 1 for j = 0, 1, …, r − 1. The cost of an insertion when n items have already been inserted is

<a id="b8"></a>

$$
\sum^{r-1}_{j=0}2\cdot2^{j}=O(2^{r}).
$$

<a id="b9"></a>

Furthermore, r = 0 half the time, r = 1 a quarter of the time, and so on. There are at most ⌈n/2<sup>r</sup>⌉ insertions for each value of r. The total cost of the n operations is therefore bounded by

<a id="b10"></a>

$$
O\left(\sum_{r=0}^{\lceil\lg(n+1)\rceil}\left(\left\lceil\frac{n}{2^r}\right\rceil\right)2^r\right)=O(n\lg n).
$$

<a id="b11"></a>

The amortized cost per `INSERT` operation, therefore is O(lg n).

<a id="b12"></a>

We can also use the accounting method to analyze the running time. We can charge $k to insert an element. $1 pays for the insertion, and we put $(k − 1) on the inserted item to pay for it being involved in merges later on. Each time it is merged, it moves to a higher-indexed array, i.e., from A<sub>i</sub> to A<sub>i +1</sub>. It can move to a higher-indexed array at most k − 1 times, and so the $(k − 1) on the item suffices to pay for all the times it will ever be involved in merges. Since k = Θ(lg n), we have an amortized cost of Θ(lg n) per insertion.

<a id="b13"></a>

<strong><em>c.</em></strong> Implement `DELETE`(x) as follows:

<a id="b14"></a>

1\. Find the smallest j for which the array A<sub>j</sub> with 2<sup>j</sup> elements is full. Let y be the last element of A<sub>j</sub>.

<a id="b15"></a>

2\. Let x be in the array A<sub>i</sub>. If necessary, find which array this is by using the search procedure.

<a id="b16"></a>

3\. Remove x from A<sub>i</sub> and put y into A<sub>i</sub>. Then move y to its correct place in A<sub>i</sub>.

<a id="b17"></a>

4\. Divide A<sub>j</sub> (which now has 2<sup>j</sup> − 1 elements left): The first element goes into array A<sub>0</sub>, the next 2 elements go into array A<sub>1</sub>, the next 4 elements go into array A<sub>2</sub>, and so on. Mark array A<sub>j</sub> as empty. The new arrays are created already sorted.

<a id="b18"></a>

The cost of `DELETE` is Θ(n) in the worst case, occurring when i = k − 1 and j = k − 2: Θ(lg n) to find A<sub>j</sub>, Θ(lg<sup>2</sup> n) to find A<sub>i</sub>, Θ(2<sup>i</sup>) = Θ(n) to put y in its correct place in array A<sub>i</sub>, and Θ(2<sup>j</sup>) = Θ(n) to divide array A<sub>j</sub>. The following sequence of n operations, where n/3 is a power of 2, yields an amortized cost that is no better: perform n/3 `INSERT` operations, followed by n/3 pairs of `DELETE` and `INSERT`. It costs O(n lg n) to do the first n/3 `INSERT` operations. This creates a single full array. Each subsequent `DELETE/INSERT` pair costs Θ(n) for the `DELETE` to divide the full array and another Θ(n) for the `INSERT` to recombine it. The total is then Θ(n<sup>2</sup>), or Θ(n) per operation.
