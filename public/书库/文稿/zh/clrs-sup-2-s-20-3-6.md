# 练习 20.3-6 解答

原版第 508 页 · [English](../en/clrs-sup-2-s-20-3-6.md) · [目录](../目录.md)

[原题](clrs-20-3.md#b66)

<a id="b0"></a>

要实现非递归版本的 DFS，需要修改 `DFS-VISIT` 过程，无须修改 DFS 过程。

<a id="b1"></a>

很容易想到只将顶点压入栈中，但要真正执行深度优先搜索，这还不够。还需要跟踪在邻接表中的位置。因此，栈中存放有序对 (u, v)，其中 u 是一个顶点，v 是 u 的邻接表中的一个元素或 `NIL`。由于要显式操作 u 的邻接表，假设它是带有 head 属性的单链表，每个元素都有属性 vertex 和 next，前者给出一个邻接顶点，后者指向 u 的邻接表中的下一个元素（若 u 的邻接表中没有下一个元素，则为 `NIL`）。

<a id="b2"></a>

```
DFS-VISIT(G, u)
  n = |G.V|
  create an empty stack S with n slots
  time = time + 1
  u.d = time
  u.color = GRAY
  PUSH(S, (u, G.Adj[u].head), n)
  while TRUE  // 用 return 语句跳出循环
    (u, element) = POP(S)
    while element == NIL
      u.color = BLACK
      time = time + 1
      u.f = time
      if STACK-EMPTY(S)
        return
      else (u, element) = POP(S)
    PUSH(S, (u, element.next), n)
    v = element.vertex
    if v.color == WHITE
      v.π = u
      time = time + 1
      v.d = time
      v.color = GRAY
      PUSH(S, (v, G.Adj[v].head), n)
```
