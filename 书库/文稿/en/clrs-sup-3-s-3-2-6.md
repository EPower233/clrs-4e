# Solution to Exercise 3.2-6

Source page 27 · [中文](../zh/clrs-sup-3-s-3-2-6.md) · [目录](../目录.md)

[Question](clrs-3-2.md#b96)

<a id="b0"></a>

Suppose that f(n) ∈ o(g(n)). Then, for any positive constant c &gt; 0, there exists a constant n<sub>0</sub> &gt; 0 such that 0 ≤ f(n) &lt; cg(n) for all n ≥ n<sub>0</sub>. Now suppose that f(n) ∈ ω(g(n)) as well. Then, for any positive constant c &gt; 0, there exists a constant n′<sub>0</sub> &gt; 0 such that 0 ≤ cg(n) &lt; f(n) for all n ≥ n′<sub>0</sub>. Fix some positive constant c, and let n′′<sub>0</sub> = max {n<sub>0</sub>, n′<sub>0</sub>}. Then we would have, for all n ≥ n′′<sub>0</sub>, both 0 ≤ f(n) &lt; cg(n) and 0 ≤ cg(n) &lt; f(n), a contradiction.
