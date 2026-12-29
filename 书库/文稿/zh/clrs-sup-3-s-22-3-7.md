# 练习 22.3-7 解答

原版第 323–324 页 · [English](../en/clrs-sup-3-s-22-3-7.md) · [目录](../目录.md)

[原题](clrs-22-3.md#b38)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

要找出 s 和 t 之间最可靠的路径，以 w(u, v) = − lg r(u, v) 为边权运行 Dijkstra 算法，在 O(E +V lg V) 时间内找出从 s 出发的各条最短路径。最可靠的路径就是从 s 到 t 的最短路径，其可靠性为路径上各条边的可靠性的乘积。

<a id="b2"></a>

下面说明这种方法为什么正确。由于各个概率事件相互独立，一条路径不发生故障的概率等于其各条边不发生故障的概率之积。我们希望找到一条使 $\prod_{(u,v)\in p}r(u,v)$ 最大的路径 s<sup>p</sup>⇝ t。

<a id="b3"></a>

这等价于使 $\lg\left(\prod_{(u,v)\in p}r(u,v)\right)\allowbreak{}=\sum_{(u,v)\in p}\lg r(u,v)$ 最大，进而等价于使 $\sum_{(u,v)\in p}-\lg r(u,v)$ 最小。（注意，r(u, v) 可以为 0，而 lg 0 没有定义。因此，在这个算法中定义 lg 0 = −∞。）这样一来，若赋予边权 w(u, v) = − lg r(u, v)，就得到了一个最短路径问题。

<a id="b4"></a>

由于 lg 1 = 0，当 0 &lt; x &lt; 1 时 lg x &lt; 0，且已定义 lg 0 = −∞，所以所有权重 w 均非负，可以用 Dijkstra 算法在 O(E + V lg V) 时间内找出从 s 出发的各条最短路径。

<a id="b5"></a>

### 另一种解法

<a id="b6"></a>

也可以直接使用原来的概率，运行一个修改过的 Dijkstra 算法，将目标从最小化路径上的权重之和改为最大化路径上的可靠性之积。

<a id="b7"></a>

在 Dijkstra 算法中，将可靠性用作边权，并做如下修改。

<a id="b8"></a>

- 在 `INITIALIZE-SINGLE-SOURCE` 中，将第 2 行改为

<a id="b9"></a>

$$
v.d = -\infty
$$

<a id="b10"></a>

- 将 `RELAX` 改为

<a id="b11"></a>

```
RELAX(u, v, r)
  if v.d < u.d ⋅ r(u, v)
    v.d = u.d ⋅ r(u, v)
    v.π = u
```

<a id="b12"></a>

- 在 `DIJKSTRA` 中，将 Q 改为最大优先队列，将第 7 行改为

<a id="b13"></a>

```
u = EXTRACT-MAX(Q)
```

<a id="b14"></a>

再将第 11–12 行改为

<a id="b15"></a>

```
if the call of RELAX increased v.d
  INCREASE-KEY(Q, v, v.d)
```

<a id="b16"></a>

这个算法与前面的算法同构。它执行的操作完全相同，只是直接使用原来的概率，省去了概率变换。
