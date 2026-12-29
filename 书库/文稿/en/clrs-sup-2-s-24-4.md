# Solution to Problem 24-4

Source pages 629–630 · [中文](../zh/clrs-sup-2-s-24-4.md) · [目录](../目录.md)

[Question](clrs-24-problems.md#b20)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

<strong><em>a.</em></strong> Just execute one iteration of the Ford-Fulkerson algorithm. The edge (u, v) in E with increased capacity ensures that the edge (u, v) is in the residual network. So look for an augmenting path and update the flow if a path is found.

<a id="b2"></a>

#### Time

<a id="b3"></a>

O(V + E) = O(E) by finding the augmenting path with either depth-first or breadth-first search.

<a id="b4"></a>

To see that only one iteration is needed, consider separately the cases in which (u, v) is or is not an edge that crosses a minimum cut. If (u, v) does not cross a minimum cut, then increasing its capacity does not change the capacity of any minimum cut, and hence the value of the maximum flow does not change. If (u, v) does cross a minimum cut, then increasing its capacity by 1 increases the capacity of that minimum cut by 1, and hence possibly the value of the maximum flow by 1. In this case, there is either no augmenting path (in which case there was some other minimum cut that (u, v) does not cross), or the augmenting path increases flow by 1. No matter what, one iteration of Ford-Fulkerson suffices.

<a id="b5"></a>

<strong><em>b.</em></strong> Let f be the maximum flow before reducing c(u, v).

<a id="b6"></a>

If f(u, v) &lt; c(u, v), we don’t need to do anything.

<a id="b7"></a>

If f(u, v) = c(u, v), we need to update the maximum flow. Because c(u, v) is an integer that decreases, it must be at least 1, so that f(u, v) = c(u, v) ≥ 1.

<a id="b8"></a>

Define f′(x, y) = f(x, y) for all x, y ∈ V, except that f′(u, v) = f(u, v) − 1. Although f′ obeys all capacity contraints, even after c(u, v) has been reduced, it is not a legal flow, as it violates flow conservation at u (unless u = s) and at v (unless v = t). f′ has one more unit of flow entering u than leaving u, and it has one more unit of flow leaving v than entering v.

<a id="b9"></a>

The idea is to try to reroute this unit of flow so that it goes out of u and into v via some other path. If that is not possible, we must reduce the flow from s to u and from v to t by 1 unit.

<a id="b10"></a>

Look for an augmenting path from u to v (note: <em>not</em> from s to t).

<a id="b11"></a>

- If there is such a path, augment the flow along that path.

<a id="b12"></a>

- If there is no such path, reduce the flow from s to u by augmenting the flow from u to s. That is, find an augmenting path u ⇝ s in G<sub>f</sub> and augment the flow along that path by 1. (There definitely is such a path, because there is flow from s to u.) Similarly, reduce the flow from v to t by finding an augmenting path t ⇝ v in G<sub>f</sub> and augmenting the flow along that path by 1.

<a id="b13"></a>

#### Time

<a id="b14"></a>

O(V + E) = O(E) by finding the paths with either DFS or BFS.
