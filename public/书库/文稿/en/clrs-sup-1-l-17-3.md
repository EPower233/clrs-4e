# Methodology for augmenting a data structure

Source pages 206–207 · [中文](../zh/clrs-sup-1-l-17-3.md) · [目录](../目录.md)

[Textbook](clrs-17-2.md#b0)

<a id="b0"></a>

1\. Choose an underlying data structure.

<a id="b1"></a>

2\. Determine additional information to maintain.

<a id="b2"></a>

3\. Verify that you can maintain additional information for existing data structure operations.

<a id="b3"></a>

4\. Develop new operations.

<a id="b4"></a>

Don’t need to do these steps in strict order! Usually do a little of each, in parallel.

<a id="b5"></a>

How did we do them for OS trees?

<a id="b6"></a>

1\. red-black tree.

<a id="b7"></a>

2\. x.size.

<a id="b8"></a>

3\. Showed how to maintain <em>size</em> during insert and delete.

<a id="b9"></a>

4\. Developed `OS-SELECT` and `OS-RANK`.

<a id="b10"></a>

Red-black trees are particularly amenable to augmentation.

<a id="b11"></a>

#### Theorem

<a id="b12"></a>

Augment a red-black tree with attribute f, where x.f can be computed in O(1) time based only on information in x, x.left, and x.right (including x.left.f and x.right.f). Then can maintain values of f in all nodes during insert and delete without affecting O(lg n) performance.

<a id="b13"></a>

<strong><em>Proof</em></strong> Since x.f depends only on x and its children, altering information in x propagates changes only upward (to x.p, x.p.p, x.p.p.p, …, root).

<a id="b14"></a>

Height = O(lg n) ⇒ O(lg n) updates, at O(1) each.

<a id="b15"></a>

#### Insertion

<a id="b16"></a>

Insert a node as child of existing node. Even if can’t update f on way down, can go up from inserted node to update f. During fixup, only changes come from color changes (no effect on f) and rotations. Each rotation affects f of ≤ 3 nodes (x,y, and parent), and can recompute each in O(1) time. Then, if necessary, propagate changes up the tree. Therefore, O(lg n) time per rotation. Since ≤ 2 rotations, O(lg n) time to update f during fixup.

<a id="b17"></a>

#### Delete

<a id="b18"></a>

When removing a node, need to update f for all its ancestors. Might first need to update f for two of its descendants (r and y in [Figure 12.4](clrs-12-3.md#b14)). Fixup has ≤ 3 rotations. O(lg n) per rotation to propagate changes up to the root ⇒ O(lg n) to update f during fixup. (theorem) ∎

<a id="b19"></a>

For some attributes, can get away with O(1) per rotation. Example: <em>size</em> attribute.

<a id="b20"></a>

#### Advantage of red-black trees

<a id="b21"></a>

If an update after rotation requires traversing up to the root, then each rotation costs O(lg n) instead of O(1). Because insertion and deletion in red-black trees bound the number of rotations to a constant, get O(lg n) time per insertion or deletion in the above theorem.

<a id="b22"></a>

There are other balanced-tree schemes that can have Θ(lg n) rotations per operation (example: AVL trees, [Problem 13-3](clrs-13-problems.md#b20)). If each rotation costs Θ(lg n), operations could take Θ(lg<sup>2</sup> n) time.
