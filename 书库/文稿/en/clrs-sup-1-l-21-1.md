# Chapter 21 overview

Source page 231 · [中文](../zh/clrs-sup-1-l-21-1.md) · [目录](../目录.md)

[Textbook](clrs-21.md#b0)

<a id="b0"></a>

### Problem

<a id="b1"></a>

- A town has a set of houses and a set of roads.

<a id="b2"></a>

- A road connects 2 and only 2 houses.

<a id="b3"></a>

- A road connecting houses u and v has a repair cost w(u, v).

<a id="b4"></a>

- <strong><em>Goal:</em></strong> Repair enough (and no more) roads such that

<a id="b5"></a>

1\. everyone stays connected: can reach every house from all other houses, and

<a id="b6"></a>

2\. total repair cost is minimum.

<a id="b7"></a>

Model as a graph:

<a id="b8"></a>

- Undirected graph G = (V, E).

<a id="b9"></a>

- <strong><em>Weight</em></strong> w(u, v) on each edge (u, v) ∈ E.

<a id="b10"></a>

- Find T ⊆ E such that

<a id="b11"></a>

1\. T connects all vertices (T is a <strong><em>spanning tree</em></strong>), and

<a id="b12"></a>

$$
2.\quad w(T)=\sum_{(u,v)\in T}w(u,v)\text{ is minimized.}
$$

<a id="b13"></a>

A spanning tree whose weight is minimum over all spanning trees is called a <strong><em>min</em><em>imum spanning tree</em></strong>, or <strong><em>MST</em></strong>.

<a id="b14"></a>

Example of such a graph \[Differs from [Figure 21.1](clrs-21.md#b5) in the textbook. Edges in the MST are drawn with heavy lines.\]:

<a id="b15"></a>

![Diagram from Chapter 21 overview](../../assets/supfig/c097.svg)

<a id="b16"></a>

In this example, there is more than one MST. Replace edge (e, f) in the MST by (c, e). Get a different spanning tree with the same weight.
