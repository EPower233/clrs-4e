# Rotations

Source pages 295–297 · [中文](../zh/clrs-sup-2-l-13-3.md) · [目录](../目录.md)

[Textbook](clrs-13-2.md#b0)

<a id="b0"></a>

- The basic tree-restructuring operation.

<a id="b1"></a>

- Needed to maintain red-black trees as balanced binary search trees.

<a id="b2"></a>

- Changes the local pointer structure. (Only pointers are changed.)

<a id="b3"></a>

- Won’t upset the binary-search-tree property.

<a id="b4"></a>

- Have both left rotation and right rotation. They are inverses of each other.

<a id="b5"></a>

- A rotation takes a red-black-tree and a node within the tree.

<a id="b6"></a>

![Diagram from Rotations](../../assets/supfig/c046.svg)

<a id="b7"></a>

```
LEFT-ROTATE(T, x)
  y = x.right
  x.right = y.left  // turn y’s left subtree into x’s right subtree
  if y.left ≠ T.nil  // if y’s left subtree is not empty ...
    y.left.p = x  // ... then x becomes the parent of the subtree’s root
  y.p = x.p  // x’s parent becomes y’s parent
  if x.p == T.nil  // if x was the root ...
    T.root = y  // ... then y becomes the root
  elseif x == x.p.left  // otherwise, if x was a left child ...
    x.p.left = y  // ... then y becomes a left child
  else x.p.right = y  // otherwise, x was a right child, and now y is
  y.left = x  // make x become y’s left child
  x.p = y
```

<a id="b8"></a>

The pseudocode for `LEFT-ROTATE` assumes that

<a id="b9"></a>

- x.right ≠ T.nil, and

<a id="b10"></a>

- root’s parent is T.nil.

<a id="b11"></a>

Pseudocode for `RIGHT-ROTATE` is symmetric: exchange <em>left</em> and <em>right</em> everywhere.

<a id="b12"></a>

#### Example

<a id="b13"></a>

> \[Use to demonstrate that rotation maintains inorder ordering of keys. Node colors omitted.\]

<a id="b14"></a>

![Diagram from Rotations](../../assets/supfig/c047.svg)

<a id="b15"></a>

- Before rotation: keys of x’s left subtree ≤ 11 ≤ keys of y’s left subtree ≤ 18 ≤ keys of y’s right subtree.

<a id="b16"></a>

- Rotation makes y’s left subtree into x’s right subtree.

<a id="b17"></a>

- After rotation: keys of x’s left subtree ≤ 11 ≤ keys of x’s right subtree ≤ 18 ≤ keys of y’s right subtree.

<a id="b18"></a>

#### Time

<a id="b19"></a>

O(1) for both `LEFT-ROTATE` and `RIGHT-ROTATE`, since a constant number of pointers are modified.

<a id="b20"></a>

> \[Rotation is a basic operation, also used in AVL trees and splay trees. Some books use the terminology of rotating on an edge rather than on a node.\]
