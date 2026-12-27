# Chapter notes

原版第 835–837 页 · [中文](../zh/clrs-22-notes.md) · [目录](../目录.md)

<a id="b0"></a>

The shortest-path problem has a long history that is nicely desribed in an article by Schrijver [\[400\]](clrs-bibliography-351.md#b49). He credits the general idea of repeatedly executing edge relaxations to Ford [\[148\]](clrs-bibliography-101.md#b47). Dijkstra’s algorithm [\[116\]](clrs-bibliography-101.md#b15) appeared in 1959, but it contained no mention of a priority queue. The Bellman-Ford algorithm is based on separate algorithms by Bellman [\[45\]](clrs-bibliography.md#b44) and Ford [\[149\]](clrs-bibliography-101.md#b48). The same algorithm is also attributed to Moore [\[334\]](clrs-bibliography-301.md#b33). Bellman describes the relation of shortest paths to difference constraints. Lawler [\[276\]](clrs-bibliography-251.md#b25) describes the linear-time algorithm for shortest paths in a dag, which he considers part of the folklore.

<a id="b1"></a>

When edge weights are relatively small nonnegative integers, more efficient algorithms result from using min-priority queues that require integer keys and rely on the sequence of values returned by the EXTRACT-MIN calls in Dijkstra’s algorithm monotonically increasing over time. Ahuja, Mehlhorn, Orlin, and Tarjan [\[8\]](clrs-bibliography.md#b7) give an algorithm that runs in O(E + V√(lg W)) time on graphs with nonnegative edge weights, where <em>W</em> is the largest weight of any edge in the graph. The best bounds are by Thorup [\[436\]](clrs-bibliography-401.md#b35), who gives an algorithm that runs in <em>O</em>(<em>E</em> lg lg <em>V</em>) time, and by Raman [\[375\]](clrs-bibliography-351.md#b24), who gives an algorithm that runs in <em>O</em>(<em>E</em> + <em>V</em> min {(lg <em>V</em>)<sup>1/3+ε</sup>, (lg <em>W</em>)<sup>1/4+ε</sup>}) time. These two algorithms use an amount of space that depends on the word size of the underlying machine. Although the amount of space used can be unbounded in the size of the input, it can be reduced to be linear in the size of the input using randomized hashing.

<a id="b2"></a>

For undirected graphs with integer weights, Thorup [\[435\]](clrs-bibliography-401.md#b34) gives an algorithm that runs in <em>O</em>(<em>V</em> + <em>E</em>) time for single-source shortest paths. In contrast to the algorithms mentioned in the previous paragraph, the sequence of values returned by EXTRACT-MIN calls does not monotonically increase over time, and so this algorithm is not an implementation of Dijkstra’s algorithm. Pettie and Ramachandran [\[357\]](clrs-bibliography-351.md#b6) remove the restriction of integer weights on undirected graphs. Their algorithm entails a preprocessing phase, followed by queries for specific source vertices. Preprocessing takes <em>O</em>(<em>MST</em>(<em>V</em>, <em>E</em>) + min {<em>V</em> lg <em>V</em>, <em>V</em> lg lg r}) time, where <em>MST</em>(<em>V</em>, <em>E</em>) is the time to compute a minimum spanning tree and <em>r</em> is the ratio of the maximum edge weight to the minimum edge weight. After preprocessing, each query takes O(E lg α̂(E, V)) time, where α̂(E, V) is the inverse of Ackermann’s function. (See the chapter notes for [Chapter 19](clrs-19.md) for a brief discussion of Ackermann’s function and its inverse.)

<a id="b3"></a>

For graphs with negative edge weights, an algorithm due to Gabow and Tarjan [\[167\]](clrs-bibliography-151.md#b16) runs in O(√V E lg(VW)) time, and one by Goldberg [\[186\]](clrs-bibliography-151.md#b35) runs in O(√V E lg W) time, where <em>W</em> = max {|<em>w</em>(<em>u</em>, <em>v</em>)| : (<em>u</em>, <em>v</em>) ∈ <em>E</em>}. There has also been some progress based on methods that use continuous optimization and electrical flows. Cohen et al. [\[98\]](clrs-bibliography-51.md#b47) give such an algorithm, which is randomized and runs in <em>Õ</em>(<em>E</em><sup>10/7</sup> lg <em>W</em>) expected time (see [Problem 3-6](clrs-3-problems.md#b39) on page 73 for the defintion of <em>Õ</em>-notation). There is also a pseudopolyomial-time algorithm based on fast matrix multiplication. Sankowski [\[394\]](clrs-bibliography-351.md#b43) and Yuster and Zwick [\[465\]](clrs-bibliography-451.md#b14) designed an algorithm for shortest paths that runs in <em>Õ</em>(<em>W V</em><sup>ω</sup>) time, where two <em>n</em> × <em>n</em> matrices can be multiplied in <em>O</em>(<em>n</em><sup>ω</sup>) time, giving a faster algorithm than the previously mentioned algorithms for small values of <em>W</em> on dense graphs.

<a id="b4"></a>

Cherkassky, Goldberg, and Radzik [\[89\]](clrs-bibliography-51.md#b38) conducted extensive experiments comparing various shortest-path algorithms. Shortest-path algorithms are widely used in real-time navigation and route-planning applications. Typically based on Dijkstra’s algorithm, these algorithms use many clever ideas to be able to compute shortest paths on networks with many millions of vertices and edges in fractions of a second. Bast et al. [\[36\]](clrs-bibliography.md#b35) survey many of these developments.

<a id="b5"></a>

> [<sup>1</sup>](../../original/0.pdf#page=792) It may seem strange that the term “relaxation” is used for an operation that tightens an upper bound. The use of the term is historical. The outcome of a relaxation step can be viewed as a relaxation of the constraint <em>v</em><em>.</em><em>d</em> ≤ <em>u</em><em>.</em><em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>), which, by the triangle inequality ([Lemma 22.10](clrs-22-5.md#b3) on page 633), must be satisfied if <em>u</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>u</em>) and <em>v</em><em>.</em><em>d</em> = δ(<em>s</em>, <em>v</em>). That is, if <em>v</em><em>.</em><em>d</em> ≤ <em>u</em><em>.</em><em>d</em> + <em>w</em>(<em>u</em>, <em>v</em>), there is no “pressure” to satisfy this constraint, so the constraint is “relaxed.”

<a id="b6"></a>

> [<sup>2</sup>](../../original/0.pdf#page=801) “PERT” is an acronym for “program evaluation and review technique.”
