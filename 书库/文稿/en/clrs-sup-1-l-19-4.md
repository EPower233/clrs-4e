# Disjoint-set forest

Source pages 214–216 · [中文](../zh/clrs-sup-1-l-19-4.md) · [目录](../目录.md)

[Textbook](clrs-19-3.md#b0)

<a id="b0"></a>

Forest of trees.

<a id="b1"></a>

- 1 tree per set. Root is representative.

<a id="b2"></a>

- Each node points only to its parent.

<a id="b3"></a>

![Diagram from Disjoint-set forest](../../assets/supfig/c085.svg)

<a id="b4"></a>

- `MAKE-SET`: make a single-node tree.

<a id="b5"></a>

- `UNION`: make one root a child of the other.

<a id="b6"></a>

- `FIND-SET`: follow pointers to the root.

<a id="b7"></a>

Not so good—could get a linear chain of nodes.

<a id="b8"></a>

### Great heuristics

<a id="b9"></a>

- <strong><em>Union by rank:</em></strong> make the root of the smaller tree (fewer nodes) a child of the root of the larger tree.

<a id="b10"></a>

- Don’t actually use <em>size</em>.

<a id="b11"></a>

- Use <em>rank</em>, which is an upper bound on height of node.

<a id="b12"></a>

- Make the root with the smaller rank into a child of the root with the larger rank.

<a id="b13"></a>

- <strong><em>Path compression: Find path</em></strong> = nodes visited during `FIND-SET` on the trip to the root. Make all nodes on the find path direct children of root.

<a id="b14"></a>

![Diagram from Disjoint-set forest](../../assets/supfig/c086.svg)

<a id="b15"></a>

Each node has two attributes, p (parent) and <em>rank</em>.

<a id="b16"></a>

```
MAKE-SET(x)
  x.p = x
  x.rank = 0
```

<a id="b17"></a>

```
UNION(x, y)
  LINK(FIND-SET(x), FIND-SET(y))
```

<a id="b18"></a>

```
LINK(x, y)
  if x.rank > y.rank
    y.p = x
  else x.p = y
    // If equal ranks, choose y as parent and increment its rank.
    if x.rank == y.rank
      y.rank = y.rank + 1
```

<a id="b19"></a>

```
FIND-SET(x)
  if x ≠ x.p  // not the root?
    x.p = FIND-SET(x.p)  // the root becomes the parent
  return x.p  // return the root
```

<a id="b20"></a>

`FIND-SET` makes a pass up to find the root, and a pass down as recursion unwinds to update each node on find path to point directly to root.

<a id="b21"></a>

### Running time

<a id="b22"></a>

If use both union by rank and path compression, O(m α(n)).

<a id="b23"></a>

α(n) is a <em>very</em> slowly growing function:

<a id="b24"></a>

| n | α(n) |
| --- | --- |
| 0–2 | 0 |
| 3 | 1 |
| 4–7 | 2 |
| 8–2047 | 3 |
| 2048–A<sub>4</sub>(1) | 4 |

<a id="b25"></a>

What’s A<sub>4</sub>(1)? See [Section 19.4](clrs-19-4.md), if you dare. It’s ≫ 10<sup>80</sup> ≈ # of atoms in observable universe.

<a id="b26"></a>

This bound is tight—there exists a sequence of operations that takes Ω(m α(n)) time.
