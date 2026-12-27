# 22.4 Difference constraints and shortest paths

原版第 812–820 页 · [中文](../zh/clrs-22-4.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 24.4 差分约束和最短路径](../../references/clrs.pdf#page=401)

<a id="b0"></a>

[Chapter 29](clrs-29.md) studies the general linear-programming problem, showing how to optimize a linear function subject to a set of linear inequalities. This section investigates a special case of linear programming that reduces to finding shortest paths from a single source. The Bellman-Ford algorithm then solves the resulting single-source shortest-paths problem, thereby also solving the linear-programming problem.

<a id="b1"></a>

### Linear programming

<a id="b2"></a>

In the general <strong><em>linear-programming problem</em></strong>, the input is an <em>m</em> × <em>n</em> matrix <em>A</em>, an <em>m</em>-vector <em>b</em>, and an <em>n</em>-vector <em>c</em>. The goal is to find a vector <em>x</em> of <em>n</em> elements that maximizes the <strong><em>objective function</em></strong> ∑<sub>i=1</sub><sup>n</sup> c<sub>i</sub>x<sub>i</sub> subject to the <em>m</em> constraints given by <em>Ax</em> ≤ <em>b</em>.

<a id="b3"></a>

The most popular method for solving linear programs is the <strong><em>simplex algorithm</em></strong>, which [Section 29.1](clrs-29-1.md) discusses. Although the simplex algorithm does not always run in time polynomial in the size of its input, there are other linear-programming algorithms that do run in polynomial time. We offer here two reasons to understand the setup of linear-programming problems. First, if you know that you can cast a given problem as a polynomial-sized linear-programming problem, then you immediately have a polynomial-time algorithm to solve the problem. Second, faster algorithms exist for many special cases of linear programming. For example, the single-pair shortest-path problem ([Exercise 22.4-4](clrs-22-4.md#b49)) and the maximum-flow problem ([Exercise 24.1-5](clrs-24-1.md#b35)) are special cases of linear programming.

<a id="b4"></a>

Sometimes the objective function does not matter: it’s enough just to find any <strong><em>feasible solution</em></strong>, that is, any vector <em>x</em> that satisfies <em>Ax</em> ≤ <em>b</em>, or to determine that no feasible solution exists. This section focuses on one such <strong><em>feasibility problem</em></strong>.

<a id="b5"></a>

### Systems of difference constraints

<a id="b6"></a>

In a <strong><em>system of difference constraints</em></strong>, each row of the linear-programming matrix <em>A</em> contains one 1 and one −1, and all other entries of <em>A</em> are 0. Thus, the constraints given by <em>Ax</em> ≤ <em>b</em> are a set of <em>m</em><strong><em>difference constraints</em></strong> involving <em>n</em> unknowns, in which each constraint is a simple linear inequality of the form

<a id="b7"></a>

<em>x</em><sub><em>j</em></sub> − <em>x</em><sub><em>i</em></sub> ≤ <em>b</em><sub><em>k</em></sub>,

<a id="b8"></a>

where 1 ≤ <em>i</em>, <em>j</em> ≤ <em>n</em>, <em>i</em> ≠ <em>j</em>, and 1 ≤ <em>k</em> ≤ <em>m</em>.

<a id="b9"></a>

For example, consider the problem of finding a 5-vector <em>x</em> = (<em>x</em><sub><em>i</em></sub>) that satisfies

<a id="b10"></a>

$$
\begin{pmatrix}1&-1&0&0&0\\1&0&0&0&-1\\0&1&0&0&-1\\-1&0&1&0&0\\-1&0&0&1&0\\0&0&-1&1&0\\0&0&-1&0&1\\0&0&0&-1&1\end{pmatrix}\begin{pmatrix}x_1\\x_2\\x_3\\x_4\\x_5\end{pmatrix}\le\begin{pmatrix}0\\-1\\1\\5\\4\\-1\\-3\\-3\end{pmatrix}.
$$

<a id="b11"></a>

This problem is equivalent to finding values for the unknowns <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, <em>x</em><sub>3</sub>, <em>x</em><sub>4</sub>, <em>x</em><sub>5</sub>, satisfying the following 8 difference constraints:

<a id="b12"></a>

x<sub>1</sub> − x<sub>2</sub> ≤ 0,  (22.2)<br>x<sub>1</sub> − x<sub>5</sub> ≤ −1,  (22.3)<br>x<sub>2</sub> − x<sub>5</sub> ≤ 1,  (22.4)<br>x<sub>3</sub> − x<sub>1</sub> ≤ 5,  (22.5)<br>x<sub>4</sub> − x<sub>1</sub> ≤ 4,  (22.6)<br>x<sub>4</sub> − x<sub>3</sub> ≤ −1,  (22.7)<br>x<sub>5</sub> − x<sub>3</sub> ≤ −3,  (22.8)<br>x<sub>5</sub> − x<sub>4</sub> ≤ −3.  (22.9)

<a id="b13"></a>

One solution to this problem is <em>x</em> = (−5, −3, 0, −1, −4), which you can verify directly by checking each inequality. In fact, this problem has more than one solution. Another is <em>x</em>′ = (0, 2, 5, 4, 1). These two solutions are related: each component of <em>x</em>′ is 5 larger than the corresponding component of <em>x</em>. This fact is not mere coincidence.

<a id="b14"></a>

> <strong><em>Lemma 22.8</em></strong>

<a id="b15"></a>

Let <em>x</em> = (<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>) be a solution to a system A<em>x</em> ≤ <em>b</em> of difference constraints, and let <em>d</em> be any constant. Then <em>x</em> + <em>d</em> = (<em>x</em><sub>1</sub> + <em>d</em>, <em>x</em><sub>2</sub> + <em>d</em>, … , <em>x</em><sub><em>n</em></sub> + <em>d</em>) is a solution to <em>Ax</em> ≤ <em>b</em> as well.

<a id="b16"></a>

<strong><em>Proof</em></strong> For each <em>x</em><sub><em>i</em></sub> and <em>x</em><sub><em>j</em></sub>, we have (<em>x</em><sub><em>j</em></sub> + <em>d</em>) − (<em>x</em><sub><em>i</em></sub> + <em>d</em>) = <em>x</em><sub><em>j</em></sub> − <em>x</em><sub><em>i</em></sub>. Thus, if <em>x</em> satisfies <em>Ax</em> ≤ <em>b</em>, so does <em>x</em> + <em>d</em>. ▪

<a id="b17"></a>

Systems of difference constraints occur in various applications. For example, the unknowns <em>x</em><sub><em>i</em></sub> might be times at which events are to occur. Each constraint states that at least a certain amount of time, or at most a certain amount of time, must elapse between two events. Perhaps the events are jobs to be performed during the assembly of a product. If the manufacturer applies an adhesive that takes 2 hours to set at time <em>x</em><sub>1</sub> and has to wait until it sets to install a part at time <em>x</em><sub>2</sub>, then there is a constraint that <em>x</em><sub>2</sub> ≥ <em>x</em><sub>1</sub> + 2 or, equivalently, that <em>x</em><sub>1</sub> − <em>x</em><sub>2</sub> ≤ −2. Alternatively, the manufacturer might require the part to be installed after the adhesive has been applied but no later than the time that the adhesive has set halfway. In this case, there is a pair of constraints <em>x</em><sub>2</sub> ≥ <em>x</em><sub>1</sub> and <em>x</em><sub>2</sub> ≤ <em>x</em><sub>1</sub> + 1 or, equivalently, <em>x</em><sub>1</sub> − <em>x</em><sub>2</sub> ≤ 0 and <em>x</em><sub>2</sub> − <em>x</em><sub>1</sub> ≤ 1.

<a id="b18"></a>

If all the constraints have nonnegative numbers on the right-hand side—that is, if <em>b</em><sub><em>i</em></sub> ≥ 0 for <em>i</em> = 1, 2, … , <em>m</em>—then finding a feasible solution is trivial: just set all the unknowns <em>x</em><sub><em>i</em></sub> equal to each other. Then all the differences are 0, and every constraint is satisfied. The problem of finding a feasible solution to a system of difference constraints is interesting only if at least one constraint has <em>b</em><sub><em>i</em></sub> &lt; 0.

<a id="b19"></a>

### Constraint graphs

<a id="b20"></a>

We can interpret systems of difference constraints from a graph-theoretic point of view. For a system <em>Ax</em> ≤ <em>b</em> of difference constraints, let’s view the <em>m</em> × <em>n</em> linear-programming matrix <em>A</em> as the transpose of an incidence matrix (see [Exercise 20.1-7](clrs-20-1.md#b25)) for a graph with <em>n</em> vertices and <em>m</em> edges. Each vertex <em>v</em><sub><em>i</em></sub> in the graph, for <em>i</em> = 1, 2, … , <em>n</em>, corresponds to one of the <em>n</em> unknown variables <em>x</em><sub><em>i</em></sub>. Each directed edge in the graph corresponds to one of the <em>m</em> inequalities involving two unknowns.

<a id="b21"></a>

More formally, given a system <em>Ax</em> ≤ <em>b</em> of difference constraints, the corresponding <strong><em>constraint graph</em></strong> is a weighted, directed graph <em>G</em> = (<em>V</em>, <em>E</em>), where

<a id="b22"></a>

<em>V</em> = {<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>n</em></sub>}

<a id="b23"></a>

and

<a id="b24"></a>

<em>E</em> = {(<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>) : <em>x</em><sub><em>j</em></sub> − <em>x</em><sub><em>i</em></sub> ≤ <em>b</em><sub><em>k</em></sub> is a constraint} ∪ {(<em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>), (<em>v</em><sub>0</sub>, <em>v</em><sub>2</sub>), (<em>v</em><sub>0</sub>, <em>v</em><sub>3</sub>), … , (<em>v</em><sub>0</sub>, <em>v</em><sub><em>n</em></sub>)}.

<a id="b25"></a>

The constraint graph includes the additional vertex <em>v</em><sub>0</sub>, as we shall see shortly, to guarantee that the graph has some vertex that can reach all other vertices. Thus, the vertex set <em>V</em> consists of a vertex <em>v</em><sub><em>i</em></sub> for each unknown <em>x</em><sub><em>i</em></sub>, plus an additional vertex <em>v</em><sub>0</sub>. The edge set <em>E</em> contains an edge for each difference constraint, plus an edge (<em>v</em><sub>0</sub>, <em>v</em><sub><em>i</em></sub>) for each unknown <em>x</em><sub><em>i</em></sub>. If <em>x</em><sub><em>j</em></sub> − <em>x</em><sub><em>i</em></sub> ≤ <em>b</em><sub><em>k</em></sub> is a difference constraint, then the weight of edge (<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>) is <em>w</em>(<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>) = <em>b</em><sub><em>k</em></sub>. The weight of each edge leaving <em>v</em><sub>0</sub> is 0. [Figure 22.8](clrs-22-4.md#b26) shows the constraint graph for the system (22.2)–(22.9) of difference constraints.

<a id="b26"></a>

![Figure 22.8 The constraint graph corresponding to the system (22.2)–(22.9) of differenc…](../../assets/credC2/fig-22-8.svg)

<a id="b27"></a>

<strong>[Figure 22.8](clrs-22-4.md#b26)</strong> The constraint graph corresponding to the system (22.2)–(22.9) of difference constraints. The value of δ(<em>v</em><sub>0</sub>, <em>v</em><sub><em>i</em></sub>) appears in each vertex <em>v</em><sub><em>i</em></sub>. One feasible solution to the system is <em>x</em> = (−5, −3, 0, −1, −4).

<a id="b28"></a>

The following theorem shows how to solve a system of difference constraints by finding shortest-path weights in the corresponding constraint graph.

<a id="b29"></a>

> <strong><em>Theorem 22.9</em></strong>

<a id="b30"></a>

Given a system <em>Ax</em> ≤ <em>b</em> of difference constraints, let <em>G</em> = (<em>V</em>, <em>E</em>) be the corresponding constraint graph. If <em>G</em> contains no negative-weight cycles, then

<a id="b31"></a>

x = (δ(v<sub>0</sub>, v<sub>1</sub>), δ(v<sub>0</sub>, v<sub>2</sub>), δ(v<sub>0</sub>, v<sub>3</sub>), …, δ(v<sub>0</sub>, v<sub>n</sub>))  (22.10)

<a id="b32"></a>

is a feasible solution for the system. If <em>G</em> contains a negative-weight cycle, then there is no feasible solution for the system.

<a id="b33"></a>

<strong><em>Proof</em></strong> We first show that if the constraint graph contains no negative-weight cycles, then equation (22.10) gives a feasible solution. Consider any edge (<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>) ∈ <em>E</em>. The triangle inequality implies that δ(<em>v</em><sub>0</sub>, <em>v</em><sub><em>j</em></sub>) ≤ δ(<em>v</em><sub>0</sub>, <em>v</em><sub><em>i</em></sub>) + <em>w</em>(<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>), which is equivalent to δ(<em>v</em><sub>0</sub>, <em>v</em><sub><em>j</em></sub>)−δ(<em>v</em><sub>0</sub>, <em>v</em><sub><em>i</em></sub>) ≤ <em>w</em>(<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>). Thus, letting <em>x</em><sub><em>i</em></sub> = δ(<em>v</em><sub>0</sub>, <em>v</em><sub><em>i</em></sub>) and <em>x</em><sub><em>j</em></sub> = δ(<em>v</em><sub>0</sub>, <em>v</em><sub><em>j</em></sub>) satisfies the difference constraint <em>x</em><sub><em>j</em></sub> − <em>x</em><sub><em>i</em></sub> ≤ <em>w</em>(<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>) that corresponds to edge (<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>).

<a id="b34"></a>

Now we show that if the constraint graph contains a negative-weight cycle, then the system of difference constraints has no feasible solution. Without loss of generality, let the negative-weight cycle be <em>c</em> = 〈<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>k</em></sub>〉, where <em>v</em><sub>1</sub> = <em>v</em><sub><em>k</em></sub>. (The vertex <em>v</em><sub>0</sub> cannot be on cycle <em>c</em>, because it has no entering edges.) Cycle <em>c</em> corresponds to the following difference constraints:

<a id="b35"></a>

<em>x</em><sub>2</sub> − <em>x</em><sub>1</sub> ≤ <em>w</em>(<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>),<br><em>x</em><sub>3</sub> − <em>x</em><sub>2</sub> ≤ <em>w</em>(<em>v</em><sub>2</sub>, <em>v</em><sub>3</sub>),

<a id="b36"></a>

⋮

<a id="b37"></a>

<em>x</em><sub><em>k</em>−1</sub> − <em>x</em><sub><em>k</em>−2</sub> ≤ <em>w</em>(<em>v</em><sub><em>k</em>−2</sub>, <em>v</em><sub><em>k</em>−1</sub>),

<a id="b38"></a>

<em>x</em><sub><em>k</em></sub> − <em>x</em><sub><em>k</em>−1</sub> ≤ <em>w</em>(<em>v</em><sub><em>k</em>−1</sub>, <em>v</em><sub><em>k</em></sub>).

<a id="b39"></a>

We’ll assume that <em>x</em> has a solution satisfying each of these <em>k</em> inequalities and then derive a contradiction. The solution must also satisfy the inequality that results from summing the <em>k</em> inequalities together. In summing the left-hand sides, each unknown <em>x</em><sub><em>i</em></sub> is added in once and subtracted out once (remember that <em>v</em><sub>1</sub> = <em>v</em><sub><em>k</em></sub> implies <em>x</em><sub>1</sub> = <em>x</em><sub><em>k</em></sub>), so that the left-hand side sums to 0. The right-hand side sums to the weight <em>w</em>(<em>c</em>) of the cycle, giving 0 ≤ <em>w</em>(<em>c</em>). But since <em>c</em> is a negative-weight cycle, <em>w</em>(<em>c</em>) &lt; 0, and we obtain the contradiction that 0 ≤ <em>w</em>(<em>c</em>) &lt; 0. ▪

<a id="b40"></a>

### Solving systems of difference constraints

<a id="b41"></a>

[Theorem 22.9](clrs-22-4.md#b29) suggests how to use the Bellman-Ford algorithm to solve a system of difference constraints. Because the constraint graph contains edges from the source vertex <em>v</em><sub>0</sub> to all other vertices, any negative-weight cycle in the constraint graph is reachable from <em>v</em><sub>0</sub>. If the Bellman-Ford algorithm returns TRUE, then the shortest-path weights give a feasible solution to the system. In [Figure 22.8](clrs-22-4.md#b26), for example, the shortest-path weights provide the feasible solution <em>x</em> = (−5, −3, 0, −1, −4), and by [Lemma 22.8](clrs-22-4.md#b14), <em>x</em> = (<em>d</em> − 5, <em>d</em> − 3, <em>d</em>, <em>d</em> − 1, <em>d</em> − 4) is also a feasible solution for any constant <em>d</em>. If the Bellman-Ford algorithm returns FALSE, there is no feasible solution to the system of difference constraints.

<a id="b42"></a>

A system of difference constraints with <em>m</em> constraints on <em>n</em> unknowns produces a graph with <em>n</em> + 1 vertices and <em>n</em> + <em>m</em> edges. Thus, the Bellman-Ford algorithm provides a way to solve the system in <em>O</em>((<em>n</em> + 1) (<em>n</em> + <em>m</em>)) = <em>O</em>(<em>n</em><sup>2</sup> + <em>nm</em>) time. [Exercise 22.4-5](clrs-22-4.md#b50) asks you to modify the algorithm to run in <em>O</em>(<em>nm</em>) time, even if <em>m</em> is much less than <em>n</em>.

<a id="b43"></a>

### Exercises

<a id="b44"></a>

<strong>22.4-1</strong> Find a feasible solution or determine that no feasible solution exists for the following system of difference constraints:

<a id="b45"></a>

$\begin{aligned}x_1-x_2&\le 1\,,\\x_1-x_4&\le -4\,,\\x_2-x_3&\le 2\,,\\x_2-x_5&\le 7\,,\\x_2-x_6&\le 5\,,\\x_3-x_6&\le 10\,,\\x_4-x_2&\le 2\,,\\x_5-x_1&\le -1\,,\\x_5-x_4&\le 3\,,\\x_6-x_3&\le -8\,.\end{aligned}$

<a id="b46"></a>

<strong>22.4-2</strong> Find a feasible solution or determine that no feasible solution exists for the following system of difference constraints:

> 校注　英文原页把第五个约束拆到了两页，前页末的 ≤ 3 与次页首的 x₄ − x₁ 应合读为 x₄ − x₁ ≤ 3。

<a id="b47"></a>

$\begin{aligned}x_1-x_2&\le 4\,,\\x_1-x_5&\le 5\,,\\x_2-x_4&\le -6\,,\\x_3-x_2&\le 1\,,\\x_4-x_1&\le 3\,,\\x_4-x_3&\le 5\,,\\x_4-x_5&\le 10\,,\\x_5-x_3&\le -4\,,\\x_5-x_4&\le -8\,.\end{aligned}$

<a id="b48"></a>

<strong>22.4-3</strong> Can any shortest-path weight from the new vertex <em>v</em><sub>0</sub> in a constraint graph be positive? Explain.

[答案](clrs-sup-3-s-22-4-3.md#b0) · [手册](clrs-sup-2-s-22-4-3.md#b0)

<a id="b49"></a>

<strong>22.4-4</strong> Express the single-pair shortest-path problem as a linear program.

[答案](clrs-sup-3-s-22-4-4.md#b0) · [手册](clrs-sup-2-s-22-4-4.md#b0)

<a id="b50"></a>

<strong>22.4-5</strong> Show how to modify the Bellman-Ford algorithm slightly so that when using it to solve a system of difference constraints with <em>m</em> inequalities on <em>n</em> unknowns, the running time is <em>O</em>(<em>nm</em>).

[答案](clrs-sup-3-s-22-4-5.md#b0) · [手册](clrs-sup-2-s-22-4-5.md#b0)

<a id="b51"></a>

<strong>22.4-6</strong> Consider adding <strong><em>equality constraints</em></strong> of the form <em>x</em><sub><em>i</em></sub> = <em>x</em><sub><em>j</em></sub> + <em>b</em><sub><em>k</em></sub> to a system of difference constraints. Show how to solve this variety of constraint system.

[答案](clrs-sup-3-s-22-4-6.md#b0) · [手册](clrs-sup-2-s-22-4-6.md#b0)

<a id="b52"></a>

<strong>22.4-7</strong> Show how to solve a system of difference constraints by a Bellman-Ford-like algorithm that runs on a constraint graph without the extra vertex <em>v</em><sub>0</sub>.

[答案](clrs-sup-3-s-22-4-7.md#b0) · [手册](clrs-sup-2-s-22-4-7.md#b0)

<a id="b53"></a>

<strong>★ 22.4-8</strong> Let <em>Ax</em> ≤ <em>b</em> be a system of <em>m</em> difference constraints in <em>n</em> unknowns. Show that the Bellman-Ford algorithm, when run on the corresponding constraint graph, maximizes ∑<sub>i=1</sub><sup>n</sup> x<sub>i</sub> subject to <em>Ax</em> ≤ <em>b</em> and <em>x</em><sub><em>i</em></sub> ≤ 0 for all <em>x</em><sub><em>i</em></sub>.

<a id="b54"></a>

<strong>★ 22.4-9</strong> Show that the Bellman-Ford algorithm, when run on the constraint graph for a system <em>Ax</em> ≤ <em>b</em> of difference constraints, minimizes the quantity (max {<em>x</em><sub><em>i</em></sub>}−min {<em>x</em><sub><em>i</em></sub>}) subject to <em>Ax</em> ≤ <em>b</em>. Explain how this fact might come in handy if the algorithm is used to schedule construction jobs.

<a id="b55"></a>

<strong>22.4-10</strong> Suppose that every row in the matrix <em>A</em> of a linear program <em>Ax</em> ≤ <em>b</em> corresponds to a difference constraint, a single-variable constraint of the form <em>x</em><sub><em>i</em></sub> ≤ <em>b</em><sub><em>k</em></sub>, or a single-variable constraint of the form −<em>x</em><sub><em>i</em></sub> ≤ <em>b</em><sub><em>k</em></sub>. Show how to adapt the Bellman-Ford algorithm to solve this variety of constraint system.

[答案](clrs-sup-3-s-22-4-10.md#b0) · [手册](clrs-sup-2-s-22-4-10.md#b0)

<a id="b56"></a>

<strong>22.4-11</strong> Give an efficient algorithm to solve a system <em>Ax</em> ≤ <em>b</em> of difference constraints when all of the elements of <em>b</em> are real-valued and all of the unknowns <em>x</em><sub><em>i</em></sub> must be integers.

[答案](clrs-sup-3-s-22-4-11.md#b0) · [手册](clrs-sup-2-s-22-4-11.md#b0)

<a id="b57"></a>

<strong>★ 22.4-12</strong> Give an efficient algorithm to solve a system <em>Ax</em> ≤ <em>b</em> of difference constraints when all of the elements of <em>b</em> are real-valued and a specified subset of some, but not necessarily all, of the unknowns <em>x</em><sub><em>i</em></sub> must be integers.
