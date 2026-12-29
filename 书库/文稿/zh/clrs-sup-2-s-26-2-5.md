# 练习 26.2-5 解答

原版第 668–669 页 · [English](../en/clrs-sup-2-s-26-2-5.md) · [目录](../目录.md)

[原题](clrs-26-2.md#b29)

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

根据[练习 23.2-4](clrs-23-2.md#b43)，可以并行计算所有 d<sub>ij</sub> 的值。

<a id="b2"></a>

`P-FLOYD-WARSHALL` 的工作量等于其串行化版本的运行时间，我们在[第 23.2 节](clrs-23-2.md)已算出该时间为 Θ(n<sup>3</sup>)。两重嵌套的并行 for 循环的循环体只做常数工作，因此其跨度为 Θ(lg n)。不过要注意，最外层串行 <strong>for</strong> 循环的 n 次迭代每次都要执行第二组两重嵌套的并行 for 循环。因此，`P-FLOYD-WARSHALL` 的跨度为 Θ(n lg n)，并行度为 Θ(n<sup>2</sup>/ lg n)。
