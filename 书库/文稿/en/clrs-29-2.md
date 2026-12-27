# 29.2 Formulating problems as linear programs

原版第 1110–1118 页 · [中文](../zh/clrs-29-2.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 29.2 将问题表达为线性规划](../../references/clrs.pdf#page=518)

<a id="b0"></a>

Linear programming has many applications. Any textbook on operations research is filled with examples of linear programming, and linear programming has become a standard tool taught to students in most business schools. The election scenario is one typical example. Here are two more examples:

<a id="b1"></a>

- An airline wishes to schedule its flight crews. The Federal Aviation Administration imposes several constraints, such as limiting the number of consecutive hours that each crew member can work and insisting that a particular crew work only on one model of aircraft during each month. The airline wants to schedule crews on all of its flights using as few crew members as possible.

<a id="b2"></a>

- An oil company wants to decide where to drill for oil. Siting a drill at a particular location has an associated cost and, based on geological surveys, an expected payoff of some number of barrels of oil. The company has a limited budget for locating new drills and wants to maximize the amount of oil it expects to find, given this budget.

<a id="b3"></a>

Linear programs also model and solve graph and combinatorial problems, such as those appearing in this book. We have already seen a special case of linear programming used to solve systems of difference constraints in [Section 22.4](clrs-22-4.md). In this section, we’ll study how to formulate several graph and network-flow problems as linear programs. [Section 35.4](clrs-35-4.md) uses linear programming as a tool to find an approximate solution to another graph problem.

<a id="b4"></a>

Perhaps the most important aspect of linear programming is to be able to recognize when you can formulate a problem as a linear program. Once you cast a problem as a polynomial-sized linear program, you can solve it in polynomial time by the ellipsoid algorithm or interior-point methods. Several linear-programming software packages can solve problems efficiently, so that once the problem is in the form of a linear program, such a package can solve it.

<a id="b5"></a>

We’ll look at several concrete examples of linear-programming problems. We start with two problems that we have already studied: the single-source shortest-paths problem from [Chapter 22](clrs-22.md) and the maximum-flow problem from [Chapter 24](clrs-24.md). We then describe the minimum-cost-flow problem. (Although the minimum-cost-flow problem has a polynomial-time algorithm that is not based on linear programming, we won’t describe the algorithm.) Finally, we describe the multicommodity-flow problem, for which the only known polynomial-time algorithm is based on linear programming.

<a id="b6"></a>

When we solved graph problems in Part VI, we used attribute notation, such as <em>v</em>.<em>d</em> and (<em>u</em>, <em>v</em>).<em>f</em>. Linear programs typically use subscripted variables rather than objects with attached attributes, however. Therefore, when we express variables in linear programs, we indicate vertices and edges through subscripts. For example, we denote the shortest-path weight for vertex <em>v</em> not by <em>v</em>.<em>d</em> but by <em>d</em><sub><em>v</em></sub>, and we denote the flow from vertex <em>u</em> to vertex <em>v</em> not by (<em>u</em>, <em>v</em>).<em>f</em> but by <em>f</em><sub><em>uv</em></sub>. For quantities that are given as inputs to problems, such as edge weights or capacities, we continue to use notations such as <em>w</em>(<em>u</em>, <em>v</em>) and <em>c</em>(<em>u</em>, <em>v</em>).

<a id="b7"></a>

### Shortest paths

<a id="b8"></a>

We can formulate the single-source shortest-paths problem as a linear program. We’ll focus on how to formulate the single-pair shortest-path problem, leaving the extension to the more general single-source shortest-paths problem as [Exercise 29.2-2](clrs-29-2.md#b40).

<a id="b9"></a>

In the single-pair shortest-path problem, the input is a weighted, directed graph <em>G</em> = (<em>V</em>, <em>E</em>), with weight function <em>w</em> : <em>E</em> → ℝ mapping edges to real-valued weights, a source vertex <em>s</em>, and destination vertex <em>t</em>. The goal is to compute the value <em>d</em><sub><em>t</em></sub>, which is the weight of a shortest path from <em>s</em> to <em>t</em>. To express this problem as a linear program, you need to determine a set of variables and constraints that define when you have a shortest path from <em>s</em> to <em>t</em>. The triangle inequality ([Lemma 22.10](clrs-22-5.md#b3) on page 633) gives <em>d</em><sub><em>v</em></sub> ≤ <em>d</em><sub><em>u</em></sub> + <em>w</em>(<em>u</em>, <em>v</em>) for each edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>. The source vertex initially receives a value <em>d</em><sub><em>s</em></sub> = 0, which never changes. Thus the following linear program expresses the shortest-path weight from <em>s</em> to <em>t</em>:

<a id="b10"></a>

maximize d<sub>t</sub>  (29.22)

<a id="b11"></a>

subject to

<a id="b12"></a>

$\begin{aligned}d_v&\le d_u+w(u,v)&&\text{for each edge }(u,v)\in E\qquad&\text{(29.23)}\\d_s&=0\,.&&\qquad&\text{(29.24)}\end{aligned}$

<a id="b13"></a>

You might be surprised that this linear program maximizes an objective function when it is supposed to compute shortest paths. Minimizing the objective function would be a mistake, because when all the edge weights are nonnegative, setting <span style="text-decoration:overline"><em>d</em></span><sub><em>v</em></sub> = 0 for all <em>v</em> ∈ <em>V</em> (recall that a bar over a variable name denotes a specific setting of the variable’s value) would yield an optimal solution to the linear program without solving the shortest-paths problem. Maximizing is the right thing to do because an optimal solution to the shortest-paths problem sets each <span style="text-decoration:overline"><em>d</em></span><sub><em>v</em></sub> to min {<span style="text-decoration:overline"><em>d</em></span><sub><em>u</em></sub> + <em>w</em>(<em>u</em>, <em>v</em>) : <em>u</em> ∈ <em>V</em> and (<em>u</em>, <em>v</em>) ∈ <em>E</em>}, so that <span style="text-decoration:overline"><em>d</em></span><sub><em>v</em></sub> is the largest value that is less than or equal to all of the values in the set {<span style="text-decoration:overline"><em>d</em></span><sub><em>u</em></sub> + <em>w</em>(<em>u</em>, <em>v</em>). Therefore, it makes sense to maximize <em>d</em><sub><em>v</em></sub> for all vertices <em>v</em> on a shortest path from <em>s</em> to <em>t</em> subject to these constraints, and maximizing <em>d</em><sub><em>t</em></sub> achieves this goal.

<a id="b14"></a>

This linear program has |<em>V</em>| variables <em>d</em><sub><em>v</em></sub>, one for each vertex <em>v</em> ∈ <em>V</em>. It also has |<em>E</em>| + 1 constraints: one for each edge, plus the additional constraint that the source vertex’s shortest-path weight always has the value 0.

<a id="b15"></a>

### Maximum flow

<a id="b16"></a>

Next, let’s express the maximum-flow problem as a linear program. Recall that the input is a directed graph <em>G</em> = (<em>V</em>, <em>E</em>) in which each edge (<em>u</em>, <em>v</em>) ∈ <em>E</em> has a nonnegative capacity <em>c</em>(<em>u</em>, <em>v</em>) ≥ 0, and two distinguished vertices: a source <em>s</em> and a sink <em>t</em>. As defined in [Section 24.1](clrs-24-1.md), a flow is a nonnegative real-valued function <em>f</em> : <em>V</em> × <em>V</em> → ℝ that satisfies the capacity constraint and flow conservation. A maximum flow is a flow that satisfies these constraints and maximizes the flow value, which is the total flow coming out of the source minus the total flow into the source. A flow, therefore, satisfies linear constraints, and the value of a flow is a linear function. Recalling also that we assume that <em>c</em>(<em>u</em>, <em>v</em>) = 0 if (<em>u</em>, <em>v</em>) ∉ <em>E</em> and that there are no antiparallel edges, the maximum-flow problem can be expressed as a linear program:

<a id="b17"></a>

maximize <math displaystyle="true"><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></munder><msub><mi>f</mi><mrow><mi>s</mi><mi>v</mi></mrow></msub></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">−</mo><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></munder><msub><mi>f</mi><mrow><mi>v</mi><mi>s</mi></mrow></msub></math>(29.25)

<a id="b18"></a>

subject to

<a id="b19"></a>

$$
\begin{aligned}f_{uv}&\le c(u,v)&&\text{for each }u,v\in V&&(29.26)\\\sum_{v\in V}f_{vu}&=\sum_{v\in V}f_{uv}&&\text{for each }u\in V-\{s,t\}&&(29.27)\\f_{uv}&\ge0&&\text{for each }u,v\in V.&&(29.28)\end{aligned}
$$

<a id="b20"></a>

This linear program has |<em>V</em>|<sup>2</sup> variables, corresponding to the flow between each pair of vertices, and it has 2 |<em>V</em>|<sup>2</sup> + |<em>V</em>| − 2 constraints.

<a id="b21"></a>

It is usually more efficient to solve a smaller-sized linear program. The linear program in (29.25)–(29.28) has, for ease of notation, a flow and capacity of 0 for each pair of vertices <em>u</em>, <em>v</em> with (<em>u</em>, <em>v</em>) ∉ <em>E</em>. It is more efficient to rewrite the linear program so that it has <em>O</em>(<em>V</em> + <em>E</em>) constraints. [Exercise 29.2-4](clrs-29-2.md#b42) asks you to do so.

<a id="b22"></a>

### Minimum-cost flow

<a id="b23"></a>

In this section, we have used linear programming to solve problems for which we already knew efficient algorithms. In fact, an efficient algorithm designed specifically for a problem, such as Dijkstra’s algorithm for the single-source shortest-paths problem, will often be more efficient than linear programming, both in theory and in practice.

<a id="b24"></a>

The real power of linear programming comes from the ability to solve new problems. Recall the problem faced by the politician in the beginning of this chapter. The problem of obtaining a sufficient number of votes, while not spending too much money, is not solved by any of the algorithms that we have studied in this book, yet it can be solved by linear programming. Books abound with such real-world problems that linear programming can solve. Linear programming is also particularly useful for solving variants of problems for which we may not already know of an efficient algorithm.

<a id="b25"></a>

![Figure 29.3 (a) An example of a minimum-cost-flow problem. Capacities are denoted by c …](../../assets/clrs/i16423.jpg)

<a id="b26"></a>

<strong>[Figure 29.3](clrs-29-2.md#b25) (a)</strong> An example of a minimum-cost-flow problem. Capacities are denoted by <em>c</em> and costs by <em>a</em>. Vertex <em>s</em> is the source, and vertex <em>t</em> is the sink. The goal is to send 4 units of flow from <em>s</em> to <em>t</em>. <strong>(b)</strong> A solution to the minimum-cost flow problem in which 4 units of flow are sent from <em>s</em> to <em>t</em>. For each edge, the flow and capacity are written as flow/capacity.

<a id="b27"></a>

Consider, for example, the following generalization of the maximum-flow problem. Suppose that, in addition to a capacity <em>c</em>(<em>u</em>, <em>v</em>) for each edge (<em>u</em>, <em>v</em>), you are given a real-valued cost <em>a</em>(<em>u</em>, <em>v</em>). As in the maximum-flow problem, assume that <em>c</em>(<em>u</em>, <em>v</em>) = 0 if (<em>u</em>, <em>v</em>) ∉ <em>E</em> and that there are no antiparallel edges. If you send <em>f</em><sub><em>uv</em></sub> units of flow over edge (<em>u</em>, <em>v</em>), you incur a cost of <em>a</em>(<em>u</em>, <em>v</em>) · <em>f</em><sub><em>uv</em></sub>. You are also given a flow demand <em>d</em>. You wish to send <em>d</em> units of flow from <em>s</em> to <em>t</em> while minimizing the total cost ∑<sub>(<em>u</em>,<em>v</em>)∈<em>E</em></sub> <em>a</em>(<em>u</em>, <em>v</em>) · <em>f</em><sub><em>uv</em></sub> incurred by the flow. This problem is known as the <strong><em>minimum-cost-flow problem</em></strong>.

<a id="b28"></a>

[Figure 29.3](clrs-29-2.md#b25)(a) shows an example of the minimum-cost-flow problem, with a goal of sending 4 units of flow from <em>s</em> to <em>t</em> while incurring the minimum total cost. Any particular legal flow, that is, a function <em>f</em> satisfying constraints (29.26)–(29.28), incurs a total cost of ∑<sub>(<em>u</em>,<em>v</em>)∈<em>E</em></sub> <em>a</em>(<em>u</em>, <em>v</em>) · <em>f</em><sub><em>uv</em></sub>. What is the particular 4-unit flow that minimizes this cost? [Figure 29.3](clrs-29-2.md#b25)(b) shows an optimal solution, with total cost ∑<sub>(<em>u</em>,<em>v</em>)∈<em>E</em></sub> <em>a</em>(<em>u</em>, <em>v</em>) · <em>f</em><sub><em>uv</em></sub> = (2 · 2) + (5 · 2) + (3 · 1) + (7 · 1) + (1 · 3) = 27.

<a id="b29"></a>

There are polynomial-time algorithms specifically designed for the minimum-cost-flow problem, but they are beyond the scope of this book. The minimum-cost-flow problem can be expressed as a linear program, however. The linear program looks similar to the one for the maximum-flow problem with the additional constraint that the value of the flow must be exactly <em>d</em> units, and with the new objective function of minimizing the cost:

<a id="b30"></a>

$$
\text{minimize}\quad\sum_{(u,v)\in E}a(u,v)\cdot f_{uv}\tag{29.29}
$$

<a id="b31"></a>

subject to

<a id="b32"></a>

$$
\begin{aligned}f_{uv}&\le c(u,v)&&\text{for each }u,v\in V\\\sum_{v\in V}f_{vu}-\sum_{v\in V}f_{uv}&=0&&\text{for each }u\in V-\{s,t\}\\\sum_{v\in V}f_{sv}-\sum_{v\in V}f_{vs}&=d\\f_{uv}&\ge0&&\text{for each }u,v\in V.\end{aligned}\tag{29.30}
$$

<a id="b33"></a>

### Multicommodity flow

<a id="b34"></a>

As a final example, let’s consider another flow problem. Suppose that the Lucky Puck company from [Section 24.1](clrs-24-1.md) decides to diversify its product line and ship not only hockey pucks, but also hockey sticks and hockey helmets. Each piece of equipment is manufactured in its own factory, has its own warehouse, and must be shipped, each day, from factory to warehouse. The sticks are manufactured in Vancouver and are needed in Saskatoon, and the helmets are manufactured in Edmonton and must be shipped to Regina. The capacity of the shipping network does not change, however, and the different items, or <strong><em>commodities</em></strong>, must share the same network.

<a id="b35"></a>

This example is an instance of a <strong><em>multicommodity-flow problem</em></strong>. The input to this problem is once again a directed graph <em>G</em> = (<em>V</em>, <em>E</em>) in which each edge (<em>u</em>, <em>v</em>) ∈ <em>E</em> has a nonnegative capacity <em>c</em>(<em>u</em>, <em>v</em>) ≥ 0. As in the maximum-flow problem, implicitly assume that <em>c</em>(<em>u</em>, <em>v</em>) = 0 for (<em>u</em>, <em>v</em>) ∉ <em>E</em> and that the graph has no antiparallel edges. In addition, there are <em>k</em> different commodities, <em>K</em><sub>1</sub>, <em>K</em><sub>2</sub>, … , <em>K</em><sub><em>k</em></sub>, with commodity <em>i</em> specified by the triple <em>K</em><sub><em>i</em></sub> = (<em>s</em><sub><em>i</em></sub>, <em>t</em><sub><em>i</em></sub>, <em>d</em><sub><em>i</em></sub>). Here, vertex <em>s</em><sub><em>i</em></sub> is the source of commodity <em>i</em>, vertex <em>t</em><sub><em>i</em></sub> is the sink of commodity <em>i</em>, and <em>d</em><sub><em>i</em></sub> is the demand for commodity <em>i</em>, which is the desired flow value for the commodity from <em>s</em><sub><em>i</em></sub> to <em>t</em><sub><em>i</em></sub>. We define a flow for commodity <em>i</em>, denoted by <em>f</em><sub><em>i</em></sub>, (so that <em>f</em><sub><em>iuv</em></sub> is the flow of commodity <em>i</em> from vertex <em>u</em> to vertex <em>v</em>) to be a real-valued function that satisfies the flow-conservation and capacity constraints. We define <em>f</em><sub><em>uv</em></sub>, the <strong><em>aggregate flow</em></strong>, to be the sum of the various commodity flows, so that f<sub>uv</sub> = ∑<sub>i=1</sub><sup>k</sup> f<sub>iuv</sub>. The aggregate flow on edge (<em>u</em>, <em>v</em>) must be no more than the capacity of edge (<em>u</em>, <em>v</em>). This problem has no objective function: the question is to determine whether such a flow exists. Thus the linear program for this problem has a “null” objective function:

<a id="b36"></a>

$$
\begin{aligned}&\text{minimize}&0\\&\text{subject to}\\&&\sum_{i=1}^k f_{iuv}&\le c(u,v)&&\text{for each }u,v\in V\\&&\sum_{v\in V}f_{iuv}-\sum_{v\in V}f_{ivu}&=0&&\begin{aligned}&\text{for each }i=1,2,\ldots,k\text{ and}\\&\text{for each }u\in V-\{s_i,t_i\}\end{aligned}\\&&\sum_{v\in V}f_{i,s_i,v}-\sum_{v\in V}f_{i,v,s_i}&=d_i&&\text{for each }i=1,2,\ldots,k\\&&f_{iuv}&\ge0&&\begin{aligned}&\text{for each }u,v\in V\text{ and}\\&\text{for each }i=1,2,\ldots,k.\end{aligned}\end{aligned}
$$

<a id="b37"></a>

The only known polynomial-time algorithm for this problem expresses it as a linear program and then solves it with a polynomial-time linear-programming algorithm.

<a id="b38"></a>

### Exercises

<a id="b39"></a>

<strong>29.2-1</strong> Write out explicitly the linear program corresponding to finding the shortest path from vertex <em>s</em> to vertex <em>x</em> in [Figure 22.2](clrs-22.md#b37)(a) on page 609.

<a id="b40"></a>

<strong>29.2-2</strong> Given a graph <em>G</em>, write a linear program for the single-source shortest-paths problem. The solution should have the property that <em>d</em><sub><em>v</em></sub> is the shortest-path weight from the source vertex <em>s</em> to <em>v</em> for each vertex <em>v</em> ∈ <em>V</em>.

<a id="b41"></a>

<strong>29.2-3</strong> Write out explicitly the linear program corresponding to finding the maximum flow in [Figure 24.1](clrs-24-1.md#b3)(a).

<a id="b42"></a>

<strong>29.2-4</strong> Rewrite the linear program for maximum flow (29.25)–(29.28) so that it uses only <em>O</em>(<em>V</em> + <em>E</em>) constraints.

<a id="b43"></a>

<strong>29.2-5</strong> Write a linear program that, given a bipartite graph <em>G</em> = (<em>V</em>, <em>E</em>), solves the maximum-bipartite-matching problem.

<a id="b44"></a>

<strong>29.2-6</strong> There can be more than one way to model a particular problem as a linear program. This exercise gives an alternative formulation for the maximum-flow problem. Let <em>P</em> = {<em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>, … , <em>P</em><sub><em>p</em></sub>} be the set of <em>all</em> possible directed simple paths from source <em>s</em> to sink <em>t</em>. Using decision variables <em>x</em><sub>1</sub>, … , <em>x</em><sub><em>p</em></sub>, where <em>x</em><sub><em>i</em></sub> is the amount of flow on path <em>i</em>, formulate a linear program for the maximum-flow problem. What is an upper bound on <em>p</em>, the number of directed simple paths from <em>s</em> to <em>t</em>?

<a id="b45"></a>

<strong>29.2-7</strong> In the <strong><em>minimum-cost multicommodity-flow problem</em></strong>, the input is a directed graph <em>G</em> = (<em>V</em>, <em>E</em>) in which each edge (<em>u</em>, <em>v</em>) ∈ <em>E</em> has a nonnegative capacity <em>c</em>(<em>u</em>, <em>v</em>) ≥ 0 and a cost <em>a</em>(<em>u</em>, <em>v</em>). As in the multicommodity-flow problem, there are <em>k</em> different commodities, <em>K</em><sub>1</sub>, <em>K</em><sub>2</sub>, … , <em>K</em><sub><em>k</em></sub>, with commodity <em>i</em> specified by the triple <em>K</em><sub><em>i</em></sub> = (<em>s</em><sub><em>i</em></sub>, <em>t</em><sub><em>i</em></sub>, <em>d</em><sub><em>i</em></sub>). We define the flow <em>f</em><sub><em>i</em></sub> for commodity <em>i</em> and the aggregate flow <em>f</em><sub><em>uv</em></sub> on edge (<em>u</em>, <em>v</em>) as in the multicommodity-flow problem. A feasible flow is one in which the aggregate flow on each edge (<em>u</em>, <em>v</em>) is no more than the capacity of edge (<em>u</em>, <em>v</em>). The cost of a flow is ∑<sub><em>u</em>,<em>v</em>∈<em>E</em></sub> <em>a</em>(<em>u</em>, <em>v</em>) · <em>f</em><sub><em>uv</em></sub>, and the goal is to find the feasible flow of minimum cost. Express this problem as a linear program.
