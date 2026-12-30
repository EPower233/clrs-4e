# 练习 14.1-4 解答

原版第 181 页 · [English](../en/clrs-sup-3-s-14-1-4.md) · [目录](../目录.md)

[原题](clrs-14-1.md#b68)

<a id="b0"></a>

```
CUT-ROD(p, n)
  if n == 0
    return 0
  q = p[n]
  for i = 1 to ⌊n/2⌋
    q = max {q, p[i] + CUT-ROD(p, n − i)}
  return q
```

<a id="b1"></a>

```
MEMOIZED-CUT-ROD-AUX(p, n, r)
  if r[n] ≥ 0
    return r[n]
  q = p[n]
  for i = 1 to ⌊n/2⌋
    q = max {q, p[i] + MEMOIZED-CUT-ROD-AUX(p, n − i, r)}
  r[n] = q
  return q
```

<a id="b2"></a>

注意，两个过程除了要修改循环界限，还应将初始化语句 q = −∞ 改为 q = p\[n\]。在 `MEMOIZED-CUT-ROD-AUX` 中，还可以去掉对 n `==` 0 这一情况的处理。

<a id="b3"></a>

采用记忆化的代码仍需 Θ(n<sup>2</sup>) 时间。递归过程 `CUT-ROD` 的运行时间降为 Θ(2<sup>n/2</sup>)。
