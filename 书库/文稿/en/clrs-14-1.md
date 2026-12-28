# 14.1 Rod cutting

Source pages 482–495 · [中文](../zh/clrs-14-1.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 15.1 钢条切割 · 第 218 页

<a id="b0"></a>

Our first example uses dynamic programming to solve a simple problem in deciding where to cut steel rods. Serling Enterprises buys long steel rods and cuts them into shorter rods, which it then sells. Each cut is free. The management of Serling Enterprises wants to know the best way to cut up the rods.

<a id="b1"></a>

Serling Enterprises has a table giving, for <em>i</em> = 1, 2, …, the price <em>p</em><sub><em>i</em></sub> in dollars that they charge for a rod of length <em>i</em> inches. The length of each rod in inches is always an integer. [Figure 14.1](clrs-14-1.md#b6) gives a sample price table.

<a id="b2"></a>

The <strong><em>rod-cutting problem</em></strong> is the following. Given a rod of length <em>n</em> inches and a table of prices <em>p</em><sub><em>i</em></sub> for <em>i</em> = 1, 2, …, <em>n</em>, determine the maximum revenue <em>r</em><sub><em>n</em></sub> obtainable by cutting up the rod and selling the pieces. If the price <em>p</em><sub><em>n</em></sub> for a rod of length <em>n</em> is large enough, an optimal solution might require no cutting at all.

<a id="b3"></a>

Consider the case when <em>n</em> = 4. [Figure 14.2](clrs-14-1.md#b8) shows all the ways to cut up a rod of 4 inches in length, including the way with no cuts at all. Cutting a 4-inch rod into two 2-inch pieces produces revenue <em>p</em><sub>2</sub> + <em>p</em><sub>2</sub> = 5 + 5 = 10, which is optimal.

<a id="b4"></a>

Serling Enterprises can cut up a rod of length <em>n</em> in 2<sup><em>n</em>−1</sup> different ways, since they have an independent option of cutting, or not cutting, at distance <em>i</em> inches from the left end, for <em>i</em> = 1, 2, …, <em>n</em> − 1.[<sup>1</sup>](clrs-14-notes.md#b6) We denote a decomposition into pieces using ordinary additive notation, so that 7 = 2 + 2 + 3 indicates that a rod of length 7 is cut into three pieces—two of length 2 and one of length 3. If an optimal solution cuts the rod into <em>k</em> pieces, for some 1 ≤ <em>k</em> ≤ <em>n</em>, then an optimal decomposition

<a id="b5"></a>

<em>n</em> = <em>i</em><sub>1</sub> + <em>i</em><sub>2</sub> + ⋯ + <em>i</em><sub><em>k</em></sub>

<a id="b6"></a>

| length i | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| price p<sub>i</sub> | 1 | 5 | 8 | 9 | 10 | 17 | 17 | 20 | 24 | 30 |

<a id="b7"></a>

<strong>[Figure 14.1](clrs-14-1.md#b6)</strong> A sample price table for rods. Each rod of length <em>i</em> inches earns the company <em>p</em><sub><em>i</em></sub> dollars of revenue.

<a id="b8"></a>

![Figure 14.2 The 8 possible ways of cutting up a rod of length 4. Above each piece is th…](../../assets/clrs/i7994.jpg)

<a id="b9"></a>

<strong>[Figure 14.2](clrs-14-1.md#b8)</strong> The 8 possible ways of cutting up a rod of length 4. Above each piece is the value of that piece, according to the sample price chart of [Figure 14.1](clrs-14-1.md#b6). The optimal strategy is part (c)—cutting the rod into two pieces of length 2—which has total value 10.

<a id="b10"></a>

of the rod into pieces of lengths <em>i</em><sub>1</sub>, <em>i</em><sub>2</sub>, …, <em>i</em><sub><em>k</em></sub> provides maximum corresponding revenue

<a id="b11"></a>

r<sub>n</sub> = p<sub>i<sub>1</sub></sub> + p<sub>i<sub>2</sub></sub> + ⋯ + p<sub>i<sub>k</sub></sub>.

<a id="b12"></a>

For the sample problem in [Figure 14.1](clrs-14-1.md#b6), you can determine the optimal revenue figures <em>r</em><sub><em>i</em></sub>, for <em>i</em> = 1, 2, …, 10, by inspection, with the corresponding optimal decompositions

<a id="b13"></a>

|   |   |   |
| --- | --- | --- |
| <em>r</em><sub>1</sub> = 1 | from solution 1 = 1 | (no cuts), |
| <em>r</em><sub>2</sub> = 5 | from solution 2 = 2 | (no cuts), |
| <em>r</em><sub>3</sub> = 8 | from solution 3 = 3 | (no cuts), |
| <em>r</em><sub>4</sub> = 10 | from solution 4 = 2 + 2, |   |
| <em>r</em><sub>5</sub> = 13 | from solution 5 = 2 + 3, |   |
| <em>r</em><sub>6</sub> = 17 | from solution 6 = 6 | (no cuts), |
| <em>r</em><sub>7</sub> = 18 | from solution 7 = 1 + 6 or 7 = 2 + 2 + 3, |   |
| <em>r</em><sub>8</sub> = 22 | from solution 8 = 2 + 6, |   |
| <em>r</em><sub>9</sub> = 25 | from solution 9 = 3 + 6, |   |
| <em>r</em><sub>10</sub> = 30 | from solution 10 = 10 | (no cuts). |

<a id="b14"></a>

More generally, we can express the values <em>r</em><sub><em>n</em></sub> for <em>n</em> ≥ 1 in terms of optimal revenues from shorter rods:

<a id="b15"></a>

r<sub>n</sub> = max {p<sub>n</sub>, r<sub>1</sub> + r<sub>n−1</sub>, r<sub>2</sub> + r<sub>n−2</sub>, …, r<sub>n−1</sub> + r<sub>1</sub>}.  (14.1)

<a id="b16"></a>

The first argument, <em>p</em><sub><em>n</em></sub>, corresponds to making no cuts at all and selling the rod of length <em>n</em> as is. The other <em>n</em> − 1 arguments to max correspond to the maximum revenue obtained by making an initial cut of the rod into two pieces of size <em>i</em> and <em>n</em> − <em>i</em>, for each <em>i</em> = 1, 2, …, <em>n</em> − 1, and then optimally cutting up those pieces further, obtaining revenues <em>r</em><sub><em>i</em></sub> and <em>r</em><sub><em>n</em>−<em>i</em></sub> from those two pieces. Since you don’t know ahead of time which value of <em>i</em> optimizes revenue, you have to consider all possible values for <em>i</em> and pick the one that maximizes revenue. You also have the option of picking no <em>i</em> at all if the greatest revenue comes from selling the rod uncut.

<a id="b17"></a>

To solve the original problem of size <em>n</em>, you solve smaller problems of the same type. Once you make the first cut, the two resulting pieces form independent instances of the rod-cutting problem. The overall optimal solution incorporates optimal solutions to the two resulting subproblems, maximizing revenue from each of those two pieces. We say that the rod-cutting problem exhibits <strong><em>optimal substructure</em></strong>: optimal solutions to a problem incorporate optimal solutions to related subproblems, which you may solve independently.

<a id="b18"></a>

In a related, but slightly simpler, way to arrange a recursive structure for the rod-cutting problem, let’s view a decomposition as consisting of a first piece of length <em>i</em> cut off the left-hand end, and then a right-hand remainder of length <em>n</em> − <em>i</em>. Only the remainder, and not the first piece, may be further divided. Think of every decomposition of a length-<em>n</em> rod in this way: as a first piece followed by some decomposition of the remainder. Then we can express the solution with no cuts at all by saying that the first piece has size <em>i</em> = <em>n</em> and revenue <em>p</em><sub><em>n</em></sub> and that the remainder has size 0 with corresponding revenue <em>r</em><sub>0</sub> = 0. We thus obtain the following simpler version of equation (14.1):

<a id="b19"></a>

r<sub>n</sub> = max {p<sub>i</sub> + r<sub>n−i</sub> : 1 ≤ i ≤ n}.  (14.2)

<a id="b20"></a>

In this formulation, an optimal solution embodies the solution to only <em>one</em> related subproblem—the remainder—rather than two.

<a id="b21"></a>

### Recursive top-down implementation

<a id="b22"></a>

The [CUT-ROD](clrs-14-1.md#b23) procedure implements the computation implicit in equation (14.2) in a straightforward, top-down, recursive manner. It takes as input an array <em>p</em>\[1 : <em>n</em>\] of prices and an integer <em>n</em>, and it returns the maximum revenue possible for a rod of length <em>n</em>. For length <em>n</em> = 0, no revenue is possible, and so CUT-ROD returns 0 in line 2. Line 3 initializes the maximum revenue <em>q</em> to −∞, so that the <strong>for</strong> loop in lines 4–5 correctly computes <em>q</em> = max {<em>p</em><sub><em>i</em></sub> + CUT-ROD(<em>p</em>, <em>n</em> − <em>i</em>) : 1 ≤ <em>i</em> ≤ <em>n</em>}. Line 6 then returns this value. A simple induction on <em>n</em> proves that this answer is equal to the desired answer <em>r</em><sub><em>n</em></sub>, using equation (14.2).

<a id="b23"></a>

```
CUT-ROD(p, n)
1  if n == 0
2      return 0
3  q = −∞
4  for i = 1 to n
5      q = max {q, p[i] + CUT-ROD(p, n − i)}
6  return q
```

<a id="b24"></a>

If you code up CUT-ROD in your favorite programming language and run it on your computer, you’ll find that once the input size becomes moderately large, your program takes a long time to run. For <em>n</em> = 40, your program may take several minutes and possibly more than an hour. For large values of <em>n</em>, you’ll also discover that each time you increase <em>n</em> by 1, your program’s running time approximately doubles.

<a id="b25"></a>

Why is CUT-ROD so inefficient? The problem is that CUT-ROD calls itself recursively over and over again with the same parameter values, which means that it solves the same subproblems repeatedly. [Figure 14.3](clrs-14-1.md#b32) shows a recursion tree demonstrating what happens for <em>n</em> = 4: CUT-ROD(<em>p</em>, <em>n</em>) calls CUT-ROD(<em>p</em>, <em>n</em> − <em>i</em>) for <em>i</em> = 1, 2, …, <em>n</em>. Equivalently, CUT-ROD(<em>p</em>, <em>n</em>) calls CUT-ROD(<em>p</em>, <em>j</em>) for each <em>j</em> = 0, 1, …, <em>n</em> − 1. When this process unfolds recursively, the amount of work done, as a function of <em>n</em>, grows explosively.

<a id="b26"></a>

To analyze the running time of CUT-ROD, let <em>T</em>(<em>n</em>) denote the total number of calls made to CUT-ROD(<em>p</em>, <em>n</em>) for a particular value of <em>n</em>. This expression equals the number of nodes in a subtree whose root is labeled <em>n</em> in the recursion tree. The count includes the initial call at its root. Thus, <em>T</em>(0) = 1 and

<a id="b27"></a>

$$
T(n)=1+\sum_{j=0}^{n-1}T(j)\,.\tag{14.3}
$$

<a id="b28"></a>

The initial 1 is for the call at the root, and the term <em>T</em>(<em>j</em>) counts the number of calls (including recursive calls) due to the call CUT-ROD(<em>p</em>, <em>n</em> − <em>i</em>), where <em>j</em> = <em>n</em> − <em>i</em>. As [Exercise 14.1-1](clrs-14-1.md#b65) asks you to show,

<a id="b29"></a>

T(n) = 2<sup>n</sup>,  (14.4)

<a id="b30"></a>

and so the running time of CUT-ROD is exponential in <em>n</em>.

<a id="b31"></a>

In retrospect, this exponential running time is not so surprising. CUT-ROD explicitly considers all possible ways of cutting up a rod of length <em>n</em>. How many ways are there? A rod of length <em>n</em> has <em>n</em> − 1 potential locations to cut. Each possible way to cut up the rod makes a cut at some subset of these <em>n</em> − 1 locations, including the empty set, which makes for no cuts. Viewing each cut location as a distinct member of a set of <em>n</em> − 1 elements, you can see that there are 2<sup><em>n</em>−1</sup> subsets. Each leaf in the recursion tree of [Figure 14.3](clrs-14-1.md#b32) corresponds to one possible way to cut up the rod. Hence, the recursion tree has 2<sup><em>n</em>−1</sup> leaves. The labels on the simple path from the root to a leaf give the sizes of each remaining right-hand piece before making each cut. That is, the labels give the corresponding cut points, measured from the right-hand end of the rod.

<a id="b32"></a>

![Figure 14.3 The recursion tree showing recursive calls resulting from a call CUT-ROD(p,…](../../assets/clrs/i8013.jpg)

<a id="b33"></a>

<strong>[Figure 14.3](clrs-14-1.md#b32)</strong> The recursion tree showing recursive calls resulting from a call CUT-ROD(<em>p</em>, <em>n</em>) for <em>n</em> = 4. Each node label gives the size <em>n</em> of the corresponding subproblem, so that an edge from a parent with label <em>s</em> to a child with label <em>t</em> corresponds to cutting off an initial piece of size <em>s</em> − <em>t</em> and leaving a remaining subproblem of size <em>t</em>. A path from the root to a leaf corresponds to one of the 2<sup><em>n</em>−1</sup> ways of cutting up a rod of length <em>n</em>. In general, this recursion tree has 2<sup><em>n</em></sup> nodes and 2<sup><em>n</em>−1</sup> leaves.

<a id="b34"></a>

### Using dynamic programming for optimal rod cutting

<a id="b35"></a>

Now, let’s see how to use dynamic programming to convert CUT-ROD into an efficient algorithm.

<a id="b36"></a>

The dynamic-programming method works as follows. Instead of solving the same subproblems repeatedly, as in the naive recursion solution, arrange for each subproblem to be solved <em>only once</em>. There’s actually an obvious way to do so: the first time you solve a subproblem, <em>save its solution</em>. If you need to refer to this subproblem’s solution again later, just look it up, rather than recomputing it.

<a id="b37"></a>

Saving subproblem solutions comes with a cost: the additional memory needed to store solutions. Dynamic programming thus serves as an example of a <strong><em>time-memory trade-off</em></strong>. The savings may be dramatic. For example, we’re about to use dynamic programming to go from the exponential-time algorithm for rod cutting down to a Θ(<em>n</em><sup>2</sup>)-time algorithm. A dynamic-programming approach runs in polynomial time when the number of <em>distinct</em> subproblems involved is polynomial in the input size and you can solve each such subproblem in polynomial time.

<a id="b38"></a>

There are usually two equivalent ways to implement a dynamic-programming approach. Solutions to the rod-cutting problem illustrate both of them.

<a id="b39"></a>

The first approach is <strong><em>top-down</em></strong> with <strong><em>memoization</em></strong>.[<sup>2</sup>](clrs-14-notes.md#b7) In this approach, you write the procedure recursively in a natural manner, but modified to save the result of each subproblem (usually in an array or hash table). The procedure now first checks to see whether it has previously solved this subproblem. If so, it returns the saved value, saving further computation at this level. If not, the procedure computes the value in the usual manner but also saves it. We say that the recursive procedure has been <strong><em>memoized</em></strong>: it “remembers” what results it has computed previously.

<a id="b40"></a>

The second approach is the <strong><em>bottom-up method</em></strong>. This approach typically depends on some natural notion of the “size” of a subproblem, such that solving any particular subproblem depends only on solving “smaller” subproblems. Solve the subproblems in size order, smallest first, storing the solution to each subproblem when it is first solved. In this way, when solving a particular subproblem, there are already saved solutions for all of the smaller subproblems its solution depends upon. You need to solve each subproblem only once, and when you first see it, you have already solved all of its prerequisite subproblems.

<a id="b41"></a>

These two approaches yield algorithms with the same asymptotic running time, except in unusual circumstances where the top-down approach does not actually recurse to examine all possible subproblems. The bottom-up approach often has much better constant factors, since it has lower overhead for procedure calls.

<a id="b42"></a>

The procedures [MEMOIZED-CUT-ROD](clrs-14-1.md#b44) and [MEMOIZED-CUT-ROD-AUX](clrs-14-1.md#b45) demonstrate how to memoize the top-down CUT-ROD procedure. The main procedure MEMOIZED-CUT-ROD initializes a new auxiliary array <em>r</em>\[0 : <em>n</em>\] with the value −∞ which, since known revenue values are always nonnegative, is a convenient choice for denoting “unknown.” MEMOIZED-CUT-ROD then calls its helper procedure, MEMOIZED-CUT-ROD-AUX, which is just the memoized version of the exponential-time procedure, CUT-ROD. It first checks in line 1 to see whether the desired value is already known and, if it is, then line 2 returns it. Otherwise, lines 3–7 compute the desired value <em>q</em> in the usual manner, line 8 saves it in <em>r</em>\[<em>n</em>\], and line 9 returns it.

<a id="b43"></a>

The bottom-up version, [BOTTOM-UP-CUT-ROD](clrs-14-1.md#b46), is even simpler. Using the bottom-up dynamic-programming approach, BOTTOM-UP-CUT-ROD takes advantage of the natural ordering of the subproblems: a subproblem of size <em>i</em> is “smaller” than a subproblem of size <em>j</em> if <em>i</em> &lt; <em>j</em>. Thus, the procedure solves subproblems of sizes <em>j</em> = 0, 1, …, <em>n</em>, in that order.

<a id="b44"></a>

```
MEMOIZED-CUT-ROD(p, n)
1  let r[0 : n] be a new array   // will remember solution values in r
2  for i = 0 to n
3      r[i] = −∞
4  return MEMOIZED-CUT-ROD-AUX(p, n, r)
```

<a id="b45"></a>

```
MEMOIZED-CUT-ROD-AUX(p, n, r)
1  if r[n] ≥ 0   // already have a solution for length n?
2      return r[n]
3  if n == 0
4      q = 0
5  else q = −∞
6      for i = 1 to n   // i is the position of the first cut
7          q = max {q, p[i] + MEMOIZED-CUT-ROD-AUX(p, n − i, r)}
8  r[n] = q   // remember the solution value for length n
9  return q
```

<a id="b46"></a>

```
BOTTOM-UP-CUT-ROD(p, n)
1  let r[0 : n] be a new array   // will remember solution values in r
2  r[0] = 0
3  for j = 1 to n   // for increasing rod length j
4      q = −∞
5      for i = 1 to j   // i is the position of the first cut
6          q = max {q, p[i] + r[j − i]}
7      r[j] = q   // remember the solution value for length j
8  return r[n]
```

<a id="b47"></a>

Line 1 of BOTTOM-UP-CUT-ROD creates a new array <em>r</em>\[0 : <em>n</em>\] in which to save the results of the subproblems, and line 2 initializes <em>r</em>\[0\] to 0, since a rod of length 0 earns no revenue. Lines 3–6 solve each subproblem of size <em>j</em>, for <em>j</em> = 1, 2, …, <em>n</em>, in order of increasing size. The approach used to solve a problem of a particular size <em>j</em> is the same as that used by CUT-ROD, except that line 6 now directly references array entry <em>r</em>\[<em>j</em> − <em>i</em>\] instead of making a recursive call to solve the subproblem of size <em>j</em> − <em>i</em>. Line 7 saves in <em>r</em>\[<em>j</em>\] the solution to the subproblem of size <em>j</em>. Finally, line 8 returns <em>r</em>\[<em>n</em>\], which equals the optimal value <em>r</em><sub><em>n</em></sub>.

<a id="b48"></a>

The bottom-up and top-down versions have the same asymptotic running time. The running time of BOTTOM-UP-CUT-ROD is Θ(<em>n</em><sup>2</sup>), due to its doubly nested loop structure. The number of iterations of its inner <strong>for</strong> loop, in lines 5–6, forms an arithmetic series. The running time of its top-down counterpart, MEMOIZEDCUT-ROD, is also Θ(<em>n</em><sup>2</sup>), although this running time may be a little harder to see. Because a recursive call to solve a previously solved subproblem returns immediately, MEMOIZED-CUT-ROD solves each subproblem just once. It solves subproblems for sizes 0, 1, …, <em>n</em>. To solve a subproblem of size <em>n</em>, the <strong>for</strong> loop of lines 6–7 iterates <em>n</em> times. Thus, the total number of iterations of this <strong>for</strong> loop, over all recursive calls of MEMOIZED-CUT-ROD, forms an arithmetic series, giving a total of Θ(<em>n</em><sup>2</sup>) iterations, just like the inner <strong>for</strong> loop of BOTTOM-UP-CUT-ROD. (We actually are using a form of aggregate analysis here. We’ll see aggregate analysis in detail in [Section 16.1](clrs-16-1.md).)

<a id="b49"></a>

![Figure 14.4 The subproblem graph for the rod-cutting problem with n = 4. The vertex lab…](../../assets/clrs/i8025.jpg)

<a id="b50"></a>

<strong>[Figure 14.4](clrs-14-1.md#b49)</strong> The subproblem graph for the rod-cutting problem with <em>n</em> = 4. The vertex labels give the sizes of the corresponding subproblems. A directed edge (<em>x</em>, <em>y</em>) indicates that solving subproblem <em>x</em> requires a solution to subproblem <em>y</em>. This graph is a reduced version of the recursion tree of [Figure 14.3](clrs-14-1.md#b32), in which all nodes with the same label are collapsed into a single vertex and all edges go from parent to child.

<a id="b51"></a>

### Subproblem graphs

<a id="b52"></a>

When you think about a dynamic-programming problem, you need to understand the set of subproblems involved and how subproblems depend on one another.

<a id="b53"></a>

The <strong><em>subproblem graph</em></strong> for the problem embodies exactly this information. [Figure 14.4](clrs-14-1.md#b49) shows the subproblem graph for the rod-cutting problem with <em>n</em> = 4. It is a directed graph, containing one vertex for each distinct subproblem. The subproblem graph has a directed edge from the vertex for subproblem <em>x</em> to the vertex for subproblem <em>y</em> if determining an optimal solution for subproblem <em>x</em> involves directly considering an optimal solution for subproblem <em>y</em>. For example, the subproblem graph contains an edge from <em>x</em> to <em>y</em> if a top-down recursive procedure for solving <em>x</em> directly calls itself to solve <em>y</em>. You can think of the subproblem graph as a “reduced” or “collapsed” version of the recursion tree for the top-down recursive method, with all nodes for the same subproblem coalesced into a single vertex and all edges directed from parent to child.

<a id="b54"></a>

The bottom-up method for dynamic programming considers the vertices of the subproblem graph in such an order that you solve the subproblems <em>y</em> adjacent to a given subproblem <em>x</em> before you solve subproblem <em>x</em>. (As [Section B.4](clrs-b-4.md) notes, the adjacency relation in a directed graph is not necessarily symmetric.) Using terminology that we’ll see in [Section 20.4](clrs-20-4.md), in a bottom-up dynamic-programming algorithm, you consider the vertices of the subproblem graph in an order that is a “reverse topological sort,” or a “topological sort of the transpose” of the subproblem graph. In other words, no subproblem is considered until all of the subproblems it depends upon have been solved. Similarly, using notions that we’ll visit in [Section 20.3](clrs-20-3.md), you can view the top-down method (with memoization) for dynamic programming as a “depth-first search” of the subproblem graph.

<a id="b55"></a>

The size of the subproblem graph <em>G</em> = (<em>V</em>, <em>E</em>) can help you determine the running time of the dynamic-programming algorithm. Since you solve each subproblem just once, the running time is the sum of the times needed to solve each subproblem. Typically, the time to compute the solution to a subproblem is proportional to the degree (number of outgoing edges) of the corresponding vertex in the subproblem graph, and the number of subproblems is equal to the number of vertices in the subproblem graph. In this common case, the running time of dynamic programming is linear in the number of vertices and edges.

<a id="b56"></a>

### Reconstructing a solution

<a id="b57"></a>

The procedures MEMOIZED-CUT-ROD and BOTTOM-UP-CUT-ROD return the <em>value</em> of an optimal solution to the rod-cutting problem, but they do not return the solution <em>itself</em>: a list of piece sizes.

<a id="b58"></a>

Let’s see how to extend the dynamic-programming approach to record not only the optimal <em>value</em> computed for each subproblem, but also a <em>choice</em> that led to the optimal value. With this information, you can readily print an optimal solution. The procedure [EXTENDED-BOTTOM-UP-CUT-ROD](clrs-14-1.md#b62) computes, for each rod size <em>j</em>, not only the maximum revenue <em>r</em><sub><em>j</em></sub>, but also <em>s</em><sub><em>j</em></sub>, the optimal size of the first piece to cut off. It’s similar to BOTTOM-UP-CUT-ROD, except that it creates the array <em>s</em> in line 1, and it updates <em>s</em>\[<em>j</em>\] in line 8 to hold the optimal size <em>i</em> of the first piece to cut off when solving a subproblem of size <em>j</em>.

<a id="b59"></a>

The procedure [PRINT-CUT-ROD-SOLUTION](clrs-14-1.md#b63) takes as input an array <em>p</em>\[1 : <em>n</em>\] of prices and a rod size <em>n</em>. It calls EXTENDED-BOTTOM-UP-CUT-ROD to compute the array <em>s</em>\[1 : <em>n</em>\] of optimal first-piece sizes. Then it prints out the complete list of piece sizes in an optimal decomposition of a rod of length <em>n</em>. For the sample price chart appearing in [Figure 14.1](clrs-14-1.md#b6), the call EXTENDED-BOTTOM-UP-CUT-ROD(<em>p</em>, 10) returns the following arrays:

<a id="b60"></a>

| <em>i</em> | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| <em>r</em>\[<em>i</em>\] | 0 | 1 | 5 | 8 | 10 | 13 | 17 | 18 | 22 | 25 | 30 |
| <em>s</em>\[<em>i</em>\] |   | 1 | 2 | 3 | 2 | 2 | 6 | 1 | 2 | 3 | 10 |

<a id="b61"></a>

A call to PRINT-CUT-ROD-SOLUTION(<em>p</em>, 10) prints just 10, but a call with <em>n</em> = 7 prints the cuts 1 and 6, which correspond to the first optimal decomposition for <em>r</em><sub>7</sub> given earlier.

<a id="b62"></a>

```
EXTENDED-BOTTOM-UP-CUT-ROD(p, n)
 1  let r[0 : n] and s[1 : n] be new arrays
 2  r[0] = 0
 3  for j = 1 to n   // for increasing rod length j
 4      q = −∞
 5      for i = 1 to j   // i is the position of the first cut
 6          if q < p[i] + r[j − i]
 7              q = p[i] + r[j − i]
 8              s[j] = i   // best cut location so far for length j
 9      r[j] = q   // remember the solution value for length j
10  return r and s
```

<a id="b63"></a>

```
PRINT-CUT-ROD-SOLUTION(p, n)
1  (r, s) = EXTENDED-BOTTOM-UP-CUT-ROD(p, n)
2  while n > 0
3      print s[n]   // cut location for length n
4      n = n − s[n]   // length of the remainder of the rod
```

<a id="b64"></a>

### Exercises

<a id="b65"></a>

<strong>14.1-1</strong> Show that equation (14.4) follows from equation (14.3) and the initial condition <em>T</em>(0) = 1.

[答案](clrs-sup-3-s-14-1-1.md#b0) · [手册](clrs-sup-2-s-14-1-1.md#b0)

<a id="b66"></a>

<strong>14.1-2</strong> Show, by means of a counterexample, that the following “greedy” strategy does not always determine an optimal way to cut rods. Define the <strong><em>density</em></strong> of a rod of length <em>i</em> to be <em>p</em><sub><em>i</em></sub>/<em>i</em>, that is, its value per inch. The greedy strategy for a rod of length <em>n</em> cuts off a first piece of length <em>i</em>, where 1 ≤ <em>i</em> ≤ <em>n</em>, having maximum density. It then continues by applying the greedy strategy to the remaining piece of length <em>n</em> − <em>i</em>.

[答案](clrs-sup-3-s-14-1-2.md#b0) · [手册](clrs-sup-2-s-14-1-2.md#b0)

<a id="b67"></a>

<strong>14.1-3</strong> Consider a modification of the rod-cutting problem in which, in addition to a price <em>p</em><sub><em>i</em></sub> for each rod, each cut incurs a fixed cost of <em>c</em>. The revenue associated with a solution is now the sum of the prices of the pieces minus the costs of making the cuts. Give a dynamic-programming algorithm to solve this modified problem.

[答案](clrs-sup-3-s-14-1-3.md#b0) · [手册](clrs-sup-2-s-14-1-3.md#b0)

<a id="b68"></a>

<strong>14.1-4</strong> Modify CUT-ROD and MEMOIZED-CUT-ROD-AUX so that their <strong>for</strong> loops go up to only ⌊<em>n</em>/2⌋, rather than up to <em>n</em>. What other changes to the procedures do you need to make? How are their running times affected?

[答案](clrs-sup-3-s-14-1-4.md#b0) · [手册](clrs-sup-2-s-14-1-4.md#b0)

<a id="b69"></a>

<strong>14.1-5</strong> Modify MEMOIZED-CUT-ROD to return not only the value but the actual solution.

[答案](clrs-sup-3-s-14-1-5.md#b0) · [手册](clrs-sup-2-s-14-1-5.md#b0)

<a id="b70"></a>

<strong>14.1-6</strong> The Fibonacci numbers are defined by recurrence (3.31) on page 69. Give an <em>O</em>(<em>n</em>)-time dynamic-programming algorithm to compute the <em>n</em>th Fibonacci number. Draw the subproblem graph. How many vertices and edges does the graph contain?

[答案](clrs-sup-3-s-14-1-6.md#b0) · [手册](clrs-sup-2-s-14-1-6.md#b0)
