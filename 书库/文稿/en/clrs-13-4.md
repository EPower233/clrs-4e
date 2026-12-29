# 13.4 Deletion

Source pages 462–472 · [中文](../zh/clrs-13-4.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-13-5.md#b0) · [Manual](clrs-sup-2-l-13-5.md#b0)

参校 · 中文第 3 版 · 13.4 删除 · 第 197 页

<a id="b0"></a>

Like the other basic operations on an <em>n</em>-node red-black tree, deletion of a node takes <em>O</em>(lg <em>n</em>) time. Deleting a node from a red-black tree is more complicated than inserting a node.

<a id="b1"></a>

The procedure for deleting a node from a red-black tree is based on the [TREE-DELETE](clrs-12-3.md#b25) procedure. First, we need to customize the [TRANSPLANT](clrs-12-3.md#b22) subroutine that TREE-DELETE calls so that it applies to a red-black tree. Like TRANSPLANT, the new procedure RB-TRANSPLANT replaces the subtree rooted at node <em>u</em> by the subtree rooted at node <em>v</em>. The RB-TRANSPLANT procedure differs from TRANSPLANT in two ways. First, line 1 references the sentinel <em>T</em><em>.nil</em> instead of NIL. Second, the assignment to <em>v</em><em>.</em><em>p</em> in line 6 occurs unconditionally: the procedure can assign to <em>v</em><em>.</em><em>p</em> even if <em>v</em> points to the sentinel. We’ll take advantage of the ability to assign to <em>v</em><em>.</em><em>p</em> when <em>v</em> = <em>T</em><em>.nil</em>.

<a id="b2"></a>

```
RB-TRANSPLANT(T, u, v)
1  if u.p == T.nil
2      T.root = v
3  elseif u == u.p.left
4      u.p.left = v
5  else u.p.right = v
6  v.p = u.p
```

<a id="b3"></a>

The procedure [RB-DELETE](clrs-13-4.md#b8) is like the TREE-DELETE procedure, but with additional lines of pseudocode. The additional lines deal with nodes <em>x</em> and <em>y</em> that may be involved in violations of the red-black properties. When the node <em>z</em> being deleted has at most one child, then <em>y</em> will be <em>z</em>. When <em>z</em> has two children, then, as in TREE-DELETE, <em>y</em> will be <em>z</em>’s successor, which has no left child and moves into <em>z</em>’s position in the tree. Additionally, <em>y</em> takes on <em>z</em>’s color. In either case, node <em>y</em> has at most one child: node <em>x</em>, which takes <em>y</em>’s place in the tree. (Node <em>x</em> will be the sentinel <em>T</em><em>.nil</em> if <em>y</em> has no children.) Since node <em>y</em> will be either removed from the tree or moved within the tree, the procedure needs to keep track of <em>y</em>’s original color. If the red-black properties might be violated after deleting node <em>z</em>, RB-DELETE calls the auxiliary procedure RB-DELETE-FIXUP, which changes colors and performs rotations to restore the red-black properties.

<a id="b4"></a>

Although RB-DELETE contains almost twice as many lines of pseudocode as TREE-DELETE, the two procedures have the same basic structure. You can find each line of TREE-DELETE within RB-DELETE (with the changes of replacing NIL by <em>T</em><em>.nil</em> and replacing calls to TRANSPLANT by calls to RB-TRANSPLANT), executed under the same conditions.

<a id="b5"></a>

In detail, here are the other differences between the two procedures:

<a id="b6"></a>

- Lines 1 and 9 set node <em>y</em> as described above: line 1 when node <em>z</em> has at most one child and line 9 when <em>z</em> has two children.

<a id="b7"></a>

- Because node <em>y</em>’s color might change, the variable <em>y</em><em>-original-</em><em>color</em> stores <em>y</em>’s color before any changes occur. Lines 2 and 10 set this variable immediately after assignments to <em>y</em>. When node <em>z</em> has two children, then nodes <em>y</em> and <em>z</em> are distinct. In this case, line 17 moves <em>y</em> into <em>z</em>’s original position in the tree (that is, <em>z</em>’s location in the tree at the time RB-DELETE was called), and line 20 gives <em>y</em> the same color as <em>z</em>. When node <em>y</em> was originally black, removing or moving it could cause violations of the red-black properties, which are corrected by the call of RB-DELETE-FIXUP in line 22.

<a id="b8"></a>

```
RB-DELETE(T, z)
 1  y = z
 2  y-original-color = y.color
 3  if z.left == T.nil
 4      x = z.right
 5      RB-TRANSPLANT(T, z, z.right)   // replace z by its right child
 6  elseif z.right == T.nil
 7      x = z.left
 8      RB-TRANSPLANT(T, z, z.left)   // replace z by its left child
 9  else y = TREE-MINIMUM(z.right)   // y is z’s successor
10      y-original-color = y.color
11      x = y.right
12      if y ≠ z.right   // is y farther down the tree?
13          RB-TRANSPLANT(T,   y, y.right)   // replace y by its right child
14          y.right = z.right   // z’s right child becomes
15          y.right.p = y   // y’s right child
16      else x.p = y   // in case x is T.nil
17      RB-TRANSPLANT(T, z, y)   // replace z by its successor y
18      y.left = z.left   // and give z’s left child to y,
19      y.left.p = y   // which had no left child
20      y.color = z.color
21  if y-original-color == BLACK   // if any red-black violations occurred,
22      RB-DELETE-FIXUP(T, x)   // correct them
```

<a id="b9"></a>

- As discussed, the procedure keeps track of the node <em>x</em> that moves into node <em>y</em>’s original position at the time of call. The assignments in lines 4, 7, and 11 set <em>x</em> to point to either <em>y</em>’s only child or, if <em>y</em> has no children, the sentinel <em>T</em><em>.nil</em>.

<a id="b10"></a>

- Since node <em>x</em> moves into node <em>y</em>’s original position, the attribute <em>x</em><em>.</em><em>p</em> must be set correctly. If node <em>z</em> has two children and <em>y</em> is <em>z</em>’s right child, then <em>y</em> just moves into <em>z</em>’s position, with <em>x</em> remaining a child of <em>y</em>. Line 12 checks for this case. Although you might think that setting <em>x</em><em>.</em><em>p</em> to <em>y</em> in line 16 is unnecessary since <em>x</em> is a child of <em>y</em>, the call of RB-DELETE-FIXUP relies on <em>x</em><em>.</em><em>p</em> being <em>y</em> even if <em>x</em> is <em>T</em><em>.nil</em>. Thus, when <em>z</em> has two children and <em>y</em> is <em>z</em>’s right child, executing line 16 is necessary if <em>y</em>’s right child is <em>T</em><em>.nil</em>, and otherwise it does not change anything.

<a id="b11"></a>

Otherwise, node <em>z</em> is either the same as node <em>y</em> or it is a proper ancestor of <em>y</em>’s original parent. In these cases, the calls of RB-TRANSPLANT in lines 5, 8, and 13 set <em>x</em><em>.</em><em>p</em> correctly in line 6 of RB-TRANSPLANT. (In these calls of RB-TRANSPLANT, the third parameter passed is the same as <em>x</em>.)

<a id="b12"></a>

- Finally, if node <em>y</em> was black, one or more violations of the red-black properties might arise. The call of RB-DELETE-FIXUP in line 22 restores the red-black properties. If <em>y</em> was red, the red-black properties still hold when <em>y</em> is removed or moved, for the following reasons:

<a id="b13"></a>

1\. No black-heights in the tree have changed. (See [Exercise 13.4-1](clrs-13-4.md#b41).)

<a id="b14"></a>

2\. No red nodes have been made adjacent. If <em>z</em> has at most one child, then <em>y</em> and <em>z</em> are the same node. That node is removed, with a child taking its place. If the removed node was red, then neither its parent nor its children can also be red, so moving a child to take its place cannot cause two red nodes to become adjacent. If, on the other hand, <em>z</em> has two children, then <em>y</em> takes <em>z</em>’s place in the tree, along with <em>z</em>’s color, so there cannot be two adjacent red nodes at <em>y</em>’s new position in the tree. In addition, if <em>y</em> was not <em>z</em>’s right child, then <em>y</em>’s original right child <em>x</em> replaces <em>y</em> in the tree. Since <em>y</em> is red, <em>x</em> must be black, and so replacing <em>y</em> by <em>x</em> cannot cause two red nodes to become adjacent.

<a id="b15"></a>

3\. Because <em>y</em> could not have been the root if it was red, the root remains black.

<a id="b16"></a>

If node <em>y</em> was black, three problems may arise, which the call of RB-DELETE-FIXUP will remedy. First, if <em>y</em> was the root and a red child of <em>y</em> became the new root, property 2 is violated. Second, if both <em>x</em> and its new parent are red, then a violation of property 4 occurs. Third, moving <em>y</em> within the tree causes any simple path that previously contained <em>y</em> to have one less black node. Thus, property 5 is now violated by any ancestor of <em>y</em> in the tree. We can correct the violation of property 5 by saying that when the black node <em>y</em> is removed or moved, its blackness transfers to the node <em>x</em> that moves into <em>y</em>’s original position, giving <em>x</em> an “extra” black. That is, if we add 1 to the count of black nodes on any simple path that contains <em>x</em>, then under this interpretation, property 5 holds. But now another problem emerges: node <em>x</em> is neither red nor black, thereby violating property 1. Instead, node <em>x</em> is either “doubly black” or “red-and-black,” and it contributes either 2 or 1, respectively, to the count of black nodes on simple paths containing <em>x</em>. The <em>color</em> attribute of <em>x</em> will still be either RED (if <em>x</em> is red-and-black) or BLACK (if <em>x</em> is doubly black). In other words, the extra black on a node is reflected in <em>x</em>’s pointing to the node rather than in the <em>color</em> attribute.

<a id="b17"></a>

The procedure [RB-DELETE-FIXUP](clrs-13-4.md#b25) restores properties 1, 2, and 4. [Exercises 13.4-2](clrs-13-4.md#b42) and 13.4-3 ask you to show that the procedure restores properties 2 and 4, and so in the remainder of this section, we focus on property 1. The goal of the <strong>while</strong> loop in lines 1–43 is to move the extra black up the tree until

<a id="b18"></a>

1\. <em>x</em> points to a red-and-black node, in which case line 44 colors <em>x</em> (singly) black;

<a id="b19"></a>

2\. <em>x</em> points to the root, in which case the extra black simply vanishes; or

<a id="b20"></a>

3\. having performed suitable rotations and recolorings, the loop exits.

<a id="b21"></a>

Like RB-INSERT-FIXUP, the RB-DELETE-FIXUP procedure handles two symmetric situations: lines 3–22 for when node <em>x</em> is a left child, and lines 24–43 for when <em>x</em> is a right child. Our proof focuses on the four cases shown in lines 3–22.

<a id="b22"></a>

Within the <strong>while</strong> loop, <em>x</em> always points to a nonroot doubly black node. Line 2 determines whether <em>x</em> is a left child or a right child of its parent <em>x</em><em>.</em><em>p</em> so that either lines 3–22 or 24–43 will execute in a given iteration. The sibling of <em>x</em> is always denoted by a pointer <em>w</em>. Since node <em>x</em> is doubly black, node <em>w</em> cannot be <em>T</em><em>.nil</em>, because otherwise, the number of blacks on the simple path from <em>x</em><em>.</em><em>p</em> to the (singly black) leaf <em>w</em> would be smaller than the number on the simple path from <em>x</em><em>.</em><em>p</em> to <em>x</em>.

<a id="b23"></a>

Recall that the RB-DELETE procedure always assigns to <em>x</em><em>.</em><em>p</em> before calling RB-DELETE-FIXUP (either within the call of RB-TRANSPLANT in line 13 or the assignment in line 16), even when node <em>x</em> is the sentinel <em>T</em><em>.nil</em>. That is because RB-DELETE-FIXUP references <em>x</em>’s parent <em>x</em><em>.</em><em>p</em> in several places, and this attribute must point to the node that became <em>x</em>’s parent in RB-DELETE—even if <em>x</em> is <em>T</em><em>.nil</em>.

<a id="b24"></a>

[Figure 13.7](clrs-13-4.md#b26) demonstrates the four cases in the code when node <em>x</em> is a left child. (As in RB-INSERT-FIXUP, the cases in RB-DELETE-FIXUP are not mutually exclusive.) Before examining each case in detail, let’s look more generally at how we can verify that the transformation in each of the cases preserves property 5. The key idea is that in each case, the transformation applied preserves the number of black nodes (including <em>x</em>’s extra black) from (and including) the root of the subtree shown to the roots of each of the subtrees <em>α</em>, <em>β</em>, …, <em>ζ</em>. Thus, if property 5 holds prior to the transformation, it continues to hold afterward. For example, in [Figure 13.7](clrs-13-4.md#b26)(a), which illustrates case 1, the number of black nodes from the root to the root of either subtree <em>α</em> or <em>β</em> is 3, both before and after the transformation. (Again, remember that node <em>x</em> adds an extra black.) Similarly, the number of black nodes from the root to the root of any of <em>γ</em>, <em>δ</em>, <em>ϵ</em>, and <em>ζ</em> is 2, both before and after the transformation.[<sup>2</sup>](clrs-13-notes.md#b7) In [Figure 13.7](clrs-13-4.md#b26)(b), the counting must involve the value <em>c</em> of the <em>color</em> attribute of the root of the subtree shown, which can be either RED or BLACK.

<a id="b25"></a>

```
RB-DELETE-FIXUP(T, x)
 1  while x ≠ T.root and x.color == BLACK
 2      if x == x.p.left   // is x a left child?
 3          w = x.p.right   // w is  x’s sibling
 4          if w.color == RED
 5              w.color = BLACK    // case 1 (5–7)
 6              x.p.color = RED
 7              LEFT-ROTATE(T, x.p)
 8              w = x.p.right
 9          if w.left.color == BLACK and w.right.color == BLACK
10              w.color = RED    // case 2 (10–11)
11              x = x.p
12          else
13              if w.right.color == BLACK
14                  w.left.color = BLACK    // case 3 (14–16)
15                  w.color = RED
16                  RIGHT-ROTATE(T, w)
17                  w = x.p.right
18              w.color = x.p.color    // case 4 (18–21)
19              x.p.color = BLACK
20              w.right.color = BLACK
21              LEFT-ROTATE(T, x.p)
22              x = T.root
23      else   // same as lines 3–22, but with “right” and “left” exchanged
24          w = x.p.left
25          if w.color == RED
26              w.color = BLACK
27              x.p.color = RED
28              RIGHT-ROTATE(T, x.p)
29              w = x.p.left
30          if w.right.color == BLACK and w.left.color == BLACK
31              w.color = RED
32              x = x.p
33          else
34              if w.left.color == BLACK
35                  w.right.color = BLACK
36                  w.color = RED
37                  LEFT-ROTATE(T, w)
38                  w = x.p.left
39              w.color = x.p.color
40              x.p.color = BLACK
41              w.left.color = BLACK
42              RIGHT-ROTATE(T, x.p)
43              x = T.root
44  x.color = BLACK
```

<a id="b26"></a>

![Figure 13.7 The cases in lines 3–22 of the procedure RB-DELETE-FIXUP. Brown nodes have](../../assets/credC1/fig-13-7-en.svg)

<a id="b27"></a>

<strong>[Figure 13.7](clrs-13-4.md#b26)</strong> The cases in lines 3–22 of the procedure RB-DELETE-FIXUP. Brown nodes have <em>color</em> attributes represented by <em>c</em> and <em>c</em>′, which may be either RED or BLACK. The letters <em>α</em>, <em>β</em>, …, <em>ζ</em> represent arbitrary subtrees. Each case transforms the configuration on the left into the configuration on the right by changing some colors and/or performing a rotation. Any node pointed to by <em>x</em> has an extra black and is either doubly black or red-and-black. Only case 2 causes the loop to repeat. <strong>(a)</strong> Case 1 is transformed into case 2, 3, or 4 by exchanging the colors of nodes <em>B</em> and <em>D</em> and performing a left rotation. <strong>(b)</strong> In case 2, the extra black represented by the pointer <em>x</em> moves up the tree by coloring node <em>D</em> red and setting <em>x</em> to point to node <em>B</em>. If case 2 is entered through case 1, the <strong>while</strong> loop terminates because the new node <em>x</em> is red-and-black, and therefore the value <em>c</em> of its <em>color</em> attribute is RED. <strong>(c)</strong> Case 3 is transformed to case 4 by exchanging the colors of nodes <em>C</em> and <em>D</em> and performing a right rotation. <strong>(d)</strong> Case 4 removes the extra black represented by <em>x</em> by changing some colors and performing a left rotation (without violating the red-black properties), and then the loop terminates.

<a id="b28"></a>

If we define count(RED) = 0 and count(BLACK) = 1, then the number of black nodes from the root to <em>α</em> is 2 + count(<em>c</em>), both before and after the transformation. In this case, after the transformation, the new node <em>x</em> has <em>color</em> attribute <em>c</em>, but this node is really either red-and-black (if <em>c</em> = RED) or doubly black (if <em>c</em> = BLACK). You can verify the other cases similarly (see [Exercise 13.4-6](clrs-13-4.md#b46)).

<a id="b29"></a>

### <em>Case 1. x’s sibling w is red</em>

<a id="b30"></a>

Case 1 (lines 5–8 and [Figure 13.7](clrs-13-4.md#b26)(a)) occurs when node <em>w</em>, the sibling of node <em>x</em>, is red. Because <em>w</em> is red, it must have black children. This case switches the colors of <em>w</em> and <em>x</em><em>.</em><em>p</em> and then performs a left-rotation on <em>x</em><em>.</em><em>p</em> without violating any of the red-black properties. The new sibling of <em>x</em>, which is one of <em>w</em>’s children prior to the rotation, is now black, and thus case 1 converts into one of cases 2, 3, or 4.

<a id="b31"></a>

Cases 2, 3, and 4 occur when node <em>w</em> is black and are distinguished by the colors of <em>w</em>’s children.

<a id="b32"></a>

### <em>Case 2. x’s sibling w is black, and both of w’s children are black</em>

<a id="b33"></a>

In case 2 (lines 10–11 and [Figure 13.7](clrs-13-4.md#b26)(b)), both of <em>w</em>’s children are black. Since <em>w</em> is also black, this case removes one black from both <em>x</em> and <em>w</em>, leaving <em>x</em> with only one black and leaving <em>w</em> red. To compensate for <em>x</em> and <em>w</em> each losing one black, <em>x</em>’s parent <em>x</em><em>.</em><em>p</em> can take on an extra black. Line 11 does so by moving <em>x</em> up one level, so that the <strong>while</strong> loop repeats with <em>x</em><em>.</em><em>p</em> as the new node <em>x</em>. If case 2 enters through case 1, the new node <em>x</em> is red-and-black, since the original <em>x</em><em>.</em><em>p</em> was red. Hence, the value <em>c</em> of the <em>color</em> attribute of the new node <em>x</em> is RED, and the loop terminates when it tests the loop condition. Line 44 then colors the new node <em>x</em> (singly) black.

<a id="b34"></a>

### <em>Case 3. x’s sibling w is black, w’s left child is red, and w’s right child is black</em>

<a id="b35"></a>

Case 3 (lines 14–17 and [Figure 13.7](clrs-13-4.md#b26)(c)) occurs when <em>w</em> is black, its left child is red, and its right child is black. This case switches the colors of <em>w</em> and its left child <em>w</em><em>.</em><em>left</em> and then performs a right rotation on <em>w</em> without violating any of the red-black properties. The new sibling <em>w</em> of <em>x</em> is now a black node with a red right child, and thus case 3 falls through into case 4.

<a id="b36"></a>

### <em>Case 4. x’s sibling w is black, and w’s right child is red</em>

<a id="b37"></a>

Case 4 (lines 18–22 and [Figure 13.7](clrs-13-4.md#b26)(d)) occurs when node <em>x</em>’s sibling <em>w</em> is black and <em>w</em>’s right child is red. Some color changes and a left rotation on <em>x</em><em>.</em><em>p</em> allow the extra black on <em>x</em> to vanish, making it singly black, without violating any of the red-black properties. Line 22 sets <em>x</em> to be the root, and the <strong>while</strong> loop terminates when it next tests the loop condition.

<a id="b38"></a>

### Analysis

<a id="b39"></a>

What is the running time of RB-DELETE? Since the height of a red-black tree of <em>n</em> nodes is <em>O</em>(lg <em>n</em>), the total cost of the procedure without the call to RB-DELETE-FIXUP takes <em>O</em>(lg <em>n</em>) time. Within RB-DELETE-FIXUP, each of cases 1, 3, and 4 lead to termination after performing a constant number of color changes and at most three rotations. Case 2 is the only case in which the <strong>while</strong> loop can be repeated, and then the pointer <em>x</em> moves up the tree at most <em>O</em>(lg <em>n</em>) times, performing no rotations. Thus, the procedure RB-DELETE-FIXUP takes <em>O</em>(lg <em>n</em>) time and performs at most three rotations, and the overall time for RB-DELETE is therefore also <em>O</em>(lg <em>n</em>).

<a id="b40"></a>

### Exercises

<a id="b41"></a>

<strong>13.4-1</strong> Show that if node <em>y</em> in RB-DELETE is red, then no black-heights change.

[Solution](clrs-sup-3-s-13-4-1.md#b0) · [Manual](clrs-sup-2-s-13-4-1.md#b0)

<a id="b42"></a>

<strong>13.4-2</strong> Argue that after RB-DELETE-FIXUP executes, the root of the tree must be black.

[Solution](clrs-sup-3-s-13-4-2.md#b0) · [Manual](clrs-sup-2-s-13-4-2.md#b0)

<a id="b43"></a>

<strong>13.4-3</strong> Argue that if in RB-DELETE both <em>x</em> and <em>x</em><em>.</em><em>p</em> are red, then property 4 is restored by the call to RB-DELETE-FIXUP(<em>T</em>, <em>x</em>).

[Solution](clrs-sup-3-s-13-4-3.md#b0) · [Manual](clrs-sup-2-s-13-4-3.md#b0)

<a id="b44"></a>

<strong>13.4-4</strong> In [Exercise 13.3-2](clrs-13-3.md#b50) on page 346, you found the red-black tree that results from successively inserting the keys 41, 38, 31, 12, 19, 8 into an initially empty tree. Now show the red-black trees that result from the successive deletion of the keys in the order 8, 12, 19, 31, 38, 41.

<a id="b45"></a>

<strong>13.4-5</strong> Which lines of the code for RB-DELETE-FIXUP might examine or modify the sentinel <em>T</em><em>.nil</em>?

[Solution](clrs-sup-3-s-13-4-5.md#b0) · [Manual](clrs-sup-2-s-13-4-5.md#b0)

<a id="b46"></a>

<strong>13.4-6</strong> In each of the cases of [Figure 13.7](clrs-13-4.md#b26), give the count of black nodes from the root of the subtree shown to the roots of each of the subtrees <em>α</em>, <em>β</em>, …, <em>ζ</em>, and verify that each count remains the same after the transformation. When a node has a <em>color</em> attribute <em>c</em> or <em>c</em>′, use the notation count(<em>c</em>) or count(<em>c</em>′) symbolically in your count.

<a id="b47"></a>

<strong>13.4-7</strong> Professors Skelton and Baron worry that at the start of case 1 of RB-DELETE-FIXUP, the node <em>x</em><em>.</em><em>p</em> might not be black. If <em>x</em><em>.</em><em>p</em> is not black, then lines 5–6 are wrong. Show that <em>x</em><em>.</em><em>p</em> must be black at the start of case 1, so that the professors need not be concerned.

[Solution](clrs-sup-3-s-13-4-7.md#b0) · [Manual](clrs-sup-2-s-13-4-7.md#b0)

<a id="b48"></a>

<strong>13.4-8</strong> A node <em>x</em> is inserted into a red-black tree with RB-INSERT and then is immediately deleted with RB-DELETE. Is the resulting red-black tree always the same as the initial red-black tree? Justify your answer.

[Solution](clrs-sup-3-s-13-4-8.md#b0) · [Manual](clrs-sup-2-s-13-4-8.md#b0)

<a id="b49"></a>

<strong>★ 13.4-9</strong> Consider the operation RB-ENUMERATE(<em>T</em>, <em>r</em>, <em>a</em>, <em>b</em>), which outputs all the keys <em>k</em> such that <em>a</em> ≤ <em>k</em> ≤ <em>b</em> in a subtree rooted at node <em>r</em> in an <em>n</em>-node red-black tree <em>T</em>. Describe how to implement RB-ENUMERATE in Θ(<em>m</em> + lg <em>n</em>) time, where <em>m</em> is the number of keys that are output. Assume that the keys in <em>T</em> are unique and that the values <em>a</em> and <em>b</em> appear as keys in <em>T</em>. How does your solution change if <em>a</em> and <em>b</em> might not appear in <em>T</em>?

[Solution](clrs-sup-3-s-13-4-9.md#b0) · [Manual](clrs-sup-2-s-13-4-9.md#b0)
