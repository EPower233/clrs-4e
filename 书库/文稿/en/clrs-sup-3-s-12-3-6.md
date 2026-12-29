# Solution to Exercise 12.3-6

Source pages 158–160 · [中文](../zh/clrs-sup-3-s-12-3-6.md) · [目录](../目录.md)

[Question](clrs-12-3.md#b36)

<a id="b0"></a>

When using the <em>succ</em> attribute instead of the p attribute, the pseudocode for `TREE-SEARCH`, `TREE-MINIMUM`, and `TREE-MAXIMUM` does not change, but the pseudocode for all other procedures in the chapter must be updated. Because many of the procedures need to access the root of the binary search tree, we include it as a parameter.

<a id="b1"></a>

`TREE-SUCCESSOR` is easy. We add the binary search tree T as a parameter just for consistency with the change we’ll need to make to `TREE-PREDECESSOR`.

<a id="b2"></a>

```
TREE-SUCCESSOR(T, x)
  return x.succ
```

<a id="b3"></a>

The procedure `TREE-PARENT` returns the parent of node x in binary search tree T, replacing the p attribute. `TREE-PARENT` mimics the search procedure, keeping track of the parent of the current node being examined. Note that this procedure requires all keys to be distinct so that the search for x will always go in the correct direction.

<a id="b4"></a>

```
TREE-PARENT(T, x)
  y = T.root
  parent = NIL
  while y ≠ x
    parent = y
    if x.key < y.key
      y = y.left
    else y = y.right
  return parent
```

<a id="b5"></a>

Normally, `TREE-PREDECESSOR` needs to find the parent of a node. We can’t call `TREE-PARENT` within `TREE-PREDECESSOR` repeatedly if we want to maintain the O(h) time bound, however, since each call of `TREE-PARENT` can traverse down the tree. Therefore, we need to implement `TREE-PREDECESSOR` without calling `TREE-PARENT`. If x has a nonempty left subtree, just return the rightmost node in that subtree. Otherwise, go to the root and start searching for x, tracking the current node y being checked and y’s parent z. Once y and x are the same node, or y becomes `NIL`, return z. Like `TREE-PARENT`, this procedure requires all keys to be distinct so that the search for x will always go in the correct direction.

<a id="b6"></a>

```
TREE-PREDECESSOR(T, x)
  if x.left ≠ NIL
    return TREE-MAXIMUM(x.left)
  else y = T.root
    z = NIL
    while y ≠ NIL and y ≠ x
      if x.key < y.key
        y = y.left
      else z = y
        y = y.right
    return z
```

<a id="b7"></a>

Now, with `TREE-PREDECESSOR`, we can write `TREE-INSERT`.

<a id="b8"></a>

```
TREE-INSERT(T, z)
  y = NIL
  x = T.root
  while x ≠ NIL
    y = x
    if z.key < x.key
      x = x.left
    else x = x.right
  if y == NIL
    T.root = z
  elseif z.key < y.key
    w = TREE-PREDECESSOR(T, y)
    if w ≠ NIL
      w.succ = y
    z.succ = y
    y.left = z
  else z.succ = y.succ
    y.succ = z
    y.right = z
```

<a id="b9"></a>

Compared with `TREE-INSERT` in the text, this version omits assigning to z.p, but it must maintain the <em>succ</em> attributes correctly. The new node z becomes a child of node y. If z becomes y’s left child, then y should be z’s successor. The code also needs to find y’s predecessor w and set w’s successor to be z. If z becomes y’s right child, things are a little easier. We just need to set z’s successor as y’s successor and then make y’s successor be z.

<a id="b10"></a>

The `TRANSPLANT` procedure replaces values of the p attribute by the node returned by calling `TREE-PARENT`.

<a id="b11"></a>

```
TRANSPLANT(T, u, v)
  z = TREE-PARENT(T, u)
  if z == NIL
    T.root = v
  elseif u == z.left
    z.left = v
  else z.right = v
```

<a id="b12"></a>

Finally, `TREE-DELETE` omits references to the p attribute and also makes the predecessor of the node z being deleted have its successor become z’s successor.

<a id="b13"></a>

```
TREE-DELETE(T, z)
  x = TREE-PREDECESSOR(T, z)
  if x ≠ NIL
    x.succ = z.succ
  if z.left == NIL
    TRANSPLANT(T, z, z.right)
  elseif z.right == NIL
    TRANSPLANT(T, z, z.left)
  else y = TREE-MINIMUM(z.right)
    if y ≠ z.right
      TRANSPLANT(T, y, y.right)
      y.right = z.right
    TRANSPLANT(T, z, y)
    y.left = z.left
```

<a id="b14"></a>

Because each call of `TREE-PREDECESSOR` and `TREE-PARENT` takes O(h) time, both `TREE-INSERT` and `TREE-DELETE` take O(h) time.
