# Chapter notes

原版第 909–910 页 · [中文](../zh/clrs-24-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Ahuja, Magnanti, and Orlin [\[7\]](clrs-bibliography.md#b6), Even [\[137\]](clrs-bibliography-101.md#b36), Lawler [\[276\]](clrs-bibliography-251.md#b25), Papadimitriou and Steiglitz [\[353\]](clrs-bibliography-351.md#b2), Tarjan [\[429\]](clrs-bibliography-401.md#b28), and Williamson [\[458\]](clrs-bibliography-451.md#b7) are good references for network flows and related algorithms. Schrijver [\[399\]](clrs-bibliography-351.md#b48) has written an interesting review of historical developments in the field of network flows.

<a id="b1"></a>

The Ford-Fulkerson method is due to Ford and Fulkerson [\[149\]](clrs-bibliography-101.md#b48), who originated the formal study of many of the problems in the area of network flow, including the maximum-flow and bipartite-matching problems. Many early implementations of the Ford-Fulkerson method found augmenting paths using breadth-first search. Edmonds and Karp [\[132\]](clrs-bibliography-101.md#b31), and independently Dinic [\[119\]](clrs-bibliography-101.md#b18), proved that this strategy yields a polynomial-time algorithm. A related idea, that of using “blocking flows,” was also first developed by Dinic [\[119\]](clrs-bibliography-101.md#b18).

<a id="b2"></a>

A class of algorithms known as <strong><em>push-relabel algorithms</em></strong>, due to Goldberg [\[185\]](clrs-bibliography-151.md#b34) and Goldberg and Tarjan [\[188\]](clrs-bibliography-151.md#b37), takes a different approach from the Ford-Fulkerson method. Push-relabel algorithms allow flow conservation to be violated at vertices other than the source and sink as they execute. Using an idea first developed by Karzonov [\[251\]](clrs-bibliography-251.md#b0), they allow a <strong><em>preflow</em></strong> in which the flow into a vertex may exceed the flow out of the vertex. Such a vertex is said to be <strong><em>overflowing</em></strong>. Initially, every edge leaving the source is filled to capacity, so that all neighbors of the source are overflowing. In a push-relabel algorithm, each vertex is assigned an integer height. An overflowing vertex may push flow to a neighboring vertex to which it has a residual edge provided that it is higher than the neighbor. If all residual edges from an overflowing vertex go to neighbors with equal or greater heights, then the vertex may increase its height. Once all vertices other than the sink are no longer overflowing, the preflow is not only a legal flow, but also a maximum flow.

<a id="b3"></a>

Goldberg and Tarjan [\[188\]](clrs-bibliography-151.md#b37) gave an <em>O</em>(<em>V</em><sup>3</sup>)-time algorithm that uses a queue to maintain the set of overflowing vertices, as well as an algorithm that uses dynamic trees to achieve a running time of <em>O</em>(<em>VE</em> lg(<em>V</em><sup>2</sup>/<em>E</em> + 2)). Several other researchers developed improved variants and implementations \[9, 10, 15, 86, 87, 255, 358\], the fastest of which, by King, Rao, and Tarjan [\[255\]](clrs-bibliography-251.md#b4), runs in <em>O</em>(<em>VE</em> log<sub><em>E</em>/(<em>V</em> lg <em>V</em>)</sub> <em>V</em>) time.

<a id="b4"></a>

Another efficient algorithm for maximum flow, by Goldberg and Rao [\[187\]](clrs-bibliography-151.md#b36), runs in <em>O</em> (min{<em>V</em><sup>2/3</sup>, <em>E</em><sup>1/2</sup>} <em>E</em> lg (<em>V</em><sup>2</sup>/<em>E</em> + 2) lg <em>C</em>) time, where <em>C</em> is the maximum capacity any edge. Orlin [\[350\]](clrs-bibliography-301.md#b49) gave an algorithm in the same spirit as this algorithm that runs in <em>O</em>(<em>VE</em> + <em>E</em><sup>31/16</sup> lg<sup>2</sup> <em>V</em>) time. Combining it with the algorithm of King, Rao, and Tarjan results in an <em>O</em>(<em>VE</em>)-time algorithm.

<a id="b5"></a>

A different approach to maximum flows and related problems is to use techniques from continuous optimization including electrical flows and interior-point methods. The first breakthrough in this line of work is due to Madry [\[308\]](clrs-bibliography-301.md#b7), who gave an <em>Õ</em>(<em>E</em><sup>10/7</sup>)-time algorithm for unit-capacity maximum flow and bipartite maximum matching. (See [Problem 3-6](clrs-3-problems.md#b39) on page 73 for a definition of <em>Õ</em>.) There has been a series of papers in this area for matchings, maximum flows, and minimum-cost flows. The fastest algorithm to date in this line of work for maximum flow is due to Lee and Sidford [\[285\]](clrs-bibliography-251.md#b34), taking Õ(√V E lg<sup>O(1)</sup> C) time. If the capacities are not too large, this algorithm is faster than the <em>O</em>(<em>VE</em>)-time algorithm mentioned above. Another algorithm, due to Liu and Sidford [\[303\]](clrs-bibliography-301.md#b2) runs in <em>Õ</em>(<em>E</em><sup>11/8</sup><em>C</em><sup>1/4</sup>) time, where <em>C</em> is the maximum capacity of any edge. This algorithm does not run in polynomial time, but for small enough capacities, it is faster than the previous ones.

<a id="b6"></a>

In practice, push-relabel algorithms currently dominate algorithms based on augmenting paths, continuous-optimization, and linear programming for the maximum-flow problem [\[88\]](clrs-bibliography-51.md#b37).

<a id="b7"></a>

> [<sup>1</sup>](../../original/0.pdf#page=888) Recall from [Section 20.1](clrs-20-1.md) that we represent an attribute <em>f</em> for edge (<em>u</em>, <em>v</em>) with the same style of notation—(<em>u</em>, <em>v</em>).<em>f</em>—that we use for an attribute of any other object.
