# Topological sort

Source pages 491–493 · [中文](../zh/clrs-sup-2-l-20-4.md) · [目录](../目录.md)

[Textbook](clrs-20-4.md#b0)

<a id="b0"></a>

### Directed acyclic graph (dag)

<a id="b1"></a>

A directed graph with no cycles.

<a id="b2"></a>

Good for modeling processes and structures that have a <strong><em>partial order:</em></strong>

<a id="b3"></a>

- a &gt; b and b &gt; c ⇒ a &gt; c.

<a id="b4"></a>

- But may have a and b such that neither a &gt; b nor b &gt; a.

> 校注　这里讨论 a 和 b 在偏序下可能不可比。原页末尾的 b &gt; c 应读作 b &gt; a。

<a id="b5"></a>

Can always make a <strong><em>total order</em></strong> (either a &gt; b or b &gt; a for all a ≠ b) from a partial order. In fact, that’s what a topological sort will do.

<a id="b6"></a>

#### Example

<a id="b7"></a>

Dag of dependencies for putting on goalie equipment for ice hockey: \[Leave on board, but show without discovery and finish times. Will put them in later.\]

<a id="b8"></a>

![Diagram from Topological sort](../../assets/supfig/c091.svg)

<a id="b9"></a>

#### Lemma

<a id="b10"></a>

A directed graph G is acyclic if and only if a DFS of G yields no back edges.

<a id="b11"></a>

<strong><em>Proof</em></strong> ⇒: Show that back edge ⇒ cycle.

<a id="b12"></a>

Suppose there is a back edge (u, v). Then v is ancestor of u in depth-first forest.

<a id="b13"></a>

![Diagram from Topological sort](../../assets/supfig/c092.svg)

<a id="b14"></a>

Therefore, there is a path v ⇝ u, so v ⇝ u → v is a cycle.

<a id="b15"></a>

⇐: Show that cycle ⇒ back edge.

<a id="b16"></a>

Suppose G contains cycle c. Let v be the first vertex discovered in c, and let (u, v) be the preceding edge in c. At time v.d, vertices of c form a white path v ⇝ u (since v is the first vertex discovered in c). By white-path theorem, u is descendant of v in depth-first forest. Therefore, (u, v) is a back edge. (lemma) ∎

<a id="b17"></a>

<strong><em>Topological sort</em></strong> of a dag: a linear ordering of vertices such that if (u, v) ∈ E, then u appears somewhere before v. (Not like sorting numbers.)

<a id="b18"></a>

```
TOPOLOGICAL-SORT(G)
  call DFS(G) to compute finish times v.f for all v ∈ G.V
  output vertices in order of decreasing finish times
```

<a id="b19"></a>

Don’t need to sort by finish times.

<a id="b20"></a>

- Can just output vertices as they’re finished and understand that we want the <em>reverse</em> of this list.

<a id="b21"></a>

- Or put them onto the <em>front</em> of a linked list as they’re finished. When done, the list contains vertices in topologically sorted order.

<a id="b22"></a>

#### Time

<a id="b23"></a>

$$
\Theta (V + E) .
$$

<a id="b24"></a>

Do example. \[Now write discovery and finish times in goalie equipment example.\]

<a id="b25"></a>

Order:

<a id="b26"></a>

26 socks 24 shorts 23 hose 22 pants 21 skates 20 leg pads 14 t-shirt 13 chest pad 12 sweater 11 mask 6 batting glove 5 catch glove 4 blocker

<a id="b27"></a>

#### Correctness

<a id="b28"></a>

Just need to show if (u, v) ∈ E, then v.f &lt; u.f. When edge (u, v) is explored, what are the colors of u and v?

<a id="b29"></a>

- u is gray.

<a id="b30"></a>

- Is v gray, too?

<a id="b31"></a>

- <em>No</em>, because then v would be ancestor of u. ⇒ (u, v) is a back edge. ⇒ contradiction of previous lemma (dag has no back edges).

<a id="b32"></a>

- Is v white?

<a id="b33"></a>

- Then becomes descendant of u. By parenthesis theorem, $u.d<v.d<\underline{v.f<u.f}$.

<a id="b34"></a>

- Is v black?

<a id="b35"></a>

- Then v is already finished. Since exploring (u, v), u is not yet finished. Therefore, v.f &lt; u.f. ∎
