# Chapter 9 overview

Source page 194 · [中文](../zh/clrs-sup-2-l-9-1.md) · [目录](../目录.md)

[Textbook](clrs-9.md#b0)

<a id="b0"></a>

- i <strong><em>th order statistic</em></strong> is the ith smallest element of a set of n elements.

<a id="b1"></a>

- The <strong><em>minimum</em></strong> is the first order statistic (i = 1).

<a id="b2"></a>

- The <strong><em>maximum</em></strong> is the nth order statistic (i = n).

<a id="b3"></a>

- A <strong><em>median</em></strong> is the “halfway point” of the set.

<a id="b4"></a>

- When n is odd, the median is unique, at i = (n + 1)/2.

<a id="b5"></a>

- When n is even, there are two medians:

<a id="b6"></a>

- The <strong><em>lower median</em></strong>, at i = n/2, and

<a id="b7"></a>

- The <strong><em>upper median</em></strong>, at i = n/2 + 1.

<a id="b8"></a>

- We mean lower median when we use the phrase “the median.”

<a id="b9"></a>

The <strong><em>selection problem</em></strong>:

<a id="b10"></a>

<strong>Input:</strong> A set A of n distinct numbers and a number i, with 1 ≤ i ≤ n.

<a id="b11"></a>

<strong>Output:</strong> The element x ∈ A that is larger than exactly i − 1 other elements in A. In other words, the ith smallest element of A.

<a id="b12"></a>

Easy to solve the selection problem in O(n lg n) time:

<a id="b13"></a>

- Sort the numbers using an O(n lg n)-time algorithm, such as heapsort or merge sort.

<a id="b14"></a>

- Then return the ith element in the sorted array.

<a id="b15"></a>

There are faster algorithms, however.

<a id="b16"></a>

- First, we’ll look at the problem of selecting the minimum and maximum of a set of elements.

<a id="b17"></a>

- Then, we’ll look at a simple general selection algorithm with a time bound of O(n) in the average case.

<a id="b18"></a>

- Finally, we’ll look at a more complicated general selection algorithm with a time bound of O(n) in the worst case.
