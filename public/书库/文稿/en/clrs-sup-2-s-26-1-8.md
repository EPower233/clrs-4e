# Solution to Exercise 26.1-8

Source pages 665–666 · [中文](../zh/clrs-sup-2-s-26-1-8.md) · [目录](../目录.md)

[Question](clrs-26-1.md#b134)

<a id="b0"></a>

We analyze the work of `P-TRANSPOSE`, as usual, by computing the running time of its serialization, where we replace both the <strong>parallel for</strong> loops with simple <strong>for</strong> loops. We can compute the work of `P-TRANSPOSE` using the summation

<a id="b1"></a>

$$
\begin{aligned}T_1(n)&=\Theta\left(\sum_{j=2}^n(j-1)\right)\\&=\Theta\left(\sum_{j=1}^{n-1}j\right)\\&=\Theta(n^2).\end{aligned}
$$

<a id="b2"></a>

The span of `P-TRANSPOSE` is determined by the span of the doubly nested <strong>parallel for</strong> loops. Although the number of iterations of the inner loop depends on the value of the variable j of the outer loop, each iteration of the inner loop does constant work. Let <em>iter</em><sub>∞</sub>(j) denote the span of the j th iteration of the outer loop and <em>iter</em>′<sub>∞</sub>(i) denote the span of the ith iteration of the inner loop. We characterize the span T<sub>∞</sub>(n) of `P-TRANSPOSE` as

<a id="b3"></a>

T<sub>∞</sub>(n) = Θ(lg n) + max {<em>iter</em><sub>∞</sub>(j): 2 ≤ j ≤ n}.

<a id="b4"></a>

The maximum occurs when j = n, and in this case,

<a id="b5"></a>

<em>iter</em><sub>∞</sub>(n) = Θ(lg n) + max {<em>iter</em>′<sub>∞</sub>(i): 1 ≤ i ≤ n − 1}.

<a id="b6"></a>

As we noted, each iteration of the inner loop does constant work, and therefore <em>iter</em>′<sub>∞</sub>(i) = Θ(1) for all i. Thus, we have

<a id="b7"></a>

$$
\begin{aligned}T_{\infty}(n)&=\Theta(\lg n)+\Theta(\lg n)+\Theta(1)\\&=\Theta(\lg n).\end{aligned}
$$

<a id="b8"></a>

Since the work `P-TRANSPOSE` is Θ(n<sup>2</sup>) and its span is Θ(lg n), the parallelism of `P-TRANSPOSE` is Θ(n<sup>2</sup>/ lg n).
