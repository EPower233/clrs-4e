# Solution to Exercise 26.1-7

Source page 665 · [中文](../zh/clrs-sup-2-s-26-1-7.md) · [目录](../目录.md)

[Question](clrs-26-1.md#b133)

<a id="b0"></a>

```
FAST-MAT-VEC(A, x, n)
  let y be a new vector of length n
  parallel for i = 1 to n
    y_{i} = 0
  parallel for i = 1 to n
    y_{i} = MAT-SUB-LOOP(A, x, i, 1, n)
  return y
```

<a id="b1"></a>

```
MAT-SUB-LOOP(A, x, i, j, j′)
  if j == j′
    return a_{ij}x_{j}
  else mid = ⌊(j + j′)/2⌋
    lower-half = spawn MAT-SUB-LOOP(A, x, i, j, mid)
    upper-half = MAT-SUB-LOOP(A, x, i, mid + 1, j′)
    sync
    return lower-half + upper-half
```

<a id="b2"></a>

We calculate the work T<sub>1</sub>(n) of `FAST-MAT-VEC` by computing the running time of its serialization, i.e., by replacing the <strong>parallel for</strong> loop by an ordinary <strong>for</strong> loop. Therefore, we have T<sub>1</sub>(n) = n T′<sub>1</sub>(n), where T′<sub>1</sub>(n) denotes the work of `MAT-SUB-LOOP` to compute a given output entry y<sub>i</sub>. The work of `MAT-SUB-LOOP` is given by the recurrence

<a id="b3"></a>

$$
T'_{1}(n) = 2T'_{1}\left(\frac{n}{2}\right) + \Theta (1).
$$

<a id="b4"></a>

By applying case 1 of the master theorem, we have T′<sub>1</sub>(n) = Θ(n). Therefore,

<a id="b5"></a>

$$
T_{1}(n) = \Theta (n^{2}) .
$$

<a id="b6"></a>

To calculate the span, we use

<a id="b7"></a>

T<sub>∞</sub>(n) = Θ(lg n) + max {<em>iter</em><sub>∞</sub>(i): 1 ≤ i ≤ n}.

<a id="b8"></a>

Note that each iteration of the second <strong>parallel for</strong> loop calls procedure `MAT-SUB-LOOP` with the same parameters, except for the index i. Because `MAT-SUB-LOOP` recursively halves the space between its last two parameters (1 and n), does constant-time work in the base case, and spawns one of the recursive calls in parallel with the other, it has span Θ(lg n). The procedure `FAST-MAT-VEC`, therefore, has a span of Θ(lg n) and Θ(n<sup>2</sup>/ lg n) parallelism.
