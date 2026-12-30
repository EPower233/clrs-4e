# Solution to Problem 9-5

Source pages 217–219 · [中文](../zh/clrs-sup-2-s-9-5.md) · [目录](../目录.md)

[Question](clrs-9-problems.md#b32)

<a id="b0"></a>

<strong><em>a.</em></strong> As in the analysis of [Section 7.4.2](clrs-7-4.md#b13), elements z<sub>j</sub> and z<sub>k</sub> are never compared with each other if any element in z<sub>j +1</sub>, …, z<sub>k −1</sub> is chosen as a pivot element before either z<sub>j</sub> or z<sub>k</sub>, since z<sub>j</sub> and z<sub>k</sub> would then lie in different partitions. There is another reason that z<sub>j</sub> and z<sub>k</sub> might not be compared with each other. Suppose that i &lt; j, so that z<sub>i</sub> &lt; z<sub>j</sub>, and suppose further that z<sub>l</sub> is chosen as a pivot, where i ≤ l &lt; j. In this case, because i ≤ l, all elements z<sub>l +1</sub>, …, z<sub>n</sub> are not even examined in any future recursive calls. That is, after partitioning with z<sub>l</sub> as the pivot, no future recursive call will ever examine z<sub>j</sub> or z<sub>k</sub>, and they will never be compared with each other. Likewise, if k &lt; i and the pivot element is z<sub>l</sub>, where k &lt; l ≤ i, then after partitioning with z<sub>l</sub> as the pivot, z<sub>j</sub> and z<sub>k</sub> will not be compared with each other in any future recursive call. The remaining case is when j ≤ i ≤ k, with at least one of these inequalities being strict, where the analysis is the same as for quicksort: z<sub>j</sub> and z<sub>k</sub> are compared with each other only if one of them becomes the pivot element.

<a id="b1"></a>

Returning to the case where i &lt; j, we know that z<sub>j</sub> and z<sub>k</sub> are compared with each other only if one of them is chosen as a pivot element. They are never compared with each other if the pivot is between them or if the pivot is z<sub>l</sub> for l &lt; j. Similarly, when k &lt; i, elements z<sub>j</sub> and z<sub>k</sub> are compared with each other only if one of them is chosen as a pivot element, and they are never compared with each other if the pivot is between them or if the pivot is z<sub>l</sub> for k &lt; l.

<a id="b2"></a>

In order to compute the probability that z<sub>j</sub> and z<sub>k</sub> are compared with each other, define

<a id="b3"></a>

$$
Z_{ijk}=\begin{cases}\{z_j,z_{j+1},\ldots,z_k\}&\text{if }j\le i\le k,\\ \{z_i,z_{i+1},\ldots,z_k\}&\text{if }i<j<k,\\ \{z_j,z_{j+1},\ldots,z_i\}&\text{if }j<k<i.\end{cases}
$$

<a id="b4"></a>

That is, Z<sub>ijk</sub> is the set of elements z<sub>j</sub>, …, z<sub>k</sub> along with z<sub>i</sub>, …, z<sub>j −1</sub> if i &lt; j or z<sub>k +1</sub>, …, z<sub>i</sub> if k &lt; i. With this definition of Z<sub>ijk</sub>, we have

<a id="b5"></a>

$$
|Z_{ijk}|=\begin{cases}k-j+1&\text{if }j\le i\le k,\\k-i+1&\text{if }i<j<k,\\i-j+1&\text{if }j<k<i.\end{cases}
$$

<a id="b6"></a>

Until an element from Z<sub>ijk</sub> is chosen as the pivot, the entire set Z<sub>ijk</sub> remains together in the same partition, so that each each element of Z<sub>ijk</sub> is equally likely to be the first one chosen as the pivot. We can now compute E \[X<sub>ijk</sub>\]. By [Lemma 5.1](clrs-5-2.md#b7), we have

<a id="b7"></a><a id="b8"></a>

$$
\mathrm{E}[X_{ijk}]=\Pr\{z_j\text{ is compared with }z_k\text{ sometime during the execution of the algorithm to find }z_i\}
$$

<a id="b9"></a>

$$
=\Pr\{z_j\text{ or }z_k\text{ is the first pivot chosen from }Z_{ijk}\}
$$

<a id="b10"></a>

$$
=\Pr\{z_j\text{ is the first pivot chosen from }Z_{ijk}\}
$$

<a id="b11"></a>

$$
+\Pr\{z_k\text{ is the first pivot chosen from }Z_{ijk}\}
$$

<a id="b12"></a>

$$
\begin{aligned}&=\frac{1}{|Z_{ijk}|}+\frac{1}{|Z_{ijk}|}\\&=\begin{cases}\frac{2}{(k-j+1)}&\text{if }j\le i\le k,\\\frac{2}{(k-i+1)}&\text{if }i<j<k,\\\frac{2}{(i-j+1)}&\text{if }j<k<i.\end{cases}\end{aligned}
$$

<a id="b13"></a>

<strong><em>b.</em></strong> Letting X<sub>i</sub> denote the total number of comparisons performed when selecting the ith smallest element, we add up all the possible pairs of elements that might be compared to get

<a id="b14"></a>

$$
X_{i}=\sum^{n-1}_{j=1}\sum^{n}_{k=j+1}X_{ijk},
$$

<a id="b15"></a>

so that

<a id="b16"></a>

$$
\begin{aligned}\mathrm{E}[X_i]&=\mathrm{E}\left[\sum_{j=1}^{n-1}\sum_{k=j+1}^n X_{ijk}\right]\\ &=\sum_{j=1}^{n-1}\sum_{k=j+1}^n\mathrm{E}[X_{ijk}]\qquad\text{(by linearity of expectation)}\;.\end{aligned}
$$

<a id="b17"></a>

Depending on i, j, and k, one of the three cases holds, so that E \[X\] is bounded from above by the sum of all three. With i fixed, we vary j and k. For the case j ≤ i ≤ k, we further loosen the upper bound by allowing both j and k to equal i. For the case i &lt; j &lt; k, we further loosen the upper bound by allowing both j and k to start at i + 1. For the case j &lt; k &lt; i, we further loosen the upper bound by allowing j to go up to i − 2, regardless of k. Using the bounds on E \[X<sub>ijk</sub>\] from above, we get

<a id="b18"></a>

$$
\begin{aligned}\mathrm{E}[X_i]&\le\sum_{j=1}^i\sum_{k=i}^n\frac2{k-j+1}+\sum_{k=i+1}^n\sum_{j=i+1}^{k-1}\frac2{k-i+1}+\sum_{j=1}^{i-2}\sum_{k=j+1}^{i-1}\frac2{i-j+1}\\ &=2\left(\sum_{j=1}^i\sum_{k=i}^n\frac1{k-j+1}+\sum_{k=i+1}^n\frac{k-i-1}{k-i+1}+\sum_{j=1}^{i-2}\frac{i-j-1}{i-j+1}\right).\end{aligned}
$$

> 校注　第一行第二组双重求和的次序印反了。外层 k 从 i + 1 到 n，内层 j 从 i + 1 到 k − 1，因而每个 k 对应 k − i − 1 项。本页已据此改排。

<a id="b19"></a>

<strong><em>c.</em></strong> Observe that each of the latter two summations sums fractions that are strictly less than 1. Together, they encompass (n − i) +(i − 2) = n − 2 terms, totaling less than n. For the first summation, for a fixed value of i, let m = k − j. The only way that m can equal 0 is for j = i = k (which isn’t even really allowed, but remember that we’re just deriving an upper bound). There are two ways for m to equal 1: either j = i − 1 and k = i or j = i and k = i + 1. There are three ways for m to equal 2: j = i − 2, k = i; j = i − 1, k = i + 1; or j = i, k = i + 2. And so on, so that for each value of m, there are at most m + 1 ways for k − j to equal m. Since k − j ≤ n − 1, we can bound the first summation as follows

<a id="b20"></a>

$$
\sum_{j=1}^i\sum_{k=i}^n\frac{1}{k-j+1}\le\sum_{m=0}^{n-1}\frac{m+1}{m+1}
$$

> 校注　原页把边界外的数对也计入了总数。上式已将 2 提到括号外，这里把分子改为 1。固定 m = k − j 时，满足边界条件的数对至多有 m + 1 个，所以把等号改为 ≤，并在前段注明这个上界。

<a id="b21"></a>

$$
= n.
$$

<a id="b22"></a>

Thus, we have

<a id="b23"></a>

$$
\begin{aligned}\mathrm{E}[X]&\le2(n+n)\\&=4n.\end{aligned}
$$

<a id="b24"></a>

<strong><em>d.</em></strong> We can repurpose [Lemma 7.1](clrs-7-4.md#b17) for `RANDOMIZED-SELECT`:

<a id="b25"></a>

#### Lemma

<a id="b26"></a>

Let X<sub>i</sub> be the number of comparisons performed in line 4 of `PARTITION` over the entire execution of `RANDOMIZED-SELECT` on an n-element array when selecting the ith smallest element. Then the running time of `RANDOMIZED-SELECT` is O(n + X<sub>i</sub>). ∎

<a id="b27"></a>

By this lemma and part (c), assuming that all elements of the array are distinct, the expected running time of `RANDOMIZED-SELECT` is O(n).
