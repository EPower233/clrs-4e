# 20.5 Strongly connected components

Source pages 750–757 · [中文](../zh/clrs-20-5.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-20-5.md#b0) · [Manual](clrs-sup-2-l-20-5.md#b0)

参校 · 中文第 3 版 · 22.5 强连通分量 · 第 371 页

<a id="b0"></a>

We now consider a classic application of depth-first search: decomposing a directed graph into its strongly connected components. This section shows how to do so using two depth-first searches. Many algorithms that work with directed graphs begin with such a decomposition. After decomposing the graph into strongly connected components, such algorithms run separately on each one and then combine the solutions according to the structure of connections among components.

<a id="b1"></a>

Recall from [Appendix B](clrs-b.md) that a strongly connected component of a directed graph <em>G</em> = (<em>V</em>, <em>E</em>) is a maximal set of vertices <em>C</em> ⊆ <em>V</em> such that for every pair of vertices <em>u</em>, <em>v</em> ∈ <em>C</em>, both <em>u</em> ⇝ <em>v</em> and <em>v</em> ⇝ <em>u</em>, that is, vertices <em>u</em> and <em>v</em> are reachable from each other. [Figure 20.9](clrs-20-5.md#b5) shows an example.

<a id="b2"></a>

The algorithm for finding the strongly connected components of a directed graph <em>G</em> = (<em>V</em>, <em>E</em>) uses the transpose of <em>G</em>, which we defined in [Exercise 20.1-3](clrs-20-1.md#b21) to be the graph <em>G</em><sup>T</sup> = (<em>V</em>, <em>E</em><sup>T</sup>), where <em>E</em><sup>T</sup> = {(<em>u</em>, <em>v</em>) : (<em>v</em>, <em>u</em>) ∈ <em>E</em>}. That is, <em>E</em><sup>T</sup> consists of the edges of <em>G</em> with their directions reversed. Given an adjacency-list representation of <em>G</em>, the time to create <em>G</em><sup>T</sup> is Θ(<em>V</em> + <em>E</em>). The graphs <em>G</em> and <em>G</em><sup>T</sup> have exactly the same strongly connected components: <em>u</em> and <em>v</em> are reachable from each other in <em>G</em> if and only if they are reachable from each other in <em>G</em><sup>T</sup>. [Figure 20.9](clrs-20-5.md#b5)(b) shows the transpose of the graph in [Figure 20.9](clrs-20-5.md#b5)(a), with the strongly connected components shaded blue in both parts.

<a id="b3"></a>

The linear-time (i.e., Θ(<em>V</em> + <em>E</em>)-time) procedure [STRONGLY-CONNECTED-COMPONENTS](clrs-20-5.md#b7) computes the strongly connected components of a directed graph <em>G</em> = (<em>V</em>, <em>E</em>) using two depth-first searches, one on <em>G</em> and one on <em>G</em><sup>T</sup>.

<a id="b4"></a>

The idea behind this algorithm comes from a key property of the <strong><em>component graph</em></strong> <em>G</em><sup>SCC</sup> = (<em>V</em><sup>SCC</sup>, <em>E</em><sup>SCC</sup>), defined as follows. Suppose that <em>G</em> has strongly connected components <em>C</em><sub>1</sub>, <em>C</em><sub>2</sub>, … , <em>C</em><sub><em>k</em></sub>. The vertex set <em>V</em><sup>SCC</sup> is {<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>k</em></sub>}, and it contains one vertex <em>v</em><sub><em>i</em></sub> for each strongly connected component <em>C</em><sub><em>i</em></sub> of <em>G</em>. There is an edge (<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>j</em></sub>) ∈ <em>E</em><sup>SCC</sup> if <em>G</em> contains a directed edge (<em>x</em>, <em>y</em>) for some <em>x</em> ∈ <em>C</em><sub><em>i</em></sub> and some <em>y</em> ∈ <em>C</em><sub><em>j</em></sub>. Looked at another way, if we contract all edges whose incident vertices are within the same strongly connected component of <em>G</em> so that only a single vertex remains, the resulting graph is <em>G</em><sup>SCC</sup>. [Figure 20.9](clrs-20-5.md#b5)(c) shows the component graph of the graph in [Figure 20.9](clrs-20-5.md#b5)(a).

<a id="b5"></a>

![20.9 · Strongly connected components](../../assets/art4/i11448-en.svg)

<a id="b6"></a>

<strong>[Figure 20.9](clrs-20-5.md#b5) (a)</strong> A directed graph <em>G</em>. Each region shaded light blue is a strongly connected component of <em>G</em>. Each vertex is labeled with its discovery and finish times in a depth-first search, and tree edges are dark blue. <strong>(b)</strong> The graph <em>G</em><sup>T</sup>, the transpose of <em>G</em>, with the depth-first forest computed in line 3 of STRONGLY-CONNECTED-COMPONENTS shown and tree edges shaded dark blue. Each strongly connected component corresponds to one depth-first tree. Orange vertices <em>b</em>, <em>c</em>, <em>g</em>, and <em>h</em> are the roots of the depth-first trees produced by the depth-first search of <em>G</em><sup>T</sup>. <strong>(c)</strong> The acyclic component graph <em>G</em><sup>SCC</sup> obtained by contracting all edges within each strongly connected component of <em>G</em> so that only a single vertex remains in each component.

<a id="b7"></a>

```
STRONGLY-CONNECTED-COMPONENTS(G)
1  call DFS(G) to compute finish times u.f for each vertex u
2  create G^{T}
3  call DFS(G^{T}), but in the main loop of DFS, consider the vertices in order of decreasing u.f (as computed in line 1)
4  output the vertices of each tree in the depth-first forest formed in line 3 as a separate strongly connected component
```

<a id="b8"></a>

The following lemma gives the key property that the component graph is acyclic. We’ll see that the algorithm uses this property to visit the vertices of the component graph in topologically sorted order, by considering vertices in the second depth-first search in decreasing order of the finish times that were computed in the first depth-first search.

<a id="b9"></a>

> <strong><em>Lemma 20.13</em></strong>

<a id="b10"></a>

Let <em>C</em> and <em>C</em>′ be distinct strongly connected components in directed graph <em>G</em> = (<em>V</em>, <em>E</em>), let <em>u</em>, <em>v</em> ∈ <em>C</em>, let <em>u</em>′, <em>v</em>′ ∈ <em>C</em>′, and suppose that <em>G</em> contains a path <em>u</em> ⇝ <em>u</em>′. Then <em>G</em> cannot also contain a path <em>v</em>′ ⇝ <em>v</em>.

<a id="b11"></a>

<strong><em>Proof</em></strong> If <em>G</em> contains a path <em>v</em>′ ⇝ <em>v</em>, then it contains paths <em>u</em> ⇝ <em>u</em>′ ⇝ <em>v</em>′ and <em>v</em>′ ⇝ <em>v</em> ⇝ <em>u</em>. Thus, <em>u</em> and <em>v</em>′ are reachable from each other, thereby contradicting the assumption that <em>C</em> and <em>C</em>′ are distinct strongly connected components. ▪

<a id="b12"></a>

Because the STRONGLY-CONNECTED-COMPONENTS procedure performs two depth-first searches, there are two distinct sets of discovery and finish times. In this section, discovery and finish times always refer to those computed by the <em>first</em> call of DFS, in line 1.

<a id="b13"></a>

The notation for discovery and finish times extends to sets of vertices. For a subset <em>U</em> of vertices, <em>d</em>(<em>U</em>) and <em>f</em>(<em>U</em>) are the earliest discovery time and latest finish time, respectively, of any vertex in <em>U</em>: <em>d</em>(<em>U</em>) = min {<em>u.d</em> : <em>u</em> ∈ <em>U</em>} and <em>f</em>(<em>U</em>) = max {<em>u.f</em> : <em>u</em> ∈ <em>U</em>}.

<a id="b14"></a>

The following lemma and its corollary give a key property relating strongly connected components and finish times in the first depth-first search.

<a id="b15"></a>

> <strong><em>Lemma 20.14</em></strong>

<a id="b16"></a>

Let <em>C</em> and <em>C</em>′ be distinct strongly connected components in directed graph <em>G</em> = (<em>V</em>, <em>E</em>). Suppose that there is an edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>, where <em>u</em> ∈ <em>C</em>′ and <em>v</em> ∈ <em>C</em>. Then <em>f</em>(<em>C</em>′) &gt; <em>f</em>(<em>C</em>).

<a id="b17"></a>

<strong><em>Proof</em></strong> We consider two cases, depending on which strongly connected component, <em>C</em> or <em>C</em>′, had the first discovered vertex during the first depth-first search.

<a id="b18"></a>

If <em>d</em>(<em>C</em>′) &lt; <em>d</em>(<em>C</em>), let x be the first vertex discovered in <em>C</em>′. At time <em>x</em><em>.</em><em>d</em>, all vertices in <em>C</em> and <em>C</em>′ are white. At that time, <em>G</em> contains a path from <em>x</em> to each vertex in <em>C</em>′ consisting only of white vertices. Because (<em>u</em>, <em>v</em>) ∈ <em>E</em>, for any vertex <em>w</em> ∈ <em>C</em>, there is also a path in <em>G</em> at time <em>x</em><em>.</em><em>d</em> from <em>x</em> to <em>w</em> consisting only of white vertices: <em>x</em> ⇝ <em>u</em> → <em>v</em> ⇝ <em>w</em>. By the white-path theorem, all vertices in <em>C</em> and <em>C</em>′ become descendants of <em>x</em> in the depth-first tree. By [Corollary 20.8](clrs-20-3.md#b29), <em>x</em> has the latest finish time of any of its descendants, and so <em>x</em><em>.</em><em>f</em> = <em>f</em>(<em>C</em>′) &gt; <em>f</em>(<em>C</em>).

<a id="b19"></a>

Otherwise, <em>d</em>(<em>C</em>′) &gt; <em>d</em>(<em>C</em>). Let y be the first vertex discovered in <em>C</em>, so that <em>y</em><em>.</em><em>d</em> = <em>d</em>(<em>C</em>). At time <em>y</em><em>.</em><em>d</em>, all vertices in <em>C</em> are white and <em>G</em> contains a path from <em>y</em> to each vertex in <em>C</em> consisting only of white vertices. By the white-path theorem, all vertices in <em>C</em> become descendants of <em>y</em> in the depth-first tree, and by [Corollary 20.8](clrs-20-3.md#b29), <em>y</em><em>.</em><em>f</em> = <em>f</em>(<em>C</em>). Because <em>d</em>(<em>C</em>′) &gt; <em>d</em>(<em>C</em>) = <em>y</em><em>.</em><em>d</em>, all vertices in <em>C</em>′ are white at time <em>y</em><em>.</em><em>d</em>. Since there is an edge (<em>u</em>, <em>v</em>) from <em>C</em>′ to <em>C</em>, [Lemma 20.13](clrs-20-5.md#b9) implies that there cannot be a path from <em>C</em> to <em>C</em>′. Hence, no vertex in <em>C</em>′ is reachable from <em>y</em>. At time <em>y</em><em>.</em><em>f</em>, therefore, all vertices in <em>C</em>′ are still white. Thus, for any vertex <em>w</em> ∈ <em>C</em>′, we have <em>w</em><em>.</em><em>f</em> &gt; <em>y</em><em>.</em><em>f</em>, which implies that <em>f</em>(<em>C</em>′) &gt; <em>f</em>(<em>C</em>). ▪

<a id="b20"></a>

> <strong><em>Corollary 20.15</em></strong>

<a id="b21"></a>

Let <em>C</em> and <em>C</em>′ be distinct strongly connected components in directed graph <em>G</em> = (<em>V</em>, <em>E</em>), and suppose that <em>f</em>(<em>C</em>) &gt; <em>f</em>(<em>C</em>′). Then <em>E</em><sup>T</sup> contains no edge (<em>v</em>, <em>u</em>) such that <em>u</em> = <em>C</em>′ and <em>v</em> ∈ <em>C</em>.

> 校注　前提中的 u = C′ 是底本印文。结合后面的 v ∈ C 和分量的定义，这里应为 u ∈ C′。

<a id="b22"></a>

<strong><em>Proof</em></strong> The contrapositive of [Lemma 20.14](clrs-20-5.md#b15) says that if <em>f</em>(<em>C</em>′) &lt; <em>f</em>(<em>C</em>), then there is no edge (<em>u</em>, <em>v</em>) ∈ <em>E</em> such that <em>u</em> ∈ <em>C</em>′ and <em>v</em> ∈ <em>C</em>. Because the strongly connected components of <em>G</em> and <em>G</em><sup>T</sup> are the same, if there is no such edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>, then there is no edge (<em>v</em>, <em>u</em>) ∈ <em>E</em><sup>T</sup> such that <em>u</em> ∈ <em>C</em>′ and <em>v</em> ∈ <em>C</em>. ▪

<a id="b23"></a>

[Corollary 20.15](clrs-20-5.md#b20) provides the key to understanding why the strongly connected components algorithm works. Let’s examine what happens during the second depth-first search, which is on <em>G</em><sup>T</sup>. The search starts from the vertex <em>x</em> whose finish time from the first depth-first search is maximum. This vertex belongs to some strongly connected component <em>C</em>, and since <em>x</em><em>.</em><em>f</em> is maximum, <em>f</em>(<em>C</em>) is maximum over all strongly connected components. When the search starts from <em>x</em>, it visits all vertices in <em>C</em>. By [Corollary 20.15](clrs-20-5.md#b20), <em>G</em><sup>T</sup> contains no edges from <em>C</em> to any other strongly connected component, and so the search from <em>x</em> never visits vertices in any other component. Thus, the tree rooted at <em>x</em> contains exactly the vertices of <em>C</em>. Having completed visiting all vertices in <em>C</em>, the second depth-first search selects as a new root a vertex from some other strongly connected component <em>C</em>′ whose finish time <em>f</em>(<em>C</em>′) is maximum over all components other than <em>C</em>. Again, the search visits all vertices in <em>C</em>′. But by [Corollary 20.15](clrs-20-5.md#b20), if any edges in <em>G</em><sup>T</sup> go from <em>C</em>′ to any other component, they must go to <em>C</em>, which the second depth-first search has already visited. In general, when the depth-first search of <em>G</em><sup>T</sup> in line 3 visits any strongly connected component, any edges out of that component must be to components that the search has already visited. Each depth-first tree, therefore, corresponds to exactly one strongly connected component. The following theorem formalizes this argument.

<a id="b24"></a>

> <strong><em>Theorem 20.16</em></strong>

<a id="b25"></a>

The STRONGLY-CONNECTED-COMPONENTS procedure correctly computes the strongly connected components of the directed graph <em>G</em> provided as its input.

<a id="b26"></a>

<strong><em>Proof</em></strong> We argue by induction on the number of depth-first trees found in the depth-first search of <em>G</em><sup>T</sup> in line 3 that the vertices of each tree form a strongly connected component. The inductive hypothesis is that the first <em>k</em> trees produced in line 3 are strongly connected components. The basis for the induction, when <em>k</em> = 0, is trivial.

<a id="b27"></a>

In the inductive step, we assume that each of the first <em>k</em> depth-first trees produced in line 3 is a strongly connected component, and we consider the (<em>k</em> + 1)st tree produced. Let the root of this tree be vertex <em>u</em>, and let <em>u</em> be in strongly connected component <em>C</em>. Because of how the depth-first search chooses roots in line 3, <em>u</em><em>.</em><em>f</em> = <em>f</em>(<em>C</em>) &gt; <em>f</em>(<em>C</em>′) for any strongly connected component <em>C</em>′ other than <em>C</em> that has yet to be visited. By the inductive hypothesis, at the time that the search visits <em>u</em>, all other vertices of <em>C</em> are white. By the white-path theorem, therefore, all other vertices of <em>C</em> are descendants of <em>u</em> in its depth-first tree. Moreover, by the inductive hypothesis and by [Corollary 20.15](clrs-20-5.md#b20), any edges in <em>G</em><sup>T</sup> that leave <em>C</em> must be to strongly connected components that have already been visited. Thus, no vertex in any strongly connected component other than <em>C</em> is a descendant of <em>u</em> during the depth-first search of <em>G</em><sup>T</sup>. The vertices of the depth-first tree in <em>G</em><sup>T</sup> that is rooted at <em>u</em> form exactly one strongly connected component, which completes the inductive step and the proof. ▪

<a id="b28"></a>

Here is another way to look at how the second depth-first search operates. Consider the component graph (<em>G</em><sup>T</sup>)<sup>SCC</sup> of <em>G</em><sup>T</sup>. If you map each strongly connected component visited in the second depth-first search to a vertex of (<em>G</em><sup>T</sup>)<sup>SCC</sup>, the second depth-first search visits vertices of (<em>G</em><sup>T</sup>)<sup>SCC</sup> in the reverse of a topologically sorted order. If you reverse the edges of (<em>G</em><sup>T</sup>)<sup>SCC</sup>, you get the graph ((<em>G</em><sup>T</sup>)<sup>SCC</sup>)<sup>T</sup>. Because ((<em>G</em><sup>T</sup>)<sup>SCC</sup>)<sup>T</sup> = <em>G</em><sup>SCC</sup> (see [Exercise 20.5-4](clrs-20-5.md#b33)), the second depth-first search visits the vertices of <em>G</em><sup>SCC</sup> in topologically sorted order.

<a id="b29"></a>

### Exercises

<a id="b30"></a>

<strong>20.5-1</strong> How can the number of strongly connected components of a graph change if a new edge is added?

[Solution](clrs-sup-3-s-20-5-1.md#b0) · [Manual](clrs-sup-2-s-20-5-1.md#b0)

<a id="b31"></a>

<strong>20.5-2</strong> Show how the procedure STRONGLY-CONNECTED-COMPONENTS works on the graph of [Figure 20.6](clrs-20-3.md#b55). Specifically, show the finish times computed in line 1 and the forest produced in line 3. Assume that the loop of lines 5–7 of DFS considers vertices in alphabetical order and that the adjacency lists are in alphabetical order.

[Solution](clrs-sup-3-s-20-5-2.md#b0) · [Manual](clrs-sup-2-s-20-5-2.md#b0)

<a id="b32"></a>

<strong>20.5-3</strong> Professor Bacon rewrites the algorithm for strongly connected components to use the original (instead of the transpose) graph in the second depth-first search and scan the vertices in order of <em>increasing</em> finish times. Does this modified algorithm always produce correct results?

[Solution](clrs-sup-3-s-20-5-3.md#b0) · [Manual](clrs-sup-2-s-20-5-3.md#b0)

<a id="b33"></a>

<strong>20.5-4</strong> Prove that for any directed graph <em>G</em>, the transpose of the component graph of <em>G</em><sup>T</sup> is the same as the component graph of <em>G</em>. That is, ((<em>G</em><sup>T</sup>)<sup>SCC</sup>)<sup>T</sup> = <em>G</em><sup>SCC</sup>.

[Solution](clrs-sup-3-s-20-5-4.md#b0) · [Manual](clrs-sup-2-s-20-5-4.md#b0)

<a id="b34"></a>

<strong>20.5-5</strong> Give an <em>O</em>(<em>V</em> + <em>E</em>)-time algorithm to compute the component graph of a directed graph <em>G</em> = (<em>V</em>, <em>E</em>). Make sure that there is at most one edge between two vertices in the component graph your algorithm produces.

[Solution](clrs-sup-3-s-20-5-5.md#b0) · [Manual](clrs-sup-2-s-20-5-5.md#b0)

<a id="b35"></a>

<strong>20.5-6</strong> Give an <em>O</em>(<em>V</em> + <em>E</em>)-time algorithm that, given a directed graph <em>G</em> = (<em>V</em>, <em>E</em>), constructs another graph <em>G</em>′ = (<em>V</em>, <em>E</em>′) such that <em>G</em> and <em>G</em>′ have the same strongly connected components, <em>G</em>′ has the same component graph as <em>G</em>, and |<em>E</em>′| is as small as possible.

[Solution](clrs-sup-3-s-20-5-6.md#b0) · [Manual](clrs-sup-2-s-20-5-6.md#b0)

<a id="b36"></a>

<strong>20.5-7</strong> A directed graph <em>G</em> = (<em>V</em>, <em>E</em>) is <strong><em>semiconnected</em></strong> if, for all pairs of vertices <em>u</em>, <em>v</em> ∈ <em>V</em>, we have <em>u</em> ⇝ <em>v</em> or <em>v</em> ⇝ <em>u</em>. Give an efficient algorithm to determine whether <em>G</em> is semiconnected. Prove that your algorithm is correct, and analyze its running time.

[Solution](clrs-sup-3-s-20-5-7.md#b0) · [Manual](clrs-sup-2-s-20-5-7.md#b0)

<a id="b37"></a>

<strong>20.5-8</strong> Let <em>G</em> = (<em>V</em>, <em>E</em>) be a directed graph, and let <em>l</em> : <em>V</em> → ℝ be a function that assigns a real-valued label <em>l</em> to each vertex. For vertices <em>s</em>, <em>t</em> ∈ <em>V</em>, define

[Solution](clrs-sup-3-s-20-5-8.md#b0) · [Manual](clrs-sup-2-s-20-5-8.md#b0)

<a id="b38"></a>

$$
\Delta l(s,t)=\begin{cases}l(t)-l(s)&\text{if there is a path from }s\text{ to }t\text{ in }G\,,\\-\infty&\text{otherwise}\,.\end{cases}
$$

<a id="b39"></a>

Give an <em>O</em>(<em>V</em> + <em>E</em>)-time algorithm to find vertices <em>s</em> and <em>t</em> such that Δ<em>l</em>(<em>s</em>, <em>t</em>) is maximum over all pairs of vertices. (<em>Hint:</em> Use [Exercise 20.5-5](clrs-20-5.md#b34).)
