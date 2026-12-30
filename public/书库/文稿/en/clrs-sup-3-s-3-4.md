# Solution to Problem 3-4

Source pages 32–33 · [中文](../zh/clrs-sup-3-s-3-4.md) · [目录](../目录.md)

[Question](clrs-3-problems.md#b16)

<a id="b0"></a>

<strong><em>a.</em></strong> The conjecture is false. For example, let f(n) = n and g(n) = n<sup>2</sup>. Then f(n) = O(g(n)), but g(n) is not O(f(n)).

<a id="b1"></a>

<strong><em>b.</em></strong> The conjecture is false. Again, let f(n) = n and g(n) = n<sup>2</sup>. Then the conjecture would be saying that n + n<sup>2</sup> = Θ(n), which is false.

<a id="b2"></a>

<strong><em>c.</em></strong> The conjecture is true. Since f(n) = O(g(n)) and f(n) ≥ 1 for sufficiently large n, there are some positive constants c and n<sub>0</sub> such that 1 ≤ f(n) ≤ cg(n) for all n ≥ n<sub>0</sub>, which implies 0 ≤ lg f(n) ≤ lg c + lg g(n). Without loss of generality, assume that c &gt; 1/2, so that lg c &gt; −1. Define the constant d = 1 + lg c &gt; 0. Then, we have

<a id="b3"></a>

$$
\begin{aligned}\lg f(n)&\le\lg c+\lg g(n)\\&=\left(1+\frac{\lg c}{\lg g(n)}\right)\lg g(n)\end{aligned}
$$

<a id="b4"></a>

$$
\le(1+\lg c)\lg g(n)
$$

(because lg g(n) ≥ 1)

<a id="b5"></a>

$$
= d \lg  g(n),\allowbreak
$$

<a id="b6"></a>

and so there exist positive constants d and n<sub>0</sub> such that 0 ≤ lg f(n) ≤ d lg g(n) for n ≥ n<sub>0</sub>. Thus, lg f(n) = O(lg g(n)).

<a id="b7"></a>

<strong><em>d.</em></strong> The conjecture is false. For example, let f(n) = 2n and g(n) = n. Then f(n) = O(g(n)), but 2<sup>f(n)</sup> = 2<sup>2n</sup> and 2<sup>g(n)</sup> = 2<sup>n</sup>, so that 2<sup>f(n)</sup> is not O(2<sup>g(n)</sup>).

<a id="b8"></a>

<strong><em>e.</em></strong> The conjecture is false. For example, let f(n) = 1/n, so that f(n)<sup>2</sup> = 1/n<sup>2</sup>. It is not the case that 1/n = O(1/n<sup>2</sup>).

<a id="b9"></a>

<strong><em>f.</em></strong> The conjecture is true, by transpose symmetry on page 62.

<a id="b10"></a>

<strong><em>g.</em></strong> The conjecture is false. Let f(n) = 2<sup>n</sup>. It is not the case that 2<sup>n</sup> is Θ(2<sup>n/2</sup>).

<a id="b11"></a>

<strong><em>h.</em></strong> The conjecture is true. Let g(n) be any function in o(f(n)). Then there exists a constant n<sub>0</sub> &gt; 0 such that for any positive constant c &gt; 0 and all n ≥ n<sub>0</sub>, we have 0 ≤ g(n) &lt; cf(n). Since f(n) + g(n) ≥ f(n), we have f(n) + g(n) = Ω(f(n)). For the upper bound, choose the n<sub>0</sub> used for g(n) and choose any constant c &gt; 0. Then, we have

<a id="b12"></a>

$$
\begin{aligned}0&\le f(n)+g(n)\\&<f(n)+cf(n)\\&=(1+c)f(n)\\&\le c'f(n)\end{aligned}
$$

<a id="b13"></a>

for the constant c′ = 1 + c. Therefore, f(n) + g(n) = O(f(n)), so that

<a id="b14"></a>

$$
f(n) + g(n) = \Theta (f(n)) .
$$
