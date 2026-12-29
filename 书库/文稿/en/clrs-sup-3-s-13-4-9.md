# Solution to Exercise 13.4-9

Source pages 171–173 · [中文](../zh/clrs-sup-3-s-13-4-9.md) · [目录](../目录.md)

[Question](clrs-13-4.md#b49)

<a id="b0"></a>

Assume that the procedures `TREE-MINIMUM` and `TREE-SEARCH` have been modified to use T.nil in place of `NIL`.

<a id="b1"></a>

We start by modifying the `TREE-SUCCESSOR` procedure from [Section 12.2](clrs-12-2.md) to find the successor of node x within red-black tree T, but confined to the subtree rooted at node r:

<a id="b2"></a>

```
SUBTREE-SUCCESSOR(T, r, x)
  if x.right ≠ T.nil
    return TREE-MINIMUM(x.right)
  y = x.p
  while y ≠ r.p and x == y.right
    x = y
    y = y.p
  if y == r.p
    return T.nil
  else return y
```

<a id="b3"></a>

Assuming that the subtree rooted at node r contains nodes with keys a and b, then a search within the subtree finds the node with key a, and then repeated calls to `SUBTREE-SUCCESSOR` find nodes in the range \[a, b\] until either running out of nodes in the subtree or finding a node whose key equals b. Alternatively, the search can be for b, followed by calls to `SUBTREE-PREDECESSOR`, which is analogous to `SUBTREE-SUCCESSOR`. Here is `RB-ENUMERATE`, assuming that the keys a and b are present in the subtree rooted at node r:

<a id="b4"></a>

```
RB-ENUMERATE(T, r, a, b)
  x = TREE-SEARCH(r, a)
  while x ≠ T.nil and x.key ≤ b
    print x.key
    x = SUBTREE-SUCCESSOR(T, r, x)
```

<a id="b5"></a>

The test for x ≠ T.nil is necessary in case b is the greatest key in the subtree rooted at r.

<a id="b6"></a>

Without the assumption that the values a and b appear as keys in the subtree rooted at node r, `RB-ENUMERATE` must handle both the case in which a appears in the subtree and in which a does not. If no node has key a, then insert a temporary node z with key a in the subtree rooted at r, repeatedly call `SUBTREE-SUCCESSOR` starting at z’s successor, and then delete node z. The insertion procedure RB-`SUBTREE-INSERT` is like `RB-INSERT` except that it starts at node r and does not call `RB-INSERT-FIXUP`, since the temporary node z is going to be deleted anyway.

<a id="b7"></a>

```
RB-SUBTREE-INSERT(T, r, z)
  y = T.nil
  x = r
  while x ≠ T.nil
    y = x
    if z.key < x.key
      x = x.left
    else x = x.right
  z.p = y
  if y == T.nil
    T.root = z
  elseif z.key < y.key
    y.left = z
  else y.right = z
  z.left = T.nil
  z.right = T.nil
  z.color = RED
```

<a id="b8"></a>

With these ideas in mind, here is the more robust version of `RB-ENUMERATE`:

<a id="b9"></a>

```
RB-ENUMERATE(T, r, a, b)
  y = TREE-SEARCH(r, a)
  if y == T.nil
    allocate a new node z
    z.key = a
    RB-SUBTREE-INSERT(T, r, z)
    x = SUBTREE-SUCCESSOR(T, r, z)
  else x = y
  while x ≠ T.nil and x.key ≤ b
    print x.key
    x = SUBTREE-SUCCESSOR(T, r, x)
  if y == T.nil
    RB-DELETE(T, z)
```

<a id="b10"></a>

To see why `RB-ENUMERATE` runs in O(m + lg n) time, searching for a node with key a takes O(lg n) time in a red-black tree, as do inserting and deleting the temporary node z. The <strong>while</strong> loop in the second version of `RB-ENUMERATE` calls `SUBTREE-SUCCESSOR` at most m + 1 times, since it stops upon finding the first node whose key is greater than b, or finding T.nil if b is the greatest key in the subtree rooted at r. By [Exercise 12.2-8](clrs-12-2.md#b37), the m + 1 consecutive calls to `SUBTREE-SUCCESSOR` take O(m + lg n) time in a red-black tree.

<a id="b11"></a>

(The exercise asks about `TREE-SUCCESSOR`, but the upper bound is the same for `SUBTREE-SUCCESSOR`.) The first version of `RB-ENUMERATE` calls `SUBTREE-SUCCESSOR` m times, since the first key printed is found by `TREE-SEARCH` rather than by `SUBTREE-SUCCESSOR`. Thus, the running time of either version of RB-`ENUMERATE` is O(m + lg n).
