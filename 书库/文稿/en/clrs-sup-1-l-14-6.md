# Elements of dynamic programming

Source pages 168–174 · [中文](../zh/clrs-sup-1-l-14-6.md) · [目录](../目录.md)

[Textbook](clrs-14-3.md#b0)

<a id="b0"></a>

Mentioned already:

<a id="b1"></a>

- optimal substructure

<a id="b2"></a>

- overlapping subproblems

<a id="b3"></a>

### Optimal substructure

<a id="b4"></a>

- Show that a solution to a problem consists of making a choice, which leaves one or more subproblems to solve.

<a id="b5"></a>

- Suppose that you are given this last choice that leads to an optimal solution.

<a id="b6"></a>

> \[We find that students often have trouble understanding the relationship between optimal substructure and determining which choice is made in an optimal solution. One way that helps them understand optimal substructure is to imagine that the dynamic-programming gods tell you what was the last choice made in an optimal solution.\]

<a id="b7"></a>

- Given this choice, determine which subproblems arise and how to characterize the resulting space of subproblems.

<a id="b8"></a>

- Show that the solutions to the subproblems used within the optimal solution must themselves be optimal. Usually use cut-and-paste:

<a id="b9"></a>

- Suppose that one of the subproblem solutions is not optimal.

<a id="b10"></a>

- <em>Cut</em> it out.

<a id="b11"></a>

- <em>Paste</em> in an optimal solution.

<a id="b12"></a>

- Get a better solution to the original problem. Contradicts optimality of problem solution.

<a id="b13"></a>

That was optimal substructure.

<a id="b14"></a>

Need to ensure that you consider a wide enough range of choices and subproblems that you get them all. \[The dynamic-programming gods are too busy to tell you what that last choice really was.\] Try all the choices, solve all the subproblems resulting from each choice, and pick the choice whose solution, along with subproblem solutions, is best.

<a id="b15"></a>

How to characterize the space of subproblems?

<a id="b16"></a>

- Keep the space as simple as possible.

<a id="b17"></a>

- Expand it as necessary.

<a id="b18"></a>

#### Examples

<a id="b19"></a>

### Rod cutting

<a id="b20"></a>

- Space of subproblems was rods of length n − i, for 1 ≤ i ≤ n.

<a id="b21"></a>

- No need to try a more general space of subproblems.

<a id="b22"></a>

### Matrix-chain multiplication

<a id="b23"></a>

- Suppose we had tried to constrain the space of subproblems to parenthesizing

<a id="b24"></a>

$$
A_{1}A_{2} \cdots  A_{j} .
$$

<a id="b25"></a>

- An optimal parenthesization splits at some matrix A<sub>k</sub>.

<a id="b26"></a>

- Get subproblems for A<sub>1</sub> ⋯ A<sub>k</sub> and A<sub>k +1</sub> ⋯ A<sub>j</sub>.

<a id="b27"></a>

- Unless we could guarantee that k = j − 1, so that the subproblem for A<sub>k +1</sub> ⋯ A<sub>j</sub> has only A<sub>j</sub>, then this subproblem is <em>not</em> of the form A<sub>1</sub>A<sub>2</sub> ⋯ A<sub>j</sub>.

<a id="b28"></a>

- Thus, needed to allow the subproblems to vary at both ends—allow both i and j to vary.

<a id="b29"></a>

### Longest commmon subsequence

<a id="b30"></a><a id="b31"></a>

- Space of subproblems for ⟨x<sub>1</sub>, …, x<sub>i</sub>⟩ and ⟨y<sub>1</sub>, …, y<sub>j</sub>⟩ was just ⟨x<sub>1</sub>, …, x<sub>i −1</sub>⟩ and ⟨y<sub>1</sub>, …, y<sub>j −1</sub>⟩.

<a id="b32"></a>

- No need to try a more general space of subproblems.

<a id="b33"></a>

### Optimal binary search trees

<a id="b34"></a>

- Similar to matrix-chain multiplication.

<a id="b35"></a>

- Suppose we had tried to constrain space of subproblems to subtrees with keys k<sub>1</sub>, k<sub>2</sub>, …, k<sub>j</sub>.

<a id="b36"></a>

- An optimal BST would have root k<sub>r</sub>, for some 1 ≤ r ≤ j.

<a id="b37"></a>

- Get subproblems k<sub>1</sub>, …, k<sub>r −1</sub> and k<sub>r +1</sub>, …, k<sub>j</sub>.

<a id="b38"></a>

- Unless we could guarantee that r = j, so that subproblem with k<sub>r +1</sub>, …, k<sub>j</sub> is empty, then this subproblem is <em>not</em> of the form k<sub>1</sub>, k<sub>2</sub>, …, k<sub>j</sub>.

<a id="b39"></a>

- Thus, needed to allow the subproblems to vary at “both ends,” i.e., allow both i and j to vary.

<a id="b40"></a>

Optimal substructure varies across problem domains:

<a id="b41"></a>

1\. <em>How many subproblems</em> are used in an optimal solution.

<a id="b42"></a>

2\. <em>How many choices</em> in determining which subproblem(s) to use.

<a id="b43"></a>

- Rod cutting:

<a id="b44"></a>

- 1 subproblem (of size n − i)

<a id="b45"></a>

- n choices

<a id="b46"></a>

- Matrix-chain multiplication:

<a id="b47"></a>

- 2 subproblems (A<sub>i</sub> ⋯ A<sub>k</sub> and A<sub>k +1</sub> ⋯ A<sub>j</sub>)

<a id="b48"></a>

- j − i choices for A<sub>k</sub> in A<sub>i</sub>, A<sub>i +1</sub>, …, A<sub>j −1</sub>. Having found optimal solutions to subproblems, choose from among the j − i candidates for A<sub>k</sub>.

<a id="b49"></a>

- Longest common subsequence:

<a id="b50"></a>

- 1 subproblem

<a id="b51"></a>

- Either

<a id="b52"></a>

- 1 choice (if x<sub>i</sub> = y<sub>j</sub>, LCS of X<sub>i −1</sub> and Y<sub>j −1</sub>), or

<a id="b53"></a>

- 2 choices (if x<sub>i</sub> ≠ y<sub>j</sub>, LCS of X<sub>i −1</sub> and Y, and LCS of X and Y<sub>j −1</sub>)

<a id="b54"></a>

- Optimal binary search tree:

<a id="b55"></a>

- 2 subproblems (k<sub>i</sub>, …, k<sub>r −1</sub> and k<sub>r +1</sub>, …, k<sub>j</sub>)

<a id="b56"></a>

- j − i + 1 choices for k<sub>r</sub> in k<sub>i</sub>, …, k<sub>j</sub>. Having found optimal solutions to subproblems, choose from among the j − i + 1 candidates for k<sub>r</sub>.

<a id="b57"></a>

Informally, running time depends on (# of subproblems overall) × (# of choices).

<a id="b58"></a>

- Rod cutting: Θ(n) subproblems, ≤ n choices for each ⇒ O(n<sup>2</sup>) running time.

<a id="b59"></a>

- Matrix-chain multiplication: Θ(n<sup>2</sup>) subproblems, O(n) choices for each ⇒ O(n<sup>3</sup>) running time.

<a id="b60"></a>

- Longest common subsequence: Θ(mn) subproblems, ≤ 2 choices for each ⇒ Θ(mn) running time.

<a id="b61"></a>

- Optimal binary search tree: Θ(n<sup>2</sup>) subproblems, O(n) choices for each ⇒ O(n<sup>3</sup>) running time.

<a id="b62"></a>

Can use the subproblem graph to get the same analysis: count the number of edges.

<a id="b63"></a>

- Each vertex corresponds to a subproblem.

<a id="b64"></a>

- Choices for a subproblem are vertices that the subproblem has edges going to.

<a id="b65"></a>

- For rod cutting, subproblem graph has n vertices and ≤ n edges per vertex ⇒ O(n<sup>2</sup>) running time. In fact, can get an exact count of the edges: for i = 0, 1, …, n, vertex for subproblem size i has out-degree i ⇒ # of edges $=\sum^{n}_{i=0}i=n(n+1)/2$.

<a id="b66"></a>

- Subproblem graph for matrix-chain multiplication has Θ(n<sup>2</sup>) vertices, each with degree ≤ n − 1 ⇒ O(n<sup>3</sup>) running time.

<a id="b67"></a>

Dynamic programming uses optimal substructure <em>bottom up</em>.

<a id="b68"></a>

- <em>First</em> find optimal solutions to subproblems.

<a id="b69"></a>

- <em>Then</em> choose which to use in optimal solution to the problem.

<a id="b70"></a>

When we look at greedy algorithms, we’ll see that they work <em>top down</em>: <em>first</em> make a choice that looks best, <em>then</em> solve the resulting subproblem.

<a id="b71"></a>

Don’t be fooled into thinking optimal substructure applies to all optimization problems. It doesn’t.

<a id="b72"></a>

Here are two problems that look similar. In both, we’re given an <em>unweighted, directed graph</em> G = (V, E).

<a id="b73"></a>

- V is a set of <em>vertices</em>.

<a id="b74"></a>

- E is a set of <em>edges</em>.

<a id="b75"></a>

And we ask about finding a <strong><em>path</em></strong> (sequence of connected edges) from vertex u to vertex v.

<a id="b76"></a>

- <strong><em>Shortest path</em></strong>: find a path u ⇝ v with fewest edges. Must be <strong><em>simple</em></strong> (no <em>cycles</em>), since removing a cycle from a path gives a path with fewer edges.

<a id="b77"></a>

- <strong><em>Longest simple path</em></strong>: find a <em>simple</em> path u ⇝ v with most edges. If didn’t require simple, could repeatedly traverse a cycle to make an arbitrarily long path.

<a id="b78"></a>

Shortest path has optimal substructure.

<a id="b79"></a>

![Diagram from Elements of dynamic programming](../../assets/supfig/c064.svg)

<a id="b80"></a>

- Suppose p is shortest path u ⇝ v.

<a id="b81"></a>

- Let w be any vertex on p.

<a id="b82"></a>

- Let p<sub>1</sub> be the portion of p going u ⇝ w.

<a id="b83"></a>

- Then p<sub>1</sub> is a shortest path u ⇝ w.

<a id="b84"></a><a id="b85"></a>

<strong><em>Proof</em></strong> Suppose there exists a shorter path p′<sub>1</sub> going u ⇝ w. Cut out p<sub>1</sub>, replace it with p′<sub>1</sub>, get path $u\overset{p'_1}{\rightsquigarrow}w\overset{p_2}{\rightsquigarrow}v$ with fewer edges than p. ∎

<a id="b86"></a>

Therefore, can find shortest path u ⇝ v by considering all intermediate vertices w, then finding shortest paths u ⇝ w and w ⇝ v.

<a id="b87"></a>

Same argument applies to p<sub>2</sub>.

<a id="b88"></a>

Does longest path have optimal substructure?

<a id="b89"></a>

- It seems like it should.

<a id="b90"></a>

- It does <em>not</em>.

<a id="b91"></a>

![Diagram from Elements of dynamic programming](../../assets/supfig/c065.svg)

<a id="b92"></a>

Consider q → r → t = longest path q ⇝ t. Are its subpaths longest paths?

<a id="b93"></a>

No!

<a id="b94"></a>

- Subpath q ⇝ r is q → r.

<a id="b95"></a>

- Longest simple path q ⇝ r is q → s → t → r.

<a id="b96"></a>

- Subpath r ⇝ t is r → t.

<a id="b97"></a>

- Longest simple path r ⇝ t is r → q → s → t.

<a id="b98"></a>

Not only isn’t there optimal substructure, but can’t even assemble a legal solution from solutions to subproblems.

<a id="b99"></a>

Combine longest simple paths:

<a id="b100"></a>

$$
q → s → t → r → q → s → t
$$

<a id="b101"></a>

Not simple!

<a id="b102"></a>

In fact, this problem is NP-complete (so it probably has no optimal substructure to find.)

<a id="b103"></a>

What’s the big difference between shortest path and longest path?

<a id="b104"></a>

- Shortest path has <strong><em>independent</em></strong> subproblems.

<a id="b105"></a>

- Solution to one subproblem does not affect solution to another subproblem of the same problem.

<a id="b106"></a>

- Longest simple path: subproblems are <em>not</em> independent.

<a id="b107"></a>

- Consider subproblems of longest simple paths q ⇝ r and r ⇝ t.

<a id="b108"></a>

- Longest simple path q ⇝ r uses s and t.

<a id="b109"></a>

- Cannot use s and t to solve longest simple path r ⇝ t, since if you do, the path isn’t simple.

<a id="b110"></a>

- But you <em>have</em> to use t to find longest simple path r ⇝ t!

<a id="b111"></a>

- Using resources (vertices) to solve one subproblem renders them unavailable to solve the other subproblem.

<a id="b112"></a>

> \[For shortest paths, for a shortest path $u\overset{p_1}{\rightsquigarrow}w\overset{p_2}{\rightsquigarrow}v$, no vertex other than w can appear in p<sub>1</sub> and p<sub>2</sub>. Otherwise, get a cycle.\]

<a id="b113"></a>

Independent subproblems in our examples:

<a id="b114"></a>

- Rod cutting and longest common subsequence

<a id="b115"></a>

- 1 subproblem ⇒ automatically independent.

<a id="b116"></a>

- Matrix-chain multiplication

<a id="b117"></a>

- A<sub>i</sub> ⋯ A<sub>k</sub> and A<sub>k +1</sub> ⋯ A<sub>j</sub> ⇒ independent.

<a id="b118"></a>

- Optimal binary search tree

<a id="b119"></a>

- k<sub>i</sub>, …, k<sub>r −1</sub> and k<sub>r +1</sub>, …, k<sub>j</sub> ⇒ independent.

<a id="b120"></a>

### Overlapping subproblems

<a id="b121"></a>

These occur when a recursive algorithm revisits the same problem over and over.

<a id="b122"></a>

Good divide-and-conquer algorithms usually generate a brand new problem at each stage of recursion.

<a id="b123"></a>

Example: merge sort

<a id="b124"></a>

![Diagram from Elements of dynamic programming](../../assets/supfig/c066.svg)

<a id="b125"></a>

Alternative approach to dynamic programming: <strong><em>memoization</em></strong>

<a id="b126"></a>

- “Store, don’t recompute.”

<a id="b127"></a>

- Make a table indexed by subproblem.

<a id="b128"></a>

- When solving a subproblem:

<a id="b129"></a>

- Lookup in table.

<a id="b130"></a>

- If answer is there, use it.

<a id="b131"></a>

- Else, compute answer, then store it.

<a id="b132"></a>

- For matrix-chain multiplication:

<a id="b133"></a>

![Diagram from Elements of dynamic programming](../../assets/supfig/c067.svg)

<a id="b134"></a>

Each node has the parameters i and j. Computations performed in highlighted subtrees are replaced by a single table lookup if computing recursively with memoization.

<a id="b135"></a>

- In bottom-up dynamic programming, we go one step further. Determine in what order to access the table, and fill it in that way.
