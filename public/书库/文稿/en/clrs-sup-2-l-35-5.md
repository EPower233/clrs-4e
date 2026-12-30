# Randomization and linear programming

Source pages 726–729 · [中文](../zh/clrs-sup-2-l-35-5.md) · [目录](../目录.md)

[Textbook](clrs-35-4.md#b0)

<a id="b0"></a>

This section presents two useful techniques for designing approximation algorithms:

<a id="b1"></a>

1\. Randomization, illustrated with an optimization version of 3-CNF satisfiability.

<a id="b2"></a>

2\. Linear programming, illustrated with a weighted version of the vertex-cover problem.

<a id="b3"></a>

### A randomized approximation algorithm for MAX-3-CNF satisfiability

<a id="b4"></a>

### Approximation ratios

<a id="b5"></a>

- A randomized algorithm for a problem has an <strong><em>approximation ratio</em></strong> of ρ(n) if, for any input of size n, the <em>expected</em> cost C of the solution produced by the randomized algorithm is within a factor of ρ(n) of the cost C<sup>∗</sup> of an optimal solution: max {C/C<sup>∗</sup>, C<sup>∗</sup>/C} ≤ ρ(n).

<a id="b6"></a>

- A randomized algorithm that achieves an approximation ratio of ρ(n) is a <strong><em>ran</em><em>domized</em></strong> ρ(n)<strong><em>-approximation algorithm.</em></strong>

<a id="b7"></a>

- A randomized approximation algorithm is like a deterministic approximation algorithm, except that the approximation ratio is for an expected cost.

<a id="b8"></a>

### MAX-3-CNF satisfiability

<a id="b9"></a>

MAX-3-CNF satisfiability problem:

<a id="b10"></a>

3-CNF satisfiability (defined in [Section 34.4](clrs-34-4.md)) may or may not be satisfiable. Want to find an assignment of variables that satisfies as many clauses as possible.

<a id="b11"></a>

<strong>Input:</strong> An instance of MAX-3-CNF satisfiability with n variables x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub> and m clauses.

<a id="b12"></a>

<strong>Output:</strong> An assignment of 0 or 1 to the n variables x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub> that maximizes the number of clauses satisfied.

<a id="b13"></a>

#### Approximation algorithm

<a id="b14"></a>

Randomly set each variable to 1 with probability 1/2 and to 0 with probability 1/2. Yields a randomized 8/7-approximation algorithm.

<a id="b15"></a>

(Require each clause to consist of exactly three literals. Assume that no clause contains a variable and its negation.)

<a id="b16"></a>

#### Theorem

<a id="b17"></a>

Given an instance of MAX-3-CNF satisfiability with n variables x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub> and m clauses, the randomized algorithm that independently sets each variable to 1 with probability 1/2 and to 0 with probability 1/2 is a randomized 8/7-approximation algorithm.

<a id="b18"></a>

<strong><em>Proof</em></strong> Suppose that each variable is independently set to 1 with probability 1/2 and to 0 with probability 1/2.

<a id="b19"></a>

For i = 1, 2, …, m, define the indicator random variable

<a id="b20"></a>

Y<sub>i</sub> = I {clause i is satisfied},

<a id="b21"></a>

so that Y<sub>i</sub> = 1 as long as at least one of the literals in the ith clause is set to 1.

<a id="b22"></a>

Since no literal appears more than once in the same clause, and since no variable and its negation appear in the same clause, the settings of the three literals in each clause are independent.

<a id="b23"></a>

A clause is not satisfied only if all three of its literals are set to 0, and so Pr {clause i is not satisfied} = (1/2)<sup>3</sup> = 1/8. Thus, Pr {clause i is satisfied} = 1 − 1/8 = 7/8, and by [Lemma 5.1](clrs-5-2.md#b7), E \[Y<sub>i</sub>\] = 7/8.

<a id="b24"></a>

Let Y be the number of satisfied clauses overall, so that Y = Y<sub>1</sub> + Y<sub>2</sub> + ⋯ + Y<sub>m</sub>. Then,

<a id="b25"></a>

$$
\begin{aligned}\mathrm E[Y]&=\mathrm E\left[\sum_{i=1}^{m}Y_i\right]\\&=\sum_{i=1}^{m}\mathrm E[Y_i]\qquad\text{(by linearity of expectation)}\\&=\sum_{i=1}^{m}\frac{7}{8}\\&=\frac{7m}{8}.\end{aligned}
$$

<a id="b26"></a>

Clearly, m is an upper bound on the number of satisfied clauses, and hence the approximation ratio is at most m/(7m/8) = 8/7. ∎

<a id="b27"></a>

### Approximating weighted vertex cover using linear programming

<a id="b28"></a>

Minimum-weight vertex-cover problem:

<a id="b29"></a>

<strong>Input:</strong> Undirected graph G = (V, E), where each vertex v ∈ V has a positive weight w(v).

<a id="b30"></a>

<strong>Output:</strong> A minimum-weight subset V′ ⊆ V such that each edge in E is incident on at least one vertex in V′.

<a id="b31"></a>

The weight of a vertex cover V′ is defined as $w(V^{\prime})=\sum_{v\in V^{\prime}}w(v)$.

<a id="b32"></a>

<strong><em>Idea:</em></strong> Compute a lower bound on the weight of the minimum-weight vertex cover by solving a linear program. Then “round” the solution to obtain a vertex cover.

<a id="b33"></a>

Build a 0-1 integer program for finding a minimum-weight vertex cover as follows:

<a id="b34"></a>

- Associate a variable x(v) for each vertex v ∈ V.

<a id="b35"></a>

- x(v) is 0 or 1 for each v ∈ V. Put v in the vertex cover if and only if x(v) = 1.

<a id="b36"></a>

- For any edge (u, v), at least one of u and v is in the vertex cover, giving the constraint x(u) + x(v) ≥ 1.

<a id="b37"></a>

This idea leads to the following 0-1 integer program, which formulates the optimization version of the NP-hard vertex-cover problem:

<a id="b38"></a>

$$
\text{minimize}\quad\sum_{v\in V}w(v)\,x(v)
$$

<a id="b39"></a>

subject to

<a id="b40"></a>

x(u) + x(v) ≥ 1 for each (u, v) ∈ E

<a id="b41"></a>

x(v) ∈ {0, 1} for each v ∈ V.

<a id="b42"></a>

Now, remove the constraint that x(v) ∈ {0, 1}, and replace it by 0 ≤ x(v) ≤ 1.

<a id="b43"></a>

Get the following <strong><em>linear-programming relaxation</em></strong>:

<a id="b44"></a>

$$
\text{minimize}\quad\sum_{v\in V}w(v)\,x(v)
$$

<a id="b45"></a>

subject to

<a id="b46"></a>

x(u) + x(v) ≥ 1 for each (u, v) ∈ E

<a id="b47"></a>

x(v) ≤ 1 for each v ∈ V

<a id="b48"></a>

x(v) ≥ 0 for each v ∈ V.

<a id="b49"></a>

Any feasible solution to the 0-1 integer program is also a feasible solution to the linear program. ⇒ The value of an optimal solution to the linear program gives a lower bound on the value of an optimal solution to the 0-1 integer program, and therefore, a lower bound on the optimal weight in the minimum-weight vertex-cover problem.

<a id="b50"></a>

The following procedure uses the above idea to return an approximate solution to the minimum-weight vertex-cover problem:

<a id="b51"></a>

- Initialize an empty vertex cover C and solve the linear program.

<a id="b52"></a>

- Every vertex v will have a value x̄ where 0 ≤x̄ ≤ 1.

<a id="b53"></a>

- Add vertices with x̄ ≥ 1/2 to C,“rounding” these fractional variables in order to obtain a solution to the 0-1 integer program.

<a id="b54"></a>

```
APPROX-MIN-WEIGHT-VC(G, w)
  C = ∅
  compute x̄, an optimal solution to the linear programming relaxation
  for each vertex v ∈ V
    if x̄(v) ≥ 1/2
      C = C ∪ {v}
  return C
```

<a id="b55"></a>

#### Theorem

<a id="b56"></a>

`APPROX-MIN-WEIGHT-VC` is a polynomial-time 2-approximation algorithm for the minimum-weight vertex-cover problem.

<a id="b57"></a>

<strong><em>Proof</em></strong> Because there is a polynomial-time algorithm to solve the linear program, and because the <strong>for</strong> loop runs in polynomial time, `APPROX-MIN-WEIGHT-VC` is a polynomial-time algorithm.

<a id="b58"></a>

Need to show that `APPROX-MIN-WEIGHT-VC` is a 2-approximation algorithm.

<a id="b59"></a>

- Let C<sup>∗</sup> be an optimal solution to the minimum-weight vertex-cover problem, and let z<sup>∗</sup> be the value of an optimal solution to the linear program.

<a id="b60"></a>

- Since an optimal vertex cover is a feasible solution to the linear program, z<sup>∗</sup> must be a lower bound on w(C<sup>∗</sup>), that is, z<sup>∗</sup> ≤ w(C<sup>∗</sup>).

<a id="b61"></a>

> <strong><em>Claim:</em></strong> Rounding the fractional values of the variables x̄(v) produces a set C that is a vertex cover and satisfies w(C) ≤ 2z<sup>∗</sup>.

<a id="b62"></a>

#### Proof of claim:

<a id="b63"></a>

- • To see that C is a vertex cover, consider any edge (u, v) ∈ E. By the first constraint in the linear program, x(u) + x(v) ≥ 1, which implies that at least one of x̄(u) and x̄(v) is at least 1/2. Therefore, at least one of u and v is included in the vertex cover, and so every edge is covered.

<a id="b64"></a>

- Now, consider the weight of the cover. We have

<a id="b65"></a>

$$
\begin{aligned}z^*&=\sum_{v\in V}w(v)\,\bar x(v)\\&\ge\sum_{v\in V:\bar x(v)\ge\frac{1}{2}}w(v)\,\bar x(v)\\&\ge\sum_{v\in V:\bar x(v)\ge\frac{1}{2}}w(v)\cdot\frac12\\&=\sum_{v\in C}w(v)\cdot\frac12\\&=\frac12\sum_{v\in C}w(v)\\&=\frac12 w(C).\end{aligned}
$$

<a id="b66"></a>

Combining inequalities z<sup>∗</sup> ≤ w(C<sup>∗</sup>) and and z<sup>∗</sup> ≥ (1/2)w(C) gives

<a id="b67"></a>

$$
w(C) \le  2z^{∗} \le  2w(C^{∗}),\allowbreak
$$

<a id="b68"></a>

and hence `APPROX-MIN-WEIGHT-VC` is a 2-approximation algorithm. ∎
