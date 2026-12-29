# Problems

Source pages 1457–1463 · [中文](../zh/clrs-35-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>35-1 Bin packing</em></strong>

<a id="b1"></a>

You are given a set of <em>n</em> objects, where the size <em>s</em><sub><em>i</em></sub> of the <em>i</em>th object satisfies 0 &lt; <em>s</em><sub><em>i</em></sub> &lt; 1. Your goal is to pack all the objects into the minimum number of unit-size bins. Each bin can hold any subset of the objects whose total size does not exceed 1.

<a id="b2"></a>

<strong><em>a.</em></strong> Prove that the problem of determining the minimum number of bins required is NP-hard. (<em>Hint:</em> Reduce from the subset-sum problem.)

<a id="b3"></a>

The <strong><em>first-fit</em></strong> heuristic takes each object in turn and places it into the first bin that can accommodate it, as follows. It maintains an ordered list of bins. Let <em>b</em> denote the number of bins in the list, where <em>b</em> increases over the course of the algorithm, and let 〈<em>B</em><sub>1</sub>, … , <em>B</em><sub><em>b</em></sub>〉 be the list of bins. Initially <em>b</em> = 0 and the list is empty. The algorithm takes each object <em>i</em> in turn and places it in the lowest-numbered bin that can still accommodate it. If no bin can accommodate object <em>i</em>, then <em>b</em> is incremented and a new bin <em>B</em><sub><em>b</em></sub> is opened, containing object <em>i</em>. Let S = ∑<sub>i=1</sub><sup>n</sup> s<sub>i</sub>.

<a id="b4"></a>

<strong><em>b.</em></strong> Argue that the optimal number of bins required is at least ⌈<em>S</em>⌉.

<a id="b5"></a>

<strong><em>c.</em></strong> Argue that the first-fit heuristic leaves at most one bin at most half full.

<a id="b6"></a>

<strong><em>d.</em></strong> Prove that the number of bins used by the first-fit heuristic never exceeds ⌈2<em>S</em>⌉.

<a id="b7"></a>

<strong><em>e.</em></strong> Prove an approximation ratio of 2 for the first-fit heuristic.

<a id="b8"></a>

<strong><em>f.</em></strong> Give an efficient implementation of the first-fit heuristic, and analyze its running time.

<a id="b9"></a>

<strong><em>35-2 Approximating the size of a maximum clique</em></strong>

<a id="b10"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be an undirected graph. For any <em>k</em> ≥ 1, define <em>G</em><sup>(<em>k</em>)</sup> to be the undirected graph (<em>V</em> <sup>(<em>k</em>)</sup>, <em>E</em><sup>(<em>k</em>)</sup>), where <em>V</em> <sup>(<em>k</em>)</sup> is the set of all ordered <em>k</em>-tuples of vertices from <em>V</em> and <em>E</em><sup>(<em>k</em>)</sup> is defined so that (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>k</em></sub>) is adjacent to (<em>w</em><sub>1</sub>, <em>w</em><sub>2</sub>, … , <em>w</em><sub><em>k</em></sub>) if and only if for <em>i</em> = 1, 2, … , <em>k</em>, either vertex <em>v</em><sub><em>i</em></sub> is adjacent to <em>w</em><sub><em>i</em></sub> in <em>G</em>, or else <em>v</em><sub><em>i</em></sub> = <em>w</em><sub><em>i</em></sub>.

<a id="b11"></a>

<strong><em>a.</em></strong> Prove that the size of the maximum clique in <em>G</em><sup>(<em>k</em>)</sup> is equal to the <em>k</em>th power of the size of the maximum clique in <em>G</em>.

<a id="b12"></a>

<strong><em>b.</em></strong> Argue that if there is an approximation algorithm that has a constant approximation ratio for finding a maximum-size clique, then there is a polynomial-time approximation scheme for the problem.

<a id="b13"></a>

<strong><em>35-3 Weighted set-covering problem</em></strong>

<a id="b14"></a>

Suppose that sets have weights in the set-covering problem, so that each set <em>S</em><sub><em>i</em></sub> in the family <em>ℱ</em> has an associated weight <em>w</em><sub><em>i</em></sub>. The weight of a cover 𝒞 is ∑<sub>S<sub>i</sub>∈𝒞</sub> w<sub>i</sub>. The goal is wish to determine a minimum-weight cover. ([Section 35.3](clrs-35-3.md) handles the case in which <em>w</em><sub><em>i</em></sub> = 1 for all <em>i</em>.)

<a id="b15"></a>

Show how to generalize the greedy set-covering heuristic in a natural manner to provide an approximate solution for any instance of the weighted set-covering problem. Letting <em>d</em> be the maximum size of any set <em>S</em><sub><em>i</em></sub>, show that your heuristic has an approximation ratio of H(d) = ∑<sub>i=1</sub><sup>d</sup> 1/i.

<a id="b16"></a>

<strong><em>35-4 Maximum matching</em></strong>

[Solution](clrs-sup-3-s-35-4.md#b0) · [Manual](clrs-sup-2-s-35-4.md#b0)

<a id="b17"></a>

Recall that for an undirected graph <em>G</em>, a matching is a set of edges such that no two edges in the set are incident on the same vertex. [Section 25.1](clrs-25-1.md) showed how to find a maximum matching in a bipartite graph, that is, a matching such that no other matching in <em>G</em> contains more edges. This problem examines matchings in undirected graphs that are not required to be bipartite.

<a id="b18"></a>

<strong><em>a.</em></strong> Show that a maximal matching need not be a maximum matching by exhibiting an undirected graph <em>G</em> and a maximal matching <em>M</em> in <em>G</em> that is not a maximum matching. (<em>Hint:</em> You can find such a graph with only four vertices.)

<a id="b19"></a>

<strong><em>b.</em></strong> Consider a connected, undirected graph <em>G</em> = (<em>V</em>, <em>E</em>). Give an <em>O</em>(<em>E</em>)-time greedy algorithm to find a maximal matching in <em>G</em>.

<a id="b20"></a>

This problem concentrates on a polynomial-time approximation algorithm for maximum matching. Whereas the fastest known algorithm for maximum matching takes superlinear (but polynomial) time, the approximation algorithm here will run in linear time. You will show that the linear-time greedy algorithm for maximal matching in part (b) is a 2-approximation algorithm for maximum matching.

<a id="b21"></a>

<strong><em>c.</em></strong> Show that the size of a maximum matching in <em>G</em> is a lower bound on the size of any vertex cover for <em>G</em>.

<a id="b22"></a>

<strong><em>d.</em></strong> Consider a maximal matching <em>M</em> in <em>G</em> = (<em>V</em>, <em>E</em>). Let <em>T</em> = {<em>v</em> ∈ <em>V</em> : some edge in <em>M</em> is incident on <em>v</em>}. What can you say about the subgraph of <em>G</em> induced by the vertices of <em>G</em> that are not in <em>T</em> ?

<a id="b23"></a>

<strong><em>e.</em></strong> Conclude from part (d) that 2 |<em>M</em>| is the size of a vertex cover for <em>G</em>.

<a id="b24"></a>

<strong><em>f.</em></strong> Using parts (c) and (e), prove that the greedy algorithm in part (b) is a 2-approximation algorithm for maximum matching.

<a id="b25"></a>

<strong><em>35-5 Parallel machine scheduling</em></strong>

<a id="b26"></a>

In the <strong><em>parallel-machine-scheduling problem</em></strong>, the input has two parts: <em>n</em> jobs, <em>J</em><sub>1</sub>, <em>J</em><sub>2</sub>, … , <em>J</em><sub><em>n</em></sub>, where each job <em>J</em><sub><em>k</em></sub> has an associated nonnegative processing time of <em>p</em><sub><em>k</em></sub>, and <em>m</em> identical machines, <em>M</em><sub>1</sub>, <em>M</em><sub>2</sub>, … , <em>M</em><sub><em>m</em></sub>. Any job can run on any machine. A <strong><em>schedule</em></strong> specifies, for each job <em>J</em><sub><em>k</em></sub>, the machine on which it runs and the time period during which it runs. Each job <em>J</em><sub><em>k</em></sub> must run on some machine <em>M</em><sub><em>i</em></sub> for <em>p</em><sub><em>k</em></sub> consecutive time units, and during that time period no other job may run on <em>M</em><sub><em>i</em></sub>. Let <em>C</em><sub><em>k</em></sub> denote the <strong><em>completion time</em></strong> of job <em>J</em><sub><em>k</em></sub>, that is, the time at which job <em>J</em><sub><em>k</em></sub> completes processing. Given a schedule, define <em>C</em><sub>max</sub> = max {<em>C</em><sub><em>j</em></sub> : 1 ≤ <em>j</em> ≤ <em>n</em>} to be the <strong><em>makespan</em></strong> of the schedule. The goal is to find a schedule whose makespan is minimum.

<a id="b27"></a>

For example, consider an input with two machines <em>M</em><sub>1</sub> and <em>M</em><sub>2</sub>, and four jobs <em>J</em><sub>1</sub>, <em>J</em><sub>2</sub>, <em>J</em><sub>3</sub>, and <em>J</em><sub>4</sub> with <em>p</em><sub>1</sub> = 2, <em>p</em><sub>2</sub> = 12, <em>p</em><sub>3</sub> = 4, and <em>p</em><sub>4</sub> = 5. Then one possible schedule runs, on machine <em>M</em><sub>1</sub>, job <em>J</em><sub>1</sub> followed by job <em>J</em><sub>2</sub>, and on machine <em>M</em><sub>2</sub>, job <em>J</em><sub>4</sub> followed by job <em>J</em><sub>3</sub>. For this schedule, <em>C</em><sub>1</sub> = 2, <em>C</em><sub>2</sub> = 14, <em>C</em><sub>3</sub> = 9, <em>C</em><sub>4</sub> = 5, and <em>C</em><sub>max</sub> = 14. An optimal schedule runs job <em>J</em><sub>2</sub> on machine <em>M</em><sub>1</sub> and jobs <em>J</em><sub>1</sub>, <em>J</em><sub>3</sub>, and <em>J</em><sub>4</sub> on machine <em>M</em><sub>2</sub>. For this schedule, we have <em>C</em><sub>1</sub> = 2, <em>C</em><sub>2</sub> = 12, <em>C</em><sub>3</sub> = 6, and <em>C</em><sub>4</sub> = 11, and so <em>C</em><sub>max</sub> = 12.

<a id="b28"></a>

Given the input to a parallel-machine-scheduling problem, let C<sub>max</sub><sup>\*</sup> denote the makespan of an optimal schedule.

<a id="b29"></a>

<strong><em>a.</em></strong> Show that the optimal makespan is at least as large as the greatest processing time, that is,

<a id="b30"></a>

$$
C_{\max }^{*} \ge  \max  \{ p_{k} : 1 \le  k \le  n\} .
$$

<a id="b31"></a>

<strong>b.</strong> Show that the optimal makespan is at least as large as the average machine load, that is,

<a id="b32"></a>

$$
C_{\max}^*\ge\frac1m\sum_{k=1}^n p_k.
$$

<a id="b33"></a>

Consider the following greedy algorithm for parallel machine scheduling: whenever a machine is idle, schedule any job that has not yet been scheduled.

<a id="b34"></a>

<strong><em>c.</em></strong> Write pseudocode to implement this greedy algorithm. What is the running time of your algorithm?

<a id="b35"></a>

<strong><em>d.</em></strong> For the schedule returned by the greedy algorithm, show that

<a id="b36"></a>

$$
C_{\max}\le\frac1m\sum_{k=1}^n p_k+\max\{p_k:1\le k\le n\}.
$$

<a id="b37"></a>

Conclude that this algorithm is a polynomial-time 2-approximation algorithm.

<a id="b38"></a>

<strong><em>35-6 Approximating a maximum spanning tree</em></strong>

<a id="b39"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be an undirected graph with distinct edge weights <em>w</em>(<em>u, v</em>) on each edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>. For each vertex <em>v</em> ∈ <em>V</em>, denote by max(<em>v</em>) the maximum-weight edge incident on that vertex. Let <em>S</em><sub><em>G</em></sub>= {max(<em>v</em>) : <em>v</em> ∈ <em>V</em>} be the set of maximum-weight edges incident on each vertex, and let <em>T</em><sub><em>G</em></sub> be the maximum-weight spanning tree of <em>G</em>, that is, the spanning tree of maximum total weight. For any subset of edges <em>E</em>′ ⊆ <em>E</em>, define <em>w</em>(<em>E</em>′) = Σ<sub>(<em>u</em>,<em>v</em>)∈<em>E′</em></sub> <em>w</em>(<em>u, v</em>).

<a id="b40"></a>

<strong><em>a.</em></strong> Give an example of a graph with at least 4 vertices for which <em>S</em><sub><em>G</em></sub> = <em>T</em><sub><em>G</em></sub>.

<a id="b41"></a>

<strong><em>b.</em></strong> Give an example of a graph with at least 4 vertices for which <em>S</em><sub><em>G</em></sub> ≠ <em>T</em><sub><em>G</em></sub>.

<a id="b42"></a>

<strong><em>c.</em></strong> Prove that <em>S</em><sub><em>G</em></sub> ⊆ <em>T</em><sub><em>G</em></sub> for any graph <em>G</em>.

<a id="b43"></a>

<strong><em>d.</em></strong> Prove that <em>w</em>(<em>S</em><sub><em>G</em></sub>) ≥ <em>w</em>(<em>T</em><sub><em>G</em></sub>)/2 for any graph <em>G</em>.

<a id="b44"></a>

<strong><em>e.</em></strong> Give an <em>O</em>(<em>V</em> + <em>E</em>)-time algorithm to compute a 2-approximation to the maximum spanning tree.

<a id="b45"></a>

<strong><em>35-7 An approximation algorithm for the 0-1 knapsack problem</em></strong>

<a id="b46"></a>

Recall the knapsack problem from [Section 15.2](clrs-15-2.md). The input includes <em>n</em> items, where the <em>i</em>th item is worth <em>v</em><sub><em>i</em></sub> dollars and weighs <em>w</em><sub><em>i</em></sub> pounds. The input also includes the capacity of a knapsack, which is <em>W</em> pounds. Here, we add the further assumptions that each weight <em>w</em><sub><em>i</em></sub> is at most <em>W</em> and that the items are indexed in monotonically decreasing order of their values: <em>v</em><sub>1</sub> ≥ <em>v</em><sub>2</sub> ≥ ⋯ ≥ <em>v</em><sub><em>n</em></sub>.

<a id="b47"></a>

In the 0-1 knapsack problem, the goal is to find a subset of the items whose total weight is at most <em>W</em> and whose total value is maximum. The fractional knapsack problem is like the 0-1 knapsack problem, except that a fraction of each item may be put into the knapsack, rather than either all or none of each item. If a fraction <em>x</em><sub><em>i</em></sub> of item <em>i</em> goes into the knapsack, where 0 ≤ <em>x</em><sub><em>i</em></sub> ≤ 1, it contributes <em>x</em><sub><em>i</em></sub><em>w</em><sub><em>i</em></sub> to the weight of the knapsack and adds value <em>x</em><sub><em>i</em></sub><em>v</em><sub><em>i</em></sub>. The goal of this problem is to develop a polynomial-time 2-approximation algorithm for the 0-1 knapsack problem.

<a id="b48"></a>

In order to design a polynomial-time algorithm, let’s consider restricted instances of the 0-1 knapsack problem. Given an instance <em>I</em> of the knapsack problem, form restricted instances <em>I</em><sub><em>j</em></sub>, for <em>j</em> = 1, 2, … , <em>n</em>, by removing items 1, 2, … , <em>j</em> − 1 and requiring the solution to include item <em>j</em> (all of item <em>j</em> in both the fractional and 0-1 knapsack problems). No items are removed in instance <em>I</em><sub>1</sub>. For instance <em>I</em><sub><em>j</em></sub>, let <em>P</em><sub><em>j</em></sub> denote an optimal solution to the 0-1 problem and <em>Q</em><sub><em>j</em></sub> denote an optimal solution to the fractional problem.

<a id="b49"></a>

<strong><em>a.</em></strong> Argue that an optimal solution to instance <em>I</em> of the 0-1 knapsack problem is one of {<em>P</em><sub>1</sub>, <em>P</em><sub>2</sub>, … , <em>P</em><sub><em>n</em></sub>}.

<a id="b50"></a>

<strong><em>b.</em></strong> Prove that to find an optimal solution <em>Q</em><sub><em>j</em></sub> to the fractional problem for instance <em>I</em><sub><em>j</em></sub>, you can include item <em>j</em> and then use the greedy algorithm in which each step takes as much as possible of the unchosen item with the maximum value per pound <em>v</em><sub><em>i</em></sub>/<em>w</em><sub><em>i</em></sub> in the set {<em>j</em> + 1, <em>j</em> + 2, … , <em>n</em>}.

<a id="b51"></a>

<strong><em>c.</em></strong> Prove that there is always an optimal solution <em>Q</em><sub><em>j</em></sub> to the fractional problem for instance <em>I</em><sub><em>j</em></sub> that includes at most one item fractionally. That is, for all items except possibly one, either all of the item or none of the item goes into the knapsack.

<a id="b52"></a>

<strong><em>d.</em></strong> Given an optimal solution <em>Q</em><sub><em>j</em></sub> to the fractional problem for instance <em>I</em><sub><em>j</em></sub>, form solution <em>R</em><sub><em>j</em></sub> from <em>Q</em><sub><em>j</em></sub> by deleting any fractional items from <em>Q</em><sub><em>j</em></sub>. Let <em>v</em>(<em>S</em>) denote the total value of items taken in a solution <em>S</em>. Prove that <em>v</em>(<em>R</em><sub><em>j</em></sub>) ≥ <em>v</em>(<em>Q</em><sub><em>j</em></sub>)/2 ≥ <em>v</em>(<em>P</em><sub><em>j</em></sub>)/2.

<a id="b53"></a>

<strong><em>e.</em></strong> Give a polynomial-time algorithm that returns a maximum-value solution from the set {<em>R</em><sub>1</sub>, <em>R</em><sub>2</sub>, … , <em>R</em><sub><em>n</em></sub>}, and prove that your algorithm is a polynomial-time 2-approximation algorithm for the 0-1 knapsack problem.
