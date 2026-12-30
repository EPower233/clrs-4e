# Deletion

Source pages 145–150 · [中文](../zh/clrs-sup-1-l-13-5.md) · [目录](../目录.md)

[Textbook](clrs-13-4.md#b0)

<a id="b0"></a>

> \[Because deletion from a binary search tree changed in the third edition, so did deletion from a red-black tree. As with deletion from a binary search tree, the node z deleted from a red-black tree is always the node z passed to the deletion procedure.\]

<a id="b1"></a>

Based on the `TREE-DELETE` procedure for binary search trees:

<a id="b2"></a>

```
RB-DELETE(T, z)
  y = z
  y-original-color = y.color
  if z.left == T.nil
    x = z.right
    RB-TRANSPLANT(T, z, z.right)  // replace z by its right child
  elseif z.right == T.nil
    x = z.left
    RB-TRANSPLANT(T, z, z.left)  // replace z by its left child
  else y = TREE-MINIMUM(z.right)  // y is z’s successor
    y-original-color = y.color
    x = y.right
    if y ≠ z.right  // is y farther down the tree?
      RB-TRANSPLANT(T, y, y.right)  // replace y by its right child
      y.right = z.right  // z’s right child becomes
      y.right.p = y  //  y’s right child
    else x.p = y  // in case x is T.nil
    RB-TRANSPLANT(T, z, y)  // replace z by its successor y
    y.left = z.left  // and give z’s left child to y,
    y.left.p = y  //  which had no left child
    y.color = z.color
  if y-original-color == BLACK  // if any red-black violations occurred,
    RB-DELETE-FIXUP(T, x)  //  correct them
```

<a id="b3"></a>

`RB-DELETE` calls a special version of `TRANSPLANT` (used in deletion from binary search trees), customized for red-black trees:

<a id="b4"></a>

```
RB-TRANSPLANT(T, u, v)
  if u.p == T.nil
    T.root = v
  elseif u == u.p.left
    u.p.left = v
  else u.p.right = v
  v.p = u.p
```

<a id="b5"></a>

Differences between `RB-TRANSPLANT` and `TRANSPLANT`:

<a id="b6"></a>

- `RB-TRANSPLANT` references the sentinel T.nil instead of `NIL`.

<a id="b7"></a>

- Assignment to v.p occurs even if v points to the sentinel. In fact, we exploit the ability to assign to v.p when v points to the sentinel.

<a id="b8"></a>

`RB-DELETE` has almost twice as many lines as `TREE-DELETE`, but you can find each line of `TREE-DELETE` within `RB-DELETE` (with `NIL` replaced by T.nil and calls to `TRANSPLANT` replaced by calls to `RB-TRANSPLANT`).

<a id="b9"></a>

Differences between `RB-DELETE` and `TREE-DELETE`:

<a id="b10"></a>

- y is either the node z removed from the tree (when z has fewer than 2 children) or z’s successor, which is moved within the tree (when z has 2 children).

<a id="b11"></a>

- Need to save y’s original color (in <em>y</em>-<em>original</em>-<em>color</em>) to test it at the end, because if it’s black, then removing or moving y could cause red-black properties to be violated.

<a id="b12"></a>

- x is the node that moves into y’s original position. It’s either y’s only child, or T.nil if y has no children.

<a id="b13"></a>

- Sets x.p to point to the original position of y’s parent, even if x = T.nil. x.p is set in one of the following ways:

<a id="b14"></a>

- If z has only a right child, then x is that right child. The first call of RB-`TRANSPLANT` sets x.p to z’s parent.

<a id="b15"></a>

- If z has only a left child, then x is that left child, and the second call of `RB-TRANSPLANT` sets x.p to z’s parent.

<a id="b16"></a>

- If z has 2 children and y is z’s right child, then y moves up into z’s position and x remains y’s child. The line “<strong>else</strong> x.p = y” seems unnecessary, since x is already y’s child. But it is needed in case x is T.nil.

<a id="b17"></a>

- Finally, if z has 2 children and y is not z’s right child, then y will move into z’s position in the tree, and x moves into y’s position. The third call of `RB-TRANSPLANT` sets x.p to y’s original parent.

<a id="b18"></a>

- If y’s original color was red, no violations of the red-black properties occur:

<a id="b19"></a>

- No black-heights change.

<a id="b20"></a>

- No red nodes become adjacent, for the following reasons:

<a id="b21"></a>

- If z has at most one child, then y and z are the same node, and that node is removed. A child takes its place. Because the node is red, neither its parent nor child can be red, so moving a child to take z’s place can’t make two red nodes become adjacent.

<a id="b22"></a>

- If z has 2 children, then y takes z’s place in the tree, and y also takes z’s color. So that change can’t cause two red nodes in a row. If y is not z’s right child, y’s original child x takes y’s place in the tree. Since y is red, x must be black, and that change can’t cause two red nodes in a row, either.

<a id="b23"></a>

- The root is black, so y can’t be the root. The root remains black.

<a id="b24"></a>

- If y’s original color was black, the changes to the tree structure might cause red-black properties to be violated. The call `RB-DELETE-FIXUP` at the end resolves the violations.

<a id="b25"></a>

If y was originally black, what violations of red-black properties could arise?

<a id="b26"></a>

1\. No violation.

<a id="b27"></a>

2\. If y is the root and x is red, then the root has become red.

<a id="b28"></a>

3\. No violation.

<a id="b29"></a>

4\. Violation if x.p and x are both red.

<a id="b30"></a>

5\. Any simple path containing y now has 1 fewer black node.

<a id="b31"></a>

- Correct by giving x an “extra black.”

<a id="b32"></a>

- Add 1 to count of black nodes on paths containing x.

<a id="b33"></a>

- Now property 5 is OK, but property 1 is not.

<a id="b34"></a>

- x is either <strong><em>doubly black</em></strong> (if x.color = `BLACK`) or <strong><em>red &amp; black</em></strong> (if x.color = `RED`).

<a id="b35"></a>

- The attribute x.color is still either `RED` or `BLACK`. No new values for <em>color</em> attribute.

<a id="b36"></a>

- In other words, the extra blackness on a node is by virtue of x pointing to the node.

<a id="b37"></a>

Remove the violations by calling `RB-DELETE-FIXUP`:

<a id="b38"></a>

```
RB-DELETE-FIXUP(T, x)
  while x ≠ T.root and x.color == BLACK
    if x == x.p.left  // is x a left child?
      w = x.p.right  // w is x’s sibling
      if w.color == RED
        w.color = BLACK  // case 1
        x.p.color = RED
        LEFT-ROTATE(T, x.p)
        w = x.p.right
      if w.left.color == BLACK and w.right.color == BLACK
        w.color = RED  // case 2
        x = x.p
      else
        if w.right.color == BLACK
          w.left.color = BLACK  // case 3
          w.color = RED
          RIGHT-ROTATE(T, w)
          w = x.p.right
        w.color = x.p.color  // case 4
        x.p.color = BLACK
        w.right.color = BLACK
        LEFT-ROTATE(T, x.p)
        x = T.root
    else (same as then part, but with “right” and “left” exchanged)
  x.color = BLACK
```

<a id="b39"></a>

#### Idea

<a id="b40"></a>

Move the extra black up the tree until

<a id="b41"></a>

- x points to a red &amp; black node ⇒ turn it into a black node,

<a id="b42"></a>

- x points to the root ⇒ just remove the extra black, or

<a id="b43"></a>

- can perform certain rotations and recolorings and then finish.

<a id="b44"></a>

Within the <strong>while</strong> loop:

<a id="b45"></a>

- x always points to a nonroot doubly black node.

<a id="b46"></a>

- w is x’s sibling.

<a id="b47"></a>

- w cannot be T.nil, since that would violate property 5 at x.p.

<a id="b48"></a>

There are 8 cases, 4 of which are symmetric to the other 4. As with insertion, the cases are not mutually exclusive. We’ll look at cases in which x is a left child.

<a id="b49"></a>

<strong>Case 1:</strong> w is red

<a id="b50"></a>

![Diagram from Deletion](../../assets/supfig/c050.svg)

<a id="b51"></a>

- w must have black children.

<a id="b52"></a>

- Make w black and x.p red.

<a id="b53"></a>

- Then left rotate on x.p.

<a id="b54"></a>

- New sibling of x was a child of w before rotation ⇒ must be black.

<a id="b55"></a>

- Go immediately to case 2, 3, or 4.

<a id="b56"></a>

<strong>Case 2:</strong> w is black and both of w’s children are black

<a id="b57"></a>

![Diagram from Deletion](../../assets/supfig/c051.svg)

<a id="b58"></a>

> \[Node with gray outline is of unknown color, denoted by c.\]

<a id="b59"></a>

- Take 1 black off x (⇒ singly black) and off w (⇒ red).

<a id="b60"></a>

- Move that black to x.p.

<a id="b61"></a>

- Do the next iteration with x.p as the new x.

<a id="b62"></a>

- If entered this case from case 1, then x.p was red ⇒ new x is red &amp; black ⇒ color attribute of new x is `RED` ⇒ loop terminates. Then new x is made black in the last line.

<a id="b63"></a>

<strong>Case 3:</strong> w is black, w’s left child is red, and w’s right child is black

<a id="b64"></a>

![Diagram from Deletion](../../assets/supfig/c052.svg)

<a id="b65"></a>

- Make w red and w’s left child black.

<a id="b66"></a>

- Then right rotate on w.

<a id="b67"></a>

- New sibling w of x is black with a red right child ⇒ case 4.

<a id="b68"></a>

<strong>Case 4:</strong> w is black and w’s right child is red

<a id="b69"></a>

![Diagram from Deletion](../../assets/supfig/c053.svg)

<a id="b70"></a>

> \[Now there are two nodes of unknown colors, denoted by c and c′.\]

<a id="b71"></a>

- Make w be x.p’s color (c).

<a id="b72"></a>

- Make x.p black and w’s right child black.

<a id="b73"></a>

- Then left rotate on x.p.

<a id="b74"></a>

- Remove the extra black on x (⇒ x is now singly black) without violating any red-black properties.

<a id="b75"></a>

- All done. Setting x to root causes the loop to terminate.

<a id="b76"></a>

### Analysis

<a id="b77"></a>

O(lg n) time to get through `RB-DELETE` up to the call of `RB-DELETE-FIXUP`.

<a id="b78"></a>

Within `RB-DELETE-FIXUP`:

<a id="b79"></a>

- Case 2 is the only case in which more iterations occur.

<a id="b80"></a>

- x moves up 1 level.

<a id="b81"></a>

- Hence, O(lg n) iterations.

<a id="b82"></a>

- Each of cases 1, 3, and 4 has 1 rotation ⇒ ≤ 3 rotations in all.

<a id="b83"></a>

- Hence, O(lg n) time.

<a id="b84"></a>

> \[In [Chapter 17](clrs-17.md), we’ll see a theorem that relies on red-black tree operations causing at most a constant number of rotations. This is where red-black trees enjoy an advantage over AVL trees: in the worst case, an operation on an n-node AVL tree causes Ω(lg n) rotations. The book by Sedgewick and Wayne (citation \[402\] in the text) mentions “left-leaning red-black binary search trees,” which have more concise code than the code given here, but left-leaning red-black binary search trees do not bound the number of rotations per operation to a constant.\]
