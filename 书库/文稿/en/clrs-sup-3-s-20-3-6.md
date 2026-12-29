# Solution to Exercise 20.3-6

Source page 286 · [中文](../zh/clrs-sup-3-s-20-3-6.md) · [目录](../目录.md)

[Question](clrs-20-3.md#b66)

<a id="b0"></a>

The nonrecursive version of DFS needs to change the `DFS-VISIT` procedure, but not the DFS procedure.

<a id="b1"></a>

It is tempting to put only vertices on the stack, but that is insufficient to truly execute a depth-first search. You need to keep track of the position in the adjacency list as well. Therefore, the stack contains ordered pairs (u, v), where u is a vertex and v is either an element in u’s adjacency list or `NIL`. Because we are working with u’s adjacency list explicitly, we assume that it is singly linked, with an attribute <em>head</em>, and that each element has attributes <em>vertex</em>, naming an adjacent vertex, and <em>next</em>, for the next element in u’s adjacency list (which is `NIL` if there is no next element in u’s adjacency list).

<a id="b2"></a>

```
DFS-VISIT(G, u)
  n = |G.V|
  create an empty stack S with n slots
  time = time + 1
  u.d = time
  u.color = GRAY
  PUSH(S, (u, G.Adj[u].head), n)
  while TRUE  // break out with the return statement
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
