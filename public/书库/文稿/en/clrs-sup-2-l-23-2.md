# Shortest paths and matrix multiplication

Source pages 578–581 · [中文](../zh/clrs-sup-2-l-23-2.md) · [目录](../目录.md)

[Textbook](clrs-23-1.md#b0)

<a id="b0"></a>

Assume that G is given as adjacency matrix of weights: W = (w<sub>ij</sub>), with vertices numbered 1 to n.

<a id="b1"></a>

$$
w_{ij}=\begin{cases}0&\text{if }i=j,\\\text{weight of edge }(i,j)&\text{if }i\ne j,(i,j)\in E,\\\infty&\text{if }i\ne j,(i,j)\notin E.\end{cases}
$$

<a id="b2"></a>

Won’t worry about predecessors—see book.

<a id="b3"></a>

Will use dynamic programming at first.

<a id="b4"></a>

#### Optimal substructure

<a id="b5"></a>

Recall: subpaths of shortest paths are shortest paths.

<a id="b6"></a>

#### Recursive solution

<a id="b7"></a>

Let l<sup>(r)</sup><sub>ij</sub> = weight of shortest path i ⇝ j that contains ≤ r edges.

<a id="b8"></a>

- r = 0 ⇒ there is a shortest path i ⇝ j with ≤ r edges if and only if i = j

<a id="b9"></a>

$$
\Rightarrow l_{ij}^{(0)}=\begin{cases}0&\text{if }i=j,\\\infty&\text{if }i\ne j.\end{cases}
$$

<a id="b10"></a>

- r ≥ 1

<a id="b11"></a>

$$
\Rightarrow l_{ij}^{(r)}=\min\left\{l_{ij}^{(r-1)},\min\left\{l_{ik}^{(r-1)}+w_{kj}:1\le k\le n\right\}\right\}
$$

<a id="b12"></a>

(k ranges over all possible predecessors of j)

<a id="b13"></a>

$$
\begin{aligned}&=\min\left\{l_{ik}^{(r-1)}+w_{kj}:\;\mathord{1\le k\le n}\right\}\\&\quad \text{(since }w_{jj}=0\text{ for all }j\text{)}.\end{aligned}
$$

<a id="b14"></a>

- Observe that when r = 1, must have l<sup>(1)</sup><sub>ij</sub> = w<sub>ij</sub>.

<a id="b15"></a>

Conceptually, when the path is restricted to at most 1 edge, the weight of the shortest path i ⇝ j must be w<sub>ij</sub>.

<a id="b16"></a>

And the math works out, too:

<a id="b17"></a>

$$
l_{ij}^{(1)}=\min\left\{l_{ik}^{(0)}+w_{kj}:1\le k\le n\right\}
$$

<a id="b18"></a>

$$
=l_{ii}^{(0)}+w_{ij}
$$

(l<sup>(0)</sup><sub>ii</sub> is the only non-∞ among l<sup>(0)</sup><sub>ik</sub>)

<a id="b19"></a>

$$
= w_{ij}.
$$

<a id="b20"></a>

All simple shortest paths contain ≤ n − 1 edges

<a id="b21"></a>

$$
⇒ δ(i,\allowbreak  j) = l^{(n-1)}_{ij}   = l^{(n)}_{ij} = l^{(n+1)}_{ij}   = \cdots
$$

<a id="b22"></a>

#### Compute a solution bottom-up

<a id="b23"></a>

Compute L<sup>(1)</sup>, L<sup>(2)</sup>, …, L<sup>(n−1)</sup>.

<a id="b24"></a>

Start with L<sup>(1)</sup> = W, since l<sup>(1)</sup><sub>ij</sub> = w<sub>ij</sub>.

<a id="b25"></a>

Go from L<sup>(r −1)</sup> to L<sup>(r)</sup>:

<a id="b26"></a>

```
EXTEND-SHORTEST-PATHS(L^{(r −1)}, W, L^{(r)}, n)
  // Assume that the elements of L^{(r)} are initialized to ∞.
  for i = 1 to n
    for j = 1 to n
      for k = 1 to n
        l_{ij}^{(r)}=\min\left\{l_{ij}^{(r)},l_{ik}^{(r-1)}+w_{kj}\right\}
```

<a id="b27"></a>

Compute each L<sup>(r)</sup>:

<a id="b28"></a>

```
SLOW-APSP(W, L^{(0)}, n)
  let L = (l_{ij}) and M = (m_{ij}) be new n × n matrices
  L = L^{(0)}
  for r = 1 to n − 1
    M = ∞  // initialize M
    EXTEND-SHORTEST-PATHS(L, W, M, n)
    L = M
  return L
```

<a id="b29"></a>

#### Time

<a id="b30"></a>

- `EXTEND-SHORTEST-PATHS`: Θ(n<sup>3</sup>).

<a id="b31"></a>

- `SLOW-ALL-APSP`: Θ(n<sup>4</sup>).

<a id="b32"></a>

#### Observation

<a id="b33"></a>

`EXTEND-SHORTEST-PATHS` is like matrix multiplication. Make the following substitutions in the equation

$$
\begin{aligned}l_{ij}^{(r)}&=\min\left\{l_{ik}^{(r-1)}+w_{kj}:\;\mathord{1\le k\le n}\right\}\,:\end{aligned}
$$

<a id="b34"></a>

|   |   |   |
| --- | --- | --- |
| l<sup>(r −1)</sup> | → | a |
| w | → | b |
| l<sup>(r)</sup> | → | c |
| min | → | + |
| + | → | ⋅ |

<a id="b35"></a>

You get $c_{ij}=\sum^{n}_{k=1}a_{ik}\cdot b_{kj}$, which is the equation for computing c<sub>ij</sub> in matrix multiplication.

<a id="b36"></a>

Making these changes to `EXTEND-SHORTEST-PATHS` and replacing ∞ (identity for min) with 0 (identity for +) gives a procedure for matrix multiplication:

<a id="b37"></a>

```
for i = 1 to n
  for j = 1 to n
    for k = 1 to n
      c_{ij} = c_{ij} + a_{ik} ⋅ b_{kj}
```

<a id="b38"></a>

So, we can view `EXTEND-SHORTEST-PATHS` as just like matrix multiplication!

<a id="b39"></a>

Why do we care?

<a id="b40"></a>

Because our goal is to compute L<sup>(n−1)</sup> as fast as we can. Don’t need to compute <em>all</em> the intermediate L<sup>(1)</sup>, L<sup>(2)</sup>, L<sup>(3)</sup>, …, L<sup>(n−2)</sup>.

<a id="b41"></a>

Suppose we had a matrix A and we wanted to compute A<sup>n−1</sup> (like calling `EXTEND-SHORTEST-PATHS` n − 1 times).

<a id="b42"></a>

Could compute A, A<sup>2</sup>, A<sup>4</sup>, A<sup>8</sup>, …

<a id="b43"></a>

If we knew A<sup>r</sup> = A<sup>n−1</sup> for all r ≥ n − 1, could just finish with A<sup>r</sup>, where r is the smallest power of 2 that is ≥ n − 1 (r = 2<sup>⌈lg(n−1)⌉</sup>).

<a id="b44"></a>

```
FASTER-ALL-PAIRS-SHORTEST-PATHS(W, n)
  let L and M be new n × n matrices
  L = W
  r = 1
  while r < n − 1
    M = ∞  // initialize M
    EXTEND-SHORTEST-PATHS(L, L, M, n)  // compute M = L²
    r = 2r
    L = M  // ready for the next iteration
  return L
```

<a id="b45"></a>

OK to overshoot, since products don’t change after L<sup>(n−1)</sup>.

<a id="b46"></a>

#### Time

<a id="b47"></a>

$$
\Theta (n^{3} \lg  n) .
$$
