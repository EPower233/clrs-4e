# Assignment problem

Source pages 282–291 · [中文](../zh/clrs-sup-1-l-25-3.md) · [目录](../目录.md)

[Textbook](clrs-25-3.md#b0)

<a id="b0"></a>

<strong><em>Input:</em></strong> A weighted, complete bipartite graph G = (V, E), with V = L ∪ R and |L| = |R| = n. For l ∈ L, r ∈ R, weight of edge (l, r) is w(l, r).

<a id="b1"></a>

<strong><em>Goal:</em></strong> Find a perfect matching M<sup>∗</sup> that maximizes the total weight.

<a id="b2"></a>

For matching M, $w(m)=\sum_{(l,r)\in M}w(l,r)$. Want M<sup>∗</sup> such that w(M<sup>∗</sup>) = max {w(M): M is a perfect matching}.

<a id="b3"></a>

Solve with the <strong><em>Hungarian algorithm</em></strong>. Will show an O(n<sup>4</sup>)-time solution, but [Problem 25-2](clrs-25-problems.md#b4) shows how to reduce to O(n<sup>3</sup>).

<a id="b4"></a>

### Equality subgraph

<a id="b5"></a>

The Hungarian algorithm works with a subgraph of G, the <strong><em>equality subgraph</em></strong>. It changes over time.

<a id="b6"></a>

<strong><em>Important property of the equality subgraph:</em></strong> Any perfect matching in the equality subgraph is an optimal solution to the assignment problem.

<a id="b7"></a>

Relies on an attribute h, the <strong><em>label</em></strong>, of each vertex. h is a <strong><em>feasible vertex labeling</em></strong> of G if

<a id="b8"></a>

l.h + r.h ≥ w(l, r) for all l ∈ L and r ∈ R.

<a id="b9"></a>

Can always find a feasible vertex labeling. <em>Example:</em> <strong><em>default vertex labeling</em></strong>:

<a id="b10"></a>

l.h = max {w(l, r): r ∈ R} for all l ∈ L,

<a id="b11"></a>

r.h = 0 for all r ∈ R.

<a id="b12"></a>

The equality subgraph for a vertex labeling h is G<sub>h</sub> = (V, E<sub>h</sub>), where

<a id="b13"></a>

$$
E_{h} = \{ (l,\allowbreak  r) \in  E: l.h + r.h = w(l,\allowbreak  r)\} .
$$

<a id="b14"></a>

(= instead of ≥)

<a id="b15"></a>

Relationship between a perfect matching in an equality subgraph and an optimal solution to the assignment problem:

<a id="b16"></a>

#### Theorem

<a id="b17"></a>

If h is a feasible labeling of G and G<sub>h</sub> contains a perfect matching M<sup>∗</sup>, then M<sup>∗</sup> is an optimal solution to the assignment problem for G.

<a id="b18"></a>

<strong><em>Proof</em></strong> G<sub>h</sub> and G have the same vertices ⇒ M<sup>∗</sup> is also a perfect matching for G. Each vertex has exactly 1 incident edge from any perfect matching ⇒

<a id="b19"></a>

$$
\begin{aligned}w(M^*)&=\sum_{(l,r)\in M^*}w(l,r)\\&=\sum_{(l,r)\in M^*}(l.h+r.h)&&(\text{all edges in }M^*\text{ belong to }G_h)\\&=\sum_{l\in L}l.h+\sum_{r\in R}r.h&&(M^*\text{ is a perfect matching}).\end{aligned}
$$

<a id="b20"></a>

Let M be any perfect matching in G.

<a id="b21"></a>

$$
\begin{aligned}w(M)&=\sum_{(l,r)\in M}w(l,r)\\&\le\sum_{(l,r)\in M}(l.h+r.h)&&(h\text{ is a feasible vertex labeling})\\&=\sum_{l\in L}l.h+\sum_{r\in R}r.h&&(M\text{ is a perfect matching}).\end{aligned}
$$

<a id="b22"></a>

Then,

<a id="b23"></a>

$$
w(M)\le\sum_{l\in L}l.\mathit{h}+\sum_{r\in R}r.\mathit{h}=w(M^{\ast})
$$

<a id="b24"></a>

⇒ M<sup>∗</sup> is a maximum-weight perfect matching in G. ∎

<a id="b25"></a>

<strong><em>Repeat important point:</em></strong> Just need to find <em>some</em> perfect matching in <em>some</em> equality subgraph.

<a id="b26"></a>

### The Hungarian algorithm

<a id="b27"></a>

> \[Named after work by Hungarian mathematicians D. K˝onig and J. Egerv´ery.\]

<a id="b28"></a>

Starts with any matching M and any feasible vertex labeling h. Repeatedly finds an M -augmenting path P in G<sub>h</sub> and makes a new matching M ⊕ P, updating M.

<a id="b29"></a>

As long as some equality subgraph contains an M -augmenting path, size of the matching increases, until getting a perfect matching in G<sub>h</sub>.

<a id="b30"></a>

Questions to answer:

<a id="b31"></a>

1\. Which initial matching in G<sub>h</sub>? Answer: Any matching. Even an empty matching. A greedy maximal matching works well. \[Will see greedy maximal matching later.\]

<a id="b32"></a>

2\. Which initial feasible vertex labeling h? Answer: The default vertex labeling given before.

<a id="b33"></a>

3\. If G<sub>h</sub> has an M -augmenting path, how to find it? Answer: Use a variant of BFS. \[Will elaborate on this answer later.\]

<a id="b34"></a>

4\. What if G<sub>h</sub> has no M -augmenting path? Answer: Update h to bring ≥ 1 new edge into G<sub>h</sub>. \[Will elaborate on this answer later as well.\]

<a id="b35"></a>

Answer these questions via a running example. \[This is a smaller example than the one in the textbook, but it shows the cases that can arise.\]

<a id="b36"></a>

In the example below, n = 4. The matrix on the left shows edge weights, with the initial feasible vertex labeling given by the default vertex labeling above and to the left of the matrix. Underlined entries have l<sub>i</sub>.h + r<sub>j</sub>.h = w(l<sub>i</sub>, r<sub>j</sub>), corresponding to edges (l<sub>i</sub>, r<sub>j</sub>) in E<sub>h</sub>. G<sub>h</sub> is in the middle, with an initial greedy maximal matching shown with heavy edges and matched vertices with heavy outlines. \[G<sub>M, h</sub> on the right will be discussed later.\]

<a id="b37"></a>

<table style="margin:0"><thead><tr><th style="text-align:center"></th><th style="text-align:center"></th><th style="text-align:center"><span>$r_1$</span></th><th style="text-align:center"><span>$r_2$</span></th><th style="text-align:center"><span>$r_3$</span></th><th style="text-align:center"><span>$r_4$</span></th></tr><tr><th style="text-align:center"></th><th style="text-align:center"><span>$h$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td></tr></thead><tbody><tr><th style="text-align:center"><span>$l_1$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">12</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">8</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">5</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>12</u></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">9</td></tr><tr><th style="text-align:center"><span>$l_2$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">9</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>9</u></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">6</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">7</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>9</u></td></tr><tr><th style="text-align:center"><span>$l_3$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">9</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>9</u></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">8</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">8</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">5</td></tr><tr><th style="text-align:center"><span>$l_4$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">6</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>6</u></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">2</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">3</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">5</td></tr></tbody></table>

![Tight-edge graph and its directed matching graph](../../assets/supfig/c121.svg)

<a id="b38"></a>

#### Greedy maximal bipartite matching

<a id="b39"></a>

Use this simple procedure:

<a id="b40"></a>

```
GREEDY-BIPARTITE-MATCHING(G)
  M = ∅
  for each vertex l ∈ L
    if l has an unmatched neighbor in R
      choose any such unmatched neighbor r ∈ R
      M = M ∪ {(l, r)}
  return M
```

<a id="b41"></a>

Can show that it returns a matching at least 1/2 the size of a maximum matching ([Exercise 25.3-2](clrs-25-3.md#b96)).

<a id="b42"></a>

#### How to find an M-augmenting path in G<sub>h</sub>

<a id="b43"></a>

Create the <strong><em>directed equality subgraph</em></strong> G<sub>M, h</sub>.

<a id="b44"></a>

As in Hopcroft-Karp, think of an M -augmenting path as starting from an umatched vertex in L, ending at an unmatched vertex in R, taking unmatched edges L → R, and matched edges R → L. Direct edges accordingly in G<sub>M, h</sub> = (V, E<sub>M, h</sub>), where

<a id="b45"></a>

$$
E_{M,h}=\{(l,r):{l\in L},{r\in R},\text{ and }(l,r)\in E_h-M\}
$$

(edges from L to R)

<a id="b46"></a>

$$
\cup\{(r,l):{r\in R},{l\in L},\text{ and }(l,r)\in M\}
$$

(edges from R to L).

<a id="b47"></a>

> \[Now show G<sub>M, h</sub> in the above figure.\]

<a id="b48"></a>

Hungarian algorithm searches for a directed path in G<sub>M, h</sub> from any unmatched vertex in L to any unmatched vertex in R. Can use any graph-searching method.

<a id="b49"></a>

Choosing breadth-first search, but instead of just 1 root, use all vertices in L as roots. Do so by initializing the queue to contain all unmatched vertices in L. Stop as soon as the search finds an unmatched vertex in R. Don’t need to keep track of distances, but need to keep track of predecessors.

<a id="b50"></a>

In the figure below, the right side shows the evolution of the BFS in G<sub>h</sub>, with the queue initially containing the unmatched vertices l<sub>3</sub> and l<sub>4</sub>. BFS finds the M -augmenting path with edges ⟨(l<sub>3</sub>, r<sub>1</sub>), (r<sub>1</sub>, l<sub>2</sub>), (l<sub>2</sub>, r<sub>4</sub>)⟩, shown with dashed lines.

<a id="b51"></a>

![Diagram from Assignment problem](../../assets/supfig/c122.svg)

<a id="b52"></a>

In the figure below, the matching M in G<sub>M, h</sub> is updated by taking the symmetric difference with the M -augmenting path found.

<a id="b53"></a>

![Diagram from Assignment problem](../../assets/supfig/c123.svg)

<a id="b54"></a>

The right side shows the evolution of another BFS, now with the queue initially containing l<sub>4</sub>, the only unmatched vertex in L.

<a id="b55"></a>

This BFS ends before it finds an unmatched vertex in R, so that it fails to find an M -augmenting path in G<sub>M, h</sub>.

<a id="b56"></a>

#### When the search for an M-augmenting path fails

<a id="b57"></a>

When the search for an M -augmenting path fails, the most recently discovered vertices must be in L. If the most recently discovered vertex is an unmatched vertex in R, then the search succeeded. When the search visits a matched vertex in R, it can take an edge in M to a vertex in L.

<a id="b58"></a>

Have been constructing a breadth-first forest F = (V<sub>F</sub>, E<sub>F</sub>), where each unmatched vertex in L is a root in F.

<a id="b59"></a>

It’s OK to change the equality subgraph on the fly, but don’t undo any of the work already done. Update the feasible vertex labeling h to create a new equality subgraph, subject to

<a id="b60"></a>

1\. Every edge in F remains in the equality subgraph.

<a id="b61"></a>

2\. Every edge in M remains in the equality subgraph.

<a id="b62"></a>

3\. ≥ 1 edge (l, r) goes into E<sub>h</sub>, where l ∈ L ∩ V<sub>F</sub> and r ∈ R − V<sub>F</sub> ((l, r) extends F to at least one previously unreachable vertex in R).

<a id="b63"></a>

4\. Any edge that leaves the equality subgraph belongs to neither M nor F.

<a id="b64"></a>

Enqueue newly discovered vertices in R. They might not be neighbors in the new G<sub>M, h</sub> of the most recently discovered vertices in L. \[The example graph in these notes does not show this possibility, but [Figure 25.7](clrs-25-3.md#b75) does, with edge (l<sub>5</sub>, r<sub>3</sub>) added to F. l<sub>5</sub> is a root and is discovered before l<sub>4</sub> and l<sub>3</sub>, which are also in F.\]

<a id="b65"></a>

#### How to update the feasible vertex labeling:

<a id="b66"></a>

Let F<sub>L</sub> = L ∩ V<sub>F</sub>, F<sub>R</sub> = R ∩ V<sub>F</sub> be the vertices in F from L and R. Compute the smallest difference δ that an edge incident on a vertex in F<sub>L</sub> missed being in the current G<sub>h</sub>:

<a id="b67"></a>

δ = min {l.h + r.h − w(l, r): l ∈ F<sub>L</sub> and r ∈ R − F<sub>R</sub>}.

<a id="b68"></a>

Create a new feasible vertex labeling h′ by

<a id="b69"></a>

- subtracting δ from l.h for all l ∈ F<sub>L</sub> and

<a id="b70"></a>

- adding δ to r.h for all r ∈ F<sub>R</sub>:

<a id="b71"></a>

$$
v.h'=\begin{cases}v.h-\delta&\text{if }v\in F_L,\\v.h+\delta&\text{if }v\in F_R,\\v.h&\text{otherwise }(v\in V-V_F).\end{cases}
$$

<a id="b72"></a>

The following lemma shows that these changes adhere to the criteria above.

<a id="b73"></a>

#### Lemma

<a id="b74"></a>

h′ has the following properties:

<a id="b75"></a>

1\. If (u, v) ∈ E<sub>F</sub> for G<sub>M, h</sub>, then (u, v) ∈ E<sub>M, h</sub>′ (every edge in F remains in the equality subgraph).

<a id="b76"></a>

2\. If (l, r) ∈ M for G<sub>h</sub>, then (r, l) ∈ E<sub>M, h</sub>′ (every edge in M remains in the equality subgraph).

<a id="b77"></a>

3\. There are vertices l ∈ F<sub>L</sub>, r ∈ R − F<sub>R</sub> such that (l, r) ∉ E<sub>M, h</sub> but (l, r) ∈ E<sub>M, h</sub>′ ((l, r) extends F to at least one previously unreachable vertex in R).

<a id="b78"></a>

<strong><em>Proof</em></strong> First, show that h′ is a feasible vertex labeling. h is a feasible vertex labeling ⇒ l.h + r.h ≥ w(l, r) for all l ∈ L and r ∈ R. Need l.h′ + r.h′ ≥ w(l, r) for all l ∈ L and r ∈ R. ⇒ Suffices to have l.h′ + r.h′ ≥ l.h + r.h. The only way that could have l.h′ + r.h′ &lt; l.h + r.h is if l ∈ F<sub>L</sub> and r ∈ R − F<sub>R</sub>. Amount of decrease equals δ.

<a id="b79"></a>

$$
⇒ l.h' + r.h' = l.h - δ + r.h .
$$

<a id="b80"></a>

But the equation for δ means that l.h − δ + r.h ≥ w(l, r) for any l ∈ F<sub>L</sub> and

<a id="b81"></a>

$$
\begin{aligned}&r\in R-F_{R}.\\&\Rightarrow l.\mathit{h}^{\prime}+r.\mathit{h}^{\prime}\ge w(l,r).\end{aligned}
$$

<a id="b82"></a>

For all other edges, l.h′ + r.h′ ≥ l.h + r.h ≥ w(l, r). Therefore, h′ is a feasible vertex labeling.

<a id="b83"></a>

Now show that each of the three properties holds.

<a id="b84"></a>

1\. l ∈ F<sub>L</sub> and r ∈ F<sub>R</sub> ⇒ l.h′ + r.h′ = l.h + r.h because δ is added to label of l and subtracted from label of r ⇒ If (u, v) ∈ E<sub>F</sub> for G<sub>M, h</sub>, then (u, v) ∈ E<sub>M, h</sub>′.

> 校注　原页这句把加减方向写反了。根据本页开头的标号更新式，左侧顶点 l 的标号减去 δ，右侧顶点 r 的标号加上 δ。两者之和保持不变。

<a id="b85"></a>

2\. Whenever a matched vertex r ∈ R is removed from the queue, the vertex l ∈ L it’s matched with is discovered. ⇒ The only unmatched vertices in F<sub>L</sub> are the roots. ⇒ When h′ is computed, if (r, l) ∈ M, then either both r and l are in V<sub>F</sub> or neither of them are in V<sub>F</sub>. Already saw that l ∈ F<sub>L</sub> and r ∈ F<sub>R</sub> ⇒ l.h′ + r.h′ = l.h + r.h.

<a id="b86"></a>

If l ∈ L − F<sub>L</sub> and r ∈ R − F<sub>R</sub>, then l.h′ = l.h and r.h′ = r.h.

<a id="b87"></a>

$$
⇒ l.h' + r.h' = l.h + r.h .
$$

<a id="b88"></a>

⇒ If (l, r) ∈ M for G<sub>h</sub>, then (r, l) ∈ E<sub>M, h</sub>′.

<a id="b89"></a>

3\. Let (l, r) ∉ E<sub>h</sub> such that l ∈ F<sub>L</sub>, r ∈ R − F<sub>R</sub>, and δ = l.h + r.h − w(l, r). (By defintion of δ, ≥ 1 such an edge exists.)

<a id="b90"></a>

$$
\begin{aligned}l.\mathit{h}^{\prime}+r.\mathit{h}^{\prime}&=l.\mathit{h}-\delta+r.\mathit{h}\\&=l.\mathit{h}-(l.\mathit{h}+r.\mathit{h}-w(l,r))+r.\mathit{h}\\&=w(l,r).\end{aligned}
$$

<a id="b91"></a>

$$
⇒ (l,\allowbreak  r) \in  E_{h}' .
$$

<a id="b92"></a>

(l, r) ∉ E<sub>h</sub> ⇒ (l, r) ∉ M ⇒ (l, r) is directed L → R in E<sub>M, h</sub>′. ∎

<a id="b93"></a>

The figure below continues the example. Here, δ = 1, achieved at edges (l<sub>3</sub>, r<sub>2</sub>), (l<sub>3</sub>, r<sub>3</sub>), and (l<sub>4</sub>, r<sub>4</sub>), which enter E<sub>h</sub>. Changes are circled in the matrix and h values.

<a id="b94"></a>

(l<sub>2</sub>, r<sub>1</sub>) goes out of G<sub>h</sub>. That is OK, because it was in neither the breadth-first forest F or the matching M.

<a id="b95"></a>

<table style="margin:0"><thead><tr><th style="text-align:center"></th><th style="text-align:center"></th><th style="text-align:center"><span>$r_1$</span></th><th style="text-align:center"><span>$r_2$</span></th><th style="text-align:center"><span>$r_3$</span></th><th style="text-align:center"><span>$r_4$</span></th></tr><tr><th style="text-align:center"></th><th style="text-align:center"><span>$h$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor;border-radius:50%">1</span></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td></tr></thead><tbody><tr><th style="text-align:center"><span>$l_1$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">12</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">8</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">5</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>12</u></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">9</td></tr><tr><th style="text-align:center"><span>$l_2$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">9</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor;border-radius:50%">9</span></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">6</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">7</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>9</u></td></tr><tr><th style="text-align:center"><span>$l_3$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor;border-radius:50%">8</span></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>9</u></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor;border-radius:50%"><u>8</u></span></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor;border-radius:50%"><u>8</u></span></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">5</td></tr><tr><th style="text-align:center"><span>$l_4$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor;border-radius:50%">5</span></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>6</u></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">2</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">3</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor;border-radius:50%"><u>5</u></span></td></tr></tbody></table>

![Directed matching graph and augmenting path](../../assets/supfig/c124.svg)

<a id="b96"></a>

The search continues from l<sub>3</sub>, finding the unmatched vertex r<sub>2</sub>. That gives the M -augmenting path ⟨(l<sub>4</sub>, r<sub>1</sub>), (r<sub>1</sub>, l<sub>3</sub>), (l<sub>3</sub>, r<sub>2</sub>)⟩.

<a id="b97"></a>

The next figure shows the final matching after updating M with this M -augmenting path. Matrix entries with a box around them are in the final matching.

<a id="b98"></a>

<table style="margin:0"><thead><tr><th style="text-align:center"></th><th style="text-align:center"></th><th style="text-align:center"><span>$r_1$</span></th><th style="text-align:center"><span>$r_2$</span></th><th style="text-align:center"><span>$r_3$</span></th><th style="text-align:center"><span>$r_4$</span></th></tr><tr><th style="text-align:center"></th><th style="text-align:center"><span>$h$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">1</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">0</td></tr></thead><tbody><tr><th style="text-align:center"><span>$l_1$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">12</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">8</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">5</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor"><u>12</u></span></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">9</td></tr><tr><th style="text-align:center"><span>$l_2$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">9</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">9</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">6</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">7</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor"><u>9</u></span></td></tr><tr><th style="text-align:center"><span>$l_3$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">8</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>9</u></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor"><u>8</u></span></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>8</u></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">5</td></tr><tr><th style="text-align:center"><span>$l_4$</span></th><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">5</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><span style="display:inline-block;line-height:1.35em;text-align:center;min-width:1.42em;border:1.5px solid currentColor"><u>6</u></span></td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">2</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center">3</td><td style="min-width:2em;height:2em;padding:.17em .28em;text-align:center"><u>5</u></td></tr></tbody></table>

![Final matching in the tight-edge graph](../../assets/supfig/c125.svg)

<a id="b99"></a>

The optimal assignment uses the matching (l<sub>1</sub>, r<sub>3</sub>), (l<sub>2</sub>, r<sub>4</sub>), (l<sub>3</sub>, r<sub>2</sub>), (l<sub>4</sub>, r<sub>1</sub>), with total weight 12 + 9 + 8 + 6 = 35.

<a id="b100"></a>

### Pseudocode for the Hungarian algorithm

<a id="b101"></a>

Property 3 of the last lemma ensures that when `FIND-AUGMENTING-PATHS` calls `DEQUEUE`, the queue is nonempty.

<a id="b102"></a>

Uses attribute π for predecessors in the breadth-first forest. Instead of coloring vertices, uses sets F<sub>L</sub> and F<sub>R</sub> for discovered vertices.

<a id="b103"></a>

```
HUNGARIAN(G)
  for each vertex l ∈ L
    l.h = max {w(l, r) : r ∈ R}
  for each vertex r ∈ R
    r.h = 0
  let M be any matching in G_{h} (such as the matching returned by
    GREEDY-BIPARTITE-MATCHING)
  from G, M, and h, form the equality subgraph G_{h}
    and the directed equality subgraph G_{M, h}
  while M is not a perfect matching in G_{h}
    P = FIND-AUGMENTING-PATH(G_{M, h})
    M = M ⊕ P
    update the equality subgraph G_{h}
      and the directed equality subgraph G_{M, h}
  return M
```

<a id="b104"></a>

```
FIND-AUGMENTING-PATH(G_{M, h})
  Q = ∅
  F_{L} = ∅
  F_{R} = ∅
  for each unmatched vertex l ∈ L
    l.π = NIL
    ENQUEUE(Q, l)
    F_{L} = F_{L} ∪ {l}  // forest F starts with unmatched vertices in L
  repeat
    if Q is empty  // ran out of vertices to search from?
      δ = min {l.h + r.h − w(l, r) : l ∈ F_{L} and r ∈ R − F_{R}}
      for each vertex l ∈ F_{L}
        l.h = l.h − δ
      for each vertex r ∈ F_{R}
        r.h = r.h + δ
      from G, M, and h, form a new directed equality graph G_{M, h}
      for each new edge (l, r) in G_{M, h}  // continue search with new edges
        if r ∉ F_{R}
          r.π = l  // discover r, add it to F
          if r is unmatched
            an M -augmenting path has been found
              (exit the repeat loop)
          else ENQUEUE(Q, r)  // can search from r later
            F_{R} = F_{R} ∪ {r}
    u = DEQUEUE(Q)  // search from u
    for each neighbor v of u in G_{M, h}
      if v ∈ L
        v.π = u
        F_{L} = F_{L} ∪ {v}  // discover v, add it to F
        ENQUEUE(Q, v)  // can search from v later
      elseif v ∉ F_{R}  // v ∈ R
        v.π = u
        if v is unmatched
          an M -augmenting path has been found
            (exit the repeat loop)
        else ENQUEUE(Q, v)
          F_{R} = F_{R} ∪ {v}
  until an M -augmenting path has been found
  using the predecessor attributes π, construct an M -augmenting path P
    by tracing back from the unmatched vertex in R
  return P
```

<a id="b105"></a>

#### Analysis of the Hungarian algorithm

<a id="b106"></a>

In `HUNGARIAN`, initialization (the part before the <strong>while</strong> loop) takes O(n<sup>2</sup>) time. The <strong>while</strong> loop iterates at most n times, since each iteration increases the size of the matching by 1. Each update of M takes O(n) time. Updating G<sub>h</sub> and G<sub>M, h</sub> takes O(n<sup>2</sup>) time.

<a id="b107"></a>

Claim that each call of `FIND-AUGMENTING-PATH` takes O(n<sup>3</sup>) time. Call the lines that execute when Q is empty a <strong><em>growth step</em></strong>. Ignoring the growth steps, `FIND-AUGMENTING-PATH` is a BFS, which can be implemented in O(n<sup>2</sup>) time (have O(n<sup>2</sup>) edges and need to represent F<sub>L</sub> and F<sub>R</sub>). Within a single call of `FIND-AUGMENTING-PATH`, at most n growth steps occur, since each one discovers ≥ 1 vertex in R. Each edge becomes new in G<sub>M, h</sub> at most once, so that the “<strong>for</strong> each new edge (l, r) in G<sub>M, h</sub>” loop iterates ≤ n<sup>2</sup> times per call of `FIND-AUGMENTING-PATH`. Computing δ and G<sub>M, h</sub> takes O(n<sup>2</sup>) time. Total is O(n<sup>3</sup>) time per call of `FIND-AUGMENTING-PATH`.

<a id="b108"></a>

Can reduce the time of `FIND-AUGMENTING-PATH` to O(n<sup>2</sup>) ([Exercise 25.3-5](clrs-25-3.md#b99) and [Problem 25-2](clrs-25-problems.md#b4)).
