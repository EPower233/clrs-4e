# Problems

Source pages 709–713 · [中文](../zh/clrs-19-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>19-1 Offline minimum</em></strong>

[Solution](clrs-sup-3-s-19-1.md#b0) · [Manual](clrs-sup-2-s-19-1.md#b0)

<a id="b1"></a>

In the <strong><em>offline minimum problem</em></strong>, you maintain a dynamic set <em>T</em> of elements from the domain {1, 2, … , <em>n</em>} under the operations INSERT and EXTRACT-MIN. The input is a sequence <em>S</em> of <em>n</em> INSERT and <em>m</em> EXTRACT-MIN calls, where each key in {1, 2, … , <em>n</em>} is inserted exactly once. Your goal is to determine which key is returned by each EXTRACT-MIN call. Specifically, you must fill in an array <em>extracted</em>\[1: <em>m</em>\], where for <em>i</em> = 1, 2, … , <em>m</em>, <em>extracted</em>\[<em>i</em>\] is the key returned by the <em>i</em>th EXTRACT-MIN call. The problem is “offline” in the sense that you are allowed to process the entire sequence <em>S</em> before determining any of the returned keys.

<a id="b2"></a>

<strong><em>a.</em></strong> Consider the following instance of the offline minimum problem, in which each operation INSERT(<em>i</em>) is represented by the value of <em>i</em> and each EXTRACT-MIN is represented by the letter E:

<a id="b3"></a>

4, 8, E, 3, E, 9, 2, 6, E, E, E, 1, 7, E, 5.

<a id="b4"></a>

Fill in the correct values in the <em>extracted</em> array.

<a id="b5"></a>

To develop an algorithm for this problem, break the sequence <em>S</em> into homogeneous subsequences. That is, represent <em>S</em> by

<a id="b6"></a>

I<sub>1</sub>, E, I<sub>2</sub>, E, I<sub>3</sub>, … , I<sub><em>m</em></sub>, E, I<sub><em>m</em>+1</sub>,

<a id="b7"></a>

where each E represents a single EXTRACT-MIN call and each I<sub><em>j</em></sub> represents a (possibly empty) sequence of INSERT calls. For each subsequence I<sub><em>j</em></sub>, initially place the keys inserted by these operations into a set <em>K</em><sub><em>j</em></sub>, which is empty if I<sub><em>j</em></sub> is empty. Then execute the OFFLINE-MINIMUM procedure.

<a id="b8"></a>

```
OFFLINE-MINIMUM(m, n)
1  for i = 1 to n
2      determine j such that i ∈ K_{j}
3      if j ≠ m + 1
4          extracted[j] = i
5          let l be the smallest value greater than j for which set K_{l} exists
6          K_{l} = K_{j} ∪ K_{l}, destroying K_{j}
7  return extracted
```

<a id="b9"></a>

<strong><em>b.</em></strong> Argue that the array <em>extracted</em> returned by OFFLINE-MINIMUM is correct.

<a id="b10"></a>

<strong><em>c.</em></strong> Describe how to implement OFFLINE-MINIMUM efficiently with a disjoint-set data structure. Give as tight a bound as you can on the worst-case running time of your implementation.

<a id="b11"></a>

<strong><em>19-2 Depth determination</em></strong>

[Solution](clrs-sup-3-s-19-2.md#b0) · [Manual](clrs-sup-2-s-19-2.md#b0)

<a id="b12"></a>

In the <strong><em>depth-determination problem</em></strong>, you maintain a forest ℱ = {<em>T</em><sub><em>i</em></sub>} of rooted trees under three operations:

<a id="b13"></a>

MAKE-TREE(<em>v</em>) creates a tree whose only node is <em>v</em>.

<a id="b14"></a>

FIND-DEPTH(<em>v</em>) returns the depth of node <em>v</em> within its tree.

<a id="b15"></a>

GRAFT(<em>r</em>, <em>v</em>) makes node <em>r</em>, which is assumed to be the root of a tree, become the child of node <em>v</em>, which is assumed to be in a different tree from <em>r</em> but may or may not itself be a root.

<a id="b16"></a>

<strong><em>a.</em></strong> Suppose that you use a tree representation similar to a disjoint-set forest: <em>v</em>.<em>p</em> is the parent of node <em>v</em>, except that <em>v</em>.<em>p</em> = <em>v</em> if <em>v</em> is a root. Suppose further that you implement GRAFT(<em>r</em>, <em>v</em>) by setting <em>r</em>.<em>p</em> = <em>v</em> and FIND-DEPTH(<em>v</em>) by following the find path from <em>v</em> up to the root, returning a count of all nodes other than <em>v</em> encountered. Show that the worst-case running time of a sequence of <em>m</em> MAKE-TREE, FIND-DEPTH, and GRAFT operations is Θ(<em>m</em><sup>2</sup>).

<a id="b17"></a>

By using the union-by-rank and path-compression heuristics, you can reduce the worst-case running time. Use the disjoint-set forest 𝒮 = {<em>S</em><sub><em>i</em></sub>}, where each set <em>S</em><sub><em>i</em></sub> (which is itself a tree) corresponds to a tree <em>T</em><sub><em>i</em></sub> in the forest ℱ. The tree structure within a set <em>S</em><sub><em>i</em></sub>, however, does not necessarily correspond to that of <em>T</em><sub><em>i</em></sub>. In fact, the implementation of <em>S</em><sub><em>i</em></sub> does not record the exact parent-child relationships but nevertheless allows you to determine any node’s depth in <em>T</em><sub><em>i</em></sub>.

<a id="b18"></a>

The key idea is to maintain in each node <em>v</em> a “pseudodistance” <em>v</em>.<em>d</em>, which is defined so that the sum of the pseudodistances along the simple path from <em>v</em> to the root of its set <em>S</em><sub><em>i</em></sub> equals the depth of <em>v</em> in <em>T</em><sub><em>i</em></sub>. That is, if the simple path from <em>v</em> to its root in <em>S</em><sub><em>i</em></sub> is <em>v</em><sub>0</sub>, <em>v</em><sub>1</sub>, … , <em>v</em><sub><em>k</em></sub>, where <em>v</em><sub>0</sub> = <em>v</em> and <em>v</em><sub><em>k</em></sub> is <em>S</em><sub><em>i</em></sub>’s root, then the depth of <em>v</em> in <em>T</em><sub><em>i</em></sub> is ∑<sub>j=0</sub><sup>k</sup> v<sub>j</sub>.d.

<a id="b19"></a>

<strong><em>b.</em></strong> Give an implementation of MAKE-TREE.

<a id="b20"></a>

<strong><em>c.</em></strong> Show how to modify FIND-SET to implement FIND-DEPTH. Your implementation should perform path compression, and its running time should be linear in the length of the find path. Make sure that your implementation updates pseudodistances correctly.

<a id="b21"></a>

<strong><em>d.</em></strong> Show how to implement GRAFT(<em>r</em>, <em>v</em>), which combines the sets containing <em>r</em> and <em>v</em>, by modifying the UNION and LINK procedures. Make sure that your implementation updates pseudodistances correctly. Note that the root of a set <em>S</em><sub><em>i</em></sub> is not necessarily the root of the corresponding tree <em>T</em><sub><em>i</em></sub>.

<a id="b22"></a>

<strong><em>e.</em></strong> Give a tight bound on the worst-case running time of a sequence of <em>m</em> MAKE-TREE, FIND-DEPTH, and GRAFT operations, <em>n</em> of which are MAKE-TREE operations.

<a id="b23"></a>

<strong><em>19-3 Tarjan’s offline lowest-common-ancestors algorithm</em></strong>

<a id="b24"></a>

The <strong><em>lowest common ancestor</em></strong> of two nodes <em>u</em> and <em>v</em> in a rooted tree <em>T</em> is the node <em>w</em> that is an ancestor of both <em>u</em> and <em>v</em> and that has the greatest depth in <em>T</em>. In the <strong><em>offline lowest-common-ancestors problem</em></strong>, you are given a rooted tree <em>T</em> and an arbitrary set <em>P</em> = {{<em>u</em>, <em>v</em>}} of unordered pairs of nodes in <em>T</em>, and you wish to determine the lowest common ancestor of each pair in <em>P</em>.

<a id="b25"></a>

To solve the offline lowest-common-ancestors problem, the [LCA](clrs-19-problems.md#b28) procedure performs a tree walk of <em>T</em> with the initial call LCA(<em>T</em>.<em>root</em>). Assume that each node is colored WHITE prior to the walk.

<a id="b26"></a>

<strong><em>a.</em></strong> Argue that line 10 executes exactly once for each pair {<em>u</em>, <em>v</em>} ∈ <em>P</em>.

<a id="b27"></a>

<strong><em>b.</em></strong> Argue that at the time of the call LCA(<em>u</em>), the number of sets in the disjoint-set data structure equals the depth of <em>u</em> in <em>T</em>.

<a id="b28"></a>

```
LCA(u)
 1  MAKE-SET(u)
 2  FIND-SET(u).ancestor = u
 3  for each child v of u in T
 4      LCA(v)
 5      UNION(u, v)
 6      FIND-SET(u).ancestor = u
 7  u.color = BLACK
 8  for each node v such that {u, v} ∈ P
 9      if v.color == BLACK
10          print “The lowest common ancestor of” u “and” v “is” FIND-SET(v).ancestor
```

<a id="b29"></a>

<strong><em>c.</em></strong> Prove that LCA correctly prints the lowest common ancestor of <em>u</em> and <em>v</em> for each pair {<em>u</em>, <em>v</em>} ∈ <em>P</em>.

<a id="b30"></a>

<strong><em>d.</em></strong> Analyze the running time of LCA, assuming that you use the implementation of the disjoint-set data structure in [Section 19.3](clrs-19-3.md).
