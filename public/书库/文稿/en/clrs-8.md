# 8 Sorting in Linear Time

Source page 284 · [中文](../zh/clrs-8.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-8-1.md#b0) · [Manual](clrs-sup-2-l-8-1.md#b0)

参校 · 中文第 3 版 · 第8章 线性时间排序 · 第 121 页

<a id="b0"></a>

We have now seen a handful of algorithms that can sort <em>n</em> numbers in <em>O</em>(<em>n</em> lg <em>n</em>) time. Whereas merge sort and heapsort achieve this upper bound in the worst case, quicksort achieves it on average. Moreover, for each of these algorithms, we can produce a sequence of <em>n</em> input numbers that causes the algorithm to run in Ω(<em>n</em> lg <em>n</em>) time.

<a id="b1"></a>

These algorithms share an interesting property: <em>the sorted order they determine is based only on comparisons between the input elements</em>. We call such sorting algorithms <strong><em>comparison sorts</em></strong>. All the sorting algorithms introduced thus far are comparison sorts.

<a id="b2"></a>

In [Section 8.1](clrs-8-1.md), we’ll prove that any comparison sort must make Ω(<em>n</em> lg <em>n</em>) comparisons in the worst case to sort <em>n</em> elements. Thus, merge sort and heapsort are asymptotically optimal, and no comparison sort exists that is faster by more than a constant factor.

<a id="b3"></a>

[Sections 8.2](clrs-8-2.md), [8.3](clrs-8-3.md), and [8.4](clrs-8-4.md) examine three sorting algorithms—counting sort, radix sort, and bucket sort—that run in linear time on certain types of inputs. Of course, these algorithms use operations other than comparisons to determine the sorted order. Consequently, the Ω(<em>n</em> lg <em>n</em>) lower bound does not apply to them.
