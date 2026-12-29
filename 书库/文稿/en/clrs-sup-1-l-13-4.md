# Insertion

Source pages 142–145 · [中文](../zh/clrs-sup-1-l-13-4.md) · [目录](../目录.md)

[Textbook](clrs-13-3.md#b0)

<a id="b0"></a>

Start by doing regular binary-search-tree insertion:

<a id="b1"></a>

```
RB-INSERT(T, z)
  x = T.root  // node being compared with z
  y = T.nil  // y will be parent of z
  while x ≠ T.nil  // descend until reaching the sentinel
    y = x
    if z.key < x.key
      x = x.left
    else x = x.right
  z.p = y  // found the location—insert z with parent y
  if y == T.nil
    T.root = z  // tree T was empty
  elseif z.key < y.key
    y.left = z
  else y.right = z
  z.left = T.nil  // both of z’s children are the sentinel
  z.right = T.nil
  z.color = RED  // the new node starts out red
  RB-INSERT-FIXUP(T, z) // correct any violations of red-black properties
```

<a id="b2"></a>

- `RB-INSERT` ends by coloring the new node z red.

<a id="b3"></a>

- Then it calls `RB-INSERT-FIXUP` because it could have violated a red-black property.

<a id="b4"></a>

Which property might be violated?

<a id="b5"></a>

1\. OK. (Every node is still either red or black.)

<a id="b6"></a>

2\. If z is the root, then there’s a violation. (The root must be black.) Otherwise, OK.

<a id="b7"></a>

3\. OK. (All leaves are still black.)

<a id="b8"></a>

4\. If z.p is red, there’s a violation: both z and z.p are red. (Not allowed to have two red nodes in a row.)

<a id="b9"></a>

5\. OK. (Adding a red node doesn’t change any black-heights.)

<a id="b10"></a>

Remove the violation by calling `RB-INSERT-FIXUP`:

<a id="b11"></a>

```
RB-INSERT-FIXUP(T, z)
  while z.p.color == RED
    if z.p == z.p.p.left  // is z’s parent a left child?
      y = z.p.p.right  // y is z’s uncle
      if y.color == RED  // are z’s parent and uncle both red?
        z.p.color = BLACK  // case 1
        y.color = BLACK
        z.p.p.color = RED
        z = z.p.p
      else
        if z == z.p.right
          z = z.p  // case 2
          LEFT-ROTATE(T, z)
        z.p.color = BLACK  // case 3
        z.p.p.color = RED
        RIGHT-ROTATE(T, z.p.p)
    else (same as then part, but with “right” and “left” exchanged)
  T.root.color = BLACK
```

<a id="b12"></a>

> \[The pseudocode in the book spells out the <strong>else</strong> part line by line. That’s a bit much for an in-class situation.\]

<a id="b13"></a>

### Loop invariant:

<a id="b14"></a>

At the start of each iteration of the <strong>while</strong> loop,

<a id="b15"></a>

a. z is red.

<a id="b16"></a>

b. There is at most one red-black violation:

<a id="b17"></a>

- Property 2: z is a red root, or

<a id="b18"></a>

- Property 4: z and z.p are both red.

<a id="b19"></a>

> \[The book has a third part of the loop invariant, but we omit it for lecture.\]

<a id="b20"></a>

<strong>Initialization:</strong> We’ve already seen why the loop invariant holds initially.

<a id="b21"></a>

<strong>Termination:</strong> The loop is guaranteed to terminate. If only case 1 occurs, each iteration moves z toward the root. If case 2 occurs, it falls through into case 3. If case 3 occurs, we’ll see that z.p becomes black, so that the loop terminates.

<a id="b22"></a>

Having established that the loop terminates, it does so because z.p is black. Hence, property 4 is OK. Only property 2 might be violated, and the last line fixes it.

<a id="b23"></a>

<strong>Maintenance:</strong> The loop terminates when z is the root (since then z.p is the sentinel T.nil, which is black). Upon starting the first iteration of the loop body, the only possible violation is of property 4.

<a id="b24"></a>

There are six cases, three of which are symmetric to the other three. The cases are not mutually exclusive. We’ll consider cases in which z.p is a left child.

<a id="b25"></a>

Let y be z’s uncle (z.p’s sibling).

<a id="b26"></a>

<strong>Case 1:</strong> y is red

<a id="b27"></a>

![Diagram from Insertion](../../assets/supfig/c048.svg)

<a id="b28"></a>

- z.p.p (z’s grandparent) must be black, since z and z.p are both red and there are no other violations of property 4.

<a id="b29"></a>

- Make z.p and y black ⇒ now z and z.p are not both red. But property 5 might now be violated.

<a id="b30"></a>

- Make z.p.p red ⇒ restores property 5.

<a id="b31"></a>

- The next iteration has z.p.p as the new z (i.e., z moves up 2 levels).

<a id="b32"></a>

<strong>Case 2:</strong> y is black, z is a right child

<a id="b33"></a>

![Diagram from Insertion](../../assets/supfig/c049.svg)

<a id="b34"></a>

- Move z up one level (make z.p the new z), then left rotate around the new z ⇒ now z is a left child, and both z and z.p are red.

<a id="b35"></a>

- Falls through into case 3.

<a id="b36"></a>

<strong>Case 3:</strong> y is black, z is a left child

<a id="b37"></a>

- Make z.p black and z.p.p red.

<a id="b38"></a>

- Then right rotate on z.p.p.

<a id="b39"></a>

- No longer have 2 reds in a row.

<a id="b40"></a>

- z.p is now black ⇒ no more iterations.

<a id="b41"></a>

### Analysis

<a id="b42"></a>

O(lg n) time to get through `RB-INSERT` up to the call of `RB-INSERT-FIXUP`.

<a id="b43"></a>

Within `RB-INSERT-FIXUP`:

<a id="b44"></a>

- Each iteration takes O(1) time.

<a id="b45"></a>

- Each iteration is either the last one or it moves z up 2 levels.

<a id="b46"></a>

- O(lg n) levels ⇒ O(lg n) time.

<a id="b47"></a>

- Also note that there are at most two rotations overall. \[The constant number of rotations becomes important in [Chapter 17](clrs-17.md) on augmenting data structures.\]

<a id="b48"></a>

Thus, insertion into a red-black tree takes O(lg n) time.
