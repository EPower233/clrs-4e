# 练习 22.1-3 解答

原版第 318–319 页 · [English](../en/clrs-sup-3-s-22-1-3.md) · [目录](../目录.md)

[原题](clrs-22-1.md#b31)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

若从源点出发的各条最短路径中最多的边数为 m，则由路径松弛性质可知，`BELLMAN-FORD` 迭代 m 次后，每个顶点 v 的 v.d 都已达到其最短路径权重。根据上界性质，迭代 m 次后，任何 d 值都不会再改变。因此，在第 (m + 1) 次迭代中不会有任何 d 值改变。由于事先不知道 m，不能让算法恰好迭代 m 次后就终止。不过，只要让算法在不再有任何变化时停止，它就会在 m + 1 次迭代后停止。

<a id="b2"></a>

```
BELLMAN-FORD-EARLY-TERMINATION(G, w, s)
  INITIALIZE-SINGLE-SOURCE(G, s)
  repeat
    changes = FALSE
    for each edge (u, v) ∈ G.E
      if RELAX′(u, v, w)
        changes = TRUE
  until changes == FALSE
```

<a id="b3"></a>

```
RELAX′(u, v, w)
  if v.d > u.d + w(u, v)
    v.d = u.d + w(u, v)
    v.π = u
    return TRUE
  else return FALSE
```

<a id="b4"></a>

由于练习中已指明 G 没有负权环，我们去掉了对负权环的检测（依据是再做一次松弛时是否会有 d 值改变）。若存在负权环，这个版本的算法将始终无法退出 <strong>repeat</strong> 循环，因为每次迭代都会有某个 d 值改变。
