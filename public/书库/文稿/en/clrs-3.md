# 3 Characterizing Running Times

Source pages 85–86 · [中文](../zh/clrs-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-3-1.md#b0) · [Manual](clrs-sup-2-l-3-1.md#b0)

参校 · 中文第 3 版 · 第3章 函数的增长 · 第 39 页

<a id="b0"></a>

The order of growth of the running time of an algorithm, defined in [Chapter 2](clrs-2.md), gives a simple way to characterize the algorithm’s efficiency and also allows us to compare it with alternative algorithms. Once the input size <em>n</em> becomes large enough, merge sort, with its Θ(<em>n</em> lg <em>n</em>) worst-case running time, beats insertion sort, whose worst-case running time is Θ(<em>n</em><sup>2</sup>). Although we can sometimes determine the exact running time of an algorithm, as we did for insertion sort in [Chapter 2](clrs-2.md), the extra precision is rarely worth the effort of computing it. For large enough inputs, the multiplicative constants and lower-order terms of an exact running time are dominated by the effects of the input size itself.

<a id="b1"></a>

When we look at input sizes large enough to make relevant only the order of growth of the running time, we are studying the <strong><em>asymptotic</em></strong> efficiency of algorithms. That is, we are concerned with how the running time of an algorithm increases with the size of the input <em>in the limit</em>, as the size of the input increases without bound. Usually, an algorithm that is asymptotically more efficient is the best choice for all but very small inputs.

<a id="b2"></a>

This chapter gives several standard methods for simplifying the asymptotic analysis of algorithms. The next section presents informally the three most commonly used types of “asymptotic notation,” of which we have already seen an example in Θ-notation. It also shows one way to use these asymptotic notations to reason about the worst-case running time of insertion sort. Then we look at asymptotic notations more formally and present several notational conventions used throughout this book. The last section reviews the behavior of functions that commonly arise when analyzing algorithms.
