# 7 Quicksort

Source page 255 · [中文](../zh/clrs-7.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-7-1.md#b0) · [Manual](clrs-sup-2-l-7-1.md#b0)

参校 · 中文第 3 版 · 第7章 快速排序 · 第 109 页

<a id="b0"></a>

The quicksort algorithm has a worst-case running time of Θ(<em>n</em><sup>2</sup>) on an input array of <em>n</em> numbers. Despite this slow worst-case running time, quicksort is often the best practical choice for sorting because it is remarkably efficient on average: its expected running time is Θ(<em>n</em> lg <em>n</em>) when all numbers are distinct, and the constant factors hidden in the Θ(<em>n</em> lg <em>n</em>) notation are small. Unlike merge sort, it also has the advantage of sorting in place (see page 158), and it works well even in virtual-memory environments.

<a id="b1"></a>

Our study of quicksort is broken into four sections. [Section 7.1](clrs-7-1.md) describes the algorithm and an important subroutine used by quicksort for partitioning. Because the behavior of quicksort is complex, we’ll start with an intuitive discussion of its performance in [Section 7.2](clrs-7-2.md) and analyze it precisely at the end of the chapter. [Section 7.3](clrs-7-3.md) presents a randomized version of quicksort. When all elements are distinct,[<sup>1</sup>](clrs-7-notes.md#b2) this randomized algorithm has a good expected running time and no particular input elicits its worst-case behavior. (See [Problem 7-2](clrs-7-problems.md#b11) for the case in which elements may be equal.) [Section 7.4](clrs-7-4.md) analyzes the randomized algorithm, showing that it runs in Θ(<em>n</em><sup>2</sup>) time in the worst case and, assuming distinct elements, in expected <em>O</em>(<em>n</em> lg <em>n</em>) time.
