# 6 Heapsort

Source page 229 · [中文](../zh/clrs-6.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-6-1.md#b0) · [Manual](clrs-sup-2-l-6-1.md#b0)

参校 · 中文第 3 版 · 第6章 堆排序 · 第 98 页

<a id="b0"></a>

This chapter introduces another sorting algorithm: heapsort. Like merge sort, but unlike insertion sort, heapsort’s running time is <em>O</em>(<em>n</em> lg <em>n</em>). Like insertion sort, but unlike merge sort, heapsort sorts in place: only a constant number of array elements are stored outside the input array at any time. Thus, heapsort combines the better attributes of the two sorting algorithms we have already discussed.

<a id="b1"></a>

Heapsort also introduces another algorithm design technique: using a data structure, in this case one we call a “heap,” to manage information. Not only is the heap data structure useful for heapsort, but it also makes an efficient priority queue. The heap data structure will reappear in algorithms in later chapters.

<a id="b2"></a>

The term “heap” was originally coined in the context of heapsort, but it has since come to refer to “garbage-collected storage,” such as the programming languages Java and Python provide. Please don’t be confused. The heap data structure is <em>not</em> garbage-collected storage. This book is consistent in using the term “heap” to refer to the data structure, not the storage class.
