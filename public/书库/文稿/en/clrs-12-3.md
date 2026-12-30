# 12.3 Insertion and deletion

Source pages 429–436 · [中文](../zh/clrs-12-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-12-4.md#b0) · [Manual](clrs-sup-2-l-12-4.md#b0)

参校 · 中文第 3 版 · 12.3 插入和删除 · 第 179 页

<a id="b0"></a>

The operations of insertion and deletion cause the dynamic set represented by a binary search tree to change. The data structure must be modified to reflect this change, but in such a way that the binary-search-tree property continues to hold. We’ll see that modifying the tree to insert a new element is relatively straightforward, but deleting a node from a binary search tree is more complicated.

<a id="b1"></a>

### Insertion

<a id="b2"></a>

The TREE-INSERT procedure inserts a new node into a binary search tree. The procedure takes a binary search tree <em>T</em> and a node <em>z</em> for which <em>z</em><em>.</em><em>key</em> has already been filled in, <em>z</em><em>.</em><em>left</em> = NIL, and <em>z</em><em>.</em><em>right</em> = NIL. It modifies <em>T</em> and some of the attributes of <em>z</em> so as to insert <em>z</em> into an appropriate position in the tree.

<a id="b3"></a>

```
TREE-INSERT(T, z)
 1  x = T.root   // node being compared with z
 2  y = NIL   // y will be parent of z
 3  while x ≠ NIL   // descend until reaching a leaf
 4      y = x
 5      if z.key < x.key
 6          x = x.left
 7      else x = x.right
 8  z.p = y   // found the location—insert z with parent y
 9  if y == NIL
10      T.root = z   // tree T was empty
11  elseif z.key < y.key
12      y.left = z
13  else y.right = z
```

<a id="b4"></a>

[Figure 12.3](clrs-12-3.md#b5) shows how TREE-INSERT works. Just like the procedures TREE-SEARCH and ITERATIVE-TREE-SEARCH, TREE-INSERT begins at the root of the tree and the pointer <em>x</em> traces a simple path downward looking for a NIL to replace with the input node <em>z</em>. The procedure maintains the <strong><em>trailing pointer</em></strong> <em>y</em> as the parent of <em>x</em>. After initialization, the <strong>while</strong> loop in lines 3–7 causes these two pointers to move down the tree, going left or right depending on the comparison of <em>z</em><em>.</em><em>key</em> with <em>x</em><em>.</em><em>key</em>, until <em>x</em> becomes NIL. This NIL occupies the position where node <em>z</em> will go. More precisely, this NIL is a <em>left</em> or <em>right</em> attribute of the node that will become <em>z</em>’s parent, or it is <em>T</em><em>.</em><em>root</em> if tree <em>T</em> is currently empty. The procedure needs the trailing pointer <em>y</em>, because by the time it finds the NIL where <em>z</em> belongs, the search has proceeded one step beyond the node that needs to be changed. Lines 8–13 set the pointers that cause <em>z</em> to be inserted.

<a id="b5"></a>

![Figure 12.3 Inserting a node with key 13 into a binary search tree. The simple path fro…](../../assets/credA/i7037.svg)

<a id="b6"></a>

<strong>[Figure 12.3](clrs-12-3.md#b5)</strong> Inserting a node with key 13 into a binary search tree. The simple path from the root down to the position where the node is inserted is shown in blue. The new node and the link to its parent are highlighted in orange.

<a id="b7"></a>

Like the other primitive operations on search trees, the procedure TREE-INSERT runs in <em>O</em>(<em>h</em>) time on a tree of height <em>h</em>.

<a id="b8"></a>

### Deletion

<a id="b9"></a>

The overall strategy for deleting a node <em>z</em> from a binary search tree <em>T</em> has three basic cases and, as we’ll see, one of the cases is a bit tricky.

<a id="b10"></a>

- If <em>z</em> has no children, then simply remove it by modifying its parent to replace <em>z</em> with NIL as its child.

<a id="b11"></a>

- If <em>z</em> has just one child, then elevate that child to take <em>z</em>’s position in the tree by modifying <em>z</em>’s parent to replace <em>z</em> by <em>z</em>’s child.

<a id="b12"></a>

- If <em>z</em> has two children, find <em>z</em>’s successor <em>y</em>—which must belong to <em>z</em>’s right subtree—and move <em>y</em> to take <em>z</em>’s position in the tree. The rest of <em>z</em>’s original right subtree becomes <em>y</em>’s new right subtree, and <em>z</em>’s left subtree becomes <em>y</em>’s new left subtree. Because <em>y</em> is <em>z</em>’s successor, it cannot have a left child, and <em>y</em>’s original right child moves into <em>y</em>’s original position, with the rest of <em>y</em>’s original right subtree following automatically. This case is the tricky one because, as we’ll see, it matters whether <em>y</em> is <em>z</em>’s right child.

<a id="b13"></a>

The procedure for deleting a given node <em>z</em> from a binary search tree <em>T</em> takes as arguments pointers to <em>T</em> and <em>z</em>. It organizes its cases a bit differently from the three cases outlined previously by considering the four cases shown in [Figure 12.4](clrs-12-3.md#b14).

<a id="b14"></a>

![Figure 12.4 · Deleting a node in a binary search tree](../../assets/art4/i7041-en.svg)

<a id="b15"></a>

<strong>[Figure 12.4](clrs-12-3.md#b14)</strong> Deleting a node <em>z</em>, in blue, from a binary search tree. Node <em>z</em> may be the root, a left child of node <em>q</em>, or a right child of <em>q</em>. The node that will replace node <em>z</em> in its position in the tree is colored orange. <strong>(a)</strong> Node <em>z</em> has no left child. Replace <em>z</em> by its right child <em>r</em>, which may or may not be NIL. <strong>(b)</strong> Node <em>z</em> has a left child <em>l</em> but no right child. Replace <em>z</em> by <em>l</em>. <strong>(c)</strong> Node <em>z</em> has two children. Its left child is node <em>l</em>, its right child is its successor <em>y</em> (which has no left child), and <em>y</em>’s right child is node <em>x</em>. Replace <em>z</em> by <em>y</em>, updating <em>y</em>’s left child to become <em>l</em>, but leaving <em>x</em> as <em>y</em>’s right child. <strong>(d)</strong> Node <em>z</em> has two children (left child <em>l</em> and right child <em>r</em>), and its successor <em>y</em> ≠ <em>r</em> lies within the subtree rooted at <em>r</em>. First replace <em>y</em> by its own right child <em>x</em>, and set <em>y</em> to be <em>r</em>’s parent. Then set <em>y</em> to be <em>q</em>’s child and the parent of <em>l</em>.

<a id="b16"></a>

- If <em>z</em> has no left child, then as in part (a) of the figure, replace <em>z</em> by its right child, which may or may not be NIL. When <em>z</em>’s right child is NIL, this case deals with the situation in which <em>z</em> has no children. When <em>z</em>’s right child is non-NIL, this case handles the situation in which <em>z</em> has just one child, which is its right child.

<a id="b17"></a>

- Otherwise, if <em>z</em> has just one child, then that child is a left child. As in part (b) of the figure, replace <em>z</em> by its left child.

<a id="b18"></a>

- Otherwise, <em>z</em> has both a left and a right child. Find <em>z</em>’s successor <em>y</em>, which lies in <em>z</em>’s right subtree and has no left child (see [Exercise 12.2-5](clrs-12-2.md#b34)). Splice node <em>y</em> out of its current location and replace <em>z</em> by <em>y</em> in the tree. How to do so depends on whether <em>y</em> is <em>z</em>’s right child:

<a id="b19"></a>

- If <em>y</em> is <em>z</em>’s right child, then as in part (c) of the figure, replace <em>z</em> by <em>y</em>, leaving <em>y</em>’s right child alone.

<a id="b20"></a>

- Otherwise, <em>y</em> lies within <em>z</em>’s right subtree but is not <em>z</em>’s right child. In this case, as in part (d) of the figure, first replace <em>y</em> by its own right child, and then replace <em>z</em> by <em>y</em>.

<a id="b21"></a>

As part of the process of deleting a node, subtrees need to move around within the binary search tree. The subroutine TRANSPLANT replaces one subtree as a child of its parent with another subtree. When TRANSPLANT replaces the subtree rooted at node <em>u</em> with the subtree rooted at node <em>v</em>, node <em>u</em>’s parent becomes node <em>v</em>’s parent, and <em>u</em>’s parent ends up having <em>v</em> as its appropriate child. TRANSPLANT allows <em>v</em> to be NIL instead of a pointer to a node.

<a id="b22"></a>

```
TRANSPLANT(T, u, v)
1  if u.p == NIL
2      T.root = v
3  elseif u == u.p.left
4      u.p.left = v
5  else u.p.right = v
6  if v ≠ NIL
7      v.p = u.p
```

<a id="b23"></a>

Here is how TRANSPLANT works. Lines 1–2 handle the case in which <em>u</em> is the root of <em>T</em>. Otherwise, <em>u</em> is either a left child or a right child of its parent. Lines 3–4 take care of updating <em>u</em><em>.</em><em>p</em><em>.</em><em>left</em> if <em>u</em> is a left child, and line 5 updates <em>u</em><em>.</em><em>p</em><em>.</em><em>right</em> if <em>u</em> is a right child. Because <em>v</em> may be NIL, lines 6–7 update <em>v</em><em>.</em><em>p</em> only if <em>v</em> is non-NIL. The procedure TRANSPLANT does not attempt to update <em>v</em><em>.</em><em>left</em> and <em>v</em><em>.</em><em>right</em>. Doing so, or not doing so, is the responsibility of TRANSPLANT’s caller.

<a id="b24"></a>

The procedure [TREE-DELETE](clrs-12-3.md#b25) uses TRANSPLANT to delete node <em>z</em> from binary search tree <em>T</em>. It executes the four cases as follows. Lines 1–2 handle the case in which node <em>z</em> has no left child ([Figure 12.4](clrs-12-3.md#b14)(a)), and lines 3–4 handle the case in which <em>z</em> has a left child but no right child ([Figure 12.4](clrs-12-3.md#b14)(b)). Lines 5–12 deal with the remaining two cases, in which <em>z</em> has two children. Line 5 finds node <em>y</em>, which is the successor of <em>z</em>. Because <em>z</em> has a nonempty right subtree, its successor must be the node in that subtree with the smallest key; hence the call to TREE-MINIMUM(<em>z.right</em>). As we noted before, <em>y</em> has no left child. The procedure needs to splice <em>y</em> out of its current location and replace <em>z</em> by <em>y</em> in the tree. If <em>y</em> is <em>z</em>’s right child ([Figure 12.4](clrs-12-3.md#b14)(c)), then lines 10–12 replace <em>z</em> as a child of its parent by <em>y</em> and replace <em>y</em>’s left child by <em>z</em>’s left child. Node <em>y</em> retains its right child (<em>x</em> in [Figure 12.4](clrs-12-3.md#b14)(c)), and so no change to <em>y</em><em>.</em><em>right</em> needs to occur. If <em>y</em> is not <em>z</em>’s right child ([Figure 12.4](clrs-12-3.md#b14)(d)), then two nodes have to move. Lines 7–9 replace <em>y</em> as a child of its parent by <em>y</em>’s right child (<em>x</em> in [Figure 12.4](clrs-12-3.md#b14)(c)) and make <em>z</em>’s right child (<em>r</em> in the figure) become <em>y</em>’s right child instead. Finally, lines 10–12 replace <em>z</em> as a child of its parent by <em>y</em> and replace <em>y</em>’s left child by <em>z</em>’s left child.

<a id="b25"></a>

```
TREE-DELETE(T, z)
 1  if z.left == NIL
 2      TRANSPLANT(T, z, z.right)   // replace z by its right child
 3  elseif z.right == NIL
 4      TRANSPLANT(T, z, z.left)   // replace z by its left child
 5  else y = TREE-MINIMUM(z.right)   // y is z’s successor
 6      if y ≠ z.right   // is y farther down the tree?
 7          TRANSPLANT(T, y, y.right)   // replace y by its right child
 8          y.right = z.right   // z’s right child becomes
 9          y.right.p = y   // y’s right child
10      TRANSPLANT(T, z, y)   // replace z by its successor y
11      y.left = z.left   // and give z’s left child to y,
12      y.left.p = y   // which had no left child
```

<a id="b26"></a>

Each line of TREE-DELETE, including the calls to TRANSPLANT, takes constant time, except for the call to TREE-MINIMUM in line 5. Thus, TREE-DELETE runs in <em>O</em>(<em>h</em>) time on a tree of height <em>h</em>.

<a id="b27"></a>

In summary, we have proved the following theorem.

<a id="b28"></a>

> <strong><em>Theorem 12.3</em></strong>

<a id="b29"></a>

The dynamic-set operations INSERT and DELETE can be implemented so that each one runs in <em>O</em>(<em>h</em>) time on a binary search tree of height <em>h</em>. ▪

<a id="b30"></a>

### Exercises

<a id="b31"></a>

<strong>12.3-1</strong> Give a recursive version of the TREE-INSERT procedure.

[Solution](clrs-sup-3-s-12-3-1.md#b0) · [Manual](clrs-sup-2-s-12-3-1.md#b0)

<a id="b32"></a>

<strong>12.3-2</strong> Suppose that you construct a binary search tree by repeatedly inserting distinct values into the tree. Argue that the number of nodes examined in searching for a value in the tree is 1 plus the number of nodes examined when the value was first inserted into the tree.

[Solution](clrs-sup-3-s-12-3-2.md#b0) · [Manual](clrs-sup-2-s-12-3-2.md#b0)

<a id="b33"></a>

<strong>12.3-3</strong> You can sort a given set of <em>n</em> numbers by first building a binary search tree containing these numbers (using TREE-INSERT repeatedly to insert the numbers one by one) and then printing the numbers by an inorder tree walk. What are the worst-case and best-case running times for this sorting algorithm?

[Solution](clrs-sup-3-s-12-3-3.md#b0) · [Manual](clrs-sup-2-s-12-3-3.md#b0)

<a id="b34"></a>

<strong>12.3-4</strong> When TREE-DELETE calls TRANSPLANT, under what circumstances can the parameter <em>v</em> of TRANSPLANT be NIL?

<a id="b35"></a>

<strong>12.3-5</strong> Is the operation of deletion “commutative” in the sense that deleting <em>x</em> and then <em>y</em> from a binary search tree leaves the same tree as deleting <em>y</em> and then <em>x</em>? Argue why it is or give a counterexample.

[Solution](clrs-sup-3-s-12-3-5.md#b0) · [Manual](clrs-sup-2-s-12-3-5.md#b0)

<a id="b36"></a>

<strong>12.3-6</strong> Suppose that instead of each node <em>x</em> keeping the attribute <em>x</em><em>.</em><em>p</em>, pointing to <em>x</em>’s parent, it keeps <em>x</em><em>.</em><em>succ</em>, pointing to <em>x</em>’s successor. Give pseudocode for TREE-SEARCH, TREE-INSERT, and TREE-DELETE on a binary search tree <em>T</em> using this representation. These procedures should operate in <em>O</em>(<em>h</em>) time, where <em>h</em> is the height of the tree <em>T</em>. You may assume that all keys in the binary search tree are distinct. (<em>Hint:</em> You might wish to implement a subroutine that returns the parent of a node.)

[Solution](clrs-sup-3-s-12-3-6.md#b0) · [Manual](clrs-sup-2-s-12-3-6.md#b0)

<a id="b37"></a>

<strong>12.3-7</strong> When node <em>z</em> in TREE-DELETE has two children, you can choose node <em>y</em> to be its predecessor rather than its successor. What other changes to TREE-DELETE are necessary if you do so? Some have argued that a fair strategy, giving equal priority to predecessor and successor, yields better empirical performance. How might TREE-DELETE be minimally changed to implement such a fair strategy?
