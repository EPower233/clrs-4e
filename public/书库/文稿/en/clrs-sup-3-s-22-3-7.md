# Solution to Exercise 22.3-7

Source pages 323–324 · [中文](../zh/clrs-sup-3-s-22-3-7.md) · [目录](../目录.md)

[Question](clrs-22-3.md#b38)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

To find the most reliable path between s and t, run Dijkstra’s algorithm with edge weights w(u, v) = − lg r(u, v) to find shortest paths from s in O(E +V lg V) time. The most reliable path is the shortest path from s to t, and that path’s reliability is the product of the reliabilities of its edges.

<a id="b2"></a>

Here’s why this method works. Because the probabilities are independent, the probability that a path will not fail is the product of the probabilities that its edges will not fail. We want to find a path s<sup>p</sup>⇝ t such that $\prod_{(u,v)\in p}r(u,v)$ is maximized.

<a id="b3"></a>

This is equivalent to maximizing $\lg\left(\prod_{(u,v)\in p}r(u,v)\right)\allowbreak{}=\sum_{(u,v)\in p}\lg r(u,v)$, which is in turn equivalent to minimizing $\sum_{(u,v)\in p}-\lg r(u,v)$. (Note: r(u, v) can be 0, and lg 0 is undefined. So in this algorithm, define lg 0 = −∞.) Thus if we assign weights w(u, v) = − lg r(u, v), we have a shortest-path problem.

<a id="b4"></a>

Since lg 1 = 0, lg x &lt; 0 for 0 &lt; x &lt; 1, and we have defined lg 0 = −∞, all the weights w are nonnegative, and we can use Dijkstra’s algorithm to find the shortest paths from s in O(E + V lg V) time.

<a id="b5"></a>

### Alternative solution

<a id="b6"></a>

You can also work with the original probabilities by running a modified version of Dijkstra’s algorithm that maximizes the product of reliabilities along a path instead of minimizing the sum of weights along a path.

<a id="b7"></a>

In Dijkstra’s algorithm, use the reliabilities as edge weights and make the following changes:

<a id="b8"></a>

- In `INITIALIZE-SINGLE-SOURCE`, line 2 becomes

<a id="b9"></a>

$$
v.d = -\infty
$$

<a id="b10"></a>

- `RELAX` becomes

<a id="b11"></a>

```
RELAX(u, v, r)
  if v.d < u.d ⋅ r(u, v)
    v.d = u.d ⋅ r(u, v)
    v.π = u
```

<a id="b12"></a>

- In `DIJKSTRA`, Q becomes a max-priority queue, line 7 becomes

<a id="b13"></a>

```
u = EXTRACT-MAX(Q)
```

<a id="b14"></a>

and lines 11–12 become

<a id="b15"></a>

```
if the call of RELAX increased v.d
  INCREASE-KEY(Q, v, v.d)
```

<a id="b16"></a>

This algorithm is isomorphic to the one above: it performs the same operations except that it is working with the original probabilities instead of the transformed ones.
