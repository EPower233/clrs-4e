# 练习 20.2-8 解答

原版第 504–506 页 · [English](../en/clrs-sup-2-s-20-2-8.md) · [目录](../目录.md)

<a id="b0"></a>

要找出树 T 的直径，先在 T 中任取一个顶点 x，从 x 开始运行 BFS。设 y 是从 x 开始的 BFS 最后发现的顶点。现在从 y 开始运行 BFS，设 z 是第二次 BFS 最后发现的顶点。我们断言，T 的直径就是第二次 BFS 所得的 z.d 的值。换言之，由于 T 中每对顶点之间有唯一一条简单路径，我们断言直径等于 δ(y, z)。

<a id="b1"></a>

为证明 T 的直径是 y 与 z 之间的距离，任取 T 中的两个顶点 u 和 v，使 δ(u, v) 等于 T 的直径。

<a id="b2"></a>

#### 断言

<a id="b3"></a>

$$
δ(y,\allowbreak  v) = δ(u,\allowbreak  v) .
$$

<a id="b4"></a>

断言的证明　设 w 是第一次 BFS 在路径 u ⇝ v 上最先发现的顶点。x、y 和 w 三者之间的路径关系有三种可能。

<a id="b5"></a>

- x 不在路径 w ⇝ y 上，且 w 不在路径 x ⇝ y 上。那么路径 x ⇝ w 必须经过 y：

<a id="b6"></a>

![Diagram from Solution to Exercise 20.2-8](../../assets/supfig/c173.svg)

<a id="b7"></a>

由于 w 到 x 的距离比 y 到它的距离更远，可知 y 不是从 x 开始的 BFS 最后发现的顶点，产生矛盾。因此，这种情况不可能发生。

<a id="b8"></a>

- x 在路径 w ⇝ y 上。由于 w 是从 x 开始的 BFS 在路径 u ⇝ v 上最先发现的顶点，该路径上的其他顶点都不可能在路径 x ⇝ w 上，否则从 x 开始的 BFS 就会在 w 之前发现该顶点：

<a id="b9"></a>

![Diagram from Solution to Exercise 20.2-8](../../assets/supfig/c174.svg)

<a id="b10"></a>

在这种情况下，有 δ(w, y) ≥ δ(x, y)。由于 y 是从 x 开始的 BFS 最后发现的顶点，故 δ(x, y) ≥ δ(x, u)。由于路径 x ⇝ u 包含子路径 w ⇝ u，故 δ(x, u) ≥ δ(w, u)。合并这些不等式得到 δ(w, y) ≥ δ(x, y) ≥ δ(x, u) ≥ δ(w, u)，从而 δ(w, y) ≥ δ(w, u)。由于路径 v ⇝ w 不是 u ⇝ y 的子路径，可以在两边同时加上 δ(v, w)，得到 δ(y, v) = δ(v, y) = δ(v, w) + δ(w, y) ≥ δ(v, w) + δ(w, u) = δ(v, u) = δ(u, v)，从而 δ(y, v) ≥ δ(u, v)。

<a id="b11"></a>

由于直径等于 δ(u, v)，有 δ(y, v) ≤ δ(u, v)，因此 δ(y, v) =

<a id="b12"></a>

$$
δ(u,\allowbreak  v) .
$$

<a id="b13"></a>

- w 在路径 x ⇝ y 上。与上一种情况一样，路径 u ⇝ v 上的其他顶点都不可能在路径 x ⇝ w 上，否则从 x 开始的 BFS 就会在 w 之前发现这样的顶点：

<a id="b14"></a>

![Diagram from Solution to Exercise 20.2-8](../../assets/supfig/c175.svg)

<a id="b15"></a>

由于 x ⇝ w 是 x ⇝ y 和 x ⇝ u 的公共子路径，且 y 是从 x 开始的 BFS 最后发现的顶点，必有 δ(x, w) + δ(w, y) = δ(x, y) ≥ δ(x, u) = δ(x, w) + δ(w, u)。两边同减 δ(x, w)，得到 δ(w, y) ≥ δ(w, u)。由于直径等于 δ(v, u)，有 δ(v, u) ≥ δ(v, y)。于是 δ(v, w) + δ(w, u) = δ(v, u) ≥ δ(v, y) = δ(v, w) + δ(w, y)，两边同减 δ(v, w)，得到 δ(w, u) ≥ δ(w, y)。由 δ(w, y) ≥ δ(w, u) 和 δ(w, u) ≥ δ(w, y) 可知 δ(w, y) = δ(w, u)。现在，在两边重新加上 δ(v, w)，得到

<a id="b16"></a>

$$
δ(y,\allowbreak  v) = δ(v,\allowbreak  y) = δ(v,\allowbreak  w) + δ(w,\allowbreak  y) = δ(v,\allowbreak  w) + δ(w,\allowbreak  u) = δ(v,\allowbreak  u) =
$$

<a id="b17"></a>

δ(u, v)。（断言证毕）∎

<a id="b18"></a>

由于直径等于 δ(u, v)，有 δ(y, z) ≤ δ(u, v)。又由于 z 是从 y 开始的 BFS 最后发现的顶点，故 δ(y, z) ≥ δ(y, v)，得到 δ(y, v) ≤ δ(y, z) ≤ δ(u, v)。由我们的断言 δ(y, v) = δ(u, v)，这个不等式只能取等号，得到 δ(u, v) = δ(y, z)，因此直径等于 δ(y, z)。

<a id="b19"></a>

所以，求直径需要执行两次 BFS，每次耗时 Θ(V + E)。由于 T 是树，|E| = |V | − 1，因此总时间仅为 Θ(V)。
