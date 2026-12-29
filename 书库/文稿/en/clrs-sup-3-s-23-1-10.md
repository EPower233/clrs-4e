# Solution to Exercise 23.1-10

Source pages 340–342 · [中文](../zh/clrs-sup-3-s-23-1-10.md) · [目录](../目录.md)

[Question](clrs-23-1.md#b58)

<a id="b0"></a><a id="b1"></a>

Run `SLOW-APSP` on the graph. Look at the diagonal elements of L<sup>(r)</sup>. Return the first value of r for which one (or more) of the diagonal elements (l<sup>(r)</sup><sub>ii</sub>) is negative. If r reaches n + 1, then stop and declare that there are no negative-weight cycles.

<a id="b2"></a>

Let the number of edges in a minimum-length negative-weight cycle be r<sup>∗</sup>, where r<sup>∗</sup> = ∞ if the graph has no negative-weight cycles.

<a id="b3"></a>

#### Correctness

<a id="b4"></a><a id="b5"></a><a id="b6"></a>

Let’s assume that for some value r<sup>∗</sup> ≤ n and some value of i, we find that $l^{(r^{\ast})}_{ii}<0$. Then the graph has a cycle with r<sup>∗</sup> edges that goes from vertex i to itself, and this cycle has negative weight (stored in $l^{(r^{\ast})}_{ii}$). This is the minimum-length negative-weight cycle because `SLOW-APSP` computes all paths of 1 edge, then all paths of 2 edges, and so on, and all cycles shorter than r<sup>∗</sup> edges were checked before and did not have negative weight. Now assume that for all r ≤ n, there is no negative l<sup>(r)</sup><sub>ii</sub> element. Then, there is no negative-weight cycle in the graph, because all cycles have length at most n.

<a id="b7"></a>

#### Time

<a id="b8"></a>

O(n<sup>4</sup>). More precisely, Θ(n<sup>3</sup> ⋅ min {n, r<sup>∗</sup>}).

<a id="b9"></a>

### Faster solution

<a id="b10"></a>

Run `FASTER-APSP` on the graph until the first time that the matrix L<sup>(r)</sup> has one or more negative values on the diagonal, or until it has computed L<sup>(r)</sup> for some r &gt; n. If there are any negative entries on the diagonal, we know that the minimum-length negative-weight cycle has more than r/2 edges and at most r edges. We just need to binary search for the value of r<sup>∗</sup> in the range r/2 &lt; r<sup>∗</sup> ≤ r. The key observation is that on the way to computing L<sup>(r)</sup>, the procedure computed L<sup>(1)</sup>, L<sup>(2)</sup>, L<sup>(4)</sup>, L<sup>(8)</sup>,..., L<sup>(r/2)</sup>, and these matrices suffice to compute every matrix we’ll need. Here’s pseudocode:

<a id="b11"></a>

```
FIND-MIN-LENGTH-NEG-WEIGHT-CYCLE(W, n)
  let L^{(1)} = (l_{ij}) be a new n × n matrix
  L^{(1)} = W
  r = 1
  while r ≤ n and no diagonal entries of L^{(r)} are negative
    let L^{(2r)} = (l^{(2r)}_{ij}) be a new n × n matrix
    EXTEND-SHORTEST-PATHS(L^{(r)}, L^{(r)}, L^{(2r)}, n)
    r = 2r
  if r > n and no diagonal entries of L^{(r)} are negative
    return “no negative-weight cycles”
  elseif r ≤ 2
    return r
  else
    low = r/2
    high = r
    d = r/4
    while d ≥ 1
      s = low + d
      let L^{(s)} = (l^{(s)}_{ij}) be a new n × n matrix
      L^{(s)} = ∞
      EXTEND-SHORTEST-PATHS(L^{(low)}, L^{(d)}, L^{(s)}, n)
      if L^{(s)} has any negative entries on the diagonal
        high = s
      else low = s
      d = d/2
    return high
```

<a id="b12"></a>

#### Correctness

<a id="b13"></a>

If, after the first <strong>while</strong> loop, r &gt; n and no diagonal entries of L<sup>(r)</sup> are negative, then there is no negative-weight cycle. Otherwise, if r ≤ 2, then either r = 1 or r = 2, and L<sup>(r)</sup> is the first matrix with a negative entry on the diagonal. Thus, the correct value to return is r.

<a id="b14"></a>

If r &gt; 2, then we maintain an interval bracketed by the values <em>low</em> and <em>high</em>, such that the correct value r<sup>∗</sup> is in the range low &lt; r<sup>∗</sup> ≤ high. We use the following loop invariant:

<a id="b15"></a>

> <strong>Loop invariant:</strong> At the start of each iteration of the “<strong>while</strong> d ≥ 1” loop,

<a id="b16"></a>

1\. d = 2<sup>p</sup> for some integer p ≥ −1,

<a id="b17"></a>

2\.

$$
d=\frac{\mathit{high}-\mathit{low}}{2},
$$

<a id="b18"></a>

3\.

$$
\mathit{low}<r^*\le\mathit{high}.
$$

<a id="b19"></a>

<strong>Initialization:</strong> Initially, r is an integer power of 2 and r &gt; 2. Since d = r/4, we have that d is an integer power of 2 and d ≥ 1, so that d = 2<sup>p</sup> for some integer p ≥ 0. We also have (high − low)/2 = (r − (r/2))/2 = r/4 = d. Finally, L<sup>(r)</sup> has a negative entry on the diagonal and L<sup>(r/2)</sup> does not. Since low = r/2 and high = r, we have that low &lt; r<sup>∗</sup> ≤ high.

<a id="b20"></a>

<strong>Maintenance:</strong> We use <em>high</em>, <em>low</em>, and d to denote variable values in a given iteration, and high′, low′, and d′ to denote the same variable values in the next iteration. Thus, we wish to show that d = 2<sup>p</sup> for some integer p ≥ −1 implies d′ = 2<sup>p</sup>′ for some integer p′ ≥ −1, that d = (high − low)/2 implies d′ = (high′ − low′)/2, and that low &lt; r<sup>∗</sup> ≤ high implies low′ &lt; r<sup>∗</sup> ≤ high′.

<a id="b21"></a>

To see that d′ = 2<sup>p</sup>′, note that d′ = d/2, and so d = 2<sup>p −1</sup>. The condition that d ≥ 1 implies that p ≥ 0, and so p′ ≥ −1.

<a id="b22"></a>

Within each iteration, s is set to low + d, and one of the following actions occurs:

<a id="b23"></a>

- If L<sup>(s)</sup> has any negative entries on the diagonal, then high′ is set to s and d′ is set to d/2. Upon entering the next iteration, (high′ − low′)/2 = (s − low′)/2 = ((low + d) − low)/2 = d/2 = d′. Since L<sup>(s)</sup> has a negative diagonal entry, we know that r<sup>∗</sup> ≤ s. Because high′ = s and low′ = low, we have that low′ &lt; r<sup>∗</sup> ≤ high′.

<a id="b24"></a>

- If L<sup>(s)</sup> has no negative entries on the diagonal, then low′ is set to s, and d′ is set to d/2. Upon entering the next iteration, (high′ − low′)/2 = (high′ − s)/2 = (high −(low + d))/2 = (high − low)/2 − d/2 = d − d/2 = d/2 = d′. Since L<sup>(s)</sup> has no negative diagonal entries, we know that r<sup>∗</sup> &gt; s. Because low′ = s and high′ = high, we have that low′ &lt; r<sup>∗</sup> ≤ high′.

<a id="b25"></a>

<strong>Termination:</strong> At termination, d &lt; 1. Since d = 2<sup>p</sup> for some integer p ≥ −1, we must have p = −1, so that d = 1/2. By the second part of the loop invariant, if we multiply both sides by 2, we get that high − low = 2d = 1. By the third part of the loop invariant, we know that low &lt; r<sup>∗</sup> ≤ high. Since high − low = 2d = 1 and r<sup>∗</sup> &gt; low, the only possible value for r<sup>∗</sup> is <em>high</em>, which the procedure returns.

<a id="b26"></a>

#### Time

<a id="b27"></a>

If there is no negative-weight cycle, the first <strong>while</strong> loop iterates Θ(lg n) times, and the total time is Θ(n<sup>3</sup> lg n).

<a id="b28"></a>

Now suppose that there is a negative-weight cycle. We claim that upon each call `EXTEND-SHORTEST-PATHS`(L<sup>(low)</sup>, L<sup>(d)</sup>, L<sup>(s)</sup>, n), the procedure has already computed L<sup>(low)</sup> and L<sup>(d)</sup>. Initially, since low = r/2, it had already computed L<sup>(low)</sup> in the first <strong>while</strong> loop. In succeeding iterations of the second <strong>while</strong> loop, the only way that <em>low</em> changes is when it gets the value of s, and the procedure has just computed L<sup>(s)</sup>. As for L<sup>(d)</sup>, observe that d takes on the values r/4, r/8, r/16, …, 1, and again, the procedure computed all of these L matrices in the first <strong>while</strong> loop. Thus, the claim is proven. Each of the two <strong>while</strong> loops iterates Θ(lg r<sup>∗</sup>) times. Since the procedure has already computed the parameters to each call of `EXTEND-SHORTEST-PATHS`, each iteration is dominated by the Θ(n<sup>3</sup>)-time call to `EXTEND-SHORTEST-PATHS`. Thus, the total time is Θ(n<sup>3</sup> lg r<sup>∗</sup>).

<a id="b29"></a>

In general, therefore, the running time is Θ(n<sup>3</sup> lg min {n, r<sup>∗</sup>}).

<a id="b30"></a>

#### Space

<a id="b31"></a>

The slower algorithm needs to keep only three matrices at any time, and so its space requirement is Θ(n<sup>3</sup>). This faster algorithm needs to maintain Θ(lg min {n, r<sup>∗</sup>}) matrices, and so the space requirement increases to Θ(n<sup>3</sup> lg min {n, r<sup>∗</sup>}).
