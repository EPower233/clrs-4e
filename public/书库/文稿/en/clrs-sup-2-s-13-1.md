# Solution to Problem 13-1

Source pages 315–317 · [中文](../zh/clrs-sup-2-s-13-1.md) · [目录](../目录.md)

[Question](clrs-13-problems.md#b0)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

<strong><em>a.</em></strong> When inserting a node, all nodes on the path from the root to the added node (a new leaf) must change, since the need for a new child pointer propagates up from the new node to all of its ancestors.

<a id="b2"></a>

When deleting node z, three possibilities may occur:

<a id="b3"></a>

- If z has at most one child, then z will be spliced out, so that all ancestors of z must be changed. (As with insertion, the need for a new child pointer propagates up from the removed node.)

<a id="b4"></a>

- If z has two children and its successor y is z’s right child, then replace z by y, so that all ancestors of z must be changed (i.e., the same as if z has at most one child).

<a id="b5"></a>

- If z has two children and its successor y is not z’s right child, then replace z by y and replace y by y’s right child x. Since y and z are ancestors of x, all ancestors of y must be changed.

<a id="b6"></a>

Since there is no parent attribute, no other nodes need to be changed.

<a id="b7"></a>

<strong><em>b.</em></strong> Here are two ways to write `PERSISTENT-TREE-INSERT`. The first is a version of `TREE-INSERT`, modified to create new nodes along the path to where the new node will go without using parent attributes.

<a id="b8"></a>

```
PERSISTENT-TREE-INSERT(T, z)
  create a new persistent binary search tree T′
  T′.root = COPY-NODE(T.root)
  y = NIL
  x = T′.root
  while x ≠ NIL
    y = x
    if z.key < x.key
      x = COPY-NODE(x.left)
      y.left = x
    else x = COPY-NODE(x.right)
      y.right = x
  if y == NIL
    new-root = z
  elseif z.key < y.key
    y.left = z
  else y.right = z
  return T′
```

<a id="b9"></a>

The second uses a recursive subroutine, `PERSISTENT-SUBTREE-INSERT`(r, z) that inserts node z into the subtree rooted at node r in T, copying nodes as needed, and returning either node z or the copy in T′ of node r.

<a id="b10"></a>

```
PERSISTENT-TREE-INSERT(T, z)
  create a new persistent binary search tree T′
  T′.root = PERSISTENT-SUBTREE-INSERT(T.root, z)
  return T′
```

<a id="b11"></a>

```
PERSISTENT-SUBTREE-INSERT(r, z)
  if r == NIL
    x = z
  else x = COPY-NODE(r)
    if z.key < r.key
      x.left = PERSISTENT-SUBTREE-INSERT(r.left, z)
    else x.right = PERSISTENT-SUBTREE-INSERT(r.right, z)
  return x
```

<a id="b12"></a>

<strong><em>c.</em></strong> Like `TREE-INSERT`, `PERSISTENT-TREE-INSERT` does a constant amount of work at each node along the path from the root to the new node. Since the length of the path is at most h, it takes O(h) time.

<a id="b13"></a>

Since it allocates a new node (a constant amount of space) for each ancestor of the inserted node, it also needs O(h) space.

<a id="b14"></a>

<strong><em>d.</em></strong> If there were parent attributes, then because of the new root, every node of the tree would have to be copied when a new node is inserted. To see why, observe that the children of the root would change to point to the new root, then their children would change to point to them, and so on. Since there are n nodes, this change would cause insertion to create Ω(n) new nodes and to take Ω(n) time.

<a id="b15"></a>

<strong><em>e.</em></strong> From parts (a) and (c), we know that insertion into a persistent binary search tree of height h, like insertion into an ordinary binary search tree, takes worst-case time O(h). A red-black tree has h = O(lg n), so that insertion into an ordinary red-black tree takes O(lg n) time. We need to show that if the red-black tree is persistent, insertion can still be done in O(lg n) time. (We’ll look at deletion a little later.) To do so, we will need to show two things:

<a id="b16"></a>

- How to still find the parent pointers that are needed in O(1) time without using a parent attribute. We cannot use a parent attribute because a persistent tree with parent attributes requires Ω(n) time for insertion (by part (d)).

<a id="b17"></a>

- That the additional node changes made during red-black tree operations (by rotation and recoloring) don’t cause more than O(lg n) additional nodes to change.

<a id="b18"></a>

Here is how to find each parent pointer needed during insertion in O(1) time without having a parent attribute. To insert into a red-black tree, we call RB-`INSERT`, which in turn calls `RB-INSERT-FIXUP`. Make the same changes to `RB-INSERT` as we made to `TREE-INSERT` for persistence. Additionally, as `RB-INSERT` walks down the tree to find the place to insert the new node, have it build a stack of the nodes it traverses and pass this stack to `RB-INSERT-FIXUP`. `RB-INSERT-FIXUP` needs parent pointers to walk back up the same path, and at any given time it needs parent pointers only to find the parent and grandparent of the node it is working on. As `RB-INSERT-FIXUP` moves up the stack of parents, it needs only parent pointers that are at known locations a constant distance away in the stack. Thus, the parent information can be found in O(1) time, just as if it were stored in a parent attribute.

<a id="b19"></a>

Rotation and recoloring change nodes as follows:

<a id="b20"></a>

- `RB-INSERT-FIXUP` performs at most two rotations, and each rotation updates the child pointers in three nodes (the node being rotated around, that node’s parent, and one of the children of the node being rotated around). Thus, at most six nodes are directly modified by rotation during `RB-INSERT-FIXUP`. In a persistent tree, all ancestors of a changed node are copied, so that `RB-INSERT-FIXUP`’s rotations take O(lg n) time to change nodes due to rotation. (Actually, the changed nodes in this case share a single O(lg n)-length path of ancestors.)

<a id="b21"></a>

- `RB-INSERT-FIXUP` recolors some of the inserted node’s ancestors, which are being changed anyway in persistent insertion, and some children of ancestors (the “uncles” referred to in the algorithm description). There are O(lg n) ancestors, hence O(lg n) color changes of uncles. Recoloring uncles doesn’t cause any additional node changes due to persistence, because the ancestors of the uncles are the same nodes (ancestors of the inserted node) that are being changed anyway due to persistence. Thus, recoloring does not affect the O(lg n) running time, even with persistence.

<a id="b22"></a>

We could show similarly that deletion in a persistent tree also takes worst-case time O(h).

<a id="b23"></a>

- We already saw in part (a) that O(h) nodes change.

<a id="b24"></a>

- We could write a persistent `RB-DELETE` procedure that runs in O(h) time, analogous to the changes we made for persistence in insertion. But to do so without using parent pointers, the procedure needs to walk down the tree to the deepest node being changed, to build up a stack of parents as discussed above for insertion. This walk relies on keys being distinct.

<a id="b25"></a>

Then the problem of showing that deletion needs only O(lg n) time in a persistent red-black tree is the same as for insertion.

<a id="b26"></a>

- As for insertion, we can show that the parents needed by `RB-DELETE-FIXUP` can be found in O(1) time (using the same technique as for insertion).

<a id="b27"></a>

- Also, `RB-DELETE-FIXUP` performs at most three rotations, which as discussed above for insertion requires O(lg n) time to change nodes due to persistence. It also makes O(lg n) color changes, which (as for insertion) take only O(lg n) time to change ancestors due to persistence, because the number of copied nodes is O(lg n).
