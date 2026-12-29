# Solution to Exercise 13.2-4

Source pages 308–309 · [中文](../zh/clrs-sup-2-s-13-2-4.md) · [目录](../目录.md)

[Question](clrs-13-2.md#b12)

<a id="b0"></a>

Since the exercise asks about binary search trees rather than the more specific red-black trees, we assume here that leaves are full-fledged nodes, and we ignore the sentinels.

<a id="b1"></a>

Taking the book’s hint, we start by showing that with at most n − 1 right rotations, any binary search tree can be converted into one that is just a right-going chain.

<a id="b2"></a>

The idea is simple. Let us define the <strong><em>right spine</em></strong> as the root and all descendants of the root that are reachable by following only <em>right</em> pointers from the root. A binary search tree that is just a right-going chain has all n nodes in the right spine.

<a id="b3"></a>

As long as the tree is not just a right spine, repeatedly find some node y on the right spine that has a non-leaf left child x and then perform a right rotation on y:

<a id="b4"></a>

![Diagram from Solution to Exercise 13.2-4](../../assets/supfig/c157.svg)

<a id="b5"></a>

(In the above figure, note that any of α, β, and γ can be an empty subtree.)

<a id="b6"></a>

Observe that this right rotation adds x to the right spine, and no other nodes leave the right spine. Thus, this right rotation increases the number of nodes in the right spine by 1. Any binary search tree starts out with at least one node—the root—in the right spine. Moreover, if there are any nodes not on the right spine, then at least one such node has a parent on the right spine. Thus, at most n − 1 right rotations are needed to put all nodes in the right spine, so that the tree consists of a single right-going chain.

<a id="b7"></a>

If we knew the sequence of right rotations that transforms an arbitrary binary search tree T to a single right-going chain T′, then by performing this sequence in reverse —turning each right rotation into its inverse left rotation—T′ would transform back into T.

<a id="b8"></a>

Therefore, here is how to transform any binary search tree T<sub>1</sub> into any other binary search tree T<sub>2</sub>. Let T′ be the unique right-going chain consisting of the nodes of T<sub>1</sub> (which is the same as the nodes of T<sub>2</sub>). Let r = ⟨r<sub>1</sub>, r<sub>2</sub>, …, r<sub>k</sub>⟩ be a sequence of right rotations that transforms T<sub>1</sub> to T′, and let r′ = ⟨r′<sub>1</sub>, r′<sub>2</sub>, …, r′<sub>k</sub>′⟩ be a sequence of right rotations that transforms T<sub>2</sub> to T′. We know that there exist sequences r and r′ with k, k′ ≤ n − 1. For each right rotation r′<sub>i</sub>, let l′<sub>i</sub> be the corresponding inverse left rotation. Then the sequence ⟨r<sub>1</sub>, r<sub>2</sub>, …, r<sub>k</sub>, l′<sub>k</sub>′, l′<sub>k</sub>′ <sub>−1</sub>, …, l′<sub>2</sub>, l′<sub>1</sub>⟩ transforms T<sub>1</sub> to T<sub>2</sub> in at most 2n − 2 rotations.
