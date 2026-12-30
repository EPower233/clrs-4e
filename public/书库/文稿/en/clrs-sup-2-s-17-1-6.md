# Solution to Exercise 17.1-6

Source page 453 · [中文](../zh/clrs-sup-2-s-17-1-6.md) · [目录](../目录.md)

[Question](clrs-17-1.md#b43)

<a id="b0"></a>

Inserting node z entails a search down the tree for the proper place for z. For each node x on this path, add 1 to x.rank if z is inserted within x’s left subtree, and leave x.rank unchanged if z is inserted within x’s right subtree.

<a id="b1"></a>

Deleting node z is a little more involved. Decrement the rank of every proper ancestor a of z for which a path from the root to z includes a’s left child. Then, referring to the four cases shown in [Figure 12.4](clrs-12-3.md#b14), do the following in each case:

<a id="b2"></a>

a. No other changes.

<a id="b3"></a>

b. No other changes.

<a id="b4"></a>

c. Set y.rank = z.rank.

<a id="b5"></a>

d. Decrement the rank of each node on the left-going path from r to y, including r but not y, and set y.rank = z.rank.

<a id="b6"></a>

Similarly when deleting, subtract 1 from x.rank whenever the spliced-out node had been in x’s left subtree.

<a id="b7"></a>

We also need to handle the rotations that occur during the fixup procedures for insertion and deletion. Consider a left rotation on node x, where the pre-rotation right child of x is y (so that x becomes y’s left child after the left rotation). Leave x.rank unchanged, and letting r = y.rank before the rotation, set y.rank = r + x.rank. Right rotations are handled in an analogous manner.
