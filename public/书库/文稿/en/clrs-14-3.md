# 14.3 Elements of dynamic programming

Source pages 506–521 · [中文](../zh/clrs-14-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-14-6.md#b0) · [Manual](clrs-sup-2-l-14-6.md#b0)

参校 · 中文第 3 版 · 15.3 动态规划原理 · 第 229 页

<a id="b0"></a>

Although you have just seen two complete examples of the dynamic-programming method, you might still be wondering just when the method applies. From an engineering perspective, when should you look for a dynamic-programming solution to a problem? In this section, we’ll examine the two key ingredients that an optimization problem must have in order for dynamic programming to apply: optimal substructure and overlapping subproblems. We’ll also revisit and discuss more fully how memoization might help you take advantage of the overlapping-subproblems property in a top-down recursive approach.

<a id="b1"></a>

### Optimal substructure

<a id="b2"></a>

The first step in solving an optimization problem by dynamic programming is to characterize the structure of an optimal solution. Recall that a problem exhibits <strong><em>optimal substructure</em></strong> if an optimal solution to the problem contains within it optimal solutions to subproblems. When a problem exhibits optimal substructure, that gives you a good clue that dynamic programming might apply. (As [Chapter 15](clrs-15.md) discusses, it also might mean that a greedy strategy applies, however.) Dynamic programming builds an optimal solution to the problem from optimal solutions to subproblems. Consequently, you must take care to ensure that the range of subproblems you consider includes those used in an optimal solution.

<a id="b3"></a>

Optimal substructure was key to solving both of the previous problems in this chapter. In [Section 14.1](clrs-14-1.md), we observed that the optimal way of cutting up a rod of length <em>n</em> (if Serling Enterprises makes any cuts at all) involves optimally cutting up the two pieces resulting from the first cut. In [Section 14.2](clrs-14-2.md), we noted that an optimal parenthesization of the matrix chain product <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> that splits the product between <em>A</em><sub><em>k</em></sub> and <em>A</em><sub><em>k</em>+1</sub> contains within it optimal solutions to the problems of parenthesizing <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>k</em></sub> and <em>A</em><sub><em>k</em>+1</sub><em>A</em><sub><em>k</em>+2</sub> ⋯ <em>A</em><sub><em>j</em></sub>.

<a id="b4"></a>

You will find yourself following a common pattern in discovering optimal substructure:

<a id="b5"></a>

1\. You show that a solution to the problem consists of making a choice, such as choosing an initial cut in a rod or choosing an index at which to split the matrix chain. Making this choice leaves one or more subproblems to be solved.

<a id="b6"></a>

2\. You suppose that for a given problem, you are given the choice that leads to an optimal solution. You do not concern yourself yet with how to determine this choice. You just assume that it has been given to you.

<a id="b7"></a>

3\. Given this choice, you determine which subproblems ensue and how to best characterize the resulting space of subproblems.

<a id="b8"></a>

4\. You show that the solutions to the subproblems used within an optimal solution to the problem must themselves be optimal by using a “cut-and-paste” technique. You do so by supposing that each of the subproblem solutions is not optimal and then deriving a contradiction. In particular, by “cutting out” the nonoptimal solution to each subproblem and “pasting in” the optimal one, you show that you can get a better solution to the original problem, thus contradicting your supposition that you already had an optimal solution. If an optimal solution gives rise to more than one subproblem, they are typically so similar that you can modify the cut-and-paste argument for one to apply to the others with little effort.

<a id="b9"></a>

To characterize the space of subproblems, a good rule of thumb says to try to keep the space as simple as possible and then expand it as necessary. For example, the space of subproblems for the rod-cutting problem contained the problems of optimally cutting up a rod of length <em>i</em> for each size <em>i</em>. This subproblem space worked well, and it was not necessary to try a more general space of subproblems.

<a id="b10"></a>

Conversely, suppose that you tried to constrain the subproblem space for matrix-chain multiplication to matrix products of the form <em>A</em><sub>1</sub><em>A</em><sub>2</sub> ⋯ <em>A</em><sub><em>j</em></sub>. As before, an optimal parenthesization must split this product between <em>A</em><sub><em>k</em></sub> and <em>A</em><sub><em>k</em>+1</sub> for some 1 ≤ <em>k</em> &lt; <em>j</em>. Unless you can guarantee that <em>k</em> always equals <em>j</em> − 1, you will find that you have subproblems of the form <em>A</em><sub>1</sub><em>A</em><sub>2</sub> ⋯ <em>A</em><sub><em>k</em></sub> and <em>A</em><sub><em>k</em>+1</sub><em>A</em><sub><em>k</em>+2</sub> ⋯ <em>A</em><sub><em>j</em></sub>. Moreover, the latter subproblem does not have the form <em>A</em><sub>1</sub><em>A</em><sub>2</sub> ⋯ <em>A</em><sub><em>j</em></sub>. To solve this problem by dynamic programming, you need to allow the subproblems to vary at “both ends.” That is, both <em>i</em> and <em>j</em> need to vary in the subproblem of parenthesizing the product <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub>.

<a id="b11"></a>

Optimal substructure varies across problem domains in two ways:

<a id="b12"></a>

1\. how many subproblems an optimal solution to the original problem uses, and

<a id="b13"></a>

2\. how many choices you have in determining which subproblem(s) to use in an optimal solution.

<a id="b14"></a>

In the rod-cutting problem, an optimal solution for cutting up a rod of size <em>n</em> uses just one subproblem (of size <em>n</em> − <em>i</em>), but we have to consider <em>n</em> choices for <em>i</em> in order to determine which one yields an optimal solution. Matrix-chain multiplication for the subchain <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> serves an example with two subproblems and <em>j</em> − <em>i</em> choices. For a given matrix <em>A</em><sub><em>k</em></sub> where the product splits, two subproblems arise—parenthesizing <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>k</em></sub> and parenthesizing <em>A</em><sub><em>k</em>+1</sub><em>A</em><sub><em>k</em>+2</sub> ⋯ <em>A</em><sub><em>j</em></sub>—and we have to solve <em>both</em> of them optimally. Once we determine the optimal solutions to subproblems, we choose from among <em>j</em> − <em>i</em> candidates for the index <em>k</em>.

<a id="b15"></a>

Informally, the running time of a dynamic-programming algorithm depends on the product of two factors: the number of subproblems overall and how many choices you look at for each subproblem. In rod cutting, we had Θ(<em>n</em>) subproblems overall, and at most <em>n</em> choices to examine for each, yielding an <em>O</em>(<em>n</em><sup>2</sup>) running time. Matrix-chain multiplication had Θ(<em>n</em><sup>2</sup>) subproblems overall, and each had at most <em>n</em> − 1 choices, giving an <em>O</em>(<em>n</em><sup>3</sup>) running time (actually, a Θ(<em>n</em><sup>3</sup>) running time, by [Exercise 14.2-5](clrs-14-2.md#b55)).

<a id="b16"></a>

Usually, the subproblem graph gives an alternative way to perform the same analysis. Each vertex corresponds to a subproblem, and the choices for a subproblem are the edges incident from that subproblem. Recall that in rod cutting, the subproblem graph has <em>n</em> vertices and at most <em>n</em> edges per vertex, yielding an <em>O</em>(<em>n</em><sup>2</sup>) running time. For matrix-chain multiplication, if you were to draw the subproblem graph, it would have Θ(<em>n</em><sup>2</sup>) vertices and each vertex would have degree at most <em>n</em> − 1, giving a total of <em>O</em>(<em>n</em><sup>3</sup>) vertices and edges.

<a id="b17"></a>

Dynamic programming often uses optimal substructure in a bottom-up fashion. That is, you first find optimal solutions to subproblems and, having solved the subproblems, you find an optimal solution to the problem. Finding an optimal solution to the problem entails making a choice among subproblems as to which you will use in solving the problem. The cost of the problem solution is usually the subproblem costs plus a cost that is directly attributable to the choice itself. In rod cutting, for example, first we solved the subproblems of determining optimal ways to cut up rods of length <em>i</em> for <em>i</em> = 0, 1, …, <em>n</em> − 1, and then we determined which of these subproblems yielded an optimal solution for a rod of length <em>n</em>, using equation (14.2). The cost attributable to the choice itself is the term <em>p</em><sub><em>i</em></sub> in equation (14.2). In matrix-chain multiplication, we determined optimal parenthesizations of subchains of <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub>, and then we chose the matrix <em>A</em><sub><em>k</em></sub> at which to split the product. The cost attributable to the choice itself is the term <em>p</em><sub><em>i</em>−1</sub> <em>p</em><sub><em>k</em></sub> <em>p</em><sub><em>j</em></sub>.

<a id="b18"></a>

[Chapter 15](clrs-15.md) explores “greedy algorithms,” which have many similarities to dynamic programming. In particular, problems to which greedy algorithms apply have optimal substructure. One major difference between greedy algorithms and dynamic programming is that instead of first finding optimal solutions to subproblems and then making an informed choice, greedy algorithms first make a “greedy” choice—the choice that looks best at the time—and then solve a resulting subproblem, without bothering to solve all possible related smaller subproblems. Surprisingly, in some cases this strategy works!

<a id="b19"></a>

### <em>Subtleties</em>

<a id="b20"></a>

You should be careful not to assume that optimal substructure applies when it does not. Consider the following two problems whose input consists of a directed graph <em>G</em> = (<em>V</em>, <em>E</em>) and vertices <em>u</em>, <em>v</em> ∈ <em>V</em>.

<a id="b21"></a>

<strong>Unweighted shortest path:</strong>[<sup>5</sup>](clrs-14-notes.md#b10) Find a path from <em>u</em> to <em>v</em> consisting of the fewest edges. Such a path must be simple, since removing a cycle from a path produces a path with fewer edges.

<a id="b22"></a>

<strong>Unweighted longest simple path:</strong> Find a simple path from <em>u</em> to <em>v</em> consisting of the most edges. (Without the requirement that the path must be simple, the problem is undefined, since repeatedly traversing a cycle creates paths with an arbitrarily large number of edges.)

<a id="b23"></a>

The unweighted shortest-path problem exhibits optimal substructure. Here’s how. Suppose that <em>u</em> ≠ <em>v</em>, so that the problem is nontrivial. Then, any path <em>p</em> from <em>u</em> to <em>v</em> must contain an intermediate vertex, say <em>w</em>. (Note that <em>w</em> may be <em>u</em> or <em>v</em>.) Then, we can decompose the path $u\overset{p}{\leadsto}v$ into subpaths $u\overset{p_1}{\leadsto}w\overset{p_2}{\leadsto}v$. The number of edges in <em>p</em> equals the number of edges in <em>p</em><sub>1</sub> plus the number of edges in <em>p</em><sub>2</sub>. We claim that if <em>p</em> is an optimal (i.e., shortest) path from <em>u</em> to <em>v</em>, then <em>p</em><sub>1</sub> must be a shortest path from <em>u</em> to <em>w</em>. Why? As suggested earlier, use a “cut-and-paste” argument: if there were another path, say p′<sub>1</sub>, from <em>u</em> to <em>w</em> with fewer edges than <em>p</em><sub>1</sub>, then we could cut out <em>p</em><sub>1</sub> and paste in p′<sub>1</sub> to produce a path $u\overset{p'_1}{\leadsto}w\overset{p_2}{\leadsto}v$ with fewer edges than <em>p</em>, thus contradicting <em>p</em>’s optimality. Likewise, <em>p</em><sub>2</sub> must be a shortest path from <em>w</em> to <em>v</em>. Thus, to find a shortest path from <em>u</em> to <em>v</em>, consider all intermediate vertices <em>w</em>, find a shortest path from <em>u</em> to <em>w</em> and a shortest path from <em>w</em> to <em>v</em>, and choose an intermediate vertex <em>w</em> that yields the overall shortest path. [Section 23.2](clrs-23-2.md) uses a variant of this observation of optimal substructure to find a shortest path between every pair of vertices on a weighted, directed graph.

<a id="b24"></a>

You might be tempted to assume that the problem of finding an unweighted longest simple path exhibits optimal substructure as well. After all, if we decompose a longest simple path $u\overset{p}{\leadsto}v$ into subpaths $u\overset{p_1}{\leadsto}w\overset{p_2}{\leadsto}v$, then mustn’t <em>p</em><sub>1</sub> be a longest simple path from <em>u</em> to <em>w</em>, and mustn’t <em>p</em><sub>2</sub> be a longest simple path from <em>w</em> to <em>v</em>? The answer is no! [Figure 14.6](clrs-14-3.md#b25) supplies an example. Consider the path <em>q</em> → <em>r</em> → <em>t</em>, which is a longest simple path from <em>q</em> to <em>t</em>. Is <em>q</em> → <em>r</em> a longest simple path from <em>q</em> to <em>r</em>? No, for the path <em>q</em> → <em>s</em> → <em>t</em> → <em>r</em> is a simple path that is longer. Is <em>r</em> → <em>t</em> a longest simple path from <em>r</em> to <em>t</em>? No again, for the path <em>r</em> → <em>q</em> → <em>s</em> → <em>t</em> is a simple path that is longer.

<a id="b25"></a>

![Figure 14.6 · Counterexample for longest simple paths](../../assets/art4/i8099-en.svg)

<a id="b26"></a>

<strong>[Figure 14.6](clrs-14-3.md#b25)</strong> A directed graph showing that the problem of finding a longest simple path in an unweighted directed graph does not have optimal substructure. The path <em>q</em> → <em>r</em> → <em>t</em> is a longest simple path from <em>q</em> to <em>t</em>, but the subpath <em>q</em> → <em>r</em> is not a longest simple path from <em>q</em> to <em>r</em>, nor is the subpath <em>r</em> → <em>t</em> a longest simple path from <em>r</em> to <em>t</em>.

<a id="b27"></a>

This example shows that for longest simple paths, not only does the problem lack optimal substructure, but you cannot necessarily assemble a “legal” solution to the problem from solutions to subproblems. If you combine the longest simple paths <em>q</em> → <em>s</em> → <em>t</em> → <em>r</em> and <em>r</em> → <em>q</em> → <em>s</em> → <em>t</em>, you get the path <em>q</em> → <em>s</em> → <em>t</em> → <em>r</em> → <em>q</em> → <em>s</em> → <em>t</em>, which is not simple. Indeed, the problem of finding an unweighted longest simple path does not appear to have any sort of optimal substructure. No efficient dynamic-programming algorithm for this problem has ever been found. In fact, this problem is NP-complete, which—as we shall see in [Chapter 34](clrs-34.md)—means that we are unlikely to find a way to solve it in polynomial time.

<a id="b28"></a>

Why is the substructure of a longest simple path so different from that of a shortest path? Although a solution to a problem for both longest and shortest paths uses two subproblems, the subproblems in finding the longest simple path are not <strong><em>independent</em></strong>, whereas for shortest paths they are. What do we mean by subproblems being independent? We mean that the solution to one subproblem does not affect the solution to another subproblem of the same problem. For the example of [Figure 14.6](clrs-14-3.md#b25), we have the problem of finding a longest simple path from <em>q</em> to <em>t</em> with two subproblems: finding longest simple paths from <em>q</em> to <em>r</em> and from <em>r</em> to <em>t</em>. For the first of these subproblems, we chose the path <em>q</em> → <em>s</em> → <em>t</em> → <em>r</em>, which used the vertices <em>s</em> and <em>t</em>. These vertices cannot appear in a solution to the second subproblem, since the combination of the two solutions to subproblems yields a path that is not simple. If vertex <em>t</em> cannot be in the solution to the second problem, then there is no way to solve it, since <em>t</em> is required to be on the path that forms the solution, and it is not the vertex where the subproblem solutions are “spliced” together (that vertex being <em>r</em>). Because vertices <em>s</em> and <em>t</em> appear in one subproblem solution, they cannot appear in the other subproblem solution. One of them must be in the solution to the other subproblem, however, and an optimal solution requires both. Thus, we say that these subproblems are not independent. Looked at another way, using resources in solving one subproblem (those resources being vertices) renders them unavailable for the other subproblem.

<a id="b29"></a>

Why, then, are the subproblems independent for finding a shortest path? The answer is that by nature, the subproblems do not share resources. We claim that if a vertex <em>w</em> is on a shortest path <em>p</em> from <em>u</em> to <em>v</em>, then we can splice together <em>any</em> shortest path $u\overset{p_1}{\leadsto}w$ and <em>any</em> shortest path $w\overset{p_2}{\leadsto}v$ to produce a shortest path from <em>u</em> to <em>v</em>. We are assured that, other than <em>w</em>, no vertex can appear in both paths <em>p</em><sub>1</sub> and <em>p</em><sub>2</sub>. Why? Suppose that some vertex <em>x</em> ≠ <em>w</em> appears in both <em>p</em><sub>1</sub> and <em>p</em><sub>2</sub>, so that we can decompose <em>p</em><sub>1</sub> as $u\overset{p_{ux}}{\leadsto}x\leadsto w$ and <em>p</em><sub>2</sub> as $w\leadsto x\overset{p_{xv}}{\leadsto}v$. By the optimal substructure of this problem, path <em>p</em> has as many edges as <em>p</em><sub>1</sub> and <em>p</em><sub>2</sub> together. Let’s say that <em>p</em> has <em>e</em> edges. Now let us construct a path $p'=u\overset{p_{ux}}{\leadsto}x\overset{p_{xv}}{\leadsto}v$ from <em>u</em> to <em>v</em>. Because we have excised the paths from <em>x</em> to <em>w</em> and from <em>w</em> to <em>x</em>, each of which contains at least one edge, path <em>p</em>′ contains at most <em>e</em> − 2 edges, which contradicts the assumption that <em>p</em> is a shortest path. Thus, we are assured that the subproblems for the shortest-path problem are independent.

<a id="b30"></a>

The two problems examined in [Sections 14.1](clrs-14-1.md) and [14.2](clrs-14-2.md) have independent subproblems. In matrix-chain multiplication, the subproblems are multiplying subchains <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>k</em></sub> and <em>A</em><sub><em>k</em>+1</sub><em>A</em><sub><em>k</em>+2</sub> ⋯ <em>A</em><sub><em>j</em></sub>. These subchains are disjoint, so that no matrix could possibly be included in both of them. In rod cutting, to determine the best way to cut up a rod of length <em>n</em>, we looked at the best ways of cutting up rods of length <em>i</em> for <em>i</em> = 0, 1, …, <em>n</em> − 1. Because an optimal solution to the length-<em>n</em> problem includes just one of these subproblem solutions (after cutting off the first piece), independence of subproblems is not an issue.

<a id="b31"></a>

### Overlapping subproblems

<a id="b32"></a>

The second ingredient that an optimization problem must have for dynamic programming to apply is that the space of subproblems must be “small” in the sense that a recursive algorithm for the problem solves the same subproblems over and over, rather than always generating new subproblems. Typically, the total number of distinct subproblems is a polynomial in the input size. When a recursive algorithm revisits the same problem repeatedly, we say that the optimization problem has <strong><em>overlapping subproblems</em></strong>.[<sup>6</sup>](clrs-14-notes.md#b11) In contrast, a problem for which a divide-and-conquer approach is suitable usually generates brand-new problems at each step of the recursion. Dynamic-programming algorithms typically take advantage of overlapping subproblems by solving each subproblem once and then storing the solution in a table where it can be looked up when needed, using constant time per lookup.

<a id="b33"></a>

![Figure 14.7 The recursion tree for the computation of RECURSIVE-MATRIX-CHAIN(p, 1,](../../assets/credC1/fig-14-7.svg)

<a id="b34"></a>

<strong>[Figure 14.7](clrs-14-3.md#b33)</strong> The recursion tree for the computation of RECURSIVE-MATRIX-CHAIN(<em>p</em>, 1, 4). Each node contains the parameters <em>i</em> and <em>j</em>. The computations performed in a subtree shaded blue are replaced by a single table lookup in MEMOIZED-MATRIX-CHAIN.

<a id="b35"></a>

In [Section 14.1](clrs-14-1.md), we briefly examined how a recursive solution to rod cutting makes exponentially many calls to find solutions of smaller subproblems. The dynamic-programming solution reduces the running time from the exponential time of the recursive algorithm down to quadratic time.

<a id="b36"></a>

To illustrate the overlapping-subproblems property in greater detail, let’s revisit the matrix-chain multiplication problem. Referring back to [Figure 14.5](clrs-14-2.md#b42), observe that MATRIX-CHAIN-ORDER repeatedly looks up the solution to subproblems in lower rows when solving subproblems in higher rows. For example, it references entry <em>m</em>\[3, 4\] four times: during the computations of <em>m</em>\[2, 4\], <em>m</em>\[1, 4\], <em>m</em>\[3, 5\], and <em>m</em>\[3, 6\]. If the algorithm were to recompute <em>m</em>\[3, 4\] each time, rather than just looking it up, the running time would increase dramatically. To see how, consider the inefficient recursive procedure [RECURSIVE-MATRIX-CHAIN](clrs-14-3.md#b38), which determines <em>m</em>\[<em>i</em>, <em>j</em>\], the minimum number of scalar multiplications needed to compute the matrix-chain product <em>A</em><sub><em>i</em>:<em>j</em></sub> = <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub>. The procedure is based directly on the recurrence (14.7). [Figure 14.7](clrs-14-3.md#b33) shows the recursion tree produced by the call RECURSIVE-MATRIX-CHAIN(<em>p</em>, 1, 4). Each node is labeled by the values of the parameters <em>i</em> and <em>j</em>. Observe that some pairs of values occur many times.

<a id="b37"></a>

In fact, the time to compute <em>m</em>\[1, <em>n</em>\] by this recursive procedure is at least exponential in <em>n</em>. To see why, let <em>T</em>(<em>n</em>) denote the time taken by RECURSIVE-MATRIX-CHAIN to compute an optimal parenthesization of a chain of <em>n</em> matrices. Because the execution of lines 1–2 and of lines 6–7 each take at least unit time, as does the multiplication in line 5, inspection of the procedure yields the recurrence

<a id="b38"></a>

```
RECURSIVE-MATRIX-CHAIN(p, i, j)
1  if i == j
2      return 0
3  m[i, j] = ∞
4  for k = i to j − 1
5      q = RECURSIVE-MATRIX-CHAIN(p, i, k) + RECURSIVE-MATRIX-CHAIN(p, k + 1, j) + p_{i−1} p_{k} p_{j}
6      if q < m[i, j]
7          m[i, j] = q
8  return m[i, j]
```

<a id="b39"></a>

$$
T(n)\ge\begin{cases}1&\text{if }n=1\,,\\\displaystyle1+\sum_{k=1}^{n-1}(T(k)+T(n-k)+1)&\text{if }n>1\,.\end{cases}
$$

<a id="b40"></a>

Noting that for <em>i</em> = 1, 2, …, <em>n</em> − 1, each term <em>T</em>(<em>i</em>) appears once as <em>T</em>(<em>k</em>) and once as <em>T</em>(<em>n</em> − <em>k</em>), and collecting the <em>n</em> − 1 1s in the summation together with the 1 out front, we can rewrite the recurrence as

<a id="b41"></a>

$$
T(n)\ge2\sum_{i=1}^{n-1}T(i)+n\,.\tag{14.8}
$$

<a id="b42"></a>

Let’s prove that <em>T</em>(<em>n</em>) = Ω(2<sup><em>n</em></sup>) using the substitution method. Specifically, we’ll show that <em>T</em>(<em>n</em>) ≥ 2<sup><em>n</em>−1</sup> for all <em>n</em> ≥ 1. For the base case <em>n</em> = 1, the summation is empty, and we get <em>T</em>(1) ≥ 1 = 2<sup>0</sup>. Inductively, for <em>n</em> ≥ 2 we have

<a id="b43"></a>

$$
\begin{aligned}T(n)&\ge2\sum_{i=1}^{n-1}2^{i-1}+n\\&=2\sum_{j=0}^{n-2}2^j+n&&\text{(letting }j=i-1)\\&=2(2^{n-1}-1)+n&&\text{(by equation (A.6) on page 1142)}\\&=2^n-2+n\\&\ge2^{n-1}\,,\end{aligned}
$$

<a id="b44"></a>

which completes the proof. Thus, the total amount of work performed by the call RECURSIVE-MATRIX-CHAIN(<em>p</em>, 1, <em>n</em>) is at least exponential in <em>n</em>.

<a id="b45"></a>

Compare this top-down, recursive algorithm (without memoization) with the bottom-up dynamic-programming algorithm. The latter is more efficient because it takes advantage of the overlapping-subproblems property. Matrix-chain multiplication has only Θ(<em>n</em><sup>2</sup>) distinct subproblems, and the dynamic-programming algorithm solves each exactly once. The recursive algorithm, on the other hand, must solve each subproblem every time it reappears in the recursion tree. Whenever a recursion tree for the natural recursive solution to a problem contains the same subproblem repeatedly, and the total number of distinct subproblems is small, dynamic programming can improve efficiency, sometimes dramatically.

<a id="b46"></a>

### Reconstructing an optimal solution

<a id="b47"></a>

As a practical matter, you’ll often want to store in a separate table which choice you made in each subproblem so that you do not have to reconstruct this information from the table of costs.

<a id="b48"></a>

For matrix-chain multiplication, the table <em>s</em>\[<em>i</em>, <em>j</em>\] saves a significant amount of work when we need to reconstruct an optimal solution. Suppose that the [MATRIX-CHAIN-ORDER](clrs-14-2.md#b37) procedure did not maintain the <em>s</em>\[<em>i</em>, <em>j</em>\] table, so that it filled in only the table <em>m</em>\[<em>i</em>, <em>j</em>\] containing optimal subproblem costs. The procedure chooses from among <em>j</em> − <em>i</em> possibilities when determining which subproblems to use in an optimal solution to parenthesizing <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub>, and <em>j</em> − <em>i</em> is not a constant. Therefore, it would take Θ(<em>j</em> −<em>i</em>) = <em>ω</em>(1) time to reconstruct which subproblems it chose for a solution to a given problem. Because MATRIX-CHAIN-ORDER stores in <em>s</em>\[<em>i</em>, <em>j</em>\] the index of the matrix at which it split the product <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub>, the [PRINT-OPTIMAL-PARENS](clrs-14-2.md#b49) procedure can look up each choice in <em>O</em>(1) time.

<a id="b49"></a>

### Memoization

<a id="b50"></a>

As we saw for the rod-cutting problem, there is an alternative approach to dynamic programming that often offers the efficiency of the bottom-up dynamic-programming approach while maintaining a top-down strategy. The idea is to <strong><em>memoize</em></strong> the natural, but inefficient, recursive algorithm. As in the bottom-up approach, you maintain a table with subproblem solutions, but the control structure for filling in the table is more like the recursive algorithm.

<a id="b51"></a>

A memoized recursive algorithm maintains an entry in a table for the solution to each subproblem. Each table entry initially contains a special value to indicate that the entry has yet to be filled in. When the subproblem is first encountered as the recursive algorithm unfolds, its solution is computed and then stored in the table. Each subsequent encounter of this subproblem simply looks up the value stored in the table and returns it.[<sup>7</sup>](clrs-14-notes.md#b12)

<a id="b52"></a>

The procedure MEMOIZED-MATRIX-CHAIN is a memoized version of the procedure [RECURSIVE-MATRIX-CHAIN](clrs-14-3.md#b38). Note where it resembles the [memoized top-down method](clrs-14-1.md#b42) for the rod-cutting problem.

<a id="b53"></a>

```
MEMOIZED-MATRIX-CHAIN(p, n)
1  let m[1 : n, 1 : n] be a new table
2  for i = 1 to n
3      for j = i to n
4          m[i, j] = ∞
5  return LOOKUP-CHAIN(m, p, 1, n)
```

<a id="b54"></a>

```
LOOKUP-CHAIN(m, p, i, j)
1  if m[i, j] < ∞
2      return m[i, j]
3  if i == j
4      m[i, j] = 0
5  else for k = i to j − 1
6          q = LOOKUP-CHAIN(m, p, i, k) + LOOKUP-CHAIN(m, p, k + 1, j) + p_{i−1} p_{k} p_{j}
7          if q < m[i, j]
8              m[i, j] = q
9  return m[i, j]
```

<a id="b55"></a>

The MEMOIZED-MATRIX-CHAIN procedure, like the bottom-up [MATRIX-CHAIN-ORDER](clrs-14-2.md#b37) procedure, maintains a table <em>m</em>\[1 : <em>n</em>, 1 : <em>n</em>\] of computed values of <em>m</em>\[<em>i</em>, <em>j</em>\], the minimum number of scalar multiplications needed to compute the matrix <em>A</em><sub><em>i</em>:<em>j</em></sub>. Each table entry initially contains the value ∞ to indicate that the entry has yet to be filled in. Upon calling LOOKUP-CHAIN(<em>m</em>, <em>p</em>, <em>i</em>, <em>j</em>), if line 1 finds that <em>m</em>\[<em>i</em>, <em>j</em>\] &lt; ∞, then the procedure simply returns the previously computed cost <em>m</em>\[<em>i</em>, <em>j</em>\] in line 2. Otherwise, the cost is computed as in RECURSIVE-MATRIX-CHAIN, stored in <em>m</em>\[<em>i</em>, <em>j</em>\], and returned. Thus, LOOKUP-CHAIN(<em>m</em>, <em>p</em>, <em>i</em>, <em>j</em>) always returns the value of <em>m</em>\[<em>i</em>, <em>j</em>\], but it computes it only upon the first call of LOOKUP-CHAIN with these specific values of <em>i</em> and <em>j</em>. [Figure 14.7](clrs-14-3.md#b33) illustrates how MEMOIZED-MATRIX-CHAIN saves time compared with RECURSIVE-MATRIX-CHAIN. Subtrees shaded blue represent values that are looked up rather than recomputed.

<a id="b56"></a>

Like the bottom-up procedure MATRIX-CHAIN-ORDER, the memoized procedure MEMOIZED-MATRIX-CHAIN runs in <em>O</em>(<em>n</em><sup>3</sup>) time. To begin with, line 4 of MEMOIZED-MATRIX-CHAIN executes Θ(<em>n</em><sup>2</sup>) times, which dominates the running time outside of the call to LOOKUP-CHAIN in line 5. We can categorize the calls of LOOKUP-CHAIN into two types:

<a id="b57"></a>

1\. calls in which <em>m</em>\[<em>i</em>, <em>j</em>\] = ∞, so that lines 3–9 execute, and

<a id="b58"></a>

2\. calls in which <em>m</em>\[<em>i</em>, <em>j</em>\] &lt; ∞, so that LOOKUP-CHAIN simply returns in line 2.

<a id="b59"></a>

There are Θ(<em>n</em><sup>2</sup>) calls of the first type, one per table entry. All calls of the second type are made as recursive calls by calls of the first type. Whenever a given call of LOOKUP-CHAIN makes recursive calls, it makes <em>O</em>(<em>n</em>) of them. Therefore, there are <em>O</em>(<em>n</em><sup>3</sup>) calls of the second type in all. Each call of the second type takes <em>O</em>(1) time, and each call of the first type takes <em>O</em>(<em>n</em>) time plus the time spent in its recursive calls. The total time, therefore, is <em>O</em>(<em>n</em><sup>3</sup>). Memoization thus turns an Ω(2<sup><em>n</em></sup>)-time algorithm into an <em>O</em>(<em>n</em><sup>3</sup>)-time algorithm.

<a id="b60"></a>

We have seen how to solve the matrix-chain multiplication problem by either a top-down, memoized dynamic-programming algorithm or a bottom-up dynamic-programming algorithm in <em>O</em>(<em>n</em><sup>3</sup>) time. Both the bottom-up and memoized methods take advantage of the overlapping-subproblems property. There are only Θ(<em>n</em><sup>2</sup>) distinct subproblems in total, and either of these methods computes the solution to each subproblem only once. Without memoization, the natural recursive algorithm runs in exponential time, since solved subproblems are repeatedly solved.

<a id="b61"></a>

In general practice, if all subproblems must be solved at least once, a bottom-up dynamic-programming algorithm usually outperforms the corresponding top-down memoized algorithm by a constant factor, because the bottom-up algorithm has no overhead for recursion and less overhead for maintaining the table. Moreover, for some problems you can exploit the regular pattern of table accesses in the dynamic-programming algorithm to reduce time or space requirements even further. On the other hand, in certain situations, some of the subproblems in the subproblem space might not need to be solved at all. In that case, the memoized solution has the advantage of solving only those subproblems that are definitely required.

<a id="b62"></a>

### Exercises

<a id="b63"></a>

<strong>14.3-1</strong> Which is a more efficient way to determine the optimal number of multiplications in a matrix-chain multiplication problem: enumerating all the ways of parenthesizing the product and computing the number of multiplications for each, or running RECURSIVE-MATRIX-CHAIN? Justify your answer.

[Solution](clrs-sup-3-s-14-3-1.md#b0) · [Manual](clrs-sup-2-s-14-3-1.md#b0)

<a id="b64"></a>

<strong>14.3-2</strong> Draw the recursion tree for the MERGE-SORT procedure from [Section 2.3.1](clrs-2-3.md#b2) on an array of 16 elements. Explain why memoization fails to speed up a good divide-and-conquer algorithm such as MERGE-SORT.

[Solution](clrs-sup-3-s-14-3-2.md#b0) · [Manual](clrs-sup-2-s-14-3-2.md#b0)

<a id="b65"></a>

<strong>14.3-3</strong> Consider the antithetical variant of the matrix-chain multiplication problem where the goal is to parenthesize the sequence of matrices so as to maximize, rather than minimize, the number of scalar multiplications. Does this problem exhibit optimal substructure?

[Solution](clrs-sup-3-s-14-3-3.md#b0) · [Manual](clrs-sup-2-s-14-3-3.md#b0)

<a id="b66"></a>

<strong>14.3-4</strong> As stated, in dynamic programming, you first solve the subproblems and then choose which of them to use in an optimal solution to the problem. Professor Capulet claims that she does not always need to solve all the subproblems in order to find an optimal solution. She suggests that she can find an optimal solution to the matrix-chain multiplication problem by always choosing the matrix <em>A</em><sub><em>k</em></sub> at which to split the subproduct <em>A</em><sub><em>i</em></sub><em>A</em><sub><em>i</em>+1</sub> ⋯ <em>A</em><sub><em>j</em></sub> (by selecting <em>k</em> to minimize the quantity <em>p</em><sub><em>i</em>−1</sub> <em>p</em><sub><em>k</em></sub> <em>p</em><sub><em>j</em></sub>) before solving the subproblems. Find an instance of the matrix-chain multiplication problem for which this greedy approach yields a suboptimal solution.

[Solution](clrs-sup-3-s-14-3-4.md#b0) · [Manual](clrs-sup-2-s-14-3-4.md#b0)

<a id="b67"></a>

<strong>14.3-5</strong> Suppose that the rod-cutting problem of [Section 14.1](clrs-14-1.md) also had a limit <em>l</em><sub><em>i</em></sub> on the number of pieces of length <em>i</em> allowed to be produced, for <em>i</em> = 1, 2, …, <em>n</em>. Show that the optimal-substructure property described in [Section 14.1](clrs-14-1.md) no longer holds.

[Solution](clrs-sup-3-s-14-3-5.md#b0) · [Manual](clrs-sup-2-s-14-3-5.md#b0)
