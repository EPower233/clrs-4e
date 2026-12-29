# 练习 3.2-4 解答

原版第 57 页 · [English](../en/clrs-sup-2-s-3-2-4.md) · [目录](../目录.md)

[原题](clrs-3-2.md#b94)

<a id="b0"></a>

若 f(n) = Ω(g(n))，则存在 c<sub>1</sub> &gt; 0 和 n<sub>1</sub>，使得对所有 n &gt; n<sub>1</sub> 都有 f(n) ≥ c<sub>1</sub>g(n)。此外，若 f(n) = O(g(n))，则存在 c<sub>2</sub> &gt; 0 和 n<sub>2</sub>，使得对所有 n &gt; n<sub>2</sub> 都有 f(n) ≤ c<sub>2</sub>g(n)。因此，令 n<sub>0</sub> = max {n<sub>1</sub>, n<sub>2</sub>}，则对所有 n &gt; n<sub>0</sub> 都有 c<sub>1</sub>g(n) ≤ f(n) ≤ c<sub>2</sub>g(n)，这就表明 f(n) = Θ(g(n))。

<a id="b1"></a>

反方向的证明更为简单。假设 f(n) = Θ(g(n))，则存在 c<sub>1</sub>, c<sub>2</sub> &gt; 0 和 n<sub>0</sub>，使得 c<sub>1</sub>g(n) ≤ f(n) ≤ c<sub>2</sub>g(n)。由此立即可得 f(n) = Ω(g(n)) 以及 f(n) = O(g(n))。
