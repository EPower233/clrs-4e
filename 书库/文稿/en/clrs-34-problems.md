# Problems

Source pages 1415–1419 · [中文](../zh/clrs-34-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>34-1 Independent set</em></strong>

<a id="b1"></a>

An <strong><em>independent set</em></strong> of a graph <em>G</em> = (<em>V</em>, <em>E</em>) is a subset <em>V</em>′ ⊆ <em>V</em> of vertices such that each edge in <em>E</em> is incident on at most one vertex in <em>V</em>′. The <strong><em>independent-set problem</em></strong> is to find a maximum-size independent set in <em>G</em>.

<a id="b2"></a>

<strong><em>a.</em></strong> Formulate a related decision problem for the independent-set problem, and prove that it is NP-complete. (<em>Hint:</em> Reduce from the clique problem.)

<a id="b3"></a>

<strong><em>b.</em></strong> You are given a “black-box” subroutine to solve the decision problem you defined in part (a). Give an algorithm to find an independent set of maximum size. The running time of your algorithm should be polynomial in |<em>V</em> | and |<em>E</em>|, counting queries to the black box as a single step.

<a id="b4"></a>

Although the independent-set decision problem is NP-complete, certain special cases are polynomial-time solvable.

<a id="b5"></a>

<strong><em>c.</em></strong> Give an efficient algorithm to solve the independent-set problem when each vertex in <em>G</em> has degree 2. Analyze the running time, and prove that your algorithm works correctly.

<a id="b6"></a>

<strong><em>d.</em></strong> Give an efficient algorithm to solve the independent-set problem when <em>G</em> is bipartite. Analyze the running time, and prove that your algorithm works correctly. (<em>Hint:</em> First prove that in a bipartite graph, the size of the maximimum independent set plus the size of the maximum matching is equal to |<em>V</em>|. Then use a maximum-matching algorithm (see [Section 25.1](clrs-25-1.md)) as a first step in an algorithm to find an independent set.)

<a id="b7"></a>

<strong><em>34-2 Bonnie and Clyde</em></strong>

<a id="b8"></a>

Bonnie and Clyde have just robbed a bank. They have a bag of money and want to divide it up. For each of the following scenarios, either give a polynomial-time algorithm to divide the money or prove that the problem of dividing the money in the manner described is NP-complete. The input in each case is a list of the <em>n</em> items in the bag, along with the value of each.

<a id="b9"></a>

<strong><em>a.</em></strong> The bag contains <em>n</em> coins, but only two different denominations: some coins are worth <em>x</em> dollars, and some are worth <em>y</em> dollars. Bonnie and Clyde wish to divide the money exactly evenly.

<a id="b10"></a>

<strong><em>b.</em></strong> The bag contains <em>n</em> coins, with an arbitrary number of different denominations, but each denomination is a nonnegative exact power of 2, so that the possible denominations are 1 dollar, 2 dollars, 4 dollars, etc. Bonnie and Clyde wish to divide the money exactly evenly.

<a id="b11"></a>

<strong><em>c.</em></strong> The bag contains <em>n</em> checks, which are, in an amazing coincidence, made out to “Bonnie or Clyde.” They wish to divide the checks so that they each get the exact same amount of money.

<a id="b12"></a>

<strong><em>d.</em></strong> The bag contains <em>n</em> checks as in part (c), but this time Bonnie and Clyde are willing to accept a split in which the difference is no larger than 100 dollars.

<a id="b13"></a>

<strong><em>34-3 Graph coloring</em></strong>

<a id="b14"></a>

Mapmakers try to use as few colors as possible when coloring countries on a map, subject to the restriction that if two countries share a border, they must have different colors. You can model this problem with an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) in which each vertex represents a country and vertices whose respective countries share a border are adjacent. Then, a <strong><em>k-coloring</em></strong> is a function <em>c</em> : <em>V</em> → {1, 2, … , <em>k</em>} such that <em>c</em>(<em>u</em>) ≠ <em>c</em>(<em>v</em>) for every edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>. In other words, the numbers 1, 2, … , <em>k</em> represent the <em>k</em> colors, and adjacent vertices must have different colors. The <strong><em>graph-coloring problem</em></strong> is to determine the minimum number of colors needed to color a given graph.

<a id="b15"></a>

<strong><em>a.</em></strong> Give an efficient algorithm to determine a 2-coloring of a graph, if one exists.

<a id="b16"></a>

<strong><em>b.</em></strong> Cast the graph-coloring problem as a decision problem. Show that your decision problem is solvable in polynomial time if and only if the graph-coloring problem is solvable in polynomial time.

<a id="b17"></a>

<strong><em>c.</em></strong> Let the language 3-COLOR be the set of graphs that can be 3-colored. Show that if 3-COLOR is NP-complete, then your decision problem from part (b) is NP-complete.

<a id="b18"></a>

![Figure 34.20 The subgraph of G in Problem 34-3 formed by the literal edges. The special…](../../assets/clrs/i19753.jpg)

