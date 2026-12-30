# Solution to Problem 12-3

Source pages 161–163 · [中文](../zh/clrs-sup-3-s-12-3.md) · [目录](../目录.md)

[Question](clrs-12-problems.md#b15)

<a id="b0"></a>

<strong><em>a.</em></strong> The total path length P(T) is defined as $\sum_{x\in T}d(x,T)$. Dividing both quantities by n gives the desired equation.

<a id="b1"></a>

<strong><em>b.</em></strong> For any node x in T<sub>L</sub>, we have d(x, T<sub>L</sub>) = d(x, T) − 1, since the distance to the root of T<sub>L</sub> is one less than the distance to the root of T. Similarly, for any node x in T<sub>R</sub>, we have d(x, T<sub>R</sub>) = d(x, T) − 1. Thus, if T has n nodes, we have

<a id="b2"></a>

$$
P(T) = P(T_{L}) + P(T_{R}) + n - 1,\allowbreak
$$

<a id="b3"></a>

since each of the n nodes of T (except the root) is in either T<sub>L</sub> or T<sub>R</sub>.

<a id="b4"></a>

<strong><em>c.</em></strong> If T is a randomly built binary search tree, then the root is equally likely to be any of the n elements in the tree, since the root is the first element inserted. It follows that the number of nodes in subtree T<sub>L</sub> is equally likely to be any integer in the set {0, 1, …, n − 1}. The definition of P(n) as the average total path length of a randomly built binary search tree, along with part (b), gives us the recurrence

<a id="b5"></a>

$$
P(n)=\frac1n\sum_{i=0}^{n-1}(P(i)+P(n-i-1)+n-1).
$$

<a id="b6"></a>

<strong><em>d.</em></strong> Since P(0) = 0, and since for k = 1, 2, …, n − 1, each term P(k) in the summation appears once as P(i) and once as P(n − i − 1), we can rewrite the equation from part (c) as

<a id="b7"></a>

$$
P(n)=\frac2n\sum_{k=1}^{n-1}P(k)+\Theta(n).
$$

<a id="b8"></a>

<strong><em>e.</em></strong> Observe that if, in the recurrence (7.3) in part (c) of [Problem 7-3](clrs-7-problems.md#b21), we replace E \[T(⋅)\] by P(⋅) and we replace q by k, we get the same recurrence as in part (d) of [Problem 12-3](clrs-12-problems.md#b15). We can use the same technique as was used in [Problem 7-3](clrs-7-problems.md#b21) to solve it.

<a id="b9"></a>

We start by solving part (d) of [Problem 7-3](clrs-7-problems.md#b21): showing that

<a id="b10"></a>

$$
\sum_{k=2}^{n-1}k\lg k\le\frac12 n^2\lg n-\frac18 n^2.
$$

<a id="b11"></a>

Following the hint in [Problem 7-3](clrs-7-problems.md#b21)(d), we split the summation into two parts:

<a id="b12"></a>

$$
\sum^{n-1}_{k=1}k\lg k=\sum^{\left\lceil \frac{n}{2}\right\rceil-1}_{k=1}k\lg k+\sum^{n-1}_{k=\left\lceil \frac{n}{2}\right\rceil}k\lg k.
$$

<a id="b13"></a>

The lg k in the first summation on the right is less than lg(n/2) = lg n − 1, and the lg k in the second summation is less than lg n. Thus,

<a id="b14"></a>

$$
\begin{aligned}\sum_{k=2}^{n-1}k\lg k&<(\lg n-1)\sum_{k=1}^{\left\lceil \frac{n}{2}\right\rceil-1}k+\lg n\sum_{k=\left\lceil \frac{n}{2}\right\rceil}^{n-1}k\\ &=\lg n\sum_{k=1}^{n-1}k-\sum_{k=1}^{\left\lceil \frac{n}{2}\right\rceil-1}k\\ &\le\frac12n(n-1)\lg n-\frac12\left(\frac n2-1\right)\frac n2\\ &\le\frac12n^2\lg n-\frac18n^2\end{aligned}
$$

<a id="b15"></a>

if n ≥ 2.

<a id="b16"></a>

Now we show that the recurrence

<a id="b17"></a>

$$
P(n)=\frac2n\sum_{k=1}^{n-1}P(k)+\Theta(n)
$$

<a id="b18"></a>

has the solution P(n) = O(n lg n). We use the substitution method. Assume inductively that P(n) ≤ an lg n + b for some positive constants a and b to be determined. We can pick a and b sufficiently large so that an lg n + b ≥ P(1). Then, for n &gt; 1, we have by substitution

<a id="b19"></a>

$$
\begin{aligned}P(n)&=\frac2n\sum_{k=1}^{n-1}P(k)+\Theta(n)\\ &\le\frac2n\sum_{k=1}^{n-1}(ak\lg k+b)+\Theta(n)\\ &=\frac{2a}n\sum_{k=1}^{n-1}k\lg k+\frac{2b}n(n-1)+\Theta(n)\end{aligned}
$$

<a id="b20"></a>

$$
\begin{aligned}&\le\frac{2a}n\left(\frac12n^2\lg n-\frac18 n^2\right)+\frac{2b}n(n-1)+\Theta(n)\\ &<an\lg n-\frac a4 n+2b+\Theta(n)\\ &=an\lg n+b+\left(\Theta(n)+b-\frac a4 n\right)\\ &\le an\lg n+b,\end{aligned}
$$

<a id="b21"></a>

since we can choose a large enough so that an/4 dominates Θ(n) + b. Thus,

<a id="b22"></a>

$$
P(n) = O(n \lg  n) .
$$

<a id="b23"></a>

<strong><em>f.</em></strong> We draw an analogy between inserting an element into a subtree of a binary search tree and sorting a subarray in quicksort. Observe that once an element x is chosen as the root of a subtree T, all elements that will be inserted after x into T will be compared with x. Similarly, observe that once an element y is chosen as the pivot in a subarray S, all other elements in S will be compared with y. Therefore, the quicksort implementation in which the comparisons are the same as those made when inserting into a binary search tree is simply to consider the pivots in the same order as the order in which the elements are inserted into the tree.
