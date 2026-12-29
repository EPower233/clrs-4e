# 21 Minimum Spanning Trees

Source pages 762–763 · [中文](../zh/clrs-21.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-21-1.md#b0) · [Manual](clrs-sup-2-l-21-1.md#b0)

参校 · 中文第 3 版 · 第23章 最小生成树 · 第 376 页

<a id="b0"></a>

Electronic circuit designs often need to make the pins of several components electrically equivalent by wiring them together. To interconnect a set of <em>n</em> pins, the designer can use an arrangement of <em>n</em> − 1 wires, each connecting two pins. Of all such arrangements, the one that uses the least amount of wire is usually the most desirable.

<a id="b1"></a>

To model this wiring problem, use a connected, undirected graph <em>G</em> = (<em>V</em>, <em>E</em>), where <em>V</em> is the set of pins, <em>E</em> is the set of possible interconnections between pairs of pins, and for each edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>, a weight <em>w</em>(<em>u</em>, <em>v</em>) specifies the cost (amount of wire needed) to connect <em>u</em> and <em>v</em>. The goal is to find an acyclic subset <em>T</em> ⊆ <em>E</em> that connects all of the vertices and whose total weight

<a id="b2"></a>

$$
w(T)=\sum_{(u,v)\in T}w(u,v)
$$

<a id="b3"></a>

is minimized. Since <em>T</em> is acyclic and connects all of the vertices, it must form a tree, which we call a <strong><em>spanning tree</em></strong> since it “spans” the graph <em>G</em>. We call the problem of determining the tree <em>T</em> the <strong><em>minimum-spanning-tree problem</em></strong>.[<sup>1</sup>](clrs-21-notes.md#b6) [Figure 21.1](clrs-21.md#b5) shows an example of a connected graph and a minimum spanning tree.

<a id="b4"></a>

This chapter studies two ways to solve the minimum-spanning-tree problem. Kruskal’s algorithm and Prim’s algorithm both run in <em>O</em>(<em>E</em> lg <em>V</em>) time. Prim’s algorithm achieves this bound by using a binary heap as a priority queue. By using Fibonacci heaps instead (see page 478), Prim’s algorithm runs in <em>O</em>(<em>E</em> + <em>V</em> lg <em>V</em>) time. This bound is better than <em>O</em>(<em>E</em> lg <em>V</em>) whenever |<em>E</em>| grows asymptotically faster than |<em>V</em>|.

<a id="b5"></a>

![Figure 21.1 A minimum spanning tree for a connected graph. The weights on edges are sho…](../../assets/credC2/fig-21-1.svg)

<a id="b6"></a>

<strong>[Figure 21.1](clrs-21.md#b5)</strong> A minimum spanning tree for a connected graph. The weights on edges are shown, and the blue edges form a minimum spanning tree. The total weight of the tree shown is 37. This minimum spanning tree is not unique: removing the edge (<em>b</em>, <em>c</em>) and replacing it with the edge (<em>a</em>, <em>h</em>) yields another spanning tree with weight 37.

<a id="b7"></a>

The two algorithms are greedy algorithms, as described in [Chapter 15](clrs-15.md).

<a id="b8"></a>

Each step of a greedy algorithm must make one of several possible choices. The greedy strategy advocates making the choice that is the best at the moment. Such a strategy does not generally guarantee that it always finds globally optimal solutions to problems. For the minimum-spanning-tree problem, however, we can prove that certain greedy strategies do yield a spanning tree with minimum weight. Although you can read this chapter independently of [Chapter 15](clrs-15.md), the greedy methods presented here are a classic application of the theoretical notions introduced there.

<a id="b9"></a>

[Section 21.1](clrs-21-1.md) introduces a “generic” minimum-spanning-tree method that grows a spanning tree by adding one edge at a time. [Section 21.2](clrs-21-2.md) gives two algorithms that implement the generic method. The first algorithm, due to Kruskal, is similar to the connected-components algorithm from [Section 19.1](clrs-19-1.md). The second, due to Prim, resembles Dijkstra’s shortest-paths algorithm ([Section 22.3](clrs-22-3.md)).

<a id="b10"></a>

Because a tree is a type of graph, in order to be precise we must define a tree in terms of not just its edges, but its vertices as well. Because this chapter focuses on trees in terms of their edges, we’ll implicitly understand that the vertices of a tree <em>T</em> are those that some edge of <em>T</em> is incident on.
