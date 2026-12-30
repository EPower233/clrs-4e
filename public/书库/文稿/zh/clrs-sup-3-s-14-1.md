# 思考题 14-1 解答

原版第 191–194 页 · [English](../en/clrs-sup-3-s-14-1.md) · [目录](../目录.md)

[原题](clrs-14-problems.md#b0)

<a id="b0"></a>

我们将利用无环图中最长路径的最优子结构性质。设 u 是图中的某个顶点。若 u = t，则从 u 到 t 的最长路径的权重为零。若 u ≠ t，设 p 是从 u 到 t 的一条最长路径。路径 p 至少包含两个顶点。设 v 是这条路径上的第二个顶点，p′ 是 p 中从 v 到 t 的子路径（p′ 的长度可能为零）。也就是说，路径 p 的形式如下：

<a id="b1"></a>

$$
u → v^{p'}⇝ t .
$$

<a id="b2"></a>

我们断言，p′ 是从 v 到 t 的一条最长路径。

<a id="b3"></a><a id="b4"></a>

我们用剪切粘贴法证明这一断言。如果 p′ 不是最长路径，就存在一条从 v 到 t 的更长路径 p′′。于是可以剪去 p′，粘贴上 p′′，得到一条比 p 更长的路径 u → v<sup>p</sup>′′⇝ t，这与 p 是从 u 到 t 的一条最长路径的假设矛盾。

<a id="b5"></a>

务必注意，图是无环的。正因为图无环，路径 p′′ 才不可能包含顶点 u，否则图中就会出现形如 u → v ⇝ u 的环。因此，我们确实可以利用 p′′ 构造一条更长的路径。无环这一要求保证了粘贴上路径 p′′ 后，整条路径仍是一条简单路径（路径中没有环）。有环与无环两种情况之间的这一区别，使我们可以用动态规划求解无环情形。

<a id="b6"></a>

用 dist\[u\] 表示从 u 到 t 的最长路径的权重。由最优子结构性质，可写出 dist\[u\] 的递归式如下：

<a id="b7"></a>

$$
\mathit{dist}[u]=\begin{cases}0&\text{若 }u=t,\\\max\{w(u,v)+\mathit{dist}[v]:(u,v)\in E\}&\text{其他情形}.\end{cases}
$$

<a id="b8"></a>

根据这个递归式，可以构造以下过程。

<a id="b9"></a>

```
LONGEST-PATH-AUX(G, u, t, dist, next)
  if u == t
    dist[u] = 0
    return (dist, next)
  elseif next[u] ≠ NIL
    return (dist, next)
  else for each vertex v ∈ G.Adj[u]
      (dist, next) = LONGEST-PATH-AUX(G, v, t, dist, next)
      if w(u, v) + dist[v] > dist[u]
        dist[u] = w(u, v) + dist[v]
        next[u] = v
  return (dist, next)
```

<a id="b10"></a>

（记号 G.Adj\[u\] 的含义见[第 20.1 节](clrs-20-1.md)。）

<a id="b11"></a>

`LONGEST-PATH-AUX` 是一个记忆化递归过程，返回元组 (dist, next)。数组 dist 用于记忆化，保存各个子问题的解。也就是说，过程返回后，dist\[u\] 将存放从 u 到 t 的一条最长路径的权重。数组 next 有两个用途。

<a id="b12"></a>

- 它保存打印出一条实际路径所需的信息。具体来说，若 u 是该过程找到的最长路径上的一个顶点，则 next\[u\] 是路径上的下一个顶点。

<a id="b13"></a>

- next\[u\] 中的值用于检查当前子问题以前是否已经求解过。若该值为 `non-NIL`，就表示这个子问题已经求解过了。

<a id="b14"></a>

第一个 <strong>if</strong> 条件判断是否为基本情形 u = t。第二个 <strong>if</strong> 条件检查当前子问题是否已经求解过。<strong>for</strong> 循环遍历每条邻接边 (u, v)，并更新 dist\[u\] 中的最长距离。

<a id="b15"></a>

`LONGEST-PATH-AUX` 的运行时间是多少？由于使用了记忆化，每个顶点 u 所代表的子问题至多求解一次。对于每个顶点，都要检查它的邻接边。因此，每条边至多检查一次，总运行时间为 O(E)。（[第 20.1 节](clrs-20-1.md)讨论了如何用邻接表表示图以达到 O(E) 时间。）

<a id="b16"></a>

`PRINT-PATH` 过程利用 next 数组中存储的信息打印出路径上的各个顶点。

<a id="b17"></a>

```
PRINT-PATH(s, t, next)
  u = s
  print u
  while u ≠ t
    print next[u]
    u = next[u]
```

<a id="b18"></a>

`LONGEST-PATH-MAIN` 过程是主控程序。它创建并初始化数组 dist 和 next，然后调用 `LONGEST-PATH-AUX` 找到一条路径，再调用 `PRINT-PATH` 打印出这条实际路径。

<a id="b19"></a>

```
LONGEST-PATH-MAIN(G, s, t)
  n = |G.V|
  let dist[1 : n] and next[1 : n] be new arrays
  for i = 1 to n
    dist[i] = −∞
    next[i] = NIL
  (dist, next) = LONGEST-PATH-AUX(G, s, t, dist, next)
  if dist[s] == −∞
    print “No path exists”
  else print “The weight of the longest path is ” dist[s]
    PRINT-PATH(s, t, next)
```

<a id="b20"></a>

初始化 dist 和 next 数组需要 O(V) 时间。因此，`LONGEST-PATH-MAIN` 的总运行时间为 O(V + E)。

<a id="b21"></a>

### 另一种解法

<a id="b22"></a>

也可以采用自底向上的方法求解这个问题。为此，需要保证先求解「较小」的子问题，再求解「较大」的子问题。对于本题，可以用拓扑排序（见[第 20.4 节](clrs-20-4.md)）在 Θ(V + E) 时间内将各顶点排成所需的次序，从而得到一个自底向上的过程。

<a id="b23"></a>

```
LONGEST-PATH-BOTTOM-UP(G, s, t)
  let dist[1 : n] and next[1 : n] be new arrays
  topologically sort the vertices of G
  for i = 1 to |G.V|
    dist[i] = −∞
  dist[s] = 0
  for each u in topological order, starting from s
    for each edge (u, v) ∈ G.Adj[u]
      if dist[u] + w(u, v) > dist[v]
        dist[v] = dist[u] + w(u, v)
        next[u] = v
  print “The longest distance is ” dist[t]
  PRINT-PATH(s, t, next)
```

<a id="b24"></a>

`LONGEST-PATH-BOTTOM-UP` 的运行时间为 Θ(V + E)。
