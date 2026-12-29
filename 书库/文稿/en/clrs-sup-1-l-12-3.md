# Querying a binary search tree

Source pages 131–133 · [中文](../zh/clrs-sup-1-l-12-3.md) · [目录](../目录.md)

[Textbook](clrs-12-2.md#b0)

<a id="b0"></a>

### Searching

<a id="b1"></a>

```
TREE-SEARCH(x, k)
  if x == NIL or k == key[x]
    return x
  if k < x.key
    return TREE-SEARCH(x.left, k)
  else return TREE-SEARCH(x.right, k)
```

<a id="b2"></a>

Initial call is `TREE-SEARCH`(T.root, k).

<a id="b3"></a>

#### Example

<a id="b4"></a>

Search for values E, L, F, and H in the example tree from above.

<a id="b5"></a>

#### Time

<a id="b6"></a>

The algorithm recurses, visiting nodes on a downward path from the root. Thus, running time is O(h), where h is the height of the tree.

<a id="b7"></a>

#### Iterative version

<a id="b8"></a>

The iterative version unrolls the recursion into a <strong>while</strong> loop. It’s usually more efficient than the recursive version, since it avoids the overhead of recursive calls.

<a id="b9"></a>

```
ITERATIVE-TREE-SEARCH(x, k)
  while x ≠ NIL and k ≠ x.key
    if k < x.key
      x = x.left
    else x = x.right
  return x
```

<a id="b10"></a>

### Minimum and maximum

<a id="b11"></a>

The binary-search-tree property guarantees that

<a id="b12"></a>

- the minimum key of a binary search tree is located at the leftmost node, and

<a id="b13"></a>

- the maximum key of a binary search tree is located at the rightmost node.

<a id="b14"></a>

Traverse the appropriate pointers (<em>left</em> or <em>right</em>) until `NIL` is reached. In the following procedures, the parameter x is the root of a subtree. The first call has x = T.root.

<a id="b15"></a>

```
TREE-MINIMUM(x)
  while x.left ≠ NIL
    x = x.left
  return x
```

<a id="b16"></a>

```
TREE-MAXIMUM(x)
  while x.right ≠ NIL
    x = x.right
  return x
```

<a id="b17"></a>

#### Time

<a id="b18"></a>

Both procedures visit nodes that form a downward path from the root to a leaf. Both procedures run in O(h) time, where h is the height of the tree.

<a id="b19"></a>

### Successor and predecessor

<a id="b20"></a>

Assuming that all keys are distinct, the successor of a node x is the node y such that y.key is the smallest key &gt; x.key. We can find x’s successor based entirely on the tree structure. No key comparisons are necessary. If x has the largest key in the binary search tree, then x’s successor is `NIL`.

<a id="b21"></a>

There are two cases:

<a id="b22"></a>

1\. If node x has a non-empty right subtree, then x’s successor is the minimum in x’s right subtree.

<a id="b23"></a>

2\. If node x has an empty right subtree, notice that:

<a id="b24"></a>

- As long as we move to the left up the tree (move up through right children), we’re visiting smaller keys.

<a id="b25"></a>

- x’s successor y is the node that x is the predecessor of (x is the maximum in y’s left subtree).

<a id="b26"></a>

```
TREE-SUCCESSOR(x)
  if x.right ≠ NIL
    return TREE-MINIMUM(x.right) // leftmost node in right subtree
  else // find the lowest ancestor of x whose left child is an ancestor of x
    y = x.p
    while y ≠ NIL and x == y.right
      x = y
      y = y.p
    return y
```

<a id="b27"></a>

`TREE-PREDECESSOR` is symmetric to `TREE-SUCCESSOR`.

<a id="b28"></a>

#### Example

<a id="b29"></a>

![Diagram from Querying a binary search tree](../../assets/supfig/c038.svg)

<a id="b30"></a>

- Find the successor of the node with key value 15. (Answer: Key value 17)

<a id="b31"></a>

- Find the successor of the node with key value 6. (Answer: Key value 7)

<a id="b32"></a>

- Find the successor of the node with key value 4. (Answer: Key value 6)

<a id="b33"></a>

- Find the predecessor of the node with key value 6. (Answer: Key value 4)

<a id="b34"></a>

#### Time

<a id="b35"></a>

Both the `TREE-SUCCESSOR` and `TREE-PREDECESSOR` procedures visit nodes on a path down the tree or up the tree. Thus, running time is O(h), where h is the height of the tree.
