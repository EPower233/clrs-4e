# Solution to Exercise 20.3-13

Source pages 291–292 · [中文](../zh/clrs-sup-3-s-20-3-13.md) · [目录](../目录.md)

[Question](clrs-20-3.md#b73)

<a id="b0"></a>

To determine whether a directed graph is singly connected, run `DFS-VISIT` once from each vertex and classify the edges in each execution. If any edge in any execution of `DFS-VISIT` is classified as a forward or cross edge, then the graph is not singly connected. If every edge in every execution of `DFS-VISIT` is classified as either a tree or back edge, then the graph is singly connected. Obviously, you can stop calling `DFS-VISIT` as soon as any edge is classified as a forward or cross edge. The running time for this algorithm is O(V<sup>2</sup> + VE).

<a id="b1"></a>

We need to prove that G = (V, E) is singly connected if and only if no call of `DFS-VISIT` yields a forward or cross edge. To do so, we’ll prove the contrapositive:

<a id="b2"></a>

#### Lemma

<a id="b3"></a>

Directed graph G = (V, E) is not singly connected if and only if for some vertex u ∈ V, a call of `DFS-VISIT`(G, u) yields a forward or cross edge.

<a id="b4"></a>

<strong><em>Proof</em></strong> Suppose that G is not singly connected. Then there are vertices u and v such that G contains more than one simple path u ⇝ v. When `DFS-VISIT`(G, u)

<a id="b5"></a><a id="b6"></a>

executes, it creates a simple path p<sub>1</sub> of tree edges $u\overset{p_1}{\rightsquigarrow}v$. Let p<sub>2</sub> be another simple path $u\overset{p_2}{\rightsquigarrow}v$. Path p<sub>2</sub> must contain some edge e not in p<sub>1</sub>. Edge e cannot be a tree edge, for otherwise the depth-first tree would not be a tree. Nor can edge e be a back edge, for otherwise path p<sub>2</sub> would not be simple. Therefore, e must be either a forward edge or a cross edge.

<a id="b7"></a>

Now suppose that some call `DFS-VISIT`(G, u) yields an edge (v, w) that is a forward or cross edge. If (v, w) is a forward edge, then there are two simple paths v ⇝ w: the single edge (v, w) and the path v ⇝ w in the depth-first tree. If (v, w) is a cross edge, there are two simple paths u ⇝ w: the path u ⇝ w in the depth-first tree, and the path u<sup>p</sup>⇝ v → w, where p is the path u ⇝ v in the depth-first tree. ∎

<a id="b8"></a>

It is possible to reduce the running time to O(V<sup>2</sup>). See “Determining Single Connectivity in Directed Graphs” by Adam L. Buchsbaum and Martin C. Carlisle, Princeton University Computer Science Research Report CS-TR-390-92, September 1992.