<a id="b19"></a>

<strong>[Figure 34.20](clrs-34-problems.md#b18)</strong> The subgraph of <em>G</em> in [Problem 34-3](clrs-34-problems.md#b13) formed by the literal edges. The special vertices TRUE, FALSE, and RED form a triangle, and for each variable <em>x</em><sub><em>i</em></sub>, the vertices <em>x</em><sub><em>i</em></sub>, ¬<em>x</em><sub><em>i</em></sub>, and RED form a triangle.

<a id="b20"></a>

![Figure 34.21 The gadget corresponding to a clause (x ∨ y ∨ z), used in Problem 34-3.](../../assets/clrs/i19754.jpg)

<a id="b21"></a>

<strong>[Figure 34.21](clrs-34-problems.md#b20)</strong> The gadget corresponding to a clause (<em>x</em> ∨ <em>y</em> ∨ <em>z</em>), used in [Problem 34-3](clrs-34-problems.md#b13).

<a id="b22"></a>

To prove that 3-COLOR is NP-complete, you can reduce from 3-CNF-SAT. Given a formula <em>ϕ</em> of <em>m</em> clauses on <em>n</em> variables <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>, construct a graph <em>G</em> = (<em>V</em>, <em>E</em>) as follows. The set <em>V</em> consists of a vertex for each variable, a vertex for the negation of each variable, five vertices for each clause, and three special vertices: TRUE, FALSE, and RED. The edges of the graph are of two types: “literal” edges that are independent of the clauses and “clause” edges that depend on the clauses. As [Figure 34.20](clrs-34-problems.md#b18) shows, the literal edges form a triangle on the three special vertices TRUE, FALSE, and RED, and they also form a triangle on <em>x</em><sub><em>i</em></sub>, ¬<em>x</em><sub><em>i</em></sub>, and RED for <em>i</em> = 1, 2, … , <em>n</em>.

<a id="b23"></a>

<strong><em>d.</em></strong> Consider a graph containing the literal edges. Argue that in any 3-coloring <em>c</em> of such a graph, exactly one of a variable and its negation is colored <em>c</em>(TRUE) and the other is colored <em>c</em>(FALSE). Then argue that for any truth assignment for <em>ϕ</em>, there exists a 3-coloring of the graph containing just the literal edges.

<a id="b24"></a>

The gadget shown in [Figure 34.21](clrs-34-problems.md#b20) helps to enforce the condition corresponding to a clause (<em>x</em> ∨ <em>y</em> ∨ <em>z</em>), where <em>x</em>, <em>y</em>, and <em>z</em> are literals. Each clause requires a unique copy of the five blue vertices in the figure. They connect as shown to the literals of the clause and the special vertex TRUE.

<a id="b25"></a>

<strong><em>e.</em></strong> Argue that if each of <em>x</em>, <em>y</em>, and <em>z</em> is colored <em>c</em>(TRUE) or <em>c</em>(FALSE), then the gadget is 3-colorable if and only if at least one of <em>x</em>, <em>y</em>, or <em>z</em> is colored <em>c</em>(TRUE).

<a id="b26"></a>

<strong><em>f.</em></strong> Complete the proof that 3-COLOR is NP-complete.

<a id="b27"></a>

<strong><em>34-4 Scheduling with profits and deadlines</em></strong>

<a id="b28"></a>

You have one computer and a set of <em>n</em> tasks {<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>n</em></sub>} requiring time on the computer. Each task <em>a</em><sub><em>j</em></sub> requires <em>t</em><sub><em>j</em></sub> time units on the computer (its processing time), yields a profit of <em>p</em><sub><em>j</em></sub>, and has a deadline <em>d</em><sub><em>j</em></sub>. The computer can process only one task at a time, and task <em>a</em><sub><em>j</em></sub> must run without interruption for <em>t</em><sub><em>j</em></sub> consecutive time units. If task <em>a</em><sub><em>j</em></sub> completes by its deadline <em>d</em><sub><em>j</em></sub>, you receive a profit <em>p</em><sub><em>j</em></sub>. If instead task <em>a</em><sub><em>j</em></sub> completes after its deadline, you receive no profit. As an optimization problem, given the processing times, profits, and deadlines for a set of <em>n</em> tasks, you wish to find a schedule that completes all the tasks and returns the greatest amount of profit. The processing times, profits, and deadlines are all nonnegative numbers.

<a id="b29"></a>

<strong><em>a.</em></strong> State this problem as a decision problem.

<a id="b30"></a>

<strong><em>b.</em></strong> Show that the decision problem is NP-complete.

<a id="b31"></a>

<strong><em>c.</em></strong> Give a polynomial-time algorithm for the decision problem, assuming that all processing times are integers from 1 to <em>n</em>. (<em>Hint:</em> Use dynamic programming.)

<a id="b32"></a>

<strong><em>d.</em></strong> Give a polynomial-time algorithm for the optimization problem, assuming that all processing times are integers from 1 to <em>n</em>.
