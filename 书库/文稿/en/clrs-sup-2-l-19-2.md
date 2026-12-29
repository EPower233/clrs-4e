# Operations

Source pages 465–466 · [中文](../zh/clrs-sup-2-l-19-2.md) · [目录](../目录.md)

[Textbook](clrs-19-1.md#b0)

<a id="b0"></a>

- `MAKE-SET`(x): make a new set S<sub>i</sub> = {x}, and add S<sub>i</sub> to 𝓢.

<a id="b1"></a>

- `UNION`(x, y): if x ∈ S<sub>x</sub>, y ∈ S<sub>y</sub>, then 𝓢 = 𝓢 − S<sub>x</sub> − S<sub>y</sub> ∪ {S<sub>x</sub> ∪ S<sub>y</sub>}.

<a id="b2"></a>

- Representative of new set is any member of S<sub>x</sub> ∪ S<sub>y</sub>, often the representative of one of S<sub>x</sub> and S<sub>y</sub>.

<a id="b3"></a>

- Destroys S<sub>x</sub> and S<sub>y</sub> (since sets must be disjoint).

<a id="b4"></a>

- `FIND-SET`(x): return representative of set containing x.

<a id="b5"></a>

Analysis in terms of:

<a id="b6"></a>

- n = # of elements = # of `MAKE-SET` operations,

<a id="b7"></a>

- m = total # of operations.

<a id="b8"></a>

#### Analysis

<a id="b9"></a>

- Since `MAKE-SET` counts toward total # of operations, m ≥ n.

<a id="b10"></a>

- Can have at most n − 1 `UNION` operations, since after n − 1 `UNIONs`, only 1 set remains.

<a id="b11"></a>

- Assume that the first n operations are `MAKE-SET` (helpful for analysis, usually not really necessary).

<a id="b12"></a>

#### Application

<a id="b13"></a>

Dynamic connected components.

<a id="b14"></a>

For a graph G = (V, E), vertices u, v are in same connected component if and only if there’s a path between them.

<a id="b15"></a>

- Connected components partition vertices into equivalence classes.

<a id="b16"></a>

```
CONNECTED-COMPONENTS(G)
  for each vertex v ∈ G.V
    MAKE-SET(v)
  for each edge (u, v) ∈ G.E
    if FIND-SET(u) ≠ FIND-SET(v)
      UNION(u, v)
```

<a id="b17"></a>

```
SAME-COMPONENT(u, v)
  if FIND-SET(u) == FIND-SET(v)
    return TRUE
  else return FALSE
```

<a id="b18"></a>

#### Note

<a id="b19"></a>

If actually implementing connected components,

<a id="b20"></a>

- each vertex needs a handle to its object in the disjoint-set data structure,

<a id="b21"></a>

- each object in the disjoint-set data structure needs a handle to its vertex.
