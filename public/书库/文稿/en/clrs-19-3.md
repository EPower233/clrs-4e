# 19.3 Disjoint-set forests

Source pages 692–697 · [中文](../zh/clrs-19-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-19-4.md#b0) · [Manual](clrs-sup-2-l-19-4.md#b0)

参校 · 中文第 3 版 · 21.3 不相交集合森林 · 第 342 页

<a id="b0"></a>

A faster implementation of disjoint sets represents sets by rooted trees, with each node containing one member and each tree representing one set. In a <strong><em>disjoint-set forest</em></strong>, illustrated in [Figure 19.4](clrs-19-3.md#b2)(a), each member points only to its parent. The root of each tree contains the representative and is its own parent. As we’ll see, although the straightforward algorithms that use this representation are no faster than ones that use the linked-list representation, two heuristics—“union by rank” and “path compression”—yield an asymptotically optimal disjoint-set data structure.

<a id="b1"></a>

The three disjoint-set operations have simple implementations. A MAKE-SET operation simply creates a tree with just one node. A FIND-SET operation follows parent pointers until it reaches the root of the tree. The nodes visited on this simple path toward the root constitute the <strong><em>find path</em></strong>. A UNION operation, shown in [Figure 19.4](clrs-19-3.md#b2)(b), simply causes the root of one tree to point to the root of the other.

<a id="b2"></a>

![19.4 · Disjoint-set forest](../../assets/art4/i10730-en.svg)

<a id="b3"></a>

<strong>[Figure 19.4](clrs-19-3.md#b2)</strong> A disjoint-set forest. <strong>(a)</strong> Trees representing the two sets of [Figure 19.2](clrs-19-2.md#b2). The tree on the left represents the set {<em>b</em>, <em>c</em>, <em>e</em>, <em>h</em>}, with <em>c</em> as the representative, and the tree on the right represents the set {<em>d</em>, <em>f</em>, <em>g</em>}, with <em>f</em> as the representative. <strong>(b)</strong> The result of UNION (<em>e</em>, <em>g</em>).

<a id="b4"></a>

### Heuristics to improve the running time

<a id="b5"></a>

So far, disjoint-set forests have not improved on the linked-list implementation. A sequence of <em>n</em> − 1 UNION operations could create a tree that is just a linear chain of <em>n</em> nodes. By using two heuristics, however, we can achieve a running time that is almost linear in the total number <em>m</em> of operations.

<a id="b6"></a>

The first heuristic, <strong><em>union by rank</em></strong>, is similar to the weighted-union heuristic we used with the linked-list representation. The common-sense approach is to make the root of the tree with fewer nodes point to the root of the tree with more nodes. Rather than explicitly keeping track of the size of the subtree rooted at each node, however, we’ll adopt an approach that eases the analysis. For each node, maintain a <strong><em>rank</em></strong>, which is an upper bound on the height of the node. Union by rank makes the root with smaller rank point to the root with larger rank during a UNION operation.

<a id="b7"></a>

The second heuristic, <strong><em>path compression</em></strong>, is also quite simple and highly effective. As shown in [Figure 19.5](clrs-19-3.md#b10), FIND-SET operations use it to make each node on the find path point directly to the root. Path compression does not change any ranks.

<a id="b8"></a>

### Pseudocode for disjoint-set forests

<a id="b9"></a>

The union-by-rank heuristic requires its implementation to keep track of ranks. With each node <em>x</em>, maintain the integer value <em>x</em>.<em>rank</em>, which is an upper bound on the height of <em>x</em> (the number of edges in the longest simple path from a descendant leaf to <em>x</em>). When MAKE-SET creates a singleton set, the single node in the corresponding tree has an initial rank of 0. Each FIND-SET operation leaves all ranks unchanged. The UNION operation has two cases, depending on whether the roots of the trees have equal rank. If the roots have unequal ranks, make the root with higher rank the parent of the root with lower rank, but don’t change the ranks themselves. If the roots have equal ranks, arbitrarily choose one of the roots as the parent and increment its rank.

<a id="b10"></a>

![19.5 · Path compression](../../assets/art4/i10735-en.svg)

<a id="b11"></a>

<strong>[Figure 19.5](clrs-19-3.md#b10)</strong> Path compression during the operation FIND-SET. Arrows and self-loops at roots are omitted. <strong>(a)</strong> A tree representing a set prior to executing FIND-SET(<em>a</em>). Triangles represent subtrees whose roots are the nodes shown. Each node has a pointer to its parent. <strong>(b)</strong> The same set after executing FIND-SET(<em>a</em>). Each node on the find path now points directly to the root.

<a id="b12"></a>

Let’s put this method into [pseudocode](clrs-19-3.md#b14). The parent of node <em>x</em> is denoted by <em>x</em>.<em>p</em>. The [LINK](clrs-19-3.md#b16) procedure, a subroutine called by [UNION](clrs-19-3.md#b15), takes pointers to two roots as inputs. The [FIND-SET](clrs-19-3.md#b17) procedure with path compression, implemented recursively, turns out to be quite simple.

<a id="b13"></a>

The FIND-SET procedure is a <strong><em>two-pass method</em></strong>: as it recurses, it makes one pass up the find path to find the root, and as the recursion unwinds, it makes a second pass back down the find path to update each node to point directly to the root. Each call of FIND-SET(<em>x</em>) returns <em>x</em>.<em>p</em> in line 3. If <em>x</em> is the root, then FIND-SET skips line 2 and just returns <em>x</em>.<em>p</em>, which is <em>x</em>. In this case the recursion bottoms out. Otherwise, line 2 executes, and the recursive call with parameter <em>x</em>.<em>p</em> returns a pointer to the root. Line 2 updates node <em>x</em> to point directly to the root, and line 3 returns this pointer.

<a id="b14"></a>

```
MAKE-SET(x)
1  x.p = x
2  x.rank = 0
```

<a id="b15"></a>

```
UNION(x, y)
1  LINK(FIND-SET(x), FIND-SET(y))
```

<a id="b16"></a>

```
LINK(x, y)
1  if x.rank > y.rank
2      y.p = x
3  else x.p = y
4      if x.rank == y.rank
5          y.rank = y.rank + 1
```

<a id="b17"></a>

```
FIND-SET(x)
1  if x ≠ x.p   // not the root?
2      x.p = FIND-SET(x.p)   // the root becomes the parent
3  return x.p   // return the root
```

<a id="b18"></a>

### Effect of the heuristics on the running time

<a id="b19"></a>

Separately, either union by rank or path compression improves the running time of the operations on disjoint-set forests, and combining the two heuristics yields an even greater improvement. Alone, union by rank yields a running time of <em>O</em>(<em>m</em> lg <em>n</em>) for a sequence of <em>m</em> operations, <em>n</em> of which are MAKE-SET (see [Exercise 19.4-4](clrs-19-4.md#b122)), and this bound is tight (see [Exercise 19.3-3](clrs-19-3.md#b24)). Although we won’t prove it here, for a sequence of <em>n</em> MAKE-SET operations (and hence at most <em>n</em> − 1 UNION operations) and <em>f</em> FIND-SET operations, the worst-case running time using only the path-compression heuristic is Θ(<em>n</em> + <em>f</em> · (1 + log<sub>2+<em>f</em>/<em>n</em></sub><em>n</em>)).

<a id="b20"></a>

Combining union by rank and path compression gives a worst-case running time of <em>O</em>(<em>m α</em>(<em>n</em>)), where <em>α</em>(<em>n</em>) is a <em>very</em> slowly growing function, defined in [Section 19.4](clrs-19-4.md). In any conceivable application of a disjoint-set data structure, <em>α</em>(<em>n</em>) ≤ 4, and thus, its running time is as good as linear in <em>m</em> for all practical purposes. Mathematically speaking, however, it is superlinear. [Section 19.4](clrs-19-4.md) proves this <em>O</em>(<em>mα</em>(<em>n</em>)) upper bound.

<a id="b21"></a>

### Exercises

<a id="b22"></a>

<strong>19.3-1</strong> Redo [Exercise 19.2-2](clrs-19-2.md#b19) using a disjoint-set forest with union by rank and path compression. Show the resulting forest with each node including its <em>x</em><sub><em>i</em></sub> and rank.

[Solution](clrs-sup-3-s-19-3-1.md#b0) · [Manual](clrs-sup-2-s-19-3-1.md#b0)

<a id="b23"></a>

<strong>19.3-2</strong> Write a nonrecursive version of FIND-SET with path compression.

[Solution](clrs-sup-3-s-19-3-2.md#b0) · [Manual](clrs-sup-2-s-19-3-2.md#b0)

<a id="b24"></a>

<strong>19.3-3</strong> Give a sequence of <em>m</em> MAKE-SET, UNION, and FIND-SET operations, <em>n</em> of which are MAKE-SET operations, that takes Ω(<em>m</em> lg <em>n</em>) time when using only union by rank and not path compression.

[Solution](clrs-sup-3-s-19-3-3.md#b0) · [Manual](clrs-sup-2-s-19-3-3.md#b0)

<a id="b25"></a>

<strong>19.3-4</strong> Consider the operation PRINT-SET(<em>x</em>), which is given a node <em>x</em> and prints all the members of <em>x</em>’s set, in any order. Show how to add just a single attribute to each node in a disjoint-set forest so that PRINT-SET(<em>x</em>) takes time linear in the number of members of <em>x</em>’s set and the asymptotic running times of the other operations are unchanged. Assume that you can print each member of the set in <em>O</em>(1) time.

[Solution](clrs-sup-3-s-19-3-4.md#b0) · [Manual](clrs-sup-2-s-19-3-4.md#b0)

<a id="b26"></a>

<strong>★ 19.3-5</strong> Show that any sequence of <em>m</em> MAKE-SET, FIND-SET, and LINK operations, where all the LINK operations appear before any of the FIND-SET operations, takes only <em>O</em>(<em>m</em>) time when using both path compression and union by rank. You may assume that the arguments to LINK are roots within the disjoint-set forest. What happens in the same situation when using only path compression and not union by rank?

[Solution](clrs-sup-3-s-19-3-5.md#b0) · [Manual](clrs-sup-2-s-19-3-5.md#b0)
