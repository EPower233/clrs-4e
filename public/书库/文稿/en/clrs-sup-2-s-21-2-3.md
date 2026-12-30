# Solution to Exercise 21.2-3

Source page 538 · [中文](../zh/clrs-sup-2-s-21-2-3.md) · [目录](../目录.md)

[Question](clrs-21-2.md#b31)

<a id="b0"></a>

Using a binary-heap will give a total running time of O(E lg V + V lg V) (due to V − 1 `EXTRACT-MIN` and O(E) `DECREASE-KEY` operations) as compared with the O(E + V lg V) time for Fibonacci heaps. If E = Θ(V), the two are asymptotically the same, but if E = Θ(V<sup>2</sup>), the Fibonacci-heap implementation is asymptotically faster. The Fibonacci-heap implementation is faster if |E| = ω(V), because the binary-heap implementation runs in O(ω(V) lg V) time and the Fibonacci-heap version runs in O(ω(V) + V lg V) time.
