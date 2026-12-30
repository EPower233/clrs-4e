# Solution to Exercise 22.1-3

Source pages 559–560 · [中文](../zh/clrs-sup-2-s-22-1-3.md) · [目录](../目录.md)

[Question](clrs-22-1.md#b31)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

If the greatest number of edges on any shortest path from the source is m, then the path-relaxation property tells us that after m iterations of `BELLMAN-FORD`, every vertex v has achieved its shortest-path weight in v.d. By the upper-bound property, after m iterations, no d values will ever change. Therefore, no d values will change in the (m + 1)st iteration. Because we do not know m in advance, we cannot make the algorithm iterate exactly m times and then terminate. But if the algorithm just stops when nothing changes any more, it will stop after m + 1 iterations.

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

Because the exercise specifies that G has no negative-weight cycles, the test for a negative-weight cycle (based on there being a d value that would change if another relaxation step was done) has been removed. If there were a negative-weight cycle, this version of the algorithm would never get out of the <strong>repeat</strong> loop because some d value would change in each iteration.
