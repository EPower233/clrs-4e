# 35.4 Randomization and linear programming

Source pages 1443–1449 · [中文](../zh/clrs-35-4.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-35-5.md#b0) · [Manual](clrs-sup-2-l-35-5.md#b0)

参校 · 中文第 3 版 · 35.4 随机化和线性规划 · 第 675 页

<a id="b0"></a>

This section studies two useful techniques for designing approximation algorithms: randomization and linear programming. It starts with a simple randomized algorithm for an optimization version of 3-CNF satisfiability, and then it shows how to design an approximation algorithm for a weighted version of the vertex-cover problem based on linear programming. This section only scratches the surface of these two powerful techniques. The chapter notes give references for further study of these areas.

<a id="b1"></a>

### A randomized approximation algorithm for MAX-3-CNF satisfiability

<a id="b2"></a>

Just as some randomized algorithms compute exact solutions, some randomized algorithms compute approximate solutions. We say that a randomized algorithm for a problem has an <strong><em>approximation ratio</em></strong> of <em>ρ</em>(<em>n</em>) if, for any input of size <em>n</em>, the <em>expected</em> cost <em>C</em> of the solution produced by the randomized algorithm is within a factor of <em>ρ</em>(<em>n</em>) of the cost <em>C</em><sup>\*</sup> of an optimal solution:

<a id="b3"></a>

$$
\max\left\{\frac{C}{C^*},\frac{C^*}{C}\right\}\le\rho(n).\tag{35.11}
$$

<a id="b4"></a>

We call a randomized algorithm that achieves an approximation ratio of <em>ρ</em>(<em>n</em>) a <strong><em>randomized</em></strong> <strong><em>ρ</em></strong><strong>(<em>n</em>)<em>-approximation algorithm.</em></strong> In other words, a randomized approximation algorithm is like a deterministic approximation algorithm, except that the approximation ratio is for an expected cost.

<a id="b5"></a>

A particular instance of 3-CNF satisfiability, as defined in [Section 34.4](clrs-34-4.md), may or may not be satisfiable. In order to be satisfiable, there must exist an assignment of the variables so that every clause evaluates to 1. If an instance is not satisfiable, you might instead want to know how “close” to satisfiable it is, that is, find an assignment of the variables that satisfies as many clauses as possible. We call the resulting maximization problem <strong><em>MAX-3-CNF satisfiability</em></strong>. The input to MAX-3-CNF satisfiability is the same as for 3-CNF satisfiability, and the goal is to return an assignment of the variables that maximizes the number of clauses evaluating to 1. You might be surprised that randomly setting each variable to 1 with probability 1/2 and to 0 with probability 1/2 yields a randomized 8/7-approximation algorithm, but we’re about to see why. Recall that the definition of 3-CNF satisfiability from [Section 34.4](clrs-34-4.md) requires each clause to consist of exactly three distinct literals. We now further assume that no clause contains both a variable and its negation. [Exercise 35.4-1](clrs-35-4.md#b39) asks you to remove this last assumption.

<a id="b6"></a>

> <strong><em>Theorem 35.5</em></strong>

<a id="b7"></a>

Given an instance of MAX-3-CNF satisfiability with <em>n</em> variables <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub> and <em>m</em> clauses, the randomized algorithm that independently sets each variable to 1 with probability 1/2 and to 0 with probability 1/2 is a randomized 8/7-approximation algorithm.

<a id="b8"></a>

<strong><em>Proof</em></strong> Suppose that each variable is independently set to 1 with probability 1/2 and to 0 with probability 1/2. Define, for <em>i</em> = 1, 2, … , <em>m</em>, the indicator random variable

<a id="b9"></a>

<em>Y</em><sub><em>i</em></sub> = I {clause <em>i</em> is satisfied},

<a id="b10"></a>

so that <em>Y</em><sub><em>i</em></sub> = 1 as long as at least one of the literals in the <em>i</em>th clause is set to 1. Since no literal appears more than once in the same clause, and since we assume that no variable and its negation appear in the same clause, the settings of the three literals in each clause are independent. A clause is not satisfied only if all three of its literals are set to 0, and so Pr {clause <em>i</em> is not satisfied} = (1/2)<sup>3</sup> = 1/8. Thus, we have Pr {clause <em>i</em> is satisfied} = 1 − 1/8 = 7/8, and [Lemma 5.1](clrs-5-2.md#b7) on page 130 gives E \[<em>Y</em><sub><em>i</em></sub>\] = 7/8. Let <em>Y</em> be the number of satisfied clauses overall, so that <em>Y</em> = <em>Y</em><sub>1</sub> + <em>Y</em><sub>2</sub> + ⋯ + <em>Y</em><sub><em>m</em></sub>. Then, we have

<a id="b11"></a>

$$
\begin{aligned}\mathrm E\,[Y]&=\mathrm E\left[\sum_{i=1}^mY_i\right]\\&=\sum_{i=1}^m\mathrm E\,[Y_i]&&\text{(by linearity of expectation)}\\&=\sum_{i=1}^m \frac{7}{8}\\&=\frac{7m}{8}.\end{aligned}
$$

<a id="b12"></a>

Since <em>m</em> is an upper bound on the number of satisfied clauses, the approximation ratio is at most <em>m</em>/(7<em>m</em>/8) = 8/7. ▪

<a id="b13"></a>

### Approximating weighted vertex cover using linear programming

<a id="b14"></a>

The <strong><em>minimum-weight vertex-cover problem</em></strong> takes as input an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) in which each vertex <em>v</em> ∈ <em>V</em> has an associated positive weight <em>w</em>(<em>v</em>). The weight <em>w</em>(<em>V</em>′) of a vertex cover <em>V</em>′ ⊆ <em>V</em> is the sum of the weights of its vertices: <em>w</em>(<em>V</em>′) = Σ<sub><em>v</em>∈<em>V′</em></sub> <em>w</em>(<em>v</em>). The goal is to find a vertex cover of minimum weight.

<a id="b15"></a>

The approximation algorithm for unweighted vertex cover from [Section 35.1](clrs-35-1.md) won’t work here, because the solution it returns could be far from optimal for the weighted problem. Instead, we’ll first compute a lower bound on the weight of the minimum-weight vertex cover, by using a linear program. Then we’ll “round” this solution and use it to obtain a vertex cover.

<a id="b16"></a>

Start by associating a variable <em>x</em>(<em>v</em>) with each vertex <em>v</em> ∈ <em>V</em>, and require that <em>x</em>(<em>v</em>) equals either 0 or 1 for each <em>v</em> ∈ <em>V</em>. The vertex cover includes <em>v</em> if and only if <em>x</em>(<em>v</em>) = 1. Then the constraint that for any edge (<em>u</em>, <em>v</em>), at least one of <em>u</em> and <em>v</em> must belong to the vertex cover can be expressed as <em>x</em>(<em>u</em>) + <em>x</em>(<em>v</em>) ≥ 1. This view gives rise to the following <strong><em>0-1 integer program</em></strong> for finding a minimum-weight vertex cover:

<a id="b17"></a>

minimize <math displaystyle="true"><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></munder><mi>w</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>v</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mi>x</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>v</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math>(35.12)

<a id="b18"></a>

subject to

<a id="b19"></a>

$$
\begin{aligned}x(u)+x(v)&\ge 1&&\text{for each }(u,v)\in E\qquad&\text{(35.13)}\\x(v)&\in\{0,1\}&&\text{for each }v\in V\,.\qquad&\text{(35.14)}\end{aligned}
$$

<a id="b20"></a>

In the special case in which all the weights <em>w</em>(<em>v</em>) equal 1, this formulation is the optimization version of the NP-hard vertex-cover problem. Let’s remove the constraint that <em>x</em>(<em>v</em>) ∈ {0, 1} and replace it by 0 ≤ <em>x</em>(<em>v</em>) ≤ 1, resulting in the following linear program:

<a id="b21"></a>

$$
\text{minimize}\quad\sum_{v\in V}w(v)\,x(v)\tag{35.15}
$$

<a id="b22"></a>

subject to

<a id="b23"></a>

$$
\begin{aligned}x(u)+x(v)&\ge 1&&\text{for each }(u,v)\in E\qquad&\text{(35.16)}\\x(v)&\le 1&&\text{for each }v\in V\qquad&\text{(35.17)}\\x(v)&\ge 0&&\text{for each }v\in V\,.\qquad&\text{(35.18)}\end{aligned}
$$

<a id="b24"></a>

We refer to this linear program as the <strong><em>linear-programming relaxation</em></strong>. Any feasible solution to the 0-1 integer program in lines (35.12)–(35.14) is also a feasible solution to its linear-programming relaxation in lines (35.15)–(35.18). Therefore, the value of an optimal solution to the linear-programming relaxation provides a lower bound on the value of an optimal solution to the 0-1 integer program, and hence a lower bound on the optimal weight in the minimum-weight vertex-cover problem.

<a id="b25"></a>

The procedure [APPROX-MIN-WEIGHT-VC](clrs-35-4.md#b28) starts with a solution to the linear-programming relaxation and uses it to construct an approximate solution to the minimum-weight vertex-cover problem. The procedure works as follows. Line 1 initializes the vertex cover to be empty. Line 2 formulates the linear-programming relaxation in lines (35.15)–(35.18) and then solves this linear program. An optimal solution gives each vertex <em>v</em> an associated value <span style="text-decoration:overline"><em>x</em></span>(<em>v</em>), where 0 ≤ <span style="text-decoration:overline"><em>x</em></span>(<em>v</em>) ≤ 1. The procedure uses this value to guide the choice of which vertices to add to the vertex cover <em>C</em> in lines 3–5: the vertex cover <em>C</em> includes vertex <em>v</em> if and only if <span style="text-decoration:overline"><em>x</em></span>(<em>v</em>) ≥ 1/2. In effect, the procedure “rounds” each fractional variable in the solution to the linear-programming relaxation to either 0 or 1 in order to obtain a solution to the 0-1 integer program in lines (35.12)–(35.14). Finally, line 6 returns the vertex cover <em>C</em>.

<a id="b26"></a>

> <strong><em>Theorem 35.6</em></strong>

<a id="b27"></a>

Algorithm APPROX-MIN-WEIGHT-VC is a polynomial-time2-approximation algorithm for the minimum-weight vertex-cover problem.

<a id="b28"></a>

```
APPROX-MIN-WEIGHT-VC (G, w)
1  C = Ø
2  compute  x, an optimal solution to the linear-programming relaxation in lines (35.15)–(35.18)
3  for each vertex v ∈ V
4      if x(v) ≥ 1/2
5          C = C ∪ {v}
6  return C
```

<a id="b29"></a>

<strong><em>Proof</em></strong> Because there is a polynomial-time algorithm to solve the linear program in line 2, and because the <strong>for</strong> loop of lines 3–5 runs in polynomial time, APPROX-MIN-WEIGHT-VC is a polynomial-time algorithm.

<a id="b30"></a>

It remains to show that APPROX-MIN-WEIGHT-VC is a 2-approximation algorithm. Let <em>C</em><sup>\*</sup> be an optimal solution to the minimum-weight vertex-cover problem, and let <em>z</em><sup>\*</sup> be the value of an optimal solution to the linear-programming relaxation in lines (35.15)– (35.18). Since an optimal vertex cover is a feasible solution to the linear-programming relaxation, <em>z</em><sup>\*</sup> must be a lower bound on <em>w</em>(<em>C</em><sup>\*</sup>), that is,

<a id="b31"></a>

$$
z^{*} \le  w(C^{*}).\tag{35.19}
$$

<a id="b32"></a>

Next, we claim that rounding the fractional values of the variables <span style="text-decoration:overline"><em>x</em></span>(<em>v</em>) in lines 3–5 produces a set <em>C</em> that is a vertex cover and satisfies <em>w</em>(<em>C</em>) ≤ 2<em>z</em><sup>\*</sup>. To see that <em>C</em> is a vertex cover, consider any edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>. By constraint (35.16), we know that <em>x</em>(<em>u</em>) + <em>x</em>(<em>v</em>) ≥ 1, which implies that at least one of <span style="text-decoration:overline"><em>x</em></span>(<em>u</em>) and <span style="text-decoration:overline"><em>x</em></span>(<em>v</em>) is at least 1/2. Therefore, at least one of <em>u</em> and <em>v</em> is included in the vertex cover, and so every edge is covered.

<a id="b33"></a>

Now we consider the weight of the cover. We have

<a id="b34"></a>

$$
\begin{aligned}z^*&=\sum_{v\in V}w(v)\,\bar{x}(v)\\&\ge\sum_{v\in V:\,\bar{x}(v)\ge\frac{1}{2}}w(v)\,\bar{x}(v)\\&\ge\sum_{v\in V:\,\bar{x}(v)\ge\frac{1}{2}}w(v)\cdot\frac12\\&=\sum_{v\in C}w(v)\cdot\frac12\\&=\frac12\sum_{v\in C}w(v)\\&=\frac12 w(C).\end{aligned}\tag{35.20}
$$

<a id="b35"></a>

Combining inequalities (35.19) and (35.20) gives

<a id="b36"></a>

$$
w(C)\le 2z^*\le 2w(C^*),
$$

<a id="b37"></a>

and hence APPROX-MIN-WEIGHT-VC is a 2-approximation algorithm. ▪

<a id="b38"></a>

### Exercises

<a id="b39"></a>

<strong>35.4-1</strong> Show that even if a clause is allowed to contain both a variable and its negation, randomly setting each variable to 1 with probability 1/2 and to 0 with probability 1/2 still yields a randomized 8/7-approximation algorithm.

<a id="b40"></a>

<strong>35.4-2</strong> The <strong><em>MAX-CNF satisfiability problem</em></strong> is like the MAX-3-CNF satisfiability problem, except that it does not restrict each clause to have exactly three literals. Give a randomized 2-approximation algorithm for the MAX-CNF satisfiability problem.

<a id="b41"></a>

<strong>35.4-3</strong> In the MAX-CUT problem, the input is an unweighted undirected graph <em>G</em> = (<em>V</em>, <em>E</em>). We define a cut (<em>S</em>, <em>V</em> − <em>S</em>) as in [Chapter 21](clrs-21.md) and the <strong><em>weight</em></strong> of a cut as the number of edges crossing the cut. The goal is to find a cut of maximum weight. Suppose that each vertex <em>v</em> is randomly and independently placed into <em>S</em> with probability 1/2 and into <em>V</em> −<em>S</em> with probability 1/2. Show that this algorithm is a randomized 2-approximation algorithm.

<a id="b42"></a>

<strong>35.4-4</strong> Show that the constraints in line (35.17) are redundant in the sense that removing them from the linear-programming relaxation in lines (35.15)– (35.18) yields a linear program for which any optimal solution <em>x</em> must satisfy <em>x</em>(<em>v</em>) ≤ 1 for each <em>v</em> ∈ <em>V</em>.

[Solution](clrs-sup-3-s-35-4-4.md#b0) · [Manual](clrs-sup-2-s-35-4-4.md#b0)
