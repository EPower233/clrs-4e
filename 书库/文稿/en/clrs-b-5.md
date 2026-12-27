# B.5 Trees

原版第 1503–1511 页 · [中文](../zh/clrs-b-5.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · B.5 树](../../references/clrs.pdf#page=701)

<a id="b0"></a>

As with graphs, there are many related, but slightly different, notions of trees. This section presents definitions and mathematical properties of several kinds of trees. [Sections 10.3](clrs-10-3.md) and [20.1](clrs-20-1.md) describe how to represent trees in computer memory.

<a id="b1"></a>

### B.5.1 Free trees

<a id="b2"></a>

As defined in [Section B.4](clrs-b-4.md), a <strong><em>free tree</em></strong> is a connected, acyclic, undirected graph. We often omit the adjective “free” when we say that a graph is a tree. If an undirected graph is acyclic but possibly disconnected, it is a [<strong><em>forest</em></strong>](../../original/0.pdf#page=1504). Many algorithms that work for trees also work for forests. [Figure B.4](clrs-b-5.md#b5)(a) shows a free tree, and [Figure B.4](clrs-b-5.md#b5)(b) shows a forest. The forest in [Figure B.4](clrs-b-5.md#b5)(b) is not a tree because it is not connected. The graph in [Figure B.4](clrs-b-5.md#b5)(c) is connected but neither a tree nor a forest, because it contains a cycle.

<a id="b3"></a>

The following theorem captures many important facts about free trees.

<a id="b4"></a>

> <strong><em>Theorem B.2 (Properties of free trees)</em></strong>

<a id="b5"></a>

![Figure B.4 (a) A free tree. (b) A forest. (c) A graph that contains a cycle and is ther…](../../assets/clrs/i21452.jpg)

<a id="b6"></a>

<strong>[Figure B.4](clrs-b-5.md#b5) (a)</strong> A free tree. <strong>(b)</strong> A forest. <strong>(c)</strong> A graph that contains a cycle and is therefore neither a tree nor a forest.

<a id="b7"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be an undirected graph. The following statements are equivalent.

<a id="b8"></a>

1\. <em>G</em> is a free tree.

<a id="b9"></a>

2\. Any two vertices in <em>G</em> are connected by a unique simple path.

<a id="b10"></a>

3\. <em>G</em> is connected, but if any edge is removed from <em>E</em>, the resulting graph is disconnected.

<a id="b11"></a>

4\. <em>G</em> is connected, and |<em>E</em>| = |<em>V</em> | − 1.

<a id="b12"></a>

5\. <em>G</em> is acyclic, and |<em>E</em>| = |<em>V</em> | − 1.

<a id="b13"></a>

6\. <em>G</em> is acyclic, but if any edge is added to <em>E</em>, the resulting graph contains a cycle.

<a id="b14"></a>

![Figure B.5 A step in the proof of Theorem B.2: if (1) G is a free tree, then (2) any tw…](../../assets/credC4/fig-B-5.svg)

<a id="b15"></a>

<strong>[Figure B.5](clrs-b-5.md#b14)</strong> A step in the proof of [Theorem B.2](clrs-b-5.md#b4): if (1) <em>G</em> is a free tree, then (2) any two vertices in <em>G</em> are connected by a unique simple path. Assume for the sake of contradiction that vertices <em>u</em> and <em>v</em> are connected by two distinct simple paths. These paths first diverge at vertex <em>w</em>, and they first reconverge at vertex <em>z</em>. The path <em>p</em>′ concatenated with the reverse of the path <em>p</em>″ forms a cycle, which yields the contradiction.

<a id="b16"></a>

<strong><em>Proof</em></strong> (1) ⇒ (2): Since a tree is connected, any two vertices in <em>G</em> are connected by at least one simple path. Suppose for the sake of contradiction that vertices <em>u</em> and <em>v</em> are connected by two distinct simple paths as shown in [Figure B.5](clrs-b-5.md#b14). Let <em>w</em> be the vertex at which the paths first diverge. That is, if we call the paths <em>p</em><sub>1</sub> and <em>p</em><sub>2</sub>, then <em>w</em> is the first vertex on both <em>p</em><sub>1</sub> and <em>p</em><sub>2</sub> whose successor on <em>p</em><sub>1</sub> is <em>x</em> and whose successor on <em>p</em><sub>2</sub> is <em>y</em>, where <em>x</em> ≠ <em>y</em>. Let <em>z</em> be the first vertex at which the paths reconverge, that is, <em>z</em> is the first vertex following <em>w</em> on <em>p</em><sub>1</sub> that is also on <em>p</em><sub>2</sub>. Let <em>p</em>′ = <em>w</em> → <em>x</em> ⇝ <em>z</em> be the subpath of <em>p</em><sub>1</sub> from <em>w</em> through <em>x</em> to <em>z</em>, so that $p_1=u\rightsquigarrow w\overset{p'}{\rightsquigarrow}z\rightsquigarrow v$, and let <em>p</em>″ = <em>w</em> → <em>y</em> ⇝ <em>z</em> be the subpath of <em>p</em><sub>2</sub> from <em>w</em> through <em>y</em> to <em>z</em>, so that $p_2=u\rightsquigarrow w\overset{p''}{\rightsquigarrow}z\rightsquigarrow v$. Paths <em>p</em>′ and <em>p</em>″ share no vertices except their endpoints. Then, as [Figure B.5](clrs-b-5.md#b14) shows, the path obtained by concatenating <em>p</em>′ and the reverse of <em>p</em>″ is a cycle, which contradicts our assumption that <em>G</em> is a tree. Thus, if <em>G</em> is a tree, there can be at most one simple path between two vertices.

<a id="b17"></a>

(2) ⇒ (3): If any two vertices in <em>G</em> are connected by a unique simple path, then <em>G</em> is connected. Let (<em>u</em>, <em>v</em>) be any edge in <em>E</em>. This edge is a path from <em>u</em> to <em>v</em>, and so it must be the unique path from <em>u</em> to <em>v</em>. If (<em>u</em>, <em>v</em>) were to be removed from <em>G</em>, there would be no path from <em>u</em> to <em>v</em>, and <em>G</em> would be disconnected.

<a id="b18"></a>

(3) ⇒ (4): By assumption, the graph <em>G</em> is connected, so [Exercise B.4-3](clrs-b-4.md#b26) gives that |<em>E</em>| ≥ |<em>V</em>| − 1. We prove |<em>E</em>| ≤ |<em>V</em>| − 1 by induction on |<em>V</em>|. The base cases are when |<em>V</em>| = 1 or |<em>V</em>| = 2, and in either case, |<em>E</em>| = |<em>V</em>| − 1. For the inductive step, suppose that |<em>V</em>| ≥ 3 for graph <em>G</em> and that any graph <em>G</em>′ = (<em>V</em>′, <em>E</em>′), where |<em>V</em>′| &lt; |<em>V</em>|, that satisfies (3) also satisfies |<em>E</em>′| ≤ |<em>V</em>′| − 1. Removing an arbitrary edge from <em>G</em> separates the graph into <em>k</em> ≥ 2 connected components (actually <em>k</em> = 2). Each component satisfies (3), or else <em>G</em> would not satisfy (3). Consider each connected component <em>V</em><sub><em>i</em></sub>, with edge set <em>E</em><sub><em>i</em></sub>, as a separate free tree. Then, because each connected component has fewer than |<em>V</em>| vertices, the inductive hypothesis implies that |<em>E</em><sub><em>i</em></sub>| ≤ |<em>V</em><sub><em>i</em></sub>| − 1. Thus, the number of edges in all <em>k</em> connected components combined is at most |<em>V</em>| − <em>k</em> ≤ |<em>V</em>| − 2. Adding in the removed edge yields |<em>E</em>| ≤ |<em>V</em>| − 1.

<a id="b19"></a>

(4) ⇒ (5): Suppose that <em>G</em> is connected and that |<em>E</em>| = |<em>V</em>| − 1. We must show that <em>G</em> is acyclic. Suppose that <em>G</em> has a cycle containing <em>k</em> vertices <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, … , <em>v</em><sub><em>k</em></sub>, and without loss of generality assume that this cycle is simple. Let <em>G</em><sub><em>k</em></sub> = (<em>V</em><sub><em>k</em></sub><em>, E</em><sub><em>k</em></sub>) be the subgraph of <em>G</em> consisting of the cycle, so that |<em>V</em><sub><em>k</em></sub>| = |<em>E</em><sub><em>k</em></sub>| = <em>k</em>. If <em>k</em> &lt; |<em>V</em>|, then because <em>G</em> is connected, there must be a vertex <em>v</em><sub><em>k</em>+1</sub>∈ <em>V</em> − <em>V</em><sub><em>k</em></sub> that is adjacent to some vertex <em>v</em><sub><em>i</em></sub> ∈ <em>V</em><sub><em>k</em></sub>. Define <em>G</em><sub><em>k</em>+1</sub> = (<em>V</em><sub><em>k</em>+1</sub>, <em>E</em><sub><em>k</em>+1</sub>) to be the subgraph of <em>G</em> with <em>V</em><sub><em>k</em>+1</sub> = <em>V</em><sub><em>k</em></sub> ∪ {<em>v</em><sub><em>k</em>+1</sub>} and <em>E</em><sub><em>k</em>+1</sub> = <em>E</em><sub><em>k</em></sub> ∪ {(<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>k</em>+1</sub>)}. Note that |<em>V</em><sub><em>k</em>+1</sub>| = |<em>E</em><sub><em>k</em>+1</sub>| = <em>k</em> + 1. If <em>k</em> + 1 &lt; |<em>V</em>|, then continue, defining <em>G</em><sub><em>k</em>+2</sub> in the same manner, and so forth, until we obtain <em>G</em><sub><em>n</em></sub> = (<em>V</em><sub><em>n</em></sub><em>, E</em><sub><em>n</em></sub>), where <em>n</em> = |<em>V</em>|, <em>V</em><sub><em>n</em></sub> = <em>V</em>, and |<em>E</em><sub><em>n</em></sub>| = |<em>V</em><sub><em>n</em></sub>| = |<em>V</em>|. Since <em>G</em><sub><em>n</em></sub> is a subgraph of <em>G</em>, we have <em>E</em><sub><em>n</em></sub> ⊆ <em>E</em>, and hence |<em>E</em>| ≥ |<em>E</em><sub><em>n</em></sub>| = |<em>V</em><sub><em>n</em></sub>| = |<em>V</em>|, which contradicts the assumption that |<em>E</em>| = |<em>V</em>| − 1. Thus, <em>G</em> is acyclic.

<a id="b20"></a>

(5) ⇒ (6): Suppose that <em>G</em> is acyclic and that |<em>E</em>| = |<em>V</em>| − 1. Let <em>k</em> be the number of connected components of <em>G</em>. Each connected component is a free tree by definition, and since (1) implies (5), the sum of all edges in all connected components of <em>G</em> is |<em>V</em>| − <em>k</em>. Consequently, <em>k</em> must equal 1, and <em>G</em> is in fact a tree. Since (1) implies (2), any two vertices in <em>G</em> are connected by a unique simple path. Thus, adding any edge to <em>G</em> creates a cycle.

<a id="b21"></a>

(6) ⇒ (1): Suppose that <em>G</em> is acyclic but that adding any edge to <em>E</em> creates a cycle. We must show that <em>G</em> is connected. Let <em>u</em> and <em>v</em> be arbitrary vertices in <em>G</em>. If <em>u</em> and <em>v</em> are not already adjacent, adding the edge (<em>u</em>, <em>v</em>) creates a cycle in which all edges but (<em>u</em>, <em>v</em>) belong to <em>G</em>. Thus, the cycle minus edge (<em>u</em>, <em>v</em>) must contain a path from <em>u</em> to <em>v</em>, and since <em>u</em> and <em>v</em> were chosen arbitrarily, <em>G</em> is connected. ▪

<a id="b22"></a>

### B.5.2 Rooted and ordered trees

<a id="b23"></a>

A <strong><em>rooted tree</em></strong> is a free tree in which one of the vertices is distinguished from the others. We call the distinguished vertex the <strong><em>root</em></strong> of the tree. We often refer to a vertex of a rooted tree as a [<strong><em>node</em></strong>](../../original/0.pdf#page=1507)<sup>5</sup> of the tree. [Figure B.6](clrs-b-5.md#b24)(a) shows a rooted tree on a set of 12 nodes with root 7.

<a id="b24"></a>

![Figure B.6 Rooted and ordered trees. (a) A rooted tree with height 4. The tree is drawn…](../../assets/clrs/i21466.jpg)

<a id="b25"></a>

<strong>[Figure B.6](clrs-b-5.md#b24)</strong> Rooted and ordered trees. <strong>(a)</strong> A rooted tree with height 4. The tree is drawn in a standard way: the root (node 7) is at the top, its children (nodes with depth 1) are beneath it, their children (nodes with depth 2) are beneath them, and so forth. If the tree is ordered, the relative left-to-right order of the children of a node matters; otherwise, it doesn’t. <strong>(b)</strong> Another rooted tree. As a rooted tree, it is identical to the tree in (a), but as an ordered tree it is different, since the children of node 3 appear in a different order.

<a id="b26"></a>

Consider a node <em>x</em> in a rooted tree <em>T</em> with root <em>r</em>. We call any node <em>y</em> on the unique simple path from <em>r</em> to <em>x</em> an <strong><em>ancestor</em></strong> of <em>x</em>. If <em>y</em> is an ancestor of <em>x</em>, then <em>x</em> is a <strong><em>descendant</em></strong> of <em>y</em>. (Every node is both an ancestor and a descendant of itself.) If <em>y</em> is an ancestor of <em>x</em> and <em>x</em> ≠ <em>y</em>, then <em>y</em> is a <strong><em>proper ancestor</em></strong> of <em>x</em> and <em>x</em> is a <strong><em>proper descendant</em></strong> of <em>y</em>. The <strong><em>subtree rooted at x</em></strong> is the tree induced by descendants of <em>x</em>, rooted at <em>x</em>. For example, the subtree rooted at node 8 in [Figure B.6](clrs-b-5.md#b24)(a) contains nodes 8, 6, 5, and 9.

<a id="b27"></a>

If the last edge on the simple path from the root <em>r</em> of a tree <em>T</em> to a node <em>x</em> is (<em>y</em>, <em>x</em>), then <em>y</em> is the <strong><em>parent</em></strong> of <em>x</em>, and <em>x</em> is a <strong><em>child</em></strong> of <em>y</em>. The root is the only node in <em>T</em> with no parent. If two nodes have the same parent, they are <strong><em>siblings</em></strong>. A node with no children is a <strong><em>leaf</em></strong> or <strong><em>external node</em></strong>. A nonleaf node is an <strong><em>internal node</em></strong>.

<a id="b28"></a>

The number of children of a node <em>x</em> in a rooted tree <em>T</em> is the <strong><em>degree</em></strong> of <em>x</em>.<sup>6</sup> The length of the simple path from the root <em>r</em> to a node <em>x</em> is the <strong><em>depth</em></strong> of <em>x</em> in <em>T</em>. A <strong><em>level</em></strong> of a tree consists of all nodes at the same depth. The <strong><em>height</em></strong> of a node in a tree is the number of edges on the longest simple downward path from the node to a leaf, and the height of a tree is the height of its root. The height of a tree is also equal to the largest depth of any node in the tree.

<a id="b29"></a>

An <strong><em>ordered tree</em></strong> is a rooted tree in which the children of each node are ordered. That is, if a node has <em>k</em> children, then there is a first child, a second child, and so on, up to and including a <em>k</em>th child. The two trees in [Figure B.6](clrs-b-5.md#b24) are different when considered to be ordered trees, but the same when considered to be just rooted trees.

<a id="b30"></a>

### B.5.3 Binary and positional trees

<a id="b31"></a>

We define binary trees recursively. A <strong><em>binary tree</em></strong> <em>T</em> is a structure defined on a finite set of nodes that either

<a id="b32"></a>

- contains no nodes, or

<a id="b33"></a>

- is composed of three disjoint sets of nodes: a <strong><em>root</em></strong> node, a binary tree called its <strong><em>left subtree</em></strong>, and a binary tree called its <strong><em>right subtree</em></strong>.

<a id="b34"></a>

The binary tree that contains no nodes is called the <strong><em>empty tree</em></strong> or <strong><em>null tree</em></strong>, sometimes denoted NIL. If the left subtree is nonempty, its root is called the <strong><em>left child</em></strong> of the root of the entire tree. Likewise, the root of a nonnull right subtree is the <strong><em>right child</em></strong> of the root of the entire tree. If a subtree is the null tree NIL, we say that the child is <strong><em>absent</em></strong> or <strong><em>missing</em></strong>. [Figure B.7](clrs-b-5.md#b37)(a) shows a binary tree.

<a id="b35"></a>

A binary tree is not simply an ordered tree in which each node has degree at most 2. For example, in a binary tree, if a node has just one child, the position of the child—whether it is the <strong><em>left child</em></strong> or the <strong><em>right child</em></strong>—matters. In an ordered tree, there is no distinguishing a sole child as being either left or right. [Figure B.7](clrs-b-5.md#b37)(b) shows a binary tree that differs from the tree in [Figure B.7](clrs-b-5.md#b37)(a) because of the position of one node. Considered as ordered trees, however, the two trees are identical.

<a id="b36"></a>

One way to represent the positioning information in a binary tree is by the internal nodes of an ordered tree, as shown in [Figure B.7](clrs-b-5.md#b37)(c). The idea is to replace each missing child in the binary tree with a node having no children. These leaf nodes are drawn as squares in the figure. The tree that results is a <strong><em>full binary tree</em></strong>: each node is either a leaf or has degree exactly 2. No nodes have degree 1. Consequently, the order of the children of a node preserves the position information.

<a id="b37"></a>

![Figure B.7 Binary trees. (a) A binary tree drawn in a standard way. The left child of a…](../../assets/clrs/i21478.jpg)

<a id="b38"></a>

<strong>[Figure B.7](clrs-b-5.md#b37)</strong> Binary trees. <strong>(a)</strong> A binary tree drawn in a standard way. The left child of a node is drawn beneath the node and to the left. The right child is drawn beneath and to the right. <strong>(b)</strong> A binary tree different from the one in (a). In (a), the left child of node 7 is 5 and the right child is absent. In (b), the left child of node 7 is absent and the right child is 5. As ordered trees, these trees are the same, but as binary trees, they are distinct. <strong>(c)</strong> The binary tree in (a) represented by the internal nodes of a full binary tree: an ordered tree in which each internal node has degree 2. The leaves in the tree are shown as squares.

<a id="b39"></a>

The positioning information that distinguishes binary trees from ordered trees extends to trees with more than two children per node. In a <strong><em>positional tree</em></strong>, the children of a node are labeled with distinct positive integers. The <em>i</em>th child of a node is <strong><em>absent</em></strong> if no child is labeled with integer <em>i</em>. A <strong><em>k-ary</em></strong> tree is a positional tree in which for every node, all children with labels greater than <em>k</em> are missing. Thus, a binary tree is a <em>k</em>-ary tree with <em>k</em> = 2.

<a id="b40"></a>

A <strong><em>complete k-ary tree</em></strong> is a <em>k</em>-ary tree in which all leaves have the same depth and all internal nodes have degree <em>k</em>. [Figure B.8](clrs-b-5.md#b43) shows a complete binary tree of height 3. How many leaves does a complete <em>k</em>-ary tree of height <em>h</em> have? The root has <em>k</em> children at depth 1, each of which has <em>k</em> children at depth 2, etc. Thus, the number of nodes at depth <em>d</em> is <em>k</em><sup><em>d</em></sup>. In a complete <em>k</em>-ary tree with height <em>h</em>, the leaves are at depth <em>h</em>, so that there are <em>k</em><sup><em>h</em></sup> leaves. Consequently, the height of a complete <em>k</em>-ary tree with <em>n</em> leaves is log<sub><em>k</em></sub><em>n</em>. A complete <em>k</em>-ary tree of height <em>h</em> has

<a id="b41"></a>

$$
\begin{aligned}1+k+k^2+\cdots+k^{h-1}&=\sum_{d=0}^{h-1}k^d\\&=\frac{k^h-1}{k-1}&&\text{(by equation (A.6) on page 1142)}\end{aligned}
$$

<a id="b42"></a>

internal nodes. Thus, a complete binary tree has 2<sup><em>h</em></sup> − 1 internal nodes.

<a id="b43"></a>

![Figure B.8 A complete binary tree of height 3 with 8 leaves and 7 internal nodes.](../../assets/clrs/i21483.jpg)

<a id="b44"></a>

<strong>[Figure B.8](clrs-b-5.md#b43)</strong> A complete binary tree of height 3 with 8 leaves and 7 internal nodes.

<a id="b45"></a>

### Exercises

<a id="b46"></a>

<strong>B.5-1</strong> Draw all the free trees composed of the three vertices <em>x</em>, <em>y</em>, and <em>z</em>. Draw all the rooted trees with nodes <em>x</em>, <em>y</em>, and <em>z</em> with <em>x</em> as the root. Draw all the ordered trees with nodes <em>x</em>, <em>y</em>, and <em>z</em> with <em>x</em> as the root. Draw all the binary trees with nodes <em>x</em>, <em>y</em>, and <em>z</em> with <em>x</em> as the root.

<a id="b47"></a>

<strong>B.5-2</strong> Let <em>G</em> = (<em>V</em>, <em>E</em>) be a directed acyclic graph in which there is a vertex <em>v</em><sub>0</sub> ∈ <em>V</em> such that there exists a unique path from <em>v</em><sub>0</sub> to every vertex <em>v</em> ∈ <em>V</em>. Prove that the undirected version of <em>G</em> forms a tree.

<a id="b48"></a>

<strong>B.5-3</strong> Show by induction that the number of degree-2 nodes in any nonempty binary tree is one less than the number of leaves. Conclude that the number of internal nodes in a full binary tree is one less than the number of leaves.

<a id="b49"></a>

<strong>B.5-4</strong> Prove that for any integer <em>k</em> ≥ 1, there is a full binary tree with <em>k</em> leaves.

<a id="b50"></a>

<strong>B.5-5</strong> Use induction to show that a nonempty binary tree with <em>n</em> nodes has height at least ⌊lg <em>n</em>⌋.

<a id="b51"></a>

<strong>★ B.5-6</strong> The <strong><em>internal path length</em></strong> of a full binary tree is the sum, taken over all internal nodes of the tree, of the depth of each node. Likewise, the <strong><em>external path length</em></strong> is the sum, taken over all leaves of the tree, of the depth of each leaf. Consider a full binary tree with <em>n</em> internal nodes, internal path length <em>i</em>, and external path length <em>e</em>. Prove that <em>e</em> = <em>i</em> + 2<em>n</em>.

<a id="b52"></a>

<strong>★ B.5-7</strong> Associate a “weight” <em>w</em>(<em>x</em>) = 2<sup>−<em>d</em></sup> with each leaf <em>x</em> of depth <em>d</em> in a binary tree <em>T</em>, and let <em>L</em> be the set of leaves of <em>T</em>. Prove the <strong><em>Kraft inequality</em></strong>: Σ<sub><em>x</em>∈<em>L</em></sub> <em>w</em>(<em>x</em>) ≤ 1.

<a id="b53"></a>

<strong>★ B.5-8</strong> Show that if <em>L</em> ≥ 2, then every binary tree with <em>L</em> leaves contains a subtree having between <em>L</em>/3 and 2<em>L</em>/3 leaves, inclusive.
