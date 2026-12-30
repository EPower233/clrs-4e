# Solution to Exercise 13.2-1

Source page 308 · [中文](../zh/clrs-sup-2-s-13-2-1.md) · [目录](../目录.md)

[Question](clrs-13-2.md#b7)

<a id="b0"></a>

```
RIGHT-ROTATE(T, x)
  y = x.left
  x.left = y.right  // turn y’s right subtree into x’s left subtree
  if y.right ≠ T.nil  // if y’s right subtree is not empty ...
    y.right.p = x  // ... then x becomes the parent of the subtree’s root
  y.p = x.p  // x’s parent becomes y’s parent
  if x.p == T.nil  // if x was the root ...
    T.root = y  // ... then y becomes the root
  elseif x == x.p.right // otherwise, if x was a right child ...
    x.p.right = y  // ... then y becomes a right child
  else x.p.left = y  // otherwise, x was a left child, and now y is
  y.right = x  // make x become y’s right child
  x.p = y
```
