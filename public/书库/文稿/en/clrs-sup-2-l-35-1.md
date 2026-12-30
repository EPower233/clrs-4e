# Chapter 35 overview

Source pages 718–719 · [中文](../zh/clrs-sup-2-l-35-1.md) · [目录](../目录.md)

[Textbook](clrs-35.md#b0)

<a id="b0"></a>

What to do about the optimization versions of NP-complete problems? We cannot just give up, because some of them are too important to ignore.

<a id="b1"></a>

- Run an optimal, but exponential-time, algorithm on only small inputs.

<a id="b2"></a>

- Find special cases that can be solved in polynomial time.

<a id="b3"></a>

- Use an algorithm that produces a solution that might not be optimal, but is close enough: an <strong><em>approximation algorithm</em></strong>.

<a id="b4"></a>

### Performance ratios

<a id="b5"></a>

When an approximation algorithm produces a solution, how good is the solution? How close to optimal is it?

<a id="b6"></a>

- The problem could be a maximization problem, or it could be a minimization problem.

<a id="b7"></a>

- If the input has size n, the solution cost of the approximation algorithm is C, and the optimal solution cost is C<sup>∗</sup>, then the algorithm has a ρ(n) <strong><em>approxima</em><em>tion ratio</em></strong> if

<a id="b8"></a>

$$
\max\left\{\frac{C}{C^\ast},\frac{C^\ast}{C}\right\}\le\rho(n).
$$

<a id="b9"></a>

We call the algorithm a ρ(n)<strong><em>-approximation algorithm</em></strong>.

<a id="b10"></a>

- Taking both ratios gives us ρ(n) ≥ 1 regardless of whether it’s a maximization or minimization problem. The solution is optimal if and only if ρ(n) = 1.

<a id="b11"></a>

We’ll see two approximation algorithms for minimization, each a 2-approximation algorithm. \[So that ρ(n) is a constant.\]

<a id="b12"></a>

The book covers other types of approximation algorithms, where if you use more time, you can get a tighter approximation.

<a id="b13"></a>

- An <strong><em>approximation scheme</em></strong> is an approximation algorithm that takes as input an instance of a problem plus a parameter ϵ &gt; 0 such that for fixed ϵ, the scheme is a (1 + ϵ)-approximation algorithm.

<a id="b14"></a>

- It’s a <strong><em>polynomial-time approximation scheme</em></strong> if for fixed ϵ &gt; 0, it runs in time polynomial in the input size n.

<a id="b15"></a>

But as ϵ decreases (approximation gets tighter), the running time can increase quickly, e.g., O(n<sup>2/ϵ</sup>).
