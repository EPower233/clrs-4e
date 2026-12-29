# 练习 14.1-6 解答

原版第 348 页 · [English](../en/clrs-sup-2-s-14-1-6.md) · [目录](../目录.md)

[原题](clrs-14-1.md#b70)

<a id="b0"></a>

```
FIBONACCI(n)
  let fib[0 : n] be a new array
  fib[0] = fib[1] = 1
  for i = 2 to n
    fib[i] = fib[i − 1] + fib[i − 2]
  return fib[n]
```

<a id="b1"></a>

`FIBONACCI` 直接实现了斐波那契数列的递推关系。数列中的每一项都是其前两项之和。运行时间显然为 O(n)。

<a id="b2"></a>

子问题图由 n + 1 个顶点 v<sub>0</sub>, v<sub>1</sub>, …, v<sub>n</sub> 组成。对于 i = 2, 3, …, n，顶点 v<sub>i</sub> 有两条出边，分别通向顶点 v<sub>i −1</sub> 和顶点 v<sub>i −2</sub>。顶点 v<sub>0</sub> 和 v<sub>1</sub> 都没有出边。因此，子问题图共有 2n − 2 条边。
