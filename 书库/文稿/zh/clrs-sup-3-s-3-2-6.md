# 练习 3.2-6 解答

原版第 27 页 · [English](../en/clrs-sup-3-s-3-2-6.md) · [目录](../目录.md)

[原题](clrs-3-2.md#b96)

<a id="b0"></a>

假设 f(n) ∈ o(g(n))，则对任意正常数 c &gt; 0，都存在常数 n<sub>0</sub> &gt; 0，使得对所有 n ≥ n<sub>0</sub> 都有 0 ≤ f(n) &lt; cg(n)。现在再假设 f(n) ∈ ω(g(n))，则对任意正常数 c &gt; 0，都存在常数 n′<sub>0</sub> &gt; 0，使得对所有 n ≥ n′<sub>0</sub> 都有 0 ≤ cg(n) &lt; f(n)。固定某个正常数 c，令 n′′<sub>0</sub> = max {n<sub>0</sub>, n′<sub>0</sub>}。于是，对所有 n ≥ n′′<sub>0</sub> 同时有 0 ≤ f(n) &lt; cg(n) 和 0 ≤ cg(n) &lt; f(n)，矛盾。
