# 35 Approximation Algorithms

Source pages 1423–1426 · [中文](../zh/clrs-35.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-35-1.md#b0) · [Manual](clrs-sup-2-l-35-1.md#b0)

参校 · 中文第 3 版 · 第35章 近似算法 · 第 665 页

<a id="b0"></a>

Many problems of practical significance are NP-complete, yet they are too important to abandon merely because nobody knows how to find an optimal solution in polynomial time. Even if a problem is NP-complete, there may be hope. You have at least three options to get around NP-completeness. First, if the actual inputs are small, an algorithm with exponential running time might be fast enough. Second, you might be able to isolate important special cases that you can solve in polynomial time. Third, you can try to devise an approach to find a <em>near-optimal</em> solution in polynomial time (either in the worst case or the expected case). In practice, near-optimality is often good enough. We call an algorithm that returns near-optimal solutions an <strong><em>approximation algorithm</em></strong>. This chapter presents polynomial-time approximation algorithms for several NP-complete problems.

<a id="b1"></a>

### Performance ratios for approximation algorithms

<a id="b2"></a>

Suppose that you are working on an optimization problem in which each potential solution has a positive cost, and you want to find a near-optimal solution. Depending on the problem, you could define an optimal solution as one with maximum possible cost or as one with minimum possible cost, which is to say that the problem might be either a maximization or a minimization problem.

<a id="b3"></a>

We say that an algorithm for a problem has an <strong><em>approximation ratio</em></strong> of <em>ρ</em>(<em>n</em>) if, for any input of size <em>n</em>, the cost <em>C</em> of the solution produced by the algorithm is within a factor of <em>ρ</em>(<em>n</em>) of the cost <em>C</em><sup>\*</sup> of an optimal solution:

<a id="b4"></a>

$$
\max\left\{\frac{C}{C^*},\frac{C^*}{C}\right\}\le\rho(n).\tag{35.1}
$$

<a id="b5"></a>

If an algorithm achieves an approximation ratio of <em>ρ</em>(<em>n</em>), we call it a <strong><em>ρ</em></strong><strong>(<em>n</em>)<em>-approximation algorithm</em></strong>. The definitions of approximation ratio and <em>ρ</em>(<em>n</em>)-approximation algorithm apply to both minimization and maximization problems. For a maximization problem, 0 &lt; <em>C</em> ≤ <em>C</em><sup>\*</sup>, and the ratio <em>C</em><sup>\*</sup>/<em>C</em> gives the factor by which the cost of an optimal solution is larger than the cost of the approximate solution. Similarly, for a minimization problem, 0 &lt; <em>C</em><sup>\*</sup> ≤ <em>C</em>, and the ratio <em>C</em>/<em>C</em><sup>\*</sup> gives the factor by which the cost of the approximate solution is larger than the cost of an optimal solution. Because we assume that all solutions have positive cost, these ratios are always well defined. The approximation ratio of an approximation algorithm is never less than 1, since <em>C</em>/<em>C</em><sup>\*</sup> ≤ 1 implies <em>C</em><sup>\*</sup>/<em>C</em> ≥ 1. Therefore, a 1-approximation algorithm[<sup>1</sup>](clrs-35-notes.md#b8) produces an optimal solution, and an approximation algorithm with a large approximation ratio may return a solution that is much worse than optimal.

<a id="b6"></a>

For many problems, we know of polynomial-time approximation algorithms with small constant approximation ratios, although for other problems, the best known polynomial-time approximation algorithms have approximation ratios that grow as functions of the input size <em>n</em>. An example of such a problem is the set-cover problem presented in [Section 35.3](clrs-35-3.md).

<a id="b7"></a>

Some polynomial-time approximation algorithms can achieve increasingly better approximation ratios by using more and more computation time. For such problems, you can trade computation time for the quality of the approximation. An example is the subset-sum problem studied in [Section 35.5](clrs-35-5.md). This situation is important enough to deserve a name of its own.

<a id="b8"></a>

An <strong><em>approximation scheme</em></strong> for an optimization problem is an approximation algorithm that takes as input not only an instance of the problem, but also a value <em>ϵ</em> &gt; 0 such that for any fixed <em>ϵ</em>, the scheme is a (1 + <em>ϵ</em>)-approximation algorithm. We say that an approximation scheme is a <strong><em>polynomial-time approximation scheme</em></strong> if for any fixed <em>ϵ</em> &gt; 0, the scheme runs in time polynomial in the size <em>n</em> of its input instance.

<a id="b9"></a>

The running time of a polynomial-time approximation scheme can increase very rapidly as <em>ϵ</em> decreases. For example, the running time of a polynomial-time approximation scheme might be <em>O</em>(<em>n</em><sup>2/<em>ϵ</em></sup>). Ideally, if <em>ϵ</em> decreases by a constant factor, the running time to achieve the desired approximation should not increase by more than a constant factor (though not necessarily the same constant factor by which <em>ϵ</em> decreased).

<a id="b10"></a>

We say that an approximation scheme is a <strong><em>fully polynomial-time approximation scheme</em></strong> if it is an approximation scheme and its running time is polynomial in both 1/<em>ϵ</em> and the size <em>n</em> of the input instance. For example, the scheme might have a running time of <em>O</em>((1/<em>ϵ</em>)<sup>2</sup><em>n</em><sup>3</sup>). With such a scheme, any constant-factor decrease in <em>ϵ</em> comes with a corresponding constant-factor increase in the running time.

<a id="b11"></a>

### Chapter outline

<a id="b12"></a>

The first four sections of this chapter present some examples of polynomial-time approximation algorithms for NP-complete problems, and the fifth section gives a fully polynomial-time approximation scheme. We begin in [Section 35.1](clrs-35-1.md) with a study of the vertex-cover problem, an NP-complete minimization problem that has an approximation algorithm with an approximation ratio of 2. [Section 35.2](clrs-35-2.md) looks at a version of the traveling-salesperson problem in which the cost function satisfies the triangle inequality and presents an approximation algorithm with an approximation ratio of 2. The section also shows that without the triangle inequality, for any constant <em>ρ</em> ≥ 1, a <em>ρ</em>-approximation algorithm cannot exist unless P = NP. [Section 35.3](clrs-35-3.md) applies a greedy method as an effective approximation algorithm for the set-covering problem, obtaining a covering whose cost is at worst a logarithmic factor larger than the optimal cost. [Section 35.4](clrs-35-4.md) uses randomization and linear programming to develop two more approximation algorithms. The section first defines the optimization version of 3-CNF satisfiability and gives a simple randomized algorithm that produces a solution with an expected approximation ratio of 8/7. Then [Section 35.4](clrs-35-4.md) examines a weighted variant of the vertex-cover problem and exhibits how to use linear programming to develop a 2-approximation algorithm. Finally, [Section 35.5](clrs-35-5.md) presents a fully polynomial-time approximation scheme for the subset-sum problem.
