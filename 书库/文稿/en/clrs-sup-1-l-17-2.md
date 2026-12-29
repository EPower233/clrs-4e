# Dynamic order statistics

Source pages 202–206 · [中文](../zh/clrs-sup-1-l-17-2.md) · [目录](../目录.md)

[Textbook](clrs-17-1.md#b0)

<a id="b0"></a>

We want to support the usual dynamic-set operations from red-black trees, plus:

<a id="b1"></a>

- `OS-SELECT`(x, i): return a pointer to the node containing the ith smallest key of the subtree rooted at x.

<a id="b2"></a>

- `OS-RANK`(T, x): return the rank of x in the linear order determined by an inorder walk of T.

<a id="b3"></a>

<strong><em>Augment</em></strong> by storing in each node x:

<a id="b4"></a>

x.size = number of nodes in subtree rooted at x.

<a id="b5"></a>

- Includes x itself.

<a id="b6"></a>

- Does not include leaves (sentinels).

<a id="b7"></a>

Define for sentinel T.nil.size = 0.

<a id="b8"></a>

Then x.size = x.left.size + x.right.size + 1.

<a id="b9"></a>

![Diagram from Dynamic order statistics](../../assets/supfig/c076.svg)

<a id="b10"></a>

> \[<strong><em>Example above:</em></strong> Ignore colors, but legal coloring shown with “R” and “B” notations. Values of i and r are for the example below.\]

<a id="b11"></a>

<strong><em>Note:</em></strong> OK for keys to not be distinct. Rank is defined with respect to position in inorder walk. So if we changed D to C, rank of original C is 2, rank of D changed to C is 3.

<a id="b12"></a>

### Find the element with a given rank

<a id="b13"></a>

```
OS-SELECT(x, i)
  r = x.left.size + 1  // rank of x within the subtree rooted at x
  if i == r
    return x
  elseif i < r
    return OS-SELECT(x.left, i)
  else return OS-SELECT(x.right, i − r)
```

<a id="b14"></a>

Initial call: `OS-SELECT`(T.root, i)

<a id="b15"></a>

Try `OS-SELECT`(T.root, 5).

<a id="b16"></a>

> \[Values shown in figure above. Returns the node whose key is H. `OS-SELECT`(T.root, 3) returns the node whose key is D. `OS-SELECT`(T.root, 7) returns the node whose key is P.\]

<a id="b17"></a>

#### Correctness

<a id="b18"></a>

r = rank of x within subtree rooted at x.

<a id="b19"></a>

- If i = r, then we want x.

<a id="b20"></a>

- If i &lt; r, then ith smallest element is in x’s left subtree, and we want the ith smallest element in the subtree.

<a id="b21"></a>

- If i &gt; r, then ith smallest element is in x’s right subtree, but subtract off the r elements in x’s subtree that precede those in x’s right subtree.

<a id="b22"></a>

- Like the randomized `SELECT` algorithm.

<a id="b23"></a>

#### Analysis

<a id="b24"></a>

Each recursive call goes down one level. Since red-black tree has O(lg n) levels, have O(lg n) calls ⇒ O(lg n) time.

<a id="b25"></a>

### Find the rank of an element

<a id="b26"></a>

```
OS-RANK(T, x)
  r = x.left.size + 1  // rank of x within the subtree rooted at x
  y = x  // root of subtree being examined
  while y ≠ T.root
    if y == y.p.right  // if root of a right subtree ...
      r = r + y.p.left.size + 1 // ... add in parent and its left subtree
    y = y.p  // move y toward the root
  return r
```

<a id="b27"></a>

<strong><em>Demo:</em></strong> Node D.

<a id="b28"></a>

Why does this work?

<a id="b29"></a>

> <strong>Loop invariant:</strong> At start of each iteration of <strong>while</strong> loop, r = rank of x.key in subtree rooted at y.

<a id="b30"></a>

<strong>Initialization:</strong> Initially, r = rank of x.key in subtree rooted at x, and y = x.

<a id="b31"></a>

<strong>Termination:</strong> Each iteration moves y toward the root and loop terminates when y = T.root ⇒ the loop terminates and subtree rooted at y is entire tree. Therefore, r = rank of x.key in entire tree.

<a id="b32"></a>

<strong>Maintenance:</strong> At end of each iteration, set y = y.p. So, show that if r = rank of x.key in subtree rooted at y at start of loop body, then r = rank of x.key in subtree rooted at y.p at end of loop body.

<a id="b33"></a>

![Diagram from Dynamic order statistics](../../assets/supfig/c077.svg)

<a id="b34"></a>

> \[r = # of nodes in subtree rooted at y preceding x in inorder walk\]

<a id="b35"></a>

Must add nodes in y’s sibling’s subtree.

<a id="b36"></a>

- If y is a left child, its sibling’s subtree follows all nodes in y’s subtree ⇒ don’t change r.

<a id="b37"></a>

- If y is a right child, all nodes in y’s sibling’s subtree precede all nodes in y’s subtree ⇒ add size of y’s sibling’s subtree, plus 1 for y.p, into r.

<a id="b38"></a>

![Diagram from Dynamic order statistics](../../assets/supfig/c078.svg)

<a id="b39"></a>

#### Analysis

<a id="b40"></a>

y goes up one level in each iteration ⇒ O(lg n) time.

<a id="b41"></a>

### Maintaining subtree sizes

<a id="b42"></a>

- Need to maintain <em>size</em> attributes during insert and delete operations.

<a id="b43"></a>

- Need to maintain them efficiently. Otherwise, might have to recompute them all, at a cost of Ω(n).

<a id="b44"></a>

Will see how to maintain without increasing O(lg n) time for insert and delete.

<a id="b45"></a>

#### Insert

<a id="b46"></a>

- During pass downward, we know that the new node will be a descendant of each node we visit, and only of these nodes. Therefore, increment <em>size</em> attribute of each node visited.

<a id="b47"></a>

- Then there’s the fixup pass:

<a id="b48"></a>

- Goes up the tree.

<a id="b49"></a>

- Changes colors O(lg n) times.

<a id="b50"></a>

- Performs ≤ 2 rotations.

<a id="b51"></a>

- Color changes don’t affect subtree sizes.

<a id="b52"></a>

- Rotations do!

<a id="b53"></a>

- But we can determine new sizes based on old sizes and sizes of children.

<a id="b54"></a>

![Diagram from Dynamic order statistics](../../assets/supfig/c079.svg)

<a id="b55"></a>

$$
y.\mathrm{size} = x.\mathrm{size}
$$

<a id="b56"></a>

$$
x.\mathrm{size} = x.\mathrm{left}.\mathrm{size} + x.\mathrm{right}.\mathrm{size} + 1
$$

<a id="b57"></a>

- Similar for right rotation.

<a id="b58"></a>

- Therefore, can update in O(1) time per rotation ⇒ O(1) time spent updating <em>size</em> attributes during fixup.

<a id="b59"></a>

- Therefore, O(lg n) to insert.

<a id="b60"></a>

#### Delete

<a id="b61"></a>

Also 2 phases.

<a id="b62"></a>

1\. 4 cases, as shown in [Figure 12.4](clrs-12-3.md#b14). (Node being deleted is z. Node y is z’s successor, and node x is y’s right child.)

<a id="b63"></a>

- In cases (a) and (b), need to decrement the <em>size</em> of q and each ancestor of q, up to the root.

<a id="b64"></a>

- In case (c), need to recompute y.size and then decrement the <em>size</em> of q and each ancestor of q, up to the root.

<a id="b65"></a>

- In case (d), first decrement r.size. Then recompute y.size. Then decrement the <em>size</em> of q and each ancestor of q, up to the root.

<a id="b66"></a>

Traversing path to the root and changing <em>size</em> attributes takes O(lg n) time.

<a id="b67"></a>

2\. Fixup.

<a id="b68"></a>

- During fixup, like insertion, only color changes and rotations.

<a id="b69"></a>

- ≤ 3 rotations ⇒ O(1) time spent updating <em>size</em> attributes during fixup.

<a id="b70"></a>

Therefore, O(lg n) to delete.

<a id="b71"></a>

Done!
