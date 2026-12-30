# Solution to Exercise 26.2-3

Source page 667 · [中文](../zh/clrs-sup-2-s-26-2-3.md) · [目录](../目录.md)

[Question](clrs-26-2.md#b27)

<a id="b0"></a>

```
P-FAST-MATRIX-MULTIPLY(A, B, C, n)
  parallel for i = 1 to n
    parallel for j = 1 to n
      c_{ij} = c_{ij} + MATRIX-MULT-SUBLOOP(A, B, i, j, 1, n)
```

<a id="b1"></a>

```
MATRIX-MULT-SUBLOOP(A, B, i, j, k, k′)
  if k == k′
    return a_{ik}b_{kj}
  else mid = ⌊(k + k′)/2⌋
    lower-half = spawn MATRIX-MULT-SUBLOOP(A, B, i, j, k, mid)
    upper-half = MATRIX-MULT-SUBLOOP(A, B, i, j, mid + 1, k′)
    sync
    return lower-half + upper-half
```

<a id="b2"></a>

We calculate the work T<sub>1</sub>(n) of `P-FAST-MATRIX-MULTIPLY` by computing the running time of its serialization, i.e., by replacing the <strong>parallel for</strong> loops by ordinary <strong>for</strong> loops. Therefore, we have T<sub>1</sub>(n) = n<sup>2</sup> T′<sub>1</sub>(n), where T′<sub>1</sub>(n) denotes the work of `MATRIX-MULT-SUBLOOP` to compute a given output entry c<sub>ij</sub>. The work of `MATRIX-MULT-SUBLOOP` is given by the recurrence

<a id="b3"></a>

$$
T'_{1}(n) = 2T'_{1}\left(\frac{n}{2}\right) + \Theta (1).
$$

<a id="b4"></a>

By applying case 1 of the master theorem, we have T′<sub>1</sub>(n) = Θ(n). Therefore,

<a id="b5"></a>

$$
T_{1}(n) = \Theta (n^{3}) .
$$

<a id="b6"></a>

To calculate the span, we use

<a id="b7"></a>

T<sub>∞</sub>(n) = Θ(lg n) + max {<em>iter</em><sub>∞</sub>(i): 1 ≤ i ≤ n}.

<a id="b8"></a>

Note that each iteration of the outer <strong>parallel for</strong> loop does the same amount of work: it calls the inner <strong>parallel for</strong> loop. Similarly, each iteration of the inner <strong>parallel for</strong> loop calls procedure `MATRIX-MULT-SUBLOOP` with the same parameters, except for the indices i and j. Because `MATRIX-MULT-SUBLOOP` recursively halves the space between its last two parameters (1 and n), does constant-time work in the base case, and spawns one of the recursive calls in parallel with the other, it has span Θ(lg n). Since each iteration of the inner <strong>parallel for</strong> loop, which has n iterations, has span Θ(lg n), the inner <strong>parallel for</strong> loop has span Θ(lg n). By similar logic, the outer <strong>parallel for</strong> loop, and hence procedure `P-FAST-MATRIX-MULTIPLY`, has span Θ(lg n) and Θ(n<sup>3</sup>/ lg n) parallelism.
