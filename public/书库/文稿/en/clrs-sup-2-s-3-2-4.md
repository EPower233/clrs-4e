# Solution to Exercise 3.2-4

Source page 57 · [中文](../zh/clrs-sup-2-s-3-2-4.md) · [目录](../目录.md)

[Question](clrs-3-2.md#b94)

<a id="b0"></a>

If f(n) = Ω(g(n)) then there exist c<sub>1</sub> &gt; 0 and n<sub>1</sub> such that f(n) ≥ c<sub>1</sub>g(n) for all n &gt; n<sub>1</sub>. Furthermore, if f(n) = O(g(n)) then there exist c<sub>2</sub> &gt; 0 and n<sub>2</sub> such that f(n) ≤ c<sub>2</sub>g(n) for all n &gt; n<sub>2</sub>. Therefore, if we set n<sub>0</sub> = max {n<sub>1</sub>, n<sub>2</sub>}, then for all n &gt; n<sub>0</sub>, we have c<sub>1</sub>g(n) ≤ f(n) ≤ c<sub>2</sub>g(n), which shows that f(n) = Θ(g(n)).

<a id="b1"></a>

The other direction is even simpler. Suppose f(n) = Θ(g(n)). Then there exist c<sub>1</sub>, c<sub>2</sub> &gt; 0 and n<sub>0</sub> such that c<sub>1</sub>g(n) ≤ f(n) ≤ c<sub>2</sub>g(n), which immediately shows that f(n) = Ω(g(n)), as well as f(n) = O(g(n)).
