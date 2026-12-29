# 25.3 The Hungarian algorithm for the assignment problem

Source pages 936–958 · [中文](../zh/clrs-25-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-25-3.md#b0) · [Manual](clrs-sup-2-l-25-3.md#b0)

<a id="b0"></a>

Let us once again add some information to a complete bipartite graph <em>G</em> = (<em>V</em>, <em>E</em>), where <em>V</em> = <em>L</em> ∪ <em>R</em>. This time, instead of having the vertices of each side rank the vertices on the other side, we assign a weight to each edge. Again, let’s assume that the vertex sets <em>L</em> and <em>R</em> each contain <em>n</em> vertices, so that the graph contains <em>n</em><sup>2</sup> edges. For <em>l</em> ∈ <em>L</em> and <em>r</em> ∈ <em>R</em>, denote the weight of edge (<em>l</em>, <em>r</em>) by <em>w</em>(<em>l</em>, <em>r</em>), which represents the utility gained by matching vertex <em>l</em> with vertex <em>r</em>.

<a id="b1"></a>

The goal is to find a perfect matching <em>M</em><sup>\*</sup> (see [Exercises 25.1-5](clrs-25-1.md#b80) and [25.1-6](clrs-25-1.md#b82)) whose edges have the maximum total weight over all perfect matchings. That is, letting <em>w</em>(<em>M</em>) = ∑<sub>(<em>l</em>,<em>r</em>)∈<em>M</em></sub> <em>w</em>(<em>l</em>, <em>r</em>) denote the total weight of the edges in matching <em>M</em>, we want to find a perfect matching <em>M</em><sup>\*</sup> such that

<a id="b2"></a>

<em>w</em>(<em>M</em><sup>\*</sup>) = max {<em>w</em>(<em>M</em>) : <em>M</em> is a perfect matching}.

<a id="b3"></a>

We call finding such a maximum-weight perfect matching the <strong><em>assignment problem</em></strong>. A solution to the assignment problem is a perfect matching that maximizes the total utility. Like the stable-marriage problem, the assignment problem finds a matching that is “good,” but with a different definition of good: maximizing total value rather than achieving stability.

<a id="b4"></a>

Although you could enumerate all n! perfect matchings to solve the assignment problem, an algorithm known as the <strong><em>Hungarian algorithm</em></strong> solves it much faster. This section will prove an <em>O</em>(<em>n</em><sup>4</sup>) time bound, and [Problem 25-2](clrs-25-problems.md#b4) asks you to refine the algorithm to reduce the running time to <em>O</em>(<em>n</em><sup>3</sup>). Instead of working with the complete bipartite graph <em>G</em>, the Hungarian algorithm works with a subgraph of <em>G</em> called the “equality subgraph.” The equality subgraph, which is defined below, changes over time and has the beneficial property that any perfect matching in the equality subgraph is also an optimal solution to the assignment problem.

<a id="b5"></a>

The equality subgraph depends on assigning an attribute <em>h</em> to each vertex. We call <em>h</em> the <strong><em>label</em></strong> of a vertex, and we say that <em>h</em> is a <strong><em>feasible vertex labeling</em></strong> of <em>G</em> if

<a id="b6"></a>

<em>l</em>.<em>h</em> + <em>r</em>.<em>h</em> ≥ <em>w</em>(<em>l</em>, <em>r</em>) for all <em>l</em> ∈ <em>L</em> and <em>r</em> ∈ <em>R</em>.

<a id="b7"></a>

A feasible vertex labeling always exists, such as the <strong><em>default vertex labeling</em></strong> given by

<a id="b8"></a>

$$
\begin{aligned}l.h&=\max\{w(l,r):r\in R\}&&\text{for all }l\in L,\qquad&\text{(25.1)}\\r.h&=0&&\text{for all }r\in R\,.\qquad&\text{(25.2)}\end{aligned}
$$

<a id="b9"></a>

Given a feasible vertex labeling <em>h</em>, the <strong><em>equality subgraph</em></strong> <em>G</em><sub><em>h</em></sub> = (<em>V</em>, <em>E</em><sub><em>h</em></sub>) of <em>G</em> consists of the same vertices as <em>G</em> and the subset of edges

<a id="b10"></a>

$$
E_{h} = \{ (l,\allowbreak  r) \in  E : l.h + r.h = w(l,\allowbreak  r)\} .
$$

<a id="b11"></a>

The following theorem ties together a perfect matching in an equality subgraph and an optimal solution to the assignment problem.

<a id="b12"></a>

> <strong><em>Theorem 25.14</em></strong>

<a id="b13"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>), where <em>V</em> = <em>L</em> ∪ <em>R</em>, be a complete bipartite graph where each edge (<em>l</em>, <em>r</em>) ∈ <em>E</em> has weight <em>w</em>(<em>l</em>, <em>r</em>). Let <em>h</em> be a feasible vertex labeling of <em>G</em> and <em>G</em><sub><em>h</em></sub> be the equality subgraph of <em>G</em>. If <em>G</em><sub><em>h</em></sub> contains a perfect matching <em>M</em><sup>\*</sup>, then <em>M</em><sup>\*</sup> is an optimal solution to the assignment problem on <em>G</em>.

<a id="b14"></a>

<strong><em>Proof</em></strong> If <em>G</em><sub><em>h</em></sub> contains a perfect matching <em>M</em><sup>\*</sup>, then because <em>G</em><sub><em>h</em></sub> and <em>G</em> have the same sets of vertices, <em>M</em><sup>\*</sup> is also a perfect matching in <em>G</em>. Because each edge of <em>M</em><sup>\*</sup> belongs to <em>G</em><sub><em>h</em></sub> and each vertex has exactly one incident edge from any perfect matching, we have

<a id="b15"></a>

$$
\begin{aligned}w(M^*)&=\sum_{(l,r)\in M^*}w(l,r)\\&=\sum_{(l,r)\in M^*}(l.h+r.h)&&\text{(because all edges in }M^*\text{ belong to }G_h)\\&=\sum_{l\in L}l.h+\sum_{r\in R}r.h&&\text{(because }M^*\text{ is a perfect matching)}.\end{aligned}
$$

<a id="b16"></a>

Letting <em>M</em> be any perfect matching in <em>G</em>, we have

<a id="b17"></a>

$$
\begin{aligned}w(M)&=\sum_{(l,r)\in M}w(l,r)\\&\le\sum_{(l,r)\in M}(l.h+r.h)&&\text{(because }h\text{ is a feasible vertex labeling)}\\&=\sum_{l\in L}l.h+\sum_{r\in R}r.h&&\text{(because }M\text{ is a perfect matching)}.\end{aligned}
$$

<a id="b18"></a>

Thus, we have

<a id="b19"></a>

<math displaystyle="true"><mi>w</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>M</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">≤</mo><munder><mo>∑</mo><mrow><mi>l</mi><mo>∈</mo><mi>L</mi></mrow></munder><mi>l</mi><mo lspace="0" rspace="0">.</mo><mi>h</mi></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">+</mo><munder><mo>∑</mo><mrow><mi>r</mi><mo>∈</mo><mi>R</mi></mrow></munder><mi>r</mi><mo lspace="0" rspace="0">.</mo><mi>h</mi></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><mi>w</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>M</mi><mo lspace="0" rspace="0">∗</mo></msup><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>,</mo></math>(25.3)

<a id="b20"></a>

so that <em>M</em><sup>\*</sup> is a maximum-weight perfect matching in <em>G</em>. ▪

<a id="b21"></a>

The goal now becomes finding a perfect matching in an equality subgraph. Which equality subgraph? It does not matter! We have free rein to not only choose an equality subgraph, but to change which equality subgraph we choose as we go along. We just need to find <em>some</em> perfect matching in <em>some</em> equality subgraph.

<a id="b22"></a>

To understand the equality subgraph better, consider again the proof of [Theorem 25.14](clrs-25-3.md#b12) and, in the second half, let <em>M</em> be any matching. The proof is still valid, in particular, inequality (25.3): the weight of any matching is always at most the sum of the vertex labels. If we choose any set of vertex labels that define an equality subgraph, then a maximum-cardinality matching in this equality subgraph has total value at most the sum of the vertex labels. If the set of vertex labels is the “right” one, then it will have total value equal to <em>w</em>(<em>M</em><sup>\*</sup>), and a maximum-cardinality matching in the equality subgraph is also a maximum-weight perfect matching. The Hungarian algorithm repeatedly modifies the matching and the vertex labels in order to achieve this goal.

<a id="b23"></a>

The Hungarian algorithm starts with any feasible vertex labeling <em>h</em> and any matching <em>M</em> in the equality subgraph <em>G</em><sub><em>h</em></sub>. It repeatedly finds an <em>M</em>-augmenting path <em>P</em> in <em>G</em><sub><em>h</em></sub> and, using [Lemma 25.1](clrs-25-1.md#b5), updates the matching to be <em>M</em> ⊕ <em>P</em>, thereby incrementing the size of the matching. As long as there is some equality subgraph that contains an <em>M</em>-augmenting path, the size of the matching can increase, until a perfect matching is achieved.

<a id="b24"></a>

Four questions arise:

<a id="b25"></a>

1\. What initial feasible vertex labeling should the algorithm start with? Answer: the default vertex labeling given by equations (25.1) and (25.2).

<a id="b26"></a>

2\. What initial matching in <em>G</em><sub><em>h</em></sub> should the algorithm start with? Short answer: any matching, even an empty matching, but a greedy maximal matching works well.

<a id="b27"></a>

3\. If an <em>M</em>-augmenting path exists in <em>G</em><sub><em>h</em></sub>, how to find it? Short answer: use a variant of breadth-first search similar to the second phase of the procedure used in the Hopcroft-Karp algorithm to find a maximal set of shortest <em>M</em>-augmenting paths.

<a id="b28"></a>

4\. What if the search for an <em>M</em>-augmenting path fails? Short answer: update the feasible vertex labeling to bring in at least one new edge.

<a id="b29"></a>

We’ll elaborate on the short answers using the example that starts in [Figure 25.4](clrs-25-3.md#b33). Here, <em>L</em> = {<em>l</em><sub>1</sub>, <em>l</em><sub>2</sub>, … , <em>l</em><sub>7</sub>} and <em>R</em> = {<em>r</em><sub>1</sub>, <em>r</em><sub>2</sub>, … , <em>r</em><sub>7</sub>}. The edge weights appear in the matrix shown in part (a), where the weight <em>w</em>(<em>l</em><sub><em>i</em></sub>, <em>r</em><sub><em>j</em></sub>) appears in row <em>i</em> and column <em>j</em>. The feasible vertex labels, given by the default vertex labeling, appear to the left of and above the matrix. Matrix entries in red indicate edges (<em>l</em><sub><em>i</em></sub>, <em>r</em><sub><em>j</em></sub>) for which <em>l</em><sub><em>i</em></sub>.<em>h</em> + <em>r</em><sub><em>j</em></sub>.<em>h</em> = <em>w</em>(<em>l</em><sub><em>i</em></sub>, r<sub><em>j</em></sub>), that is, edges in the equality subgraph <em>G</em><sub><em>h</em></sub> appearing in part (b) of the figure.

<a id="b30"></a>

### Greedy maximal bipartite matching

<a id="b31"></a>

There are several ways to implement a greedy method to find a maximal bipartite matching. The procedure GREEDY-BIPARTITE-MATCHING shows one. Edges in [Figure 25.4](clrs-25-3.md#b33)(b) highlighted in blue indicate the initial greedy maximal matching in <em>G</em><sub><em>h</em></sub>. [Exercise 25.3-2](clrs-25-3.md#b96) asks you to show that the GREEDY-BIPARTITE-MATCHING procedure returns a matching that is at least half the size of a maximum matching.

<a id="b32"></a>

```
GREEDY-BIPARTITE-MATCHING (G)
1  M = Ø
2  for each vertex l ∈ L
3      if l has an unmatched neighbor in R
4          choose any such unmatched neighbor r ∈ R
5          M = M ∪ {(l, r)}
6  return M
```

<a id="b33"></a>

<table><caption>(a)</caption><thead><tr><th></th><th></th><th><span>r<sub>1</sub></span></th><th><span>r<sub>2</sub></span></th><th><span>r<sub>3</sub></span></th><th><span>r<sub>4</sub></span></th><th><span>r<sub>5</sub></span></th><th><span>r<sub>6</sub></span></th><th><span>r<sub>7</sub></span></th></tr></thead><tbody><tr><td></td><td><span>h</span></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td><span>l<sub>1</sub></span></td><td>10</td><td>4</td><td style="color: rgb(176, 22, 29);">10</td><td style="color: rgb(176, 22, 29);">10</td><td style="color: rgb(176, 22, 29);">10</td><td>2</td><td>9</td><td>3</td></tr><tr><td><span>l<sub>2</sub></span></td><td>12</td><td>6</td><td>8</td><td>5</td><td style="color: rgb(176, 22, 29);">12</td><td>9</td><td>7</td><td>2</td></tr><tr><td><span>l<sub>3</sub></span></td><td>15</td><td>11</td><td>9</td><td>6</td><td>7</td><td>9</td><td>5</td><td style="color: rgb(176, 22, 29);">15</td></tr><tr><td><span>l<sub>4</sub></span></td><td>9</td><td>3</td><td style="color: rgb(176, 22, 29);">9</td><td>6</td><td>7</td><td>5</td><td>6</td><td>3</td></tr><tr><td><span>l<sub>5</sub></span></td><td>6</td><td>2</td><td style="color: rgb(176, 22, 29);">6</td><td>5</td><td>3</td><td>2</td><td>4</td><td>2</td></tr><tr><td><span>l<sub>6</sub></span></td><td>11</td><td>10</td><td>8</td><td style="color: rgb(176, 22, 29);">11</td><td>4</td><td style="color: rgb(176, 22, 29);">11</td><td>2</td><td style="color: rgb(176, 22, 29);">11</td></tr><tr><td><span>l<sub>7</sub></span></td><td>8</td><td>3</td><td>4</td><td>5</td><td>4</td><td>3</td><td>6</td><td style="color: rgb(176, 22, 29);">8</td></tr></tbody></table>

![Figure 25.4 · Initial equality subgraph and matching](../../assets/art4/matching-25-4-en.svg)

<a id="b34"></a>

<strong>[Figure 25.4](clrs-25-3.md#b33)</strong> The start of the Hungarian algorithm. <strong>(a)</strong> The matrix of edge weights for a bipartite graph with <em>L</em> = {<em>l</em><sub>1</sub>, <em>l</em><sub>2</sub>, … , <em>l</em><sub>7</sub>}. The value in row <em>i</em> and column <em>j</em> indicates <em>w</em>(<em>l</em><sub><em>i</em></sub>, <em>r</em><sub><em>j</em></sub>). Feasible vertex labels appear above and next to the matrix. Red entries correspond to edges in the equality subgraph. <strong>(b)</strong> The equality subgraph <em>G</em><sub><em>h</em></sub>. Edges highlighted in blue belong to the initial greedy maximal matching <em>M</em>. Blue vertices are matched, and tan vertices are unmatched. <strong>(c)</strong> The directed equality subgraph <em>G</em><sub><em>M,h</em></sub> created from <em>G</em><sub><em>h</em></sub> by directing edges in <em>M</em> from <em>R</em> to <em>L</em> and all other edges from <em>L</em> to <em>R</em>.

<a id="b35"></a>

### <strong>Finding an <em>M</em>-augmenting path in <em>G</em></strong><sub><strong><em>h</em></strong></sub>

<a id="b36"></a>

To find an <em>M</em>-augmenting path in the equality subgraph <em>G</em><sub><em>h</em></sub> with a matching <em>M</em>, the Hungarian algorithm first creates the <strong><em>directed equality subgraph</em></strong> <em>G</em><sub><em>M,h</em></sub> from <em>G</em><sub><em>h</em></sub>, just as the Hopcroft-Karp algorithm creates <em>G</em><sub><em>M</em></sub> from <em>G</em>. As in the Hopcroft-Karp algorithm, you can think of an <em>M</em>-augmenting path as starting from an unmatched vertex in <em>L</em>, ending at an unmatched vertex in <em>R</em>, taking unmatched edges from <em>L</em> to <em>R</em>, and taking matched edges from <em>R</em> to <em>L</em>. Thus, <em>G</em><sub><em>M,h</em></sub> = (<em>V</em>, <em>E</em><sub><em>M,h</em></sub>), where

<a id="b37"></a>

<em>E</em><sub><em>M,h</em></sub>={(<em>l</em>, <em>r</em>) : <em>l</em> ∈ <em>L</em>, <em>r</em> ∈ <em>R</em>, and (<em>l</em>, <em>r</em>) ∈ <em>E</em><sub><em>h</em></sub> − <em>M</em> }(edges from <em>L</em> to <em>R</em>) ∪ {(<em>r</em>, <em>l</em>) : <em>r</em> ∈ <em>R</em>, <em>l</em> ∈ <em>L</em>, and (<em>l</em>, <em>r</em>) ∈ <em>M</em> } (edges from <em>R</em> to <em>L</em>).

<a id="b38"></a>

Because an <em>M</em>-augmenting path in the directed equality subgraph <em>G</em><sub><em>M,h</em></sub> is also an <em>M</em>-augmenting path in the equality subgraph <em>G</em><sub><em>h</em></sub>, it suffices to find <em>M</em>-augmenting paths in <em>G</em><sub><em>M,h</em></sub>. [Figure 25.4](clrs-25-3.md#b33)(c) shows the directed equality subgraph <em>G</em><sub><em>M,h</em></sub> corresponding to the equality subgraph <em>G</em><sub><em>h</em></sub> and matching <em>M</em> from part (b) of the figure.

<a id="b39"></a>

With the directed equality subgraph <em>G</em><sub><em>M,h</em></sub> in hand, the Hungarian algorithm searches for an <em>M</em>-augmenting path from any unmatched vertex in <em>L</em> to any unmatched vertex in <em>R</em>. Any exhaustive graph-search method suffices. Here, we’ll use breadth-first search, starting from all the unmatched vertices in <em>L</em> (just as the Hopcroft-Karp algorithm does when creating the dag <em>H</em>), but stopping upon first discovering some unmatched vertex in <em>R</em>. [Figure 25.5](clrs-25-3.md#b49) shows the idea. To start from all the unmatched vertices in <em>L</em>, initialize the first-in, first-out queue with all the unmatched vertices in <em>L</em>, rather than just one source vertex. Unlike the dag <em>H</em> in the Hopcroft-Karp algorithm, here each vertex needs just one predecessor, so that the breadth-first search creates a <strong><em>breadth-first forest</em></strong> <em>F</em> = (<em>V</em><sub><em>F</em></sub>, <em>E</em><sub><em>F</em></sub>). Each unmatched vertex in <em>L</em> is a root in <em>F</em>.

<a id="b40"></a>

In [Figure 25.5](clrs-25-3.md#b49)(g), the breadth-first search has found the <em>M</em>-augmenting path 〈(<em>l</em><sub>4</sub>, <em>r</em><sub>2</sub>), (<em>r</em><sub>2</sub>, <em>l</em><sub>1</sub>), (<em>l</em><sub>1</sub>, <em>r</em><sub>3</sub>), (<em>r</em><sub>3</sub>, <em>l</em><sub>6</sub>), (<em>l</em><sub>6</sub>, <em>r</em><sub>5</sub>)〉. [Figure 25.6](clrs-25-3.md#b51)(a) shows the new matching created by taking the symmetric difference of the matching <em>M</em> in [Figure 25.5](clrs-25-3.md#b49)(a) with this <em>M</em>-augmenting path.

<a id="b41"></a>

### When the search for an <em>M</em>-augmenting path fails

<a id="b42"></a>

Having updated the matching <em>M</em> from an <em>M</em>-augmenting path, the Hungarian algorithm updates the directed equality subgraph <em>G</em><sub><em>M,h</em></sub> according to the new matching and then starts a new breadth-first search from all the unmatched vertices in <em>L</em>. [Figure 25.6](clrs-25-3.md#b51) shows the start of this process, picking up from [Figure 25.5](clrs-25-3.md#b49).

<a id="b43"></a>

In [Figure 25.6](clrs-25-3.md#b51)(d), the queue contains vertices <em>l</em><sub>4</sub> and <em>l</em><sub>3</sub>. Neither of these vertices has an edge that leaves it, however, so that once these vertices are removed from the queue, the queue becomes empty. The search terminates at this point, before discovering an unmatched vertex in <em>R</em> to yield an <em>M</em>-augmenting path. Whenever this situation occurs, the most recently discovered vertices must belong to <em>L</em>. Why? Whenever an unmatched vertex in <em>R</em> is discovered, the search has found an <em>M</em>-augmenting path, and when a matched vertex in <em>R</em> is discovered, it has an unvisited neighbor in <em>L</em>, which the search can then discover.

<a id="b44"></a>

Recall that we have the freedom to work with any equality subgraph. We can change the directed equality subgraph “on the fly,” as long we do not counteract the work already done. The Hungarian algorithm updates the feasible vertex labeling <em>h</em> to fulfill the following criteria:

<a id="b45"></a>

1\. No edge in the breadth-first forest <em>F</em> leaves the directed equality subgraph.

<a id="b46"></a>

2\. No edge in the matching <em>M</em> leaves the directed equality subgraph.

<a id="b47"></a>

3\. At least one edge (<em>l</em>, <em>r</em>), where <em>l</em> ∈ <em>L</em> ∩ <em>V</em><sub><em>F</em></sub> and <em>r</em> ∈ <em>R</em> − <em>V</em><sub><em>F</em></sub> goes into <em>E</em><sub><em>h</em></sub>, and hence into <em>E</em><sub><em>M,h</em></sub>. Therefore, at least one vertex in <em>R</em> will be newly discovered.

<a id="b48"></a>

Thus, at least one new edge enters the directed equality subgraph, and any edge that leaves the directed equality subgraph belongs to neither the matching <em>M</em> nor the breadth-first forest <em>F</em>. Newly discovered vertices in <em>R</em> are enqueued, but their distances are not necessarily 1 greater than the distances of the most recently discovered vertices in <em>L</em>.

<a id="b49"></a>

![Figure 25.5 Finding an M-augmenting path in GM,h by breadth-first search. (a) The direc…](../../assets/credB2/fig-25-5.svg)

<a id="b50"></a>

<strong>[Figure 25.5](clrs-25-3.md#b49)</strong> Finding an <em>M</em>-augmenting path in <em>G</em><sub><em>M,h</em></sub> by breadth-first search. <strong>(a)</strong> The directed equality subgraph <em>G</em><sub><em>M,h</em></sub> from [Figure 25.4](clrs-25-3.md#b33)(c). <strong>(b)–(g)</strong> Successive versions of the breadth-first forest <em>F</em>, shown as the vertices at each distance from the roots—the unmatched vertices in <em>L</em>—are discovered. In parts (b)–(f), the layer of vertices closest to the bottom of the figure are those in the first-in, first-out queue. For example, in part (b), the queue contains the roots 〈<em>l</em><sub>4</sub>, <em>l</em><sub>5</sub>, <em>l</em><sub>7</sub>〉, and in part (e), the queue contains 〈<em>r</em><sub>3</sub>, <em>r</em><sub>4</sub>〉, at distance 3 from the roots. In part (g), the unmatched vertex <em>r</em><sub>5</sub> is discovered, so the breadth-first search terminates. The path 〈(<em>l</em><sub>4</sub>, <em>r</em><sub>2</sub>), (<em>r</em><sub>2</sub>, <em>l</em><sub>1</sub>), (<em>l</em><sub>1</sub>, <em>r</em><sub>3</sub>), (<em>r</em><sub>3</sub>, <em>l</em><sub>6</sub>), (<em>l</em><sub>6</sub>, <em>r</em><sub>5</sub>)〉, highlighted in orange in parts (a) and (g), is an <em>M</em>-augmenting path. Taking its symmetric difference with the matching <em>M</em> yields a new matching with one more edge than <em>M</em>.

<a id="b51"></a>

![Figure 25.6 · Breadth-first forest after updating the matching](../../assets/art4/i14110-en.svg)

<a id="b52"></a>

<strong>[Figure 25.6](clrs-25-3.md#b51) (a)</strong> The new matching <em>M</em> and the new directed equality subgraph <em>G</em><sub><em>M,h</em></sub> after updating the matching in [Figure 25.5](clrs-25-3.md#b49)(a) with the <em>M</em>-augmenting path in [Figure 25.5](clrs-25-3.md#b49)(g). <strong>(b)–(d)</strong> Successive versions of the breadth-first forest <em>F</em> in a new breadth-first search with roots <em>l</em><sub>5</sub> and <em>l</em><sub>7</sub>. After the vertices <em>l</em><sub>4</sub> and <em>l</em><sub>3</sub> in part (d) have been removed from the queue, the queue becomes empty before the search can discover an unmatched vertex in <em>R</em>.

> 校注　原书在图 25.6 的图注和第 942 页说明图 25.4(c) 的段落中，把有向相等子图 G 的下标 M,h 印作 M.h。这里按该子图的定义及图 25.6(a) 的标记，统一用逗号分隔匹配 M 与标号 h。

<a id="b53"></a>

To update the feasible vertex labeling, the Hungarian algorithm first computes the value

<a id="b54"></a>

$$
\delta=\min\{l.h+r.h-w(l,r):l\in F_L\ \text{and}\ r\in R-F_R\},\tag{25.4}
$$

<a id="b55"></a>

where <em>F</em><sub><em>L</em></sub> = <em>L</em> ∩ <em>V</em><sub><em>F</em></sub> and <em>F</em><sub><em>R</em></sub> = <em>R</em> ∩ <em>V</em><sub><em>F</em></sub> denote the vertices in the breadth-first forest <em>F</em> that belong to <em>L</em> and <em>R</em>, respectively. That is, <em>δ</em> is the smallest difference by which an edge incident on a vertex in <em>F</em><sub><em>L</em></sub> missed being in the current equality subgraph <em>G</em><sub><em>h</em></sub>. The Hungarian algorithm then creates a new feasible vertex labeling, say <em>h</em>′, by subtracting <em>δ</em> from <em>l</em>.<em>h</em> for all vertices <em>l</em> ∈ <em>F</em><sub><em>L</em></sub> and adding <em>δ</em> to <em>r</em>.<em>h</em> for all vertices <em>r</em> ∈ <em>F</em><sub><em>R</em></sub>:

<a id="b56"></a>

$$
v.h'=\begin{cases}v.h-\delta&\text{if }v\in F_L,\\v.h+\delta&\text{if }v\in F_R,\\v.h&\text{otherwise }(v\in V-V_F).\end{cases}\tag{25.5}
$$

<a id="b57"></a>

The following lemma shows that these changes achieve the three criteria above.

<a id="b58"></a>

> <strong><em>Lemma 25.15</em></strong>

<a id="b59"></a>

Let <em>h</em> be a feasible vertex labeling for the complete bipartite graph <em>G</em> with equality subgraph <em>G</em><sub><em>h</em></sub>, and let <em>M</em> be a matching for <em>G</em><sub><em>h</em></sub> and <em>F</em> be a breadth-first forest being constructed for the directed equality subgraph <em>G</em><sub><em>M,h</em></sub>. Then, the labeling <em>h</em>′ in equation (25.5) is a feasible vertex labeling for <em>G</em> with the following properties:

<a id="b60"></a>

1\. If (<em>u</em>, <em>v</em>) is an edge in the breadth-first forest <em>F</em> for <em>G</em><sub><em>M,h</em></sub>, then (<em>u</em>, <em>v</em>) ∈ <em>E</em><sub><em>M,h′</em></sub>.

<a id="b61"></a>

2\. If (<em>l</em>, <em>r</em>) belongs to the matching <em>M</em> for <em>G</em><sub><em>h</em></sub>, then (<em>r</em>, <em>l</em>) ∈ <em>E</em><sub><em>M,h′</em></sub>.

<a id="b62"></a>

3\. There exist vertices <em>l</em> ∈ <em>F</em><sub><em>L</em></sub> and <em>r</em> ∈ <em>R</em> − <em>F</em><sub><em>R</em></sub> such that (<em>l</em>, <em>r</em>) ∉ <em>E</em><sub><em>M,h</em></sub> but (<em>l</em>, <em>r</em>) ∈ <em>E</em><sub><em>M,h′</em></sub>.

<a id="b63"></a>

<strong><em>Proof</em></strong> We first show that <em>h</em>′ is a feasible vertex labeling for <em>G</em>. Because <em>h</em> is a feasible vertex labeling, we have <em>l</em>.<em>h</em> + <em>r</em>.<em>h</em> ≥ <em>w</em>(<em>l</em>, <em>r</em>) for all <em>l</em> ∈ <em>L</em> and <em>r</em> ∈ <em>R</em>. In order for <em>h</em>′ to not be a feasible vertex labeling, we would need <em>l</em>.<em>h</em>′ + <em>r</em>.<em>h</em>′ &lt; <em>l</em>.<em>h</em> + <em>r</em>.<em>h</em> for some <em>l</em> ∈ <em>L</em> and <em>r</em> ∈ <em>R</em>. The only way this could occur would be for some <em>l</em> ∈ <em>F</em><sub><em>L</em></sub> and <em>r</em> ∈ <em>R</em> − <em>F</em><sub><em>R</em></sub>. In this instance, the amount of the decrease equals <em>δ</em>, so that <em>l</em>.<em>h</em>′ + <em>r</em>.<em>h</em>′ = <em>l</em>.<em>h</em> − <em>δ</em> + <em>r</em>.<em>h</em>. By equation (25.4), we have that <em>l</em>.<em>h</em>−<em>δ</em>+<em>r</em>.<em>h</em> ≥ <em>w</em>(<em>l</em>, <em>r</em>) for any <em>l</em> ∈ <em>F</em><sub><em>L</em></sub> and <em>r</em> ∈ <em>R</em>−<em>F</em><sub><em>R</em></sub>, so that <em>l</em>.<em>h</em>′+<em>r</em>.<em>h</em>′ ≥ <em>w</em>(<em>l</em>, <em>r</em>). For all other edges, we have <em>l</em>.<em>h</em>′ + <em>r</em>.<em>h</em>′ ≥ <em>l</em>.<em>h</em>+<em>r</em>.<em>h</em> ≥ <em>w</em>(<em>l</em>, <em>r</em>). Thus, <em>h</em>′ is a feasible vertex labeling.

<a id="b64"></a>

Now we show that each of the three desired properties holds:

<a id="b65"></a>

1\. If <em>l</em> ∈ <em>F</em><sub><em>L</em></sub> and <em>r</em> ∈ <em>F</em><sub><em>R</em></sub>, then we have <em>l</em>.<em>h</em>′+<em>r</em>.<em>h</em>′ = <em>l</em>.<em>h</em>+<em>r</em>.<em>h</em> because <em>δ</em> is added to the label of <em>l</em> and subtracted from the label of <em>r</em>. Therefore, if an edge belongs to <em>F</em> for the directed graph <em>G</em><sub><em>M,h</em></sub>, it also belongs to <em>G</em><sub><em>M,h</em></sub>′.

> 校注　原页将两个标号的增减方向写反了。按式 (25.5)，ℓ 的标号减去 δ，r 的标号加上 δ，二者之和不变。

<a id="b66"></a>

2\. We claim that at the time the Hungarian algorithm computes the new feasible vertex labeling <em>h</em>′, for every edge (<em>l</em>, <em>r</em>) ∈ <em>M</em>, we have <em>l</em> ∈ <em>F</em><sub><em>L</em></sub> if and only if <em>r</em> ∈ <em>F</em><sub><em>R</em></sub>. To see why, consider a matched vertex <em>r</em> and let (<em>l</em>, <em>r</em>) ∈ <em>M</em>. First suppose that <em>r</em> ∈ <em>F</em><sub><em>R</em></sub>, so that the search discovered <em>r</em> and enqueued it. When <em>r</em> was removed from the queue, <em>l</em> was discovered, so <em>l</em> ∈ <em>F</em><sub><em>L</em></sub>. Now suppose that <em>r</em> ∉ <em>F</em><sub><em>R</em></sub>, so <em>r</em> is undiscovered. We will show that <em>l</em> ∉ <em>F</em><sub><em>L</em></sub>. The only edge in <em>G</em><sub><em>M,h</em></sub> that enters <em>l</em> is (<em>r</em>, <em>l</em>), and since <em>r</em> is undiscovered, the search has not taken this edge; if <em>l</em> ∈ <em>F</em><sub><em>L</em></sub>, it is not because of the edge (<em>r</em>, <em>l</em>). The only other way that a vertex in <em>L</em> can be in <em>F</em><sub><em>L</em></sub> is if it is a root of the search, but only unmatched vertices in <em>L</em> are roots and <em>l</em> is matched. Thus, <em>l</em> ∉ <em>F</em><sub><em>L</em></sub>, and the claim is proved.

<a id="b67"></a>

We already saw that <em>l</em> ∈ <em>F</em><sub><em>L</em></sub> and <em>r</em> ∈ <em>F</em><sub><em>R</em></sub> implies <em>l</em>.<em>h</em>′ + <em>r</em>.<em>h</em>′ = <em>l</em>.<em>h</em> + <em>r</em>.<em>h</em>. For the opposite case, when <em>l</em> ∈ <em>L</em> − <em>F</em><sub><em>L</em></sub> and <em>R</em> ∈ <em>R</em> − <em>F</em><sub><em>R</em></sub>, we have that <em>l</em>.<em>h</em>′ = <em>l</em>.<em>h</em> and <em>r</em>.<em>h</em>′ = <em>r</em>.<em>h</em>, so that again <em>l</em>.<em>h</em>′ + <em>r</em>.<em>h</em>′ = <em>l</em>.<em>h</em> + <em>r</em>.<em>h</em>. Thus, if edge (<em>l</em>, <em>r</em>) is in the matching <em>M</em> for the equality graph <em>G</em><sub><em>h</em></sub>, then (<em>r</em>, <em>l</em>) ∈ <em>E</em><sub><em>M,h</em>′</sub>.

<a id="b68"></a>

3\. Let (<em>l</em>, <em>r</em>) be an edge not in <em>E</em><sub><em>h</em></sub> such that <em>l</em> ∈ <em>F</em><sub><em>L</em></sub>, <em>r</em> ∈ <em>R</em> − <em>F</em><sub><em>R</em></sub>, and <em>δ</em> = <em>l</em>.<em>h</em> + <em>r</em>.<em>h</em> − <em>w</em>(<em>l</em>, <em>r</em>). By the definition of <em>δ</em>, there is at least one such edge. Then, we have

<a id="b69"></a>

$$
\begin{aligned}l.h' + r.h'&=l.h - δ + r.h\\&=l.h - (l.h + r.h - w(l,\allowbreak  r)) + r.h\\&=w(l,\allowbreak  r),\allowbreak\end{aligned}
$$

<a id="b70"></a>

and thus (<em>l</em>, <em>r</em>) ∈ <em>E</em><sub><em>h</em>′</sub>. Since (<em>l</em>, <em>r</em>) is not in <em>E</em><sub><em>h</em></sub>, it is not in the matching <em>M</em>, so that in <em>E</em><sub><em>M,h</em>′</sub> it must be directed from <em>L</em> to <em>R</em>. Thus, (<em>l</em>, <em>r</em>) ∈ <em>E</em><sub><em>M,h</em>′</sub>. ▪

<a id="b71"></a>

It is possible for an edge to belong to <em>E</em><sub><em>M,h</em></sub> but not to <em>E</em><sub><em>M,h</em>′</sub>. By [Lemma 25.15](clrs-25-3.md#b58), any such edge belongs neither to the matching <em>M</em> nor to the breadth-first forest <em>F</em> at the time that the new feasible vertex labeling <em>h</em>′ is computed. (See [Exercise 25.3-3](clrs-25-3.md#b97).)

<a id="b72"></a>

Going back to [Figure 25.6](clrs-25-3.md#b51)(d), the queue became empty before an <em>M</em>-augmenting path was found. [Figure 25.7](clrs-25-3.md#b75) shows the next steps taken by the algorithm. The value of <em>δ</em> = 1 is achieved by the edge (<em>l</em><sub>5</sub>, <em>r</em><sub>3</sub>) because in [Figure 25.4](clrs-25-3.md#b33)(a), <em>l</em><sub>5</sub>.<em>h</em> + <em>r</em><sub>3</sub>.<em>h</em> − <em>w</em>(<em>l</em><sub>5</sub>, <em>r</em><sub>3</sub>) = 6 + 0 − 5 = 1. In [Figure 25.7](clrs-25-3.md#b75)(a), the values of <em>l</em><sub>3</sub>.<em>h</em>, <em>l</em><sub>4</sub>.<em>h</em>, <em>l</em><sub>5</sub>.<em>h</em>, and <em>l</em><sub>7</sub>.<em>h</em> have decreased by 1 and the values of <em>r</em><sub>2</sub>.<em>h</em> and <em>r</em><sub>7</sub>.<em>h</em> have increased by 1 because these vertices are in <em>F</em>. As a result, the edges (<em>l</em><sub>1</sub>, <em>r</em><sub>2</sub>) and (<em>l</em><sub>6</sub>, <em>r</em><sub>7</sub>) leave <em>G</em><sub><em>M,h</em></sub> and the edge (<em>l</em><sub>5</sub>, <em>r</em><sub>3</sub>) enters. [Figure 25.7](clrs-25-3.md#b75)(b) shows the new directed equality subgraph <em>G</em><sub><em>M,h</em></sub>. With edge (<em>l</em><sub>5</sub>, <em>r</em><sub>3</sub>) now in <em>G</em><sub><em>M,h</em></sub>, [Figure 25.7](clrs-25-3.md#b75)(c) shows that this edge is added to the breadth-first forest <em>F</em>, and <em>r</em><sub>3</sub> is added to the queue. Parts (c)–(f) show the breadth-first forest continuing to be built until in part (f), the queue once again becomes empty after vertex <em>l</em><sub>2</sub>, which has no edges leaving, is removed. Again, the algorithm must update the feasible vertex labeling and the directed equality subgraph. Now the value of <em>δ</em> = 1 is achieved by three edges: (<em>l</em><sub>1</sub>, <em>r</em><sub>6</sub>), (<em>l</em><sub>5</sub>, <em>r</em><sub>6</sub>), and (<em>l</em><sub>7</sub>, <em>r</em><sub>6</sub>).

<a id="b73"></a>

As [Figure 25.8](clrs-25-3.md#b79) shows in parts (a) and (b), these edges enter <em>G</em><sub><em>M,h</em></sub>, and edge (<em>l</em><sub>6</sub>, <em>r</em><sub>3</sub>) leaves. Part (c) shows that edge (<em>l</em><sub>1</sub>, <em>r</em><sub>6</sub>) is added to the breadth-first forest. (Either of edges (<em>l</em><sub>5</sub>, <em>r</em><sub>6</sub>) or (<em>l</em><sub>7</sub>, <em>r</em><sub>6</sub>) could have been added instead.) Because <em>r</em><sub>6</sub> is unmatched, the search has found the <em>M</em>-augmenting path 〈(<em>l</em><sub>5</sub>, <em>r</em><sub>3</sub>), (<em>r</em><sub>3</sub>, <em>l</em><sub>1</sub>), (<em>l</em><sub>1</sub>, <em>r</em><sub>6</sub>)〉, highlighted in orange.

<a id="b74"></a>

[Figure 25.9](clrs-25-3.md#b83)(a) shows <em>G</em><sub><em>M,h</em></sub> after the matching <em>M</em> has been updated by taking its symmetric difference with the <em>M</em>-augmenting path. The Hungarian algorithm starts its last breadth-first search, with vertex <em>l</em><sub>7</sub> as the only root. The search proceeds as shown in parts (b)–(h) of the figure, until the queue becomes empty after removing <em>l</em><sub>4</sub>. This time, we find that <em>δ</em> = 2, achieved by the five edges (<em>l</em><sub>2</sub>, <em>r</em><sub>5</sub>), (<em>l</em><sub>3</sub>, <em>r</em><sub>1</sub>), (<em>l</em><sub>4</sub>, <em>r</em><sub>5</sub>), (<em>l</em><sub>5</sub>, <em>r</em><sub>1</sub>), and (<em>l</em><sub>5</sub>, <em>r</em><sub>5</sub>), each of which enters <em>G</em><sub><em>M,h</em></sub>. [Figure 25.10](clrs-25-3.md#b87)(a) shows the results of decreasing the feasible vertex label of each vertex in <em>F</em><sub><em>L</em></sub> by 2 and increasing the feasible vertex label of each vertex in <em>F</em><sub>R</sub> by 2, and [Figure 25.10](clrs-25-3.md#b87)(b) shows the resulting directed equality subgraph <em>G</em><sub><em>M,h</em></sub>. Part (c) shows that edge (<em>l</em><sub>3</sub>, <em>r</em><sub>1</sub>) is added to the breadth-first forest. Since <em>r</em><sub>1</sub> is an unmatched vertex, the search terminates, having found the <em>M</em>-augmenting path 〈(<em>l</em><sub>7</sub>, <em>r</em><sub>7</sub>), (<em>r</em><sub>7</sub>, <em>l</em><sub>3</sub>), (<em>l</em><sub>3</sub>, <em>r</em><sub>1</sub>)〉, highlighted in orange. If <em>r</em><sub>1</sub> had been matched, vertex <em>r</em><sub>5</sub> would also have been added to the breadth-first forest, with any of <em>l</em><sub>2</sub>, <em>l</em><sub>4</sub>, or <em>l</em><sub>5</sub> as its parent.

<a id="b75"></a>

<table><caption>(a)</caption><thead><tr><th></th><th></th><th><span>r<sub>1</sub></span></th><th><span>r<sub>2</sub></span></th><th><span>r<sub>3</sub></span></th><th><span>r<sub>4</sub></span></th><th><span>r<sub>5</sub></span></th><th><span>r<sub>6</sub></span></th><th><span>r<sub>7</sub></span></th></tr></thead><tbody><tr><td></td><td><span>h</span></td><td>0</td><td style="background-color: rgb(255, 241, 163);">1</td><td>0</td><td>0</td><td>0</td><td>0</td><td style="background-color: rgb(255, 241, 163);">1</td></tr><tr><td><span>l<sub>1</sub></span></td><td>10</td><td>4</td><td style="background-color: rgb(255, 241, 163);">10</td><td style="color: rgb(176, 22, 29);">10</td><td style="color: rgb(176, 22, 29);">10</td><td>2</td><td>9</td><td>3</td></tr><tr><td><span>l<sub>2</sub></span></td><td>12</td><td>6</td><td>8</td><td>5</td><td style="color: rgb(176, 22, 29);">12</td><td>9</td><td>7</td><td>2</td></tr><tr><td><span>l<sub>3</sub></span></td><td style="background-color: rgb(255, 241, 163);">14</td><td>11</td><td>9</td><td>6</td><td>7</td><td>9</td><td>5</td><td style="color: rgb(176, 22, 29);">15</td></tr><tr><td><span>l<sub>4</sub></span></td><td style="background-color: rgb(255, 241, 163);">8</td><td>3</td><td style="color: rgb(176, 22, 29);">9</td><td>6</td><td>7</td><td>5</td><td>6</td><td>3</td></tr><tr><td><span>l<sub>5</sub></span></td><td style="background-color: rgb(255, 241, 163);">5</td><td>2</td><td style="color: rgb(176, 22, 29);">6</td><td style="background-color: rgb(255, 241, 163); color: rgb(176, 22, 29);">5</td><td>3</td><td>2</td><td>4</td><td>2</td></tr><tr><td><span>l<sub>6</sub></span></td><td>11</td><td>10</td><td>8</td><td style="color: rgb(176, 22, 29);">11</td><td>4</td><td style="color: rgb(176, 22, 29);">11</td><td>2</td><td style="background-color: rgb(255, 241, 163);">11</td></tr><tr><td><span>l<sub>7</sub></span></td><td style="background-color: rgb(255, 241, 163);">7</td><td>3</td><td>4</td><td>5</td><td>4</td><td>3</td><td>6</td><td style="color: rgb(176, 22, 29);">8</td></tr></tbody></table>

![Figure 25.7 · Continuing the search after relabeling](../../assets/art4/matching-25-7-en.svg)

<a id="b76"></a>

<strong>[Figure 25.7](clrs-25-3.md#b75)</strong> Updating the feasible vertex labeling and the directed equality subgraph <em>G</em><sub><em>M,h</em></sub> when the queue becomes empty before finding an <em>M</em>-augmenting path. <strong>(a)</strong> With <em>δ</em> = 1, the values of <em>l</em><sub>3</sub>.<em>h</em>, <em>l</em><sub>4</sub>.<em>h</em>, <em>l</em><sub>5</sub>.<em>h</em>, and <em>l</em><sub>7</sub>.<em>h</em> decreased by 1 and <em>r</em><sub>2</sub>.<em>h</em> and <em>r</em><sub>7</sub>.<em>h</em> increased by 1. Edges (<em>l</em><sub>1</sub>, <em>r</em><sub>2</sub>) and (<em>l</em><sub>6</sub>, <em>r</em><sub>7</sub>) leave <em>G</em><sub><em>M,h</em></sub>, and edge (<em>l</em><sub>5</sub>, <em>r</em><sub>3</sub>) enters. These changes are highlighted in yellow. <strong>(b)</strong> The resulting directed equality subgraph <em>G</em><sub><em>M,h</em></sub>. <strong>(c)–(f)</strong> With edge (<em>l</em><sub>5</sub>, <em>r</em><sub>3</sub>) added to the breadth-first forest and <em>r</em><sub>3</sub> added to the queue, the breadth-first search continues until the queue once again becomes empty in part (f).

<a id="b77"></a>

After updating the matching <em>M</em>, the algorithm arrives at the perfect matching shown for the equality subgraph <em>G</em><sub><em>h</em></sub> in [Figure 25.11](clrs-25-3.md#b90). By [Theorem 25.14](clrs-25-3.md#b12), the edges in <em>M</em> form an optimal solution to the original assignment problem given in the matrix. Here, the weights of edges (<em>l</em><sub>1</sub>, <em>r</em><sub>6</sub>), (<em>l</em><sub>2</sub>, <em>r</em><sub>4</sub>), (<em>l</em><sub>3</sub>, <em>r</em><sub>1</sub>), (<em>l</em><sub>4</sub>, <em>r</em><sub>2</sub>), (<em>l</em><sub>5</sub>, <em>r</em><sub>3</sub>), (<em>l</em><sub>6</sub>, <em>r</em><sub>5</sub>), and (<em>l</em><sub>7</sub>, <em>r</em><sub>7</sub>) sum to 65, which is the maximum weight of any matching.

<a id="b78"></a>

The weight of the maximum-weight matching equals the sum of all the feasible vertex labels. These problems—maximizing the weight of a matching and minimizing the sum of the feasible vertex labels—are “duals” of each other, in a similar vein to how the value of a maximum flow equals the capacity of a minimum cut. [Section 29.3](clrs-29-3.md) explores duality in more depth.

<a id="b79"></a>

<table><caption>(a)</caption><thead><tr><th></th><th></th><th><span>r<sub>1</sub></span></th><th><span>r<sub>2</sub></span></th><th><span>r<sub>3</sub></span></th><th><span>r<sub>4</sub></span></th><th><span>r<sub>5</sub></span></th><th><span>r<sub>6</sub></span></th><th><span>r<sub>7</sub></span></th></tr></thead><tbody><tr><td></td><td><span>h</span></td><td>0</td><td style="background-color: rgb(255, 241, 163);">2</td><td style="background-color: rgb(255, 241, 163);">1</td><td style="background-color: rgb(255, 241, 163);">1</td><td>0</td><td>0</td><td style="background-color: rgb(255, 241, 163);">2</td></tr><tr><td><span>l<sub>1</sub></span></td><td style="background-color: rgb(255, 241, 163);">9</td><td>4</td><td>10</td><td style="color: rgb(176, 22, 29);">10</td><td style="color: rgb(176, 22, 29);">10</td><td>2</td><td style="background-color: rgb(255, 241, 163); color: rgb(176, 22, 29);">9</td><td>3</td></tr><tr><td><span>l<sub>2</sub></span></td><td style="background-color: rgb(255, 241, 163);">11</td><td>6</td><td>8</td><td>5</td><td style="color: rgb(176, 22, 29);">12</td><td>9</td><td>7</td><td>2</td></tr><tr><td><span>l<sub>3</sub></span></td><td style="background-color: rgb(255, 241, 163);">13</td><td>11</td><td>9</td><td>6</td><td>7</td><td>9</td><td>5</td><td style="color: rgb(176, 22, 29);">15</td></tr><tr><td><span>l<sub>4</sub></span></td><td style="background-color: rgb(255, 241, 163);">7</td><td>3</td><td style="color: rgb(176, 22, 29);">9</td><td>6</td><td>7</td><td>5</td><td>6</td><td>3</td></tr><tr><td><span>l<sub>5</sub></span></td><td style="background-color: rgb(255, 241, 163);">4</td><td>2</td><td style="color: rgb(176, 22, 29);">6</td><td style="color: rgb(176, 22, 29);">5</td><td>3</td><td>2</td><td style="background-color: rgb(255, 241, 163); color: rgb(176, 22, 29);">4</td><td>2</td></tr><tr><td><span>l<sub>6</sub></span></td><td>11</td><td>10</td><td>8</td><td style="background-color: rgb(255, 241, 163);">11</td><td>4</td><td style="color: rgb(176, 22, 29);">11</td><td>2</td><td>11</td></tr><tr><td><span>l<sub>7</sub></span></td><td style="background-color: rgb(255, 241, 163);">6</td><td>3</td><td>4</td><td>5</td><td>4</td><td>3</td><td style="background-color: rgb(255, 241, 163); color: rgb(176, 22, 29);">6</td><td style="color: rgb(176, 22, 29);">8</td></tr></tbody></table>

![Figure 25.8 · Augmenting path to the unmatched vertex r₆](../../assets/art4/matching-25-8-en.svg)

<a id="b80"></a>

<strong>[Figure 25.8](clrs-25-3.md#b79)</strong> Another update to the feasible vertex labeling and directed equality subgraph <em>G</em><sub><em>M,h</em></sub> because the queue became empty before finding an <em>M</em>-augmenting path. <strong>(a)</strong> With <em>δ</em> = 1, the values of <em>l</em><sub>1</sub>.<em>h</em>, <em>l</em><sub>2</sub>.<em>h</em>, <em>l</em><sub>3</sub>.<em>h</em>, <em>l</em><sub>4</sub>.<em>h</em>, <em>l</em><sub>5</sub>.<em>h</em>, and <em>l</em><sub>7</sub>.<em>h</em> decrease by 1, and <em>r</em><sub>2</sub>.<em>h</em>, <em>r</em><sub>3</sub>.<em>h</em>, <em>r</em><sub>4</sub>.<em>h</em>, and <em>r</em><sub>7</sub>.<em>h</em> increase by 1. Edge (<em>l</em><sub>6</sub>, <em>r</em><sub>3</sub>) leaves <em>G</em><sub><em>M,h</em></sub>, and edges (<em>l</em><sub>1</sub>, <em>r</em><sub>6</sub>), (<em>l</em><sub>5</sub>, <em>r</em><sub>6</sub>) and (<em>l</em><sub>7</sub>, <em>r</em><sub>6</sub>) enter. <strong>(b)</strong> The resulting directed equality subgraph <em>G</em><sub><em>M,h</em></sub>. <strong>(c)</strong> With edge (<em>l</em><sub>1</sub>, <em>r</em><sub>6</sub>) added to the breadth-first forest and <em>r</em><sub>6</sub> unmatched, the search terminates, having found the <em>M</em>-augmenting path 〈(<em>l</em><sub>5</sub>, <em>r</em><sub>3</sub>), (<em>r</em><sub>3</sub>, <em>l</em><sub>1</sub>), (<em>l</em><sub>1</sub>, <em>r</em><sub>6</sub>)〉, highlighted in orange in parts (b) and (c).

<a id="b81"></a>

### The Hungarian algorithm

<a id="b82"></a>

The procedure [HUNGARIAN](clrs-25-3.md#b92) and its subroutine [FIND-AUGMENTING-PATH](clrs-25-3.md#b93) follow the steps we have just seen. The third property in [Lemma 25.15](clrs-25-3.md#b58) ensures that in line 23 of FIND-AUGMENTING-PATH the queue <em>Q</em> is nonempty. The pseudocode uses the attribute <em>π</em> to indicate predecessor vertices in the breadth-first forest. Instead of coloring vertices, as in the [BFS](clrs-20-2.md#b15) procedure, the search puts the discovered vertices into the sets <em>F</em><sub><em>L</em></sub> and <em>F</em><sub><em>R</em></sub>. Because the Hungarian algorithm does not need breadth-first distances, the pseudocode omits the <em>d</em> attribute computed by the BFS procedure.

<a id="b83"></a>

![Figure 25.9 (a) The new matching M and the new directed equality subgraph GM,h after](../../assets/credB2/fig-25-9.svg)

<a id="b84"></a>

<strong>[Figure 25.9](clrs-25-3.md#b83) (a)</strong> The new matching <em>M</em> and the new directed equality subgraph <em>G</em><sub><em>M,h</em></sub> after updating the matching in [Figure 25.8](clrs-25-3.md#b79) with the <em>M</em>-augmenting path in [Figure 25.8](clrs-25-3.md#b79) parts (b) and (c). <strong>(b)–(h)</strong> Successive versions of the breadth-first forest <em>F</em> in a new breadth-first search with root <em>l</em><sub>7</sub>. After the vertex <em>l</em><sub>4</sub> in part (h) has been removed from the queue, the queue becomes empty before the search discovers an unmatched vertex in <em>R</em>.

<a id="b85"></a>

Now, let’s see why the Hungarian algorithm runs in <em>O</em>(<em>n</em><sup>4</sup>) time, where |<em>V</em>| = <em>n</em>/2 and |<em>E</em>| = <em>n</em><sup>2</sup> in the original graph <em>G</em>. (Below we outline how to reduce the running time to <em>O</em>(<em>n</em><sup>3</sup>).) You can go through the pseudocode of HUNGARIAN to verify that lines 1–6 and 11 take <em>O</em>(<em>n</em><sup>2</sup>) time. The <strong>while</strong> loop of lines 7–10 iterates at most <em>n</em> times, since each iteration increases the size of the matching <em>M</em> by 1. Each test in line 7 can take constant time by just checking whether |<em>M</em>| &lt; <em>n</em>, each update of <em>M</em> in line 9 takes <em>O</em>(<em>n</em>) time, and the updates in line 10 take <em>O</em>(<em>n</em><sup>2</sup>) time.

<a id="b86"></a>

To achieve the <em>O</em>(<em>n</em><sup>4</sup>) time bound, it remains to show that each call of FIND-AUGMENTING-PATH runs in <em>O</em>(<em>n</em><sup>3</sup>) time. Let’s call each execution of lines 10–22 a <strong><em>growth step</em></strong>. Ignoring the growth steps, you can verify that FIND-AUGMENTING-PATH is a breadth-first search. With the sets <em>F</em><sub><em>L</em></sub> and <em>F</em><sub><em>R</em></sub> represented appropriately, the breadth-first search takes <em>O</em>(<em>V</em> + <em>E</em>) = <em>O</em>(<em>n</em><sup>2</sup>) time. Within a call of FIND-AUGMENTING-PATH, at most <em>n</em> growth steps can occur, since each growth step is guaranteed to discover at least one vertex in <em>R</em>. Since there are at most <em>n</em><sup>2</sup> edges in <em>G</em><sub><em>M,h</em></sub>, the <strong>for</strong> loop of lines 16–22 iterates at most <em>n</em><sup>2</sup> times per call of FIND-AUGMENTING-PATH. The bottleneck is lines 10 and 15, which take <em>O</em>(<em>n</em><sup>2</sup>) time, so that FIND-AUGMENTING-PATH takes <em>O</em>(<em>n</em><sup>3</sup>) time.

<a id="b87"></a>

<table><caption>(a)</caption><thead><tr><th></th><th></th><th><span>r<sub>1</sub></span></th><th><span>r<sub>2</sub></span></th><th><span>r<sub>3</sub></span></th><th><span>r<sub>4</sub></span></th><th><span>r<sub>5</sub></span></th><th><span>r<sub>6</sub></span></th><th><span>r<sub>7</sub></span></th></tr></thead><tbody><tr><td></td><td><span>h</span></td><td>0</td><td style="background-color: rgb(255, 241, 163);">4</td><td style="background-color: rgb(255, 241, 163);">3</td><td style="background-color: rgb(255, 241, 163);">3</td><td>0</td><td style="background-color: rgb(255, 241, 163);">2</td><td style="background-color: rgb(255, 241, 163);">4</td></tr><tr><td><span>l<sub>1</sub></span></td><td style="background-color: rgb(255, 241, 163);">7</td><td>4</td><td>10</td><td style="color: rgb(176, 22, 29);">10</td><td style="color: rgb(176, 22, 29);">10</td><td>2</td><td style="color: rgb(176, 22, 29);">9</td><td>3</td></tr><tr><td><span>l<sub>2</sub></span></td><td style="background-color: rgb(255, 241, 163);">9</td><td>6</td><td>8</td><td>5</td><td style="color: rgb(176, 22, 29);">12</td><td style="background-color: rgb(255, 241, 163); color: rgb(176, 22, 29);">9</td><td>7</td><td>2</td></tr><tr><td><span>l<sub>3</sub></span></td><td style="background-color: rgb(255, 241, 163);">11</td><td style="background-color: rgb(255, 241, 163); color: rgb(176, 22, 29);">11</td><td>9</td><td>6</td><td>7</td><td>9</td><td>5</td><td style="color: rgb(176, 22, 29);">15</td></tr><tr><td><span>l<sub>4</sub></span></td><td style="background-color: rgb(255, 241, 163);">5</td><td>3</td><td style="color: rgb(176, 22, 29);">9</td><td>6</td><td>7</td><td style="background-color: rgb(255, 241, 163); color: rgb(176, 22, 29);">5</td><td>6</td><td>3</td></tr><tr><td><span>l<sub>5</sub></span></td><td style="background-color: rgb(255, 241, 163);">2</td><td style="background-color: rgb(255, 241, 163); color: rgb(176, 22, 29);">2</td><td style="color: rgb(176, 22, 29);">6</td><td style="color: rgb(176, 22, 29);">5</td><td>3</td><td style="background-color: rgb(255, 241, 163); color: rgb(176, 22, 29);">2</td><td style="color: rgb(176, 22, 29);">4</td><td>2</td></tr><tr><td><span>l<sub>6</sub></span></td><td>11</td><td>10</td><td>8</td><td>11</td><td>4</td><td style="color: rgb(176, 22, 29);">11</td><td>2</td><td>11</td></tr><tr><td><span>l<sub>7</sub></span></td><td style="background-color: rgb(255, 241, 163);">4</td><td>3</td><td>4</td><td>5</td><td>4</td><td>3</td><td style="color: rgb(176, 22, 29);">6</td><td style="color: rgb(176, 22, 29);">8</td></tr></tbody></table>

![Figure 25.10 · Augmenting path to the unmatched vertex r₁](../../assets/art4/matching-25-10-en.svg)

<a id="b88"></a>

<strong>[Figure 25.10](clrs-25-3.md#b87)</strong> Updating the feasible vertex labeling and directed equality subgraph <em>G</em><sub><em>M,h</em></sub>. <strong>(a)</strong> Here, <em>δ</em> = 2, so the values of <em>l</em><sub>1</sub>.<em>h</em>, <em>l</em><sub>2</sub>.<em>h</em>, <em>l</em><sub>3</sub>.<em>h</em>, <em>l</em><sub>4</sub>.<em>h</em>, <em>l</em><sub>5</sub>.<em>h</em>, and <em>l</em><sub>7</sub>.<em>h</em> decreased by 2, and the values of <em>r</em><sub>2</sub>.<em>h</em>, <em>r</em><sub>3</sub>.<em>h</em>, <em>r</em><sub>4</sub>.<em>h</em>, <em>r</em><sub>6</sub>.<em>h</em>, and <em>r</em><sub>7</sub>.<em>h</em> increased by 2. Edges (<em>l</em><sub>2</sub>, <em>r</em><sub>5</sub>), (<em>l</em><sub>3</sub>, <em>r</em><sub>1</sub>), (<em>l</em><sub>4</sub>, <em>r</em><sub>5</sub>), (<em>l</em><sub>5</sub>, <em>r</em><sub>1</sub>), and (<em>l</em><sub>5</sub>, <em>r</em><sub>5</sub>) enter <em>G</em><sub><em>M,h</em></sub>. <strong>(b)</strong> The resulting directed graph <em>G</em><sub><em>M,h</em></sub>. <strong>(c)</strong> With edge (<em>l</em><sub>3</sub>, <em>r</em><sub>1</sub>) added to the breadth-first forest and <em>r</em><sub>1</sub> unmatched, the search terminates, having found the <em>M</em>-augmenting path 〈(<em>l</em><sub>7</sub>, <em>r</em><sub>7</sub>), (<em>r</em><sub>7</sub>, <em>l</em><sub>3</sub>), (<em>l</em><sub>3</sub>, <em>r</em><sub>1</sub>)〉, highlighted in orange in parts (b) and (c).

<a id="b89"></a>

[Exercise 25.3-5](clrs-25-3.md#b99) asks you to show that reconstructing the directed equality subgraph <em>G</em><sub><em>M,h</em></sub> in line 15 is actually unnecessary, so that its cost can be eliminated. Reducing the cost of computing <em>δ</em> in line 10 to <em>O</em>(<em>n</em>) takes a little more effort and is the subject of [Problem 25-2](clrs-25-problems.md#b4). With these changes, each call of FIND-AUGMENTING-PATH takes <em>O</em>(<em>n</em><sup>2</sup>) time, so that the Hungarian algorithm runs in <em>O</em>(<em>n</em><sup>3</sup>) time.

<a id="b90"></a>

<table><thead><tr><th></th><th></th><th><span>r<sub>1</sub></span></th><th><span>r<sub>2</sub></span></th><th><span>r<sub>3</sub></span></th><th><span>r<sub>4</sub></span></th><th><span>r<sub>5</sub></span></th><th><span>r<sub>6</sub></span></th><th><span>r<sub>7</sub></span></th></tr></thead><tbody><tr><td></td><td><span>h</span></td><td>0</td><td>4</td><td>3</td><td>3</td><td>0</td><td>2</td><td>4</td></tr><tr><td><span>l<sub>1</sub></span></td><td>7</td><td>4</td><td>10</td><td style="color: rgb(176, 22, 29);">10</td><td style="color: rgb(176, 22, 29);">10</td><td>2</td><td style="color: rgb(0, 93, 170); font-weight: bold;">9</td><td>3</td></tr><tr><td><span>l<sub>2</sub></span></td><td>9</td><td>6</td><td>8</td><td>5</td><td style="color: rgb(0, 93, 170); font-weight: bold;">12</td><td style="color: rgb(176, 22, 29);">9</td><td>7</td><td>2</td></tr><tr><td><span>l<sub>3</sub></span></td><td>11</td><td style="color: rgb(0, 93, 170); font-weight: bold;">11</td><td>9</td><td>6</td><td>7</td><td>9</td><td>5</td><td style="color: rgb(176, 22, 29);">15</td></tr><tr><td><span>l<sub>4</sub></span></td><td>5</td><td>3</td><td style="color: rgb(0, 93, 170); font-weight: bold;">9</td><td>6</td><td>7</td><td style="color: rgb(176, 22, 29);">5</td><td>6</td><td>3</td></tr><tr><td><span>l<sub>5</sub></span></td><td>2</td><td style="color: rgb(176, 22, 29);">2</td><td style="color: rgb(176, 22, 29);">6</td><td style="color: rgb(0, 93, 170); font-weight: bold;">5</td><td>3</td><td style="color: rgb(176, 22, 29);">2</td><td style="color: rgb(176, 22, 29);">4</td><td>2</td></tr><tr><td><span>l<sub>6</sub></span></td><td>11</td><td>10</td><td>8</td><td>11</td><td>4</td><td style="color: rgb(0, 93, 170); font-weight: bold;">11</td><td>2</td><td>11</td></tr><tr><td><span>l<sub>7</sub></span></td><td>4</td><td>3</td><td>4</td><td>5</td><td>4</td><td>3</td><td style="color: rgb(176, 22, 29);">6</td><td style="color: rgb(0, 93, 170); font-weight: bold;">8</td></tr></tbody></table>

![Figure 25.11 · Final equality subgraph and maximum-weight matching](../../assets/art4/matching-25-11-en.svg)

<a id="b91"></a>

<strong>[Figure 25.11](clrs-25-3.md#b90)</strong> The final matching, shown for the equality subgraph <em>G</em><sub><em>h</em></sub> with blue edges and blue entries in the matrix. The weights of the edges in the matching sum to 65, which is the maximum for any matching in the original complete bipartite graph <em>G</em>, as well as the sum of all the final feasible vertex labels.

<a id="b92"></a>

```
HUNGARIAN (G)
 1  for each vertex l ∈ L
 2      l.h = max {w(l, r) : r ∈ R}   // from equation (25.1)
 3  for each vertex r ∈ R
 4      r.h = 0   // from equation (25.2)
 5  let M be any matching in G_{h} (such as the matching returned by GREEDY-BIPARTITE-MATCHING)
 6  from G, M, and h, form the equality subgraph G_{h} and the directed equality subgraph G_{M,h}
 7  while M is not a perfect matching in G_{h}
 8      P = FIND-AUGMENTING-PATH (G_{M,h})
 9      M = M ⊕ P
10      update the equality subgraph G_{h} and the directed equality subgraph G_{M,h}
11  return M
```

<a id="b93"></a>

```
FIND-AUGMENTING-PATH (G_{M,h})
 1  Q = Ø
 2  F_{L} = Ø
 3  F_{R} = Ø
 4  for each unmatched vertex l ∈ L
 5      l.π = NIL
 6      ENQUEUE (Q, l)
 7      F_{L} = F_{L} ∪ {l}   // forest  F starts with unmatched vertices in L
 8  repeat
 9      if Q is empty   // ran out of vertices to search from?
10          δ = min {l.h + r.h − w(l, r) : l ∈ F_{L} and r ∈ R − F_{R}}
11          for each vertex l ∈ F_{L}
12              l.h = l.h − δ   // relabel according to equation (25.5)
13          for each vertex r ∈ F_{R}
14              r.h = r.h + δ   // relabel according to equation (25.5)
15          from G, M, and h, form a new directed equality graph G_{M,h}
16          for each new edge (l, r) in G_{M,h}   // continue search with new edges
17              if r ∉ F_{R}
18                  r.π = l   // discover r, add it to F
19                  if r is unmatched
20                      an M-augmenting path has been found (exit the repeat loop)
21                  else ENQUEUE (Q, r)   // can search from r later
22                      F_{R} = F_{R} ∪ {r}
23      u = DEQUEUE (Q)   // search from u
24      for each neighbor v of u in G_{M,h}
25          if v ∈ L
26              v.π = u
27              F_{L} = F_{L} ∪ {v}   // discover v, add it to F
28              ENQUEUE (Q, v)   // can search from v later
29          elseif v ∉ F_{R}   // v ∈ R, do same as lines 18–22
30              v.π = u
31              if v is unmatched
32                      an M-augmenting path has been found (exit the repeat loop)
33              else ENQUEUE (Q, v)
34                  F_{R} = F_{R} ∪ {v}
35  until an M-augmenting path has been found
36  using the predecessor attributes π, construct an M-augmenting path P by tracing back from the unmatched vertex in R
37  return P
```

<a id="b94"></a>

### Exercises

<a id="b95"></a>

<strong>25.3-1</strong> The FIND-AUGMENTING-PATH procedure checks in two places (lines 19 and 31) whether a vertex it discovers in <em>R</em> is unmatched. Show how to rewrite the pseudocode so that it checks for an unmatched vertex in <em>R</em> in only one place. What is the downside of doing so?

[Solution](clrs-sup-3-s-25-3-1.md#b0) · [Manual](clrs-sup-2-s-25-3-1.md#b0)

<a id="b96"></a>

<strong>25.3-2</strong> Show that for any bipartite graph, the [GREEDY-BIPARTITE-MATCHING](clrs-25-3.md#b32) procedure returns a matching at least half the size of a maximum matching.

[Solution](clrs-sup-3-s-25-3-2.md#b0) · [Manual](clrs-sup-2-s-25-3-2.md#b0)

<a id="b97"></a>

<strong>25.3-3</strong> Show that if an edge (<em>l</em>, <em>r</em>) belongs to the directed equality subgraph <em>G</em><sub><em>M,h</em></sub> but is not a member of <em>G</em><sub><em>M,h</em>′</sub>, where <em>h</em>′ is given by equation (25.5), then <em>l</em> ∈ <em>L</em> − <em>F</em><sub><em>L</em></sub> and <em>r</em> ∈ <em>F</em><sub><em>R</em></sub> at the time that <em>h</em>′ is computed.

[Solution](clrs-sup-3-s-25-3-3.md#b0) · [Manual](clrs-sup-2-s-25-3-3.md#b0)

<a id="b98"></a>

<strong>25.3-4</strong> At line 29 in the FIND-AUGMENTING-PATH procedure, it has already been established that <em>v</em> ∈ <em>R</em>. This line checks to see whether <em>v</em> is already discovered by testing whether <em>v</em> ∈ <em>F</em><sub><em>R</em></sub>. Why doesn’t the procedure need to check whether <em>v</em> is already discovered for the case when <em>v</em> ∈ <em>L</em>, in lines 26–28?

[Solution](clrs-sup-3-s-25-3-4.md#b0) · [Manual](clrs-sup-2-s-25-3-4.md#b0)

<a id="b99"></a>

<strong>25.3-5</strong> Professor Hrabosky asserts that the directed equality subgraph <em>G</em><sub><em>M,h</em></sub> must be constructed and maintained by the Hungarian algorithm, so that line 6 of HUNGARIAN and line 15 of FIND-AUGMENTING-PATH are required. Argue that the professor is incorrect by showing how to determine whether an edge belongs to <em>E</em><sub><em>M,h</em></sub> without explicitly constructing <em>G</em><sub><em>M,h</em></sub>.

[Solution](clrs-sup-3-s-25-3-5.md#b0) · [Manual](clrs-sup-2-s-25-3-5.md#b0)

<a id="b100"></a>

<strong>25.3-6</strong> How can you modify the Hungarian algorithm to find a matching of vertices in <em>L</em> to vertices in <em>R</em> that minimizes, rather than maximizes, the sum of the edge weights in the matching?

[Solution](clrs-sup-3-s-25-3-6.md#b0) · [Manual](clrs-sup-2-s-25-3-6.md#b0)

<a id="b101"></a>

<strong>25.3-7</strong> How can an assignment problem with |<em>L</em>| ≠ |<em>R</em>| be modified so that the Hungarian algorithm solves it?

[Solution](clrs-sup-3-s-25-3-7.md#b0) · [Manual](clrs-sup-2-s-25-3-7.md#b0)
