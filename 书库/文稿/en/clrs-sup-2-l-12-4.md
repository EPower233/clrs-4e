# Insertion and deletion

Source pages 275–279 · [中文](../zh/clrs-sup-2-l-12-4.md) · [目录](../目录.md)

[Textbook](clrs-12-3.md#b0)

<a id="b0"></a>

Insertion and deletion allow the dynamic set represented by a binary search tree to change. The binary-search-tree property must hold after the change. Insertion is more straightforward than deletion.

<a id="b1"></a>

### Insertion

<a id="b2"></a>

```
TREE-INSERT(T, z)
  x = T.root  // node being compared with z
  y = NIL  // y will be parent of z
  while x ≠ NIL  // descend until reaching a leaf
    y = x
    if z.key < x.key
      x = x.left
    else x = x.right
  z.p = y  // found the location—insert z with parent y
  if y == NIL
    T.root = z  // tree T was empty
  elseif z.key < y.key
    y.left = z
  else y.right = z
```

<a id="b3"></a>

- To insert value v into the binary search tree, the procedure is given node z, with z.key already filled in, z.left = `NIL`, and z.right = `NIL`.

<a id="b4"></a>

- Beginning at root of the tree, trace a downward path, maintaining two pointers.

<a id="b5"></a>

- Pointer x: traces the downward path.

<a id="b6"></a>

- Pointer y: “trailing pointer” to keep track of parent of x.

<a id="b7"></a>

- Traverse the tree downward by comparing x.key with z.key, and move to the left or right child accordingly.

<a id="b8"></a>

- When x is `NIL`, it is at the correct position for node z.

<a id="b9"></a>

- Compare z.key with y.key, and insert z at either y’s <em>left</em> or <em>right</em>, appropriately.

<a id="b10"></a>

#### Example

<a id="b11"></a>

Run `TREE-INSERT`(T, C) on the first sample binary search tree. Result:

<a id="b12"></a>

![Diagram from Insertion and deletion](../../assets/supfig/c039.svg)

<a id="b13"></a>

#### Time

<a id="b14"></a>

Same as `TREE-SEARCH`. On a tree of height h, procedure takes O(h) time.

<a id="b15"></a>

`TREE-INSERT` can be used with `INORDER-TREE-WALK` to sort a given set of numbers. (See [Exercise 12.3-3](clrs-12-3.md#b33).)

<a id="b16"></a>

### Deletion

<a id="b17"></a>

> \[Deletion from a binary search tree changed in the third edition. In the first two editions, when the node z passed to `TREE-DELETE` had two children, z’s successor y was the node actually removed, with y’s contents copied into z. The problem with that approach is that if there are external pointers into the binary search tree, then a pointer to y from outside the binary search tree becomes stale. In the third edition, the node z passed to `TREE-DELETE` is always the node actually removed, so that all external pointers to nodes other than z remain valid. The fourth edition keeps the same treatment from the third edition.\]

<a id="b18"></a>

Conceptually, deleting node z from binary search tree T has three cases:

<a id="b19"></a>

1\. If z has no children, just remove it by changing z’s parent to point to `NIL` instead of to z.

<a id="b20"></a>

2\. If z has just one child, then make that child take z’s position in the tree by changing z’s parent to point to z’s child instead of to z, dragging the child’s subtree along.

<a id="b21"></a>

3\. If z has two children, then find z’s successor y and replace z by y in the tree. y must be in z’s right subtree and have no left child. The rest of z’s original right subtree becomes y’s new right subtree, and z’s left subtree becomes y’s new left subtree.

<a id="b22"></a>

This case is a little tricky because the exact sequence of steps taken depends on whether y is z’s right child.

<a id="b23"></a>

The code organizes the cases a bit differently. Since it will move subtrees around within the binary search tree, it uses a subroutine, `TRANSPLANT`, to replace one subtree as the child of its parent by another subtree.

<a id="b24"></a>

```
TRANSPLANT(T, u, v)
  if u.p == NIL
    T.root = v
  elseif u == u.p.left
    u.p.left = v
  else u.p.right = v
  if v ≠ NIL
    v.p = u.p
```

<a id="b25"></a>

`TRANSPLANT`(T, u, v) replaces the subtree rooted at u by the subtree rooted at v:

<a id="b26"></a>

- Makes u’s parent become v’s parent (unless u is the root, in which case it makes v the root).

<a id="b27"></a>

- u’s parent gets v as either its left or right child, depending on whether u was a left or right child.

<a id="b28"></a>

- Doesn’t update v.left or v.right, leaving that up to `TRANSPLANT`’s caller.

<a id="b29"></a>

`TREE-DELETE`(T, z) has four cases when deleting node z from binary search tree T:

<a id="b30"></a>

- If z has no left child, replace z by its right child. The right child may or may not be `NIL`. (If z’s right child is `NIL`, then this case handles the situation in which z has no children.)

<a id="b31"></a>

![Diagram from Insertion and deletion](../../assets/supfig/c152.svg)

<a id="b32"></a>

- If z has just one child, and that child is its left child, then replace z by its left child.

<a id="b33"></a>

![Diagram from Insertion and deletion](../../assets/supfig/c153.svg)

<a id="b34"></a>

- Otherwise, z has two children. Find z’s successor y. y must lie in z’s right subtree and have no left child. (The solution to [Exercise 12.2-5](clrs-12-2.md#b34) on page 12-13 of this manual shows why.)

<a id="b35"></a>

Goal is to replace z by y, splicing y out of its current location.

<a id="b36"></a>

- If y is z’s right child, replace z by y and leave y’s right child alone.

<a id="b37"></a>

![Diagram from Insertion and deletion](../../assets/supfig/c042.svg)

<a id="b38"></a>

- Otherwise, y lies within z’s right subtree but is not the root of this subtree. Replace y by its own right child. Then replace z by y.

<a id="b39"></a>

![Diagram from Insertion and deletion](../../assets/supfig/c043.svg)

<a id="b40"></a>

```
TREE-DELETE(T, z)
  if z.left == NIL
    TRANSPLANT(T, z, z.right)  // replace z by its right child
  elseif z.right == NIL
    TRANSPLANT(T, z, z.left)  // replace z by its left child
  else y = TREE-MINIMUM(z.right)  // y is z’s successor
    if y ≠ z.right  // is y farther down the tree?
      TRANSPLANT(T, y, y.right)  // replace y by its right child
      y.right = z.right  // z’s right child becomes
      y.right.p = y  //  y’s right child
    TRANSPLANT(T, z, y)  // replace z by its successor y
    y.left = z.left  // and give z’s left child to y,
    y.left.p = y  //  which had no left child
```

<a id="b41"></a>

Note that the last three lines execute when z has two children, regardless of whether y is z’s right child.

<a id="b42"></a>

#### Example

<a id="b43"></a>

On this binary search tree T,

<a id="b44"></a>

![Diagram from Insertion and deletion](../../assets/supfig/c044.svg)

<a id="b45"></a>

run the following. \[You can either start with the original tree each time or start with the result of the previous call. The tree is designed so that either way will elicit all four cases.\]

<a id="b46"></a>

- `TREE-DELETE`(T, I) shows the case in which the node deleted has no left child.

<a id="b47"></a>

- `TREE-DELETE`(T, G) shows the case in which the node deleted has a left child but no right child.

<a id="b48"></a>

- `TREE-DELETE`(T, K) shows the case in which the node deleted has both children and its successor is its right child.

<a id="b49"></a>

- `TREE-DELETE`(T, B) shows the case in which the node deleted has both children and its successor is not its right child.

<a id="b50"></a>

#### Time

<a id="b51"></a>

O(h), on a tree of height h. Everything is O(1) except for the call to `TREE-MINIMUM`.

<a id="b52"></a>

> \[We’ve been analyzing running time in terms of h (the height of the binary search tree), instead of n (the number of nodes in the tree).

<a id="b53"></a>

- Problem: Worst case for binary search tree is Θ(n)—no better than linked list.

<a id="b54"></a>

- Solution: Guarantee small height (balanced tree)—h = O(lg n).

<a id="b55"></a>

In later chapters, by varying the properties of binary search trees, we will be able to analyze running time in terms of n.

<a id="b56"></a>

- Method: Restructure the tree if necessary. Nothing special is required for querying, but there may be extra work when changing the structure of the tree (inserting or deleting).

<a id="b57"></a>

Red-black trees are a special class of binary trees that avoids the worst-case behavior of O(n) that we can see in “plain” binary search trees. Red-black trees are covered in detail in [Chapter 13](clrs-13.md).\]
