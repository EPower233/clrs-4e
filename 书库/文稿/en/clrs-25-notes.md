# Chapter notes

原版第 962–963 页 · [中文](../zh/clrs-25-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Matching algorithms have a long history and have been central to many breakthroughs in algorithm design and analysis. The book by Lovász and Plummer [\[306\]](clrs-bibliography-301.md#b5) is an excellent reference on matching problems, and the chapter on matching in the book by Ahuja, Magnanti and Orlin [\[10\]](clrs-bibliography.md#b9) also has extensive references.

<a id="b1"></a>

The Hopcroft-Karp algorithm is by Hopcroft and Karp [\[224\]](clrs-bibliography-201.md#b23). Madry [\[308\]](clrs-bibliography-301.md#b7) gave an <em>Õ</em>(<em>E</em><sup>10/7</sup>)-time algorithm, which is asymptotically faster than Hopcroft-Karp for sparse graphs.

<a id="b2"></a>

[Corollary 25.4](clrs-25-1.md#b23) is due to Berge [\[53\]](clrs-bibliography-51.md#b2), and it also holds in graphs that are not bipartite. Matching in general graphs requires more complicated algorithms. The first polynomial-time algorithm, running in <em>O</em>(<em>V</em> <sup>4</sup>) time, is due to Edmonds [\[130\]](clrs-bibliography-101.md#b29) (in a paper that also introduced the notion of a polynomial-time algorithm). Like the bipartite case, this algorithm also uses augmenting paths, although the algorithm for finding augmenting paths in general graphs is more involved than the one for bipartite graphs. Subsequently, several O(√V E)-time algorithms appeared, including ones by Gabow and Tarjan [\[168\]](clrs-bibliography-151.md#b17) as part of an algorithm for weighted matching and a simpler one by Gabow [\[164\]](clrs-bibliography-151.md#b13).

<a id="b3"></a>

The Hungarian algorithm is described in the book by Bondy and Murty [\[67\]](clrs-bibliography-51.md#b16) and is based on work by Kuhn [\[273\]](clrs-bibliography-251.md#b22) and Munkres [\[337\]](clrs-bibliography-301.md#b36). Kuhn adopted the name “Hungarian algorithm” because the algorithm derived from work by the Hungarian mathematicians D. Kőnig and J. Egervéry. The algorithm is an early example of a primal-dual algorithm. A faster algorithm that runs in O(√V E log(VW)) time, where the edge weights are integers from 0 to <em>W</em>, was given by Gabow and Tarjan [\[167\]](clrs-bibliography-151.md#b16), and an algorithm with the same time bound for maximum-weight matching in general graphs was given by Duan, Pettie, and Su [\[127\]](clrs-bibliography-101.md#b26).

<a id="b4"></a>

The stable-marriage problem was first defined and analyzed by Gale and Shapley [\[169\]](clrs-bibliography-151.md#b18). The stable-marriage problem has numerous variants. The books by Gusfield and Irving [\[203\]](clrs-bibliography-201.md#b2), Knuth [\[266\]](clrs-bibliography-251.md#b15), and Manlove [\[313\]](clrs-bibliography-301.md#b12) serve as excellent sources for cataloging and solving them.

<a id="b5"></a>

> [<sup>1</sup>](../../original/0.pdf#page=927) The definition of a complete bipartite graph differs from the definition of complete graph given on page 1167 because in a bipartite graph, there are no edges between vertices in <em>L</em> and no edges between vertices in <em>R</em>.

<a id="b6"></a>

> [<sup>2</sup>](../../original/0.pdf#page=927) Although marriage norms are changing, it’s traditional to view the stable-marriage problem through the lens of heterosexual marriage.
