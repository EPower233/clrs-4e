# Solution to Exercise 26.2-5

Source pages 668–669 · [中文](../zh/clrs-sup-2-s-26-2-5.md) · [目录](../目录.md)

[Question](clrs-26-2.md#b29)

<a id="b0"></a>

```
P-FLOYD-WARSHALL(W, n)
  parallel for i = 1 to n
    parallel for j = 1 to n
      d_{ij} = w_{ij}
  for k = 1 to n
    parallel for i = 1 to n
      parallel for j = 1 to n
        d_{ij} = min {d_{ij}, d_{ik} + d_{kj}}
  return D
```

<a id="b1"></a>

By [Exercise 23.2-4](clrs-23-2.md#b43), we can compute all the d<sub>ij</sub> values in parallel.

<a id="b2"></a>

The work of `P-FLOYD-WARSHALL` is the same as the running time of its serialization, which we computed as Θ(n<sup>3</sup>) in [Section 23.2](clrs-23-2.md). The span of the doubly nested <strong>parallel for</strong> loops, which do constant work inside, is Θ(lg n). Note, however, that the second set of doubly nested <strong>parallel for</strong> loops is executed within each of the n iterations of the outermost serial <strong>for</strong> loop. Therefore, `P-FLOYD-WARSHALL` has span Θ(n lg n) and Θ(n<sup>2</sup>/ lg n) parallelism.
