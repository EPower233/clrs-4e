# Solution to Exercise 8.3-5

Source page 182 · [中文](../zh/clrs-sup-2-s-8-3-5.md) · [目录](../目录.md)

[Question](clrs-8-3.md#b25)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Treat the numbers as 3-digit numbers in radix n. Each digit ranges from 0 to n − 1. Sort these 3-digit numbers with radix sort.

<a id="b2"></a>

There are 3 calls to counting sort, each taking Θ(n + n) = Θ(n) time, so that the total time is Θ(n).
