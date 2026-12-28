# Problems

Source pages 829–835 · [中文](../zh/clrs-22-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>22-1 Yen’s improvement to Bellman-Ford</em></strong>

[答案](clrs-sup-3-s-22-1.md#b0) · [手册](clrs-sup-2-s-22-1.md#b0)

<a id="b1"></a>

The Bellman-Ford algorithm does not specify the order in which to relax edges in each pass. Consider the following method for deciding upon the order. Before the first pass, assign an arbitrary linear order <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub>|<em>V</em>|</sub> to the vertices of the input graph <em>G</em> = (<em>V</em>, <em>E</em>). Then partition the edge set <em>E</em> into <em>E</em><sub><em>f</em></sub> ∪ <em>E</em><sub><em>b</em></sub>, where <em>E</em><sub><em>f</em></sub> = {(<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>) ∈ <em>E</em> : <em>i</em> &lt; <em>j</em>} and <em>E</em><sub><em>b</em></sub> = {(<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>) ∈ <em>E</em> : <em>i</em> &gt; <em>j</em>}. (Assume that <em>G</em> contains no self-loops, so that every edge belongs to either <em>E</em><sub><em>f</em></sub> or <em>E</em><sub><em>b</em></sub>.) Define <em>G</em><sub><em>f</em></sub> = (<em>V</em>, <em>E</em><sub><em>f</em></sub>) and <em>G</em><sub><em>b</em></sub> = (<em>V</em>, <em>E</em><sub><em>b</em></sub>).

<a id="b2"></a>

<strong><em>a.</em></strong> Prove that <em>G</em><sub><em>f</em></sub> is acyclic with topological sort 〈<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub>|<em>V</em>|</sub>〉 and that <em>G</em><sub><em>b</em></sub> is acyclic with topological sort 〈<em>v</em><sub>|<em>V</em>|</sub>, <em>v</em><sub>|<em>V</em>|−1</sub>, … , <em>v</em><sub>1</sub>〉.

<a id="b3"></a>

Suppose that each pass of the Bellman-Ford algorithm relaxes edges in the following way. First, visit each vertex in the order <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub>|<em>V</em>|</sub>, relaxing edges of <em>E</em><sub><em>f</em></sub> that leave the vertex. Then visit each vertex in the order <em>v</em><sub>|<em>V</em>|</sub>, <em>v</em><sub>|<em>V</em>|−1</sub>, …, <em>v</em><sub>1</sub>, relaxing edges of <em>E</em><sub><em>b</em></sub> that leave the vertex.

<a id="b4"></a>

<strong><em>b.</em></strong> Prove that with this scheme, if <em>G</em> contains no negative-weight cycles that are reachable from the source vertex <em>s</em>, then after only ⌈|<em>V</em>| / 2⌉ passes over the edges, <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>) for all vertices <em>v</em> ∈ <em>V</em>.

<a id="b5"></a>

<strong><em>c.</em></strong> Does this scheme improve the asymptotic running time of the Bellman-Ford algorithm?

<a id="b6"></a>

<strong><em>22-2 Nesting boxes</em></strong>

[答案](clrs-sup-3-s-22-2.md#b0) · [手册](clrs-sup-2-s-22-2.md#b0)

<a id="b7"></a>

A <em>d</em>-dimensional box with dimensions (<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>d</em></sub>) <strong><em>nests</em></strong> within another box with dimensions (<em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>, … , <em>y</em><sub><em>d</em></sub>) if there exists a permutation π on {1, 2, … , <em>d</em>} such that <em>x</em><sub>π(1)</sub> &lt; <em>y</em><sub>1</sub>, <em>x</em><sub>π(2)</sub> &lt; <em>y</em><sub>2</sub>, … , <em>x</em><sub>π(<em>d</em>)</sub> &lt; <em>y</em><sub><em>d</em></sub>.

<a id="b8"></a>

<strong><em>a.</em></strong> Argue that the nesting relation is transitive.

<a id="b9"></a>

<strong><em>b.</em></strong> Describe an efficient method to determine whether one <em>d</em>-dimensional box nests inside another.

<a id="b10"></a>

<strong><em>c.</em></strong> You are given a set of <em>n</em> <em>d</em>-dimensional boxes {<em>B</em><sub>1</sub>, <em>B</em><sub>2</sub>, … , <em>B</em><sub><em>n</em></sub>}. Give an efficient algorithm to find the longest sequence 〈B<sub>i<sub>1</sub></sub>, B<sub>i<sub>2</sub></sub>, …, B<sub>i<sub>k</sub></sub>〉 of boxes such that B<sub>i<sub>j</sub></sub> nests within B<sub>i<sub>j+1</sub></sub> for <em>j</em> = 1, 2, … , <em>k</em> − 1. Express the running time of your algorithm in terms of <em>n</em> and <em>d</em>.

<a id="b11"></a>

<strong><em>22-3 Arbitrage</em></strong>

[答案](clrs-sup-3-s-22-3.md#b0) · [手册](clrs-sup-2-s-22-3.md#b0)

<a id="b12"></a>

<strong><em>Arbitrage</em></strong> is the use of discrepancies in currency exchange rates to transform one unit of a currency into more than one unit of the same currency. For example, suppose that one U.S. dollar buys 64 Indian rupees, one Indian rupee buys 1:8 Japanese yen, and one Japanese yen buys 0:009 U.S. dollars. Then, by converting currencies, a trader can start with 1 U.S. dollar and buy 64 × 1.8 × 0.009 = 1.0368 U.S. dollars, thus turning a profit of 3.68%.

<a id="b13"></a>

Suppose that you are given <em>n</em> currencies <em>c</em><sub>1</sub>, <em>c</em><sub>2</sub>, … , <em>c</em><sub><em>n</em></sub> and an <em>n</em> × <em>n</em> table <em>R</em> of exchange rates, such that 1 unit of currency <em>c</em><sub><em>i</em></sub> buys <em>R</em>\[<em>i</em>, <em>j</em>\] units of currency <em>c</em><sub><em>j</em></sub>.

<a id="b14"></a>

<strong><em>a.</em></strong> Give an efficient algorithm to determine whether there exists a sequence of currencies 〈c<sub>i<sub>1</sub></sub>, c<sub>i<sub>2</sub></sub>, …, c<sub>i<sub>k</sub></sub>〉 such that

<a id="b15"></a>

<em>R</em>\[<em>i</em><sub>1</sub>, <em>i</em><sub>2</sub>\] · <em>R</em>\[<em>i</em><sub>2</sub>, <em>i</em><sub>3</sub>\] … <em>R</em>\[<em>i</em><sub><em>k</em>−1</sub>, <em>i</em><sub><em>k</em></sub>\] · <em>R</em>\[<em>i</em><sub><em>k</em></sub>, <em>i</em><sub>1</sub>\] &gt; 1.

<a id="b16"></a>

Analyze the running time of your algorithm.

<a id="b17"></a>

<strong><em>b.</em></strong> Give an efficient algorithm to print out such a sequence if one exists. Analyze the running time of your algorithm.

<a id="b18"></a>

<strong><em>22-4 Gabow’s scaling algorithm for single-source shortest paths</em></strong>

[答案](clrs-sup-3-s-22-4.md#b0) · [手册](clrs-sup-2-s-22-4.md#b0)

<a id="b19"></a>

A <strong><em>scaling</em></strong> algorithm solves a problem by initially considering only the highest-order bit of each relevant input value, such as an edge weight, assuming that these values are nonnegative integers. The algorithm then refines the initial solution by looking at the two highest-order bits. It progressively looks at more and more high-order bits, refining the solution each time, until it has examined all bits and computed the correct solution.

<a id="b20"></a>

This problem examines an algorithm for computing the shortest paths from a single source by scaling edge weights. The input is a directed graph <em>G</em> = (<em>V</em>, <em>E</em>) with nonnegative integer edge weights <em>w</em>. Let <em>W</em> = max {<em>w</em>(<em>u</em>, <em>v</em>) : (<em>u</em>, <em>v</em>) = <em>E</em>} be the maximum weight of any edge. In this problem, you will develop an algorithm that runs in <em>O</em>(<em>E</em> lg <em>W</em>) time. Assume that all vertices are reachable from the source.

<a id="b21"></a>

The scaling algorithm uncovers the bits in the binary representation of the edge weights one at a time, from the most significant bit to the least significant bit. Specifically, let <em>k</em> = ⌈lg(<em>W</em> + 1)⌉ be the number of bits in the binary representation of <em>W</em>, and for <em>i</em> = 1, 2, … , <em>k</em>, let <em>w</em><sub><em>i</em></sub>(<em>u</em>,<em>v</em>) = ⌊<em>w</em>(<em>u</em>,<em>v</em>)/2<sup><em>k</em>–<em>i</em></sup>⌋. That is, <em>w</em><sub><em>i</em></sub> (<em>u</em>, <em>v</em>) is the “scaled-down” version of <em>w</em>(<em>u</em>, <em>v</em>) given by the <em>i</em> most significant bits of <em>w</em>(<em>u</em>, <em>v</em>). (Thus, <em>w</em><sub><em>k</em></sub>(<em>u</em>, <em>v</em>) = <em>w</em>(<em>u</em>, <em>v</em>) for all (<em>u</em>, <em>v</em>) ∈ <em>E</em>.) For example, if <em>k</em> = 5 and <em>w</em>(<em>u</em>, <em>v</em>) = 25, which has the binary representation 〈11001〉, then <em>w</em><sub>3</sub>(<em>u</em>, <em>v</em>) = 〈110〉 = 6. Also with <em>k</em> = 5, if <em>w</em>(<em>u</em>, <em>v</em>) = 〈00100〉 = 4, then <em>w</em><sub>4</sub>(<em>u</em>, <em>v</em>) = 〈0010〉 = 2. Define δ<sub><em>i</em></sub>(<em>u</em>, <em>v</em>) as the shortest-path weight from vertex <em>u</em> to vertex <em>v</em> using weight function <em>w</em><sub><em>i</em></sub>, so that δ<sub><em>k</em></sub>(<em>u</em>, <em>v</em>) = δ(<em>u</em>, <em>v</em>) for all <em>u</em>, <em>v</em> ∈ <em>V</em>. For a given source vertex <em>s</em>, the scaling algorithm first computes the shortest-path weights δ<sub>1</sub>(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>V</em>, then computes δ<sub>2</sub>(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>V</em>, and so on, until it computes δ<sub><em>k</em></sub>(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>V</em>. Assume throughout that |<em>E</em>| ≥ |<em>V</em>| − 1. You will show how to compute δ<sub><em>i</em></sub> from δ<sub><em>i</em>−1</sub> in <em>O</em>(<em>E</em>) time, so that the entire algorithm takes <em>O</em>(<em>kE</em>) = <em>O</em>(<em>E</em> lg <em>W</em>) time.

<a id="b22"></a>

<strong><em>a.</em></strong> Suppose that for all vertices <em>v</em> ∈ <em>V</em>, we have δ(<em>s</em>, <em>v</em>) ≤ |<em>E</em>|. Show how to compute δ(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>V</em> in <em>O</em>(<em>E</em>) time.

<a id="b23"></a>

<strong><em>b.</em></strong> Show how to compute δ<sub>1</sub>(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>V</em> in <em>O</em>(<em>E</em>) time.

<a id="b24"></a>

Now focus on computing δ<sub>i</sub> from δ<sub><em>i</em>−1</sub>.

<a id="b25"></a>

<strong><em>c.</em></strong> Prove that for <em>i</em> = 2, 3, … , <em>k</em>, either <em>w</em><sub><em>i</em></sub>(<em>u</em>, <em>v</em>) = 2<em>w</em><sub><em>i</em>−1</sub>(<em>u</em>, <em>v</em>) or <em>w</em><sub><em>i</em></sub>(<em>u</em>, <em>v</em>) = 2<em>w</em><sub><em>i</em>−1</sub>(<em>u</em>, <em>v</em>) + 1. Then prove that

<a id="b26"></a>

2δ<sub><em>i</em>−1</sub>(<em>s</em>, <em>v</em>) ≤ δ<sub><em>i</em></sub>(<em>s</em>, <em>v</em>) ≤ 2δ<sub><em>i</em>−1</sub>(<em>s</em>, <em>v</em>) + |<em>V</em>| − 1

<a id="b27"></a>

for all <em>v</em> ∈ <em>V</em>.

<a id="b28"></a>

<strong><em>d.</em></strong> Define, for <em>i</em> = 2, 3, … , <em>k</em> and all (<em>u</em>, <em>v</em>) ∈ <em>E</em>,

<a id="b29"></a>

<em>ŵ</em><sub><em>i</em></sub>(<em>u</em>, <em>v</em>) = <em>w</em><sub><em>i</em></sub>(<em>u</em>, <em>v</em>) + 2δ<sub><em>i</em>−1</sub>(<em>s</em>, <em>u</em>) − 2δ<sub><em>i</em>−1</sub>(<em>s</em>, <em>v</em>).

<a id="b30"></a>

Prove that for <em>i</em> = 2, 3, … , <em>k</em> and all <em>u</em>, <em>v</em> ∈ <em>V</em>, the “reweighted” value <em>ŵ</em><sub><em>i</em></sub>(<em>u</em>, <em>v</em>) of edge (<em>u</em>, <em>v</em>) is a nonnegative integer.

<a id="b31"></a>

<strong><em>e.</em></strong> Now define δ̂<sub>i</sub>(s, v) as the shortest-path weight from <em>s</em> to <em>v</em> using the weight function <em>ŵ</em><sub><em>i</em></sub>. Prove that for <em>i</em> = 2, 3, … , <em>k</em> and all <em>v</em> ∈ <em>V</em>,

<a id="b32"></a>

$$
\delta_i(s,v)=\hat{\delta}_i(s,v)+2\delta_{i-1}(s,v)
$$

<a id="b33"></a>

and that δ̂<sub>i</sub>(s, v) ≤ |E|.

<a id="b34"></a>

<strong><em>f.</em></strong> Show how to compute δ<sub><em>i</em></sub>(<em>s</em>, <em>v</em>) from δ<sub><em>i</em>−1</sub>(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>V</em> in <em>O</em>(<em>E</em>) time. Conclude that you can compute δ(<em>s</em>, <em>v</em>) for all <em>v</em> ∈ <em>V</em> in <em>O</em>(<em>E</em> lg <em>W</em>) time.

<a id="b35"></a>

<strong><em>22-5 Karp’s minimum mean-weight cycle algorithm</em></strong>

<a id="b36"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a directed graph with weight function <em>w</em> : <em>E</em> → ℝ, and let <em>n</em> = |<em>V</em>|. We define the <strong><em>mean weight</em></strong> of a cycle <em>c</em> = 〈<em>e</em><sub>1</sub>, <em>e</em><sub>2</sub>, … , <em>e</em><sub><em>k</em></sub>〉 of edges in <em>E</em> to be

<a id="b37"></a>

$$
\mu(c)=\frac1k\sum_{i=1}^k w(e_i).
$$

<a id="b38"></a>

Let μ<sup>\*</sup> = min {μ(<em>c</em>) : <em>c</em> is a directed cycle in <em>G</em>}. We call a cycle <em>c</em> for which μ(<em>c</em>) = μ<sup>\*</sup> a <strong><em>minimum mean-weight cycle</em></strong>. This problem investigates an efficient algorithm for computing μ<sup>\*</sup>.

<a id="b39"></a>

Assume without loss of generality that every vertex <em>v</em> ∈ <em>V</em> is reachable from a source vertex <em>s</em> ∈ <em>V</em>. Let δ(<em>s</em>, <em>v</em>) be the weight of a shortest path from <em>s</em> to <em>v</em>, and let δ<sub><em>k</em></sub>(<em>s</em>, <em>v</em>) be the weight of a shortest path from <em>s</em> to <em>v</em> consisting of <em>exactly k</em> edges. If there is no path from <em>s</em> to <em>v</em> with exactly <em>k</em> edges, then δ<sub><em>k</em></sub>(<em>s</em>, <em>v</em>) = ∞.

<a id="b40"></a>

<strong><em>a.</em></strong> Show that if μ<sup>\*</sup> = 0, then <em>G</em> contains no negative-weight cycles and δ(<em>s</em>, <em>v</em>) = min {δ<sub><em>k</em></sub>(<em>s</em>, <em>v</em>) : 0 ≤ <em>k</em> ≤ <em>n</em> − 1} for all vertices <em>v</em> ∈ <em>V</em>.

<a id="b41"></a>

<strong><em>b.</em></strong> Show that if μ<sup>\*</sup> = 0, then

<a id="b42"></a>

$$
\max\left\{\frac{\delta_n(s,v)-\delta_k(s,v)}{n-k}:0\le k\le n-1\right\}\ge0
$$

<a id="b43"></a>

for all vertices <em>v</em> ∈ <em>V</em>. (<em>Hint:</em> Use both properties from part (a).)

<a id="b44"></a>

<strong><em>c.</em></strong> Let <em>c</em> be a 0-weight cycle, and let <em>u</em> and <em>v</em> be any two vertices on <em>c</em>. Suppose that μ<sup>\*</sup> = 0 and that the weight of the simple path from <em>u</em> to <em>v</em> along the cycle is <em>x</em>. Prove that δ(<em>s</em>, <em>v</em>) = δ(<em>s</em>, <em>u</em>) + <em>x</em>. (<em>Hint:</em> The weight of the simple path from <em>v</em> to <em>u</em> along the cycle is −<em>x</em>.)

<a id="b45"></a>

<strong><em>d.</em></strong> Show that if μ<sup>\*</sup> = 0, then on each minimum mean-weight cycle there exists a vertex <em>v</em> such that

<a id="b46"></a>

$$
\max\left\{\frac{\delta_n(s,v)-\delta_k(s,v)}{n-k}:0\le k\le n-1\right\}=0.
$$

<a id="b47"></a>

(<em>Hint:</em> Show how to extend a shortest path to any vertex on a minimum mean-weight cycle along the cycle to make a shortest path to the next vertex on the cycle.)

<a id="b48"></a>

<strong><em>e.</em></strong> Show that if μ<sup>\*</sup> = 0, then the minimum value of

<a id="b49"></a>

$$
\max\left\{\frac{\delta_n(s,v)-\delta_k(s,v)}{n-k}:0\le k\le n-1\right\},
$$

<a id="b50"></a>

taken over all vertices <em>v</em> ∈ <em>V</em>, equals 0.

<a id="b51"></a>

<strong><em>f.</em></strong> Show that if you add a constant <em>t</em> to the weight of each edge of <em>G</em>, then μ<sup>\*</sup> increases by <em>t</em>. Use this fact to show that μ<sup>\*</sup> equals the minimum value of

<a id="b52"></a>

$$
\max\left\{\frac{\delta_n(s,v)-\delta_k(s,v)}{n-k}:0\le k\le n-1\right\},
$$

<a id="b53"></a>

taken over all vertices <em>v</em> ∈ <em>V</em>.

<a id="b54"></a>

<strong><em>g.</em></strong> Give an <em>O</em>(<em>VE</em>)-time algorithm to compute μ<sup>\*</sup>.

<a id="b55"></a>

<strong><em>22-6 Bitonic shortest paths</em></strong>

[答案](clrs-sup-3-s-22-6.md#b0) · [手册](clrs-sup-2-s-22-6.md#b0)

<a id="b56"></a>

A sequence is <strong><em>bitonic</em></strong> if it monotonically increases and then monotonically decreases, or if by a circular shift it monotonically increases and then monotonically decreases. For example the sequences 〈1, 4, 6, 8, 3, −2〉, 〈9, 2, −4, −10, −5〉, and 〈1, 2, 3, 4〉 are bitonic, but 〈1, 3, 12, 4, 2, 10〉 is not bitonic. (See [Problem 14-3](clrs-14-problems.md#b5) on page 407 for the bitonic euclidean traveling-salesperson problem.)

<a id="b57"></a>

Suppose that you are given a directed graph <em>G</em> = (<em>V</em>, <em>E</em>) with weight function <em>w</em> : <em>E</em> → ℝ, where all edge weights are unique, and you wish to find single-source shortest paths from a source vertex <em>s</em>. You are given one additional piece of information: for each vertex <em>v</em> ∈ <em>V</em>, the weights of the edges along any shortest path from <em>s</em> to <em>v</em> form a bitonic sequence.

<a id="b58"></a>

Give the most efficient algorithm you can to solve this problem, and analyze its running time.
