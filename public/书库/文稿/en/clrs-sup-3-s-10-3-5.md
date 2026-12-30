# Solution to Exercise 10.3-5

Source page 136 · [中文](../zh/clrs-sup-3-s-10-3-5.md) · [目录](../目录.md)

[Question](clrs-10-3.md#b22)

<a id="b0"></a>

The idea is to keep a pointer x to the current node being visited and another pointer y to the previous node visited. When visiting x, if coming from x’s parent, go left if possible; otherwise go right if possible; otherwise go to x’s parent. When coming from x’s left child, go right if possible; otherwise go to x’s parent. When coming from x’s right child, go to x’s parent. Don’t go to a `NIL` child, so that when x is `NIL`, it must be the parent of the root; in this case, all nodes have been visited. Here is pseudocode to print the keys in preorder:

<a id="b1"></a>

```
PRINT-BINARY-TREE-CONSTANT-EXTRA-SPACE(T)
  x = T.root
  y = NIL
  while x ≠ NIL
    z = x  // save x to assign to y for next iteration
    if x.p == y
      print x.key  // coming from parent
      if x.left ≠ NIL
        x = x.left
      elseif x.right ≠ NIL
        x = x.right
      else x = x.p
    elseif x.left == y and x.right ≠ NIL
      x = x.right  // coming from left child
    else x = x.p  // coming from right child
    y = z  // x, stored in z, becomes previous node next time
```
