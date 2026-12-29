# 9 Medians and Order Statistics

Source pages 312–313 · [中文](../zh/clrs-9.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-9-1.md#b0) · [Manual](clrs-sup-2-l-9-1.md#b0)

参校 · 中文第 3 版 · 第9章 中位数和顺序统计量 · 第 133 页

<a id="b0"></a>

The <em>i</em>th <strong><em>order statistic</em></strong> of a set of <em>n</em> elements is the <em>i</em>th smallest element. For example, the <strong><em>minimum</em></strong> of a set of elements is the first order statistic (<em>i</em> = 1), and the <strong><em>maximum</em></strong> is the <em>n</em>th order statistic (<em>i</em> = <em>n</em>). A <strong><em>median</em></strong>, informally, is the “halfway point” of the set. When <em>n</em> is odd, the median is unique, occurring at <em>i</em> = (<em>n</em> + 1)/2. When <em>n</em> is even, there are two medians, the <strong><em>lower median</em></strong> occurring at <em>i</em> = <em>n</em>/2 and the <strong><em>upper median</em></strong> occurring at <em>i</em> = <em>n</em>/2 + 1. Thus, regardless of the parity of <em>n</em>, medians occur at <em>i</em> = ⌊(<em>n</em> + 1)/2⌋ and <em>i</em> = ⌈(<em>n</em> + 1)/2⌉. For simplicity in this text, however, we consistently use the phrase “the median” to refer to the lower median.

<a id="b1"></a>

This chapter addresses the problem of selecting the <em>i</em>th order statistic from a set of <em>n</em> distinct numbers. We assume for convenience that the set contains distinct numbers, although virtually everything that we do extends to the situation in which a set contains repeated values. We formally specify the <strong><em>selection problem</em></strong> as follows:

<a id="b2"></a>

<strong>Input:</strong> A set <em>A</em> of <em>n</em> distinct numbers[<sup>1</sup>](clrs-9-notes.md#b4) and an integer <em>i</em>, with 1 ≤ <em>i</em> ≤ <em>n</em>.

<a id="b3"></a>

<strong>Output:</strong> The element <em>x</em> ∈ <em>A</em> that is larger than exactly <em>i</em> – 1 other elements of <em>A</em>.

<a id="b4"></a>

We can solve the selection problem in <em>O</em>(<em>n</em> lg <em>n</em>) time simply by sorting the numbers using heapsort or merge sort and then outputting the <em>i</em>th element in the sorted array. This chapter presents asymptotically faster algorithms.

<a id="b5"></a>

[Section 9.1](clrs-9-1.md) examines the problem of selecting the minimum and maximum of a set of elements. More interesting is the general selection problem, which we investigate in the subsequent two sections. [Section 9.2](clrs-9-2.md) analyzes a practical randomized algorithm that achieves an <em>O</em>(<em>n</em>) expected running time, assuming distinct elements. [Section 9.3](clrs-9-3.md) contains an algorithm of more theoretical interest that achieves the <em>O</em>(<em>n</em>) running time in the worst case.
