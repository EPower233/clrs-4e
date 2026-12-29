# 19.1 Disjoint-set operations

Source pages 683–687 · [中文](../zh/clrs-19-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-19-2.md#b0) · [Manual](clrs-sup-2-l-19-2.md#b0)

参校 · 中文第 3 版 · 21.1 不相交集合的操作 · 第 338 页

<a id="b0"></a>

A <strong><em>disjoint-set data structure</em></strong> maintains a collection 𝒮 = {<em>S</em><sub>1</sub>, <em>S</em><sub>2</sub>, … , <em>S</em><sub><em>k</em></sub>} of disjoint dynamic sets. To identify each set, choose a <strong><em>representative</em></strong>, which is some member of the set. In some applications, it doesn’t matter which member is used as the representative; it matters only that if you ask for the representative of a dynamic set twice without modifying the set between the requests, you get the same answer both times. Other applications may require a prespecified rule for choosing the representative, such as choosing the smallest member in the set (for a set whose elements can be ordered).

<a id="b1"></a>

As in the other dynamic-set implementations we have studied, each element of a set is represented by an object. Letting <em>x</em> denote an object, we’ll see how to support the following operations:

<a id="b2"></a>

MAKE-SET(<em>x</em>), where <em>x</em> does not already belong to some other set, creates a new set whose only member (and thus representative) is <em>x</em>.

<a id="b3"></a>

UNION(<em>x</em>, <em>y</em>) unites two disjoint, dynamic sets that contain <em>x</em> and <em>y</em>, say <em>S</em><sub><em>x</em></sub> and <em>S</em><sub><em>y</em></sub>, into a new set that is the union of these two sets. The representative of the resulting set is any member of <em>S</em><sub><em>x</em></sub> ∪ <em>S</em><sub><em>y</em></sub>, although many implementations of UNION specifically choose the representative of either <em>S</em><sub><em>x</em></sub> or <em>S</em><sub><em>y</em></sub> as the new representative. Since the sets in the collection must at all times be disjoint, the UNION operation destroys sets <em>S</em><sub><em>x</em></sub> and <em>S</em><sub><em>y</em></sub>, removing them from the collection 𝒮. In practice, implementations often absorb the elements of one of the sets into the other set.

<a id="b4"></a>

FIND-SET(<em>x</em>) returns a pointer to the representative of the unique set containing <em>x</em>.

<a id="b5"></a>

Throughout this chapter, we’ll analyze the running times of disjoint-set data structures in terms of two parameters: <em>n</em>, the number of MAKE-SET operations, and <em>m</em>, the total number of MAKE-SET, UNION, and FIND-SET operations. Because the total number of operations <em>m</em> includes the <em>n</em> MAKE-SET operations, <em>m</em> ≥ <em>n</em>. The first <em>n</em> operations are always MAKE-SET operations, so that after the first <em>n</em> operations, the collection consists of <em>n</em> singleton sets. Since the sets are disjoint at all times, each UNION operation reduces the number of sets by 1. After <em>n</em> − 1 UNION operations, therefore, only one set remains, and so at most <em>n</em> − 1 UNION operations can occur.

<a id="b6"></a>

### An application of disjoint-set data structures

<a id="b7"></a>

One of the many applications of disjoint-set data structures arises in determining the connected components of an undirected graph (see [Section B.4](clrs-b-4.md)). [Figure 19.1](clrs-19-1.md#b10)(a), for example, shows a graph with four connected components.

<a id="b8"></a>

The procedure [CONNECTED-COMPONENTS](clrs-19-1.md#b12) uses the disjoint-set operations to compute the connected components of a graph. Once the CONNECTED-COMPONENTS procedure has preprocessed the graph, the procedure SAME-COMPONENT answers queries about whether two vertices belong to the same connected component. In pseudocode, we denote the set of vertices of a graph <em>G</em> by <em>G</em>.<em>V</em> and the set of edges by <em>G</em>.<em>E</em>.

<a id="b9"></a>

The procedure CONNECTED-COMPONENTS initially places each vertex <em>v</em> in its own set. Then, for each edge (<em>u</em>, <em>v</em>), it unites the sets containing <em>u</em> and <em>v</em>. By [Exercise 19.1-2](clrs-19-1.md#b18), after all the edges are processed, two vertices belong to the same connected component if and only if the objects corresponding to the vertices belong to the same set. Thus CONNECTED-COMPONENTS computes sets in such a way that the procedure SAME-COMPONENT can determine whether two vertices are in the same connected component. [Figure 19.1](clrs-19-1.md#b10)(b) illustrates how CONNECTED-COMPONENTS computes the disjoint sets.

<a id="b10"></a>

![19.1 (a) · Four connected components](../../assets/art4/components-en.svg)

(b)

| Edge processed | Collection of disjoint sets |
| --- | --- |
| initial sets | {a} {b} {c} {d} {e} {f} {g} {h} {i} {j} |
| (b, d) | {a} {b, d} {c} {e} {f} {g} {h} {i} {j} |
| (e, f) | {a} {b, d} {c} {e, f} {g} {h} {i} {j} |
| (a, c) | {a, c} {b, d} {e, f} {g} {h} {i} {j} |
| (h, i) | {a, c} {b, d} {e, f} {g} {h, i} {j} |
| (a, b) | {a, b, c, d} {e, f} {g} {h, i} {j} |
| (f, g) | {a, b, c, d} {e, f, g} {h, i} {j} |
| (b, c) | {a, b, c, d} {e, f, g} {h, i} {j} |

<a id="b11"></a>

<strong>[Figure 19.1](clrs-19-1.md#b10) (a)</strong> A graph with four connected components: {<em>a</em>, <em>b</em>, <em>c</em>, <em>d</em>}, {<em>e</em>, <em>f</em>, <em>g</em>}, {<em>h</em>, <em>i</em>}, and {<em>j</em> }. <strong>(b)</strong> The collection of disjoint sets after processing each edge.

<a id="b12"></a>

```
CONNECTED-COMPONENTS(G)
1  for each vertex v ∈ G.V
2      MAKE-SET(v)
3  for each edge (u, v) ∈ G.E
4      if FIND-SET(u) ≠ FIND-SET(v)
5          UNION(u, v)
```

<a id="b13"></a>

```
SAME-COMPONENT(u, v)
1  if FIND-SET(u) == FIND-SET(v)
2      return TRUE
3  else return FALSE
```

<a id="b14"></a>

In an actual implementation of this connected-components algorithm, the representations of the graph and the disjoint-set data structure would need to reference each other. That is, an object representing a vertex would contain a pointer to the corresponding disjoint-set object, and vice versa. Since these programming details depend on the implementation language, we do not address them further here.

<a id="b15"></a>

When the edges of the graph are static—not changing over time—depth-first search can compute the connected components faster (see [Exercise 20.3-12](clrs-20-3.md#b72) on page 572). Sometimes, however, the edges are added dynamically, with the connected components updated as each edge is added. In this case, the implementation given here can be more efficient than running a new depth-first search for each new edge.

<a id="b16"></a>

### Exercises

<a id="b17"></a>

<strong>19.1-1</strong> The CONNECTED-COMPONENTS procedure is run on the undirected graph <em>G</em> = (<em>V</em>, <em>E</em>), where <em>V</em> = {<em>a</em>, <em>b</em>, <em>c</em>, <em>d</em>, <em>e</em>, <em>f</em>, <em>g</em>, <em>h</em>, <em>i</em>, <em>j</em>, <em>k</em>}, and the edges of <em>E</em> are processed in the order (<em>d</em>, <em>i</em>), (<em>f</em>, <em>k</em>), (<em>g</em>, <em>i</em>), (<em>b</em>, <em>g</em>), (<em>a</em>, <em>h</em>), (<em>i</em>, <em>j</em>), (<em>d</em>, <em>k</em>), (<em>b</em>, <em>j</em>), (<em>d</em>, <em>f</em>), (<em>g</em>, <em>j</em>), (<em>a</em>, <em>e</em>). List the vertices in each connected component after each iteration of lines 3–5.

<a id="b18"></a>

<strong>19.1-2</strong> Show that after all edges are processed by CONNECTED-COMPONENTS, two vertices belong to the same connected component if and only if they belong to the same set.

[Solution](clrs-sup-3-s-19-1-2.md#b0) · [Manual](clrs-sup-2-s-19-1-2.md#b0)

<a id="b19"></a>

<strong>19.1-3</strong> During the execution of CONNECTED-COMPONENTS on an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) with <em>k</em> connected components, how many times is FIND-SET called? How many times is UNION called? Express your answers in terms of |<em>V</em> |, |<em>E</em>|, and <em>k</em>.

[Solution](clrs-sup-3-s-19-1-3.md#b0) · [Manual](clrs-sup-2-s-19-1-3.md#b0)
