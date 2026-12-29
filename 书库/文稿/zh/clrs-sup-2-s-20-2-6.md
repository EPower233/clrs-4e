# 练习 20.2-6 解答

原版第 504 页 · [English](../en/clrs-sup-2-s-20-2-6.md) · [目录](../目录.md)

[原题](clrs-20-2.md#b71)

<a id="b0"></a>

下图中用粗线表示 E<sub>π</sub> 中的边：

<a id="b1"></a>

![Diagram from Solution to Exercise 20.2-6](../../assets/supfig/c172.svg)

<a id="b2"></a>

为说明 E<sub>π</sub> 不可能构成广度优先树，先假设在 Adj\[s\] 中 u 排在 v 之前。BFS 将边 (s, u) 和 (s, v) 加入广度优先树。由于 u 先于 v 入队，BFS 随后会加入边 (u, w) 和 (u, x)。（w 和 x 在 Adj\[u\] 中的顺序无关紧要。）对称地，若在 Adj\[s\] 中 v 排在 u 之前，则 BFS 将边 (s, v) 和 (s, u) 加入广度优先树，v 先于 u 入队，BFS 随后加入边 (v, w) 和 (v, x)。（同样，w 和 x 在 Adj\[v\] 中的顺序无关紧要。）BFS 绝不会将边 (u, w) 和 (v, x) 同时加入广度优先树。事实上，它也绝不会把边 (u, x) 和 (v, w) 同时加入广度优先树。
