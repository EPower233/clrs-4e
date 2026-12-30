# Solution to Problem 16-4

Source pages 248–249 · [中文](../zh/clrs-sup-3-s-16-4.md) · [目录](../目录.md)

[Question](clrs-16-problems.md#b26)

<a id="b0"></a>

<strong><em>a.</em></strong> For `RB-INSERT`, consider a complete red-black tree in which the colors alternate between levels. That is, the root is black, the children of the root are red, the grandchildren of the root are black, the great-grandchildren of the root are red, and so on, with the leaves (nodes whose children are `NIL`) being red. When a node is inserted as a red child of one of the red leaves, then case 1 of `RB-INSERT-FIXUP` occurs (lg(n + 1))/2 times, so that there are Ω(lg n) color changes to fix the colors of nodes on the path from the inserted node to the root.

<a id="b1"></a>

For `RB-DELETE`, consider a complete red-black tree in which all nodes are black. If a leaf is deleted, then the double blackness will be pushed all the way up to the root, with a color change at each level (case 2 of `RB-DELETE-FIXUP`), for a total of Ω(lg n) color changes.

<a id="b2"></a>

<strong><em>b.</em></strong> All cases except for case 1 of `RB-INSERT-FIXUP` and case 2 of `RB-DELETE-FIXUP` are terminating.

<a id="b3"></a>

<strong><em>c.</em></strong> Case 1 of `RB-INSERT-FIXUP` reduces the number of red nodes by 1. As [Figure 13.5](clrs-13-3.md#b24) shows, node z’s parent and uncle change from red to black, and z’s grandparent changes from black to red. Hence, Φ(T′) = Φ(T) − 1.

<a id="b4"></a>

<strong><em>d.</em></strong> Lines 1–16 of `RB-INSERT` cause one node insertion and a unit increase in potential. The nonterminating case of `RB-INSERT-FIXUP` (case 1) makes three color changes and decreases the potential by 1. The terminating cases of RB-`INSERT-FIXUP` (cases 2 and 3) cause one rotation each and do not affect the potential. (Although case 3 makes color changes, the potential does not change. As [Figure 13.6](clrs-13-3.md#b26) shows, node z’s parent changes from red to black, and z’s grandparent changes from black to red.)

<a id="b5"></a>

<strong><em>e.</em></strong> The number of structural modifications and amount of potential change resulting from lines 1–16 of `RB-INSERT` and from the terminating cases of RB-`INSERT-FIXUP` are O(1), and so the amortized number of structural modifications of these parts is O(1). The nonterminating case of `RB-INSERT-FIXUP` may repeat O(lg n) times, but its amortized number of structural modifications is 0, since by our assumption the unit decrease in the potential pays for the structural modifications needed. Therefore, the amortized number of structural modifications performed by `RB-INSERT` is O(1).

<a id="b6"></a>

<strong><em>f.</em></strong> From [Figure 13.5](clrs-13-3.md#b24), we see that case 1 of `RB-INSERT-FIXUP` makes the following changes to the tree:

<a id="b7"></a>

- Changes a black node with two red children (node C) to a red node, resulting in a potential change of −2.

<a id="b8"></a>

- Changes a red node (node A in part (a) and node B in part (b)) to a black node with one red child, resulting in no potential change.

<a id="b9"></a>

- Changes a red node (node D) to a black node with no red children, resulting in a potential change of 1.

<a id="b10"></a>

The total change in potential is −1, which pays for the structural modifications performed, and thus the amortized number of structural modifications in case 1 (the nonterminating case) is 0. The terminating cases of `RB-INSERT-FIXUP` cause O(1) structural changes. Because w(v) is based solely on node colors and the number of color changes caused by terminating cases is O(1), the change in potential in terminating cases is O(1). Hence, the amortized number of structural modifications in the terminating cases is O(1). The overall amortized number of structural modifications in `RB-INSERT`, therefore, is O(1).

<a id="b11"></a>

<strong><em>g.</em></strong> [Figure 13.7](clrs-13-4.md#b26) shows that case 2 of `RB-DELETE-FIXUP` makes the following changes to the tree:

<a id="b12"></a>

- Changes a black node with no red children (node D) to a red node, resulting in a potential change of −1.

<a id="b13"></a>

- If B is red, then it loses a black child, with no effect on potential.

<a id="b14"></a>

- If B is black, then it goes from having no red children to having one red child, resulting in a potential change of −1.

<a id="b15"></a>

The total change in potential is either −1 or −2, depending on the color of B. In either case, one unit of potential pays for the structural modifications performed, and thus the amortized number of structural modifications in case 2 (the nonterminating case) is at most 0. The terminating cases of `RB-DELETE` cause O(1) structural changes. Because w(v) is based solely on node colors and the number of color changes caused by terminating cases is O(1), the change in potential in terminating cases is O(1). Hence, the amortized number of structural changes in the terminating cases is O(1). The overall amortized number of structural modifications in `RB-DELETE-FIXUP`, therefore, is O(1).

<a id="b16"></a>

<strong><em>h.</em></strong> Since the amortized number structural modification in each operation is O(1), the actual number of structural modifications for any sequence of m RB-`INSERT` and `RB-DELETE` operations on an initially empty red-black tree is O(m) in the worst case.
