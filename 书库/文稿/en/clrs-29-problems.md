# Problems

Source pages 1127–1130 · [中文](../zh/clrs-29-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>29-1 Linear-inequality feasibility</em></strong>

<a id="b1"></a>

Given a set of <em>m</em> linear inequalities on <em>n</em> variables <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>, the <strong><em>linear-inequality feasibility problem</em></strong> asks whether there is a setting of the variables that simultaneously satisfies each of the inequalities.

<a id="b2"></a>

<strong><em>a.</em></strong> Given an algorithm for the linear-programming problem, show how to use it to solve a linear-inequality feasibility problem. The number of variables and constraints that you use in the linear-programming problem should be polynomial in <em>n</em> and <em>m</em>.

<a id="b3"></a>

<strong><em>b.</em></strong> Given an algorithm for the linear-inequality feasibility problem, show how to use it to solve a linear-programming problem. The number of variables and linear inequalities that you use in the linear-inequality feasibility problem should be polynomial in <em>n</em> and <em>m</em>, the number of variables and constraints in the linear program.

<a id="b4"></a>

<strong><em>29-2 Complementary slackness</em></strong>

<a id="b5"></a>

<strong><em>Complementary slackness</em></strong> describes a relationship between the values of primal variables and dual constraints and between the values of dual variables and primal constraints. Let <span style="text-decoration:overline"><em>x</em></span> be a feasible solution to the primal linear program given in (29.31)–(29.33), and let <span style="text-decoration:overline"><em>y</em></span> be a feasible solution to the dual linear program given in (29.34)–(29.36). Complementary slackness states that the following conditions are necessary and sufficient for <span style="text-decoration:overline"><em>x</em></span> and <span style="text-decoration:overline"><em>y</em></span> to be optimal:

<a id="b6"></a>

$$
\sum_{i=1}^m a_{ij}\bar{y}_i=c_j\quad\text{or}\quad\bar{x}_j=0\quad\text{for }j=1,2,\ldots,n
$$

<a id="b7"></a>

and

<a id="b8"></a>

$$
\sum_{j=1}^n a_{ij}\bar{x}_j=b_i\quad\text{or}\quad\bar{y}_i=0\quad\text{for }i=1,2,\ldots,m.
$$

<a id="b9"></a>

<strong><em>a.</em></strong> Verify that complementary slackness holds for the linear program in lines (29.37)–(29.41).

<a id="b10"></a>

<strong><em>b.</em></strong> Prove that complementary slackness holds for any primal linear program and its corresponding dual.

<a id="b11"></a>

<strong><em>c.</em></strong> Prove that a feasible solution <span style="text-decoration:overline"><em>x</em></span> to a primal linear program given in lines (29.31)–(29.33) is optimal if and only if there exist values <span style="text-decoration:overline"><em>y</em></span> = (<span style="text-decoration:overline"><em>y</em></span><sub>1</sub>, <span style="text-decoration:overline"><em>y</em></span><sub>2</sub>, … , <span style="text-decoration:overline"><em>y</em></span><sub><em>m</em></sub>) such that

<a id="b12"></a>

1\. <span style="text-decoration:overline"><em>y</em></span> is a feasible solution to the dual linear program given in (29.34)–(29.36),

<a id="b13"></a>

2\. $\sum_{i=1}^m a_{ij}\bar y_i=c_j$ for all <em>j</em> such that <span style="text-decoration:overline"><em>x</em></span><sub><em>j</em></sub> &gt; 0, and

<a id="b14"></a>

3\. $\bar y_i=0$ for all <em>i</em> such that $\sum_{j=1}^n a_{ij}\bar x_j<b_i$.

<a id="b15"></a>

<strong><em>29-3 Integer linear programming</em></strong>

<a id="b16"></a>

An <strong><em>integer linear-programming problem</em></strong> is a linear-programming problem with the additional constraint that the variables <em>x</em> must take on integer values. [Exercise 34.5-3](clrs-34-5.md#b139) on page 1098 shows that just determining whether an integer linear program has a feasible solution is NP-hard, which means that there is no known polynomial-time algorithm for this problem.

<a id="b17"></a>

<strong><em>a.</em></strong> Show that weak duality ([Lemma 29.1](clrs-29-3.md#b29)) holds for an integer linear program.

<a id="b18"></a>

<strong><em>b.</em></strong> Show that duality ([Theorem 29.4](clrs-29-3.md#b43)) does not always hold for an integer linear program.

<a id="b19"></a>

<strong><em>c.</em></strong> Given a primal linear program in standard form, let <em>P</em> be the optimal objective value for the primal linear program, <em>D</em> be the optimal objective value for its dual, <em>IP</em> be the optimal objective value for the integer version of the primal (that is, the primal with the added constraint that the variables take on integer values), and <em>ID</em> be the optimal objective value for the integer version of the dual. Assuming that both the primal integer program and the dual integer program are feasible and bounded, show that

<a id="b20"></a>

<em>IP</em> ≤ <em>P</em> = <em>D</em> ≤ <em>ID</em>.

<a id="b21"></a>

<strong><em>29-4 Farkas’s lemma</em></strong>

<a id="b22"></a>

Prove Farkas’s lemma, [Lemma 29.3](clrs-29-3.md#b40).

<a id="b23"></a>

<strong><em>29-5 Minimum-cost circulation</em></strong>

<a id="b24"></a>

This problem considers a variant of the minimum-cost-flow problem from [Section 29.2](clrs-29-2.md) in which there is no demand, source, or sink. Instead, the input, as before, contains a flow network, capacity constraints <em>c</em>(<em>u</em>, <em>v</em>), and edge costs <em>a</em>(<em>u</em>, <em>v</em>). A flow is feasible if it satisfies the capacity constraint on every edge and flow conservation at <em>every</em> vertex. The goal is to find, among all feasible flows, the one of minimum cost. We call this problem the <strong><em>minimum-cost-circulation problem.</em></strong>

<a id="b25"></a>

<strong><em>a.</em></strong> Formulate the minimum-cost-circulation problem as a linear program.

<a id="b26"></a>

<strong><em>b.</em></strong> Suppose that for all edges (<em>u</em>, <em>v</em>) ∈ <em>E</em>, we have <em>a</em>(<em>u</em>, <em>v</em>) &gt; 0. What does an optimal solution to the minimum-cost-circulation problem look like?

<a id="b27"></a>

<strong><em>c.</em></strong> Formulate the maximum-flow problem as a minimum-cost-circulation problem linear program. That is, given a maximum-flow problem instance <em>G</em> = (<em>V</em>, <em>E</em>) with source <em>s</em>, sink <em>t</em> and edge capacities <em>c</em>, create a minimum-cost-circulation problem by giving a (possibly different) network <em>G</em>′ = (<em>V</em>′, <em>E</em>′) with edge capacities <em>c</em>′ and edge costs <em>a</em>′ such that you can derive a solution to the maximum-flow problem from a solution to the minimum-cost-circulation problem.

<a id="b28"></a>

<strong><em>d.</em></strong> Formulate the single-source shortest-path problem as a minimum-cost-circulation problem linear program.
