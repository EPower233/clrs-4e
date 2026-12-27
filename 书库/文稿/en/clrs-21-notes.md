# Chapter notes

原版第 783–784 页 · [中文](../zh/clrs-21-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Tarjan [\[429\]](clrs-bibliography-401.md#b28) surveys the minimum-spanning-tree problem and provides excellent advanced material. Graham and Hell [\[198\]](clrs-bibliography-151.md#b47) compiled a history of the minimum-spanning-tree problem.

<a id="b1"></a>

Tarjan attributes the first minimum-spanning-tree algorithm to a 1926 paper by O. Borůvka. Borůvka’s algorithm consists of running <em>O</em>(lg <em>V</em>) iterations of the procedure MST-REDUCE described in [Problem 21-2](clrs-21-problems.md#b7). Kruskal’s algorithm was reported by Kruskal [\[272\]](clrs-bibliography-251.md#b21) in 1956. The algorithm commonly known as Prim’s algorithm was indeed invented by Prim [\[367\]](clrs-bibliography-351.md#b16), but it was also invented earlier by V. Jarník in 1930.

<a id="b2"></a>

When |<em>E</em>| = Ω(<em>V</em> lg <em>V</em>), Prim’s algorithm, implemented with a Fibonacci heap, runs in <em>O</em>(<em>E</em>) time. For sparser graphs, using a combination of the ideas from Prim’s algorithm, Kruskal’s algorithm, and Borůvka’s algorithm, together with advanced data structures, Fredman and Tarjan [\[156\]](clrs-bibliography-151.md#b5) give an algorithm that runs in <em>O</em>(<em>E</em> lg\* <em>V</em>) time. Gabow, Galil, Spencer, and Tarjan [\[165\]](clrs-bibliography-151.md#b14) improved this algorithm to run in <em>O</em>(<em>E</em> lg lg\* <em>V</em>) time. Chazelle [\[83\]](clrs-bibliography-51.md#b32) gives an algorithm that runs in <em>O</em>(<em>E</em> α̂(<em>E</em>, <em>V</em>)) time, where α̂(<em>E</em>, <em>V</em>) is the functional inverse of Ackermann’s function. (See the chapter notes for [Chapter 19](clrs-19.md) for a brief discussion of Ackermann’s function and its inverse.) Unlike previous minimum-spanning-tree algorithms, Chazelle’s algorithm does not follow the greedy method. Pettie and Ramachandran [\[356\]](clrs-bibliography-351.md#b5) give an algorithm based on precomputed “MST decision trees” that also runs in <em>O</em>(<em>E</em> α̂(<em>E</em>, <em>V</em>)) time.

<a id="b3"></a>

A related problem is <strong><em>spanning-tree verification</em></strong>: given a graph <em>G</em> = (<em>V</em>, <em>E</em>) and a tree <em>T</em> ⊆ <em>E</em>, determine whether <em>T</em> is a minimum spanning tree of <em>G</em>. King [\[254\]](clrs-bibliography-251.md#b3) gives a linear-time algorithm to verify a spanning tree, building on earlier work of Komlós [\[269\]](clrs-bibliography-251.md#b18) and Dixon, Rauch, and Tarjan [\[120\]](clrs-bibliography-101.md#b19).

<a id="b4"></a>

The above algorithms are all deterministic and fall into the comparison-based model described in [Chapter 8](clrs-8.md). Karger, Klein, and Tarjan [\[243\]](clrs-bibliography-201.md#b42) give a randomized minimum-spanning-tree algorithm that runs in <em>O</em>(<em>V</em> + <em>E</em>) expected time. This algorithm uses recursion in a manner similar to the linear-time selection algorithm in [Section 9.3](clrs-9-3.md): a recursive call on an auxiliary problem identifies a subset of the edges <em>E</em>′ that cannot be in any minimum spanning tree. Another recursive call on <em>E</em> – <em>E</em>′ then finds the minimum spanning tree. The algorithm also uses ideas from Borůvka’s algorithm and King’s algorithm for spanning-tree verification.

<a id="b5"></a>

Fredman and Willard [\[158\]](clrs-bibliography-151.md#b7) showed how to find a minimum spanning tree in <em>O</em>(<em>V</em> + <em>E</em>) time using a deterministic algorithm that is not comparison based. Their algorithm assumes that the data are <em>b</em>-bit integers and that the computer memory consists of addressable <em>b</em>-bit words.

<a id="b6"></a>

> [<sup>1</sup>](../../original/0.pdf#page=762) The phrase “minimum spanning tree” is a shortened form of the phrase “minimum-weight spanning tree.” There is no point in minimizing the number of edges in <em>T</em>, since all spanning trees have exactly |<em>V</em>| − 1 edges by [Theorem B.2](clrs-b-5.md#b4) on page 1169.
