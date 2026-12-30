# 13.3 Insertion

Source pages 451–461 · [中文](../zh/clrs-13-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-13-4.md#b0) · [Manual](clrs-sup-2-l-13-4.md#b0)

参校 · 中文第 3 版 · 13.3 插入 · 第 192 页

<a id="b0"></a>

In order to insert a node into a red-black tree with <em>n</em> internal nodes in <em>O</em>(lg <em>n</em>) time and maintain the red-black properties, we’ll need to slightly modify the [TREE-INSERT](clrs-12-3.md#b3) procedure. The procedure RB-INSERT starts by inserting node <em>z</em> into the tree <em>T</em> as if it were an ordinary binary search tree, and then it colors <em>z</em> red. ([Exercise 13.3-1](clrs-13-3.md#b49) asks you to explain why to make node <em>z</em> red rather than black.) To guarantee that the red-black properties are preserved, an auxiliary procedure [RB-INSERT-FIXUP](clrs-13-3.md#b3) recolors nodes and performs rotations. The call RB-INSERT(<em>T</em>, <em>z</em>) inserts node <em>z</em>, whose <em>key</em> is assumed to have already been filled in, into the red-black tree <em>T</em>.

<a id="b1"></a>

```
RB-INSERT(T, z)
 1  x = T.root   // node being compared with z
 2  y = T.nil   // y will be parent of z
 3  while x ≠ T.nil   // descend until reaching the sentinel
 4      y = x
 5      if z.key < x.key
 6          x = x.left
 7      else x = x.right
 8  z.p = y   // found the location—insert z with parent y
 9  if y == T.nil
10      T.root = z   // tree T was empty
11  elseif z.key < y.key
12      y.left = z
13  else y.right = z
14  z.left = T.nil   // both of z’s children are the sentinel
15  z.right = T.nil
16  z.color = RED   // the new node starts out red
17  RB-INSERT-FIXUP(T, z)   // correct any violations of red-black properties
```

<a id="b2"></a>

The procedures TREE-INSERT and RB-INSERT differ in four ways. First, all instances of NIL in TREE-INSERT are replaced by <em>T</em><em>.nil</em>. Second, lines 14–15 of RB-INSERT set <em>z</em><em>.</em><em>left</em> and <em>z</em><em>.</em><em>right</em> to <em>T</em><em>.nil</em>, in order to maintain the proper tree structure. (TREE-INSERT assumed that <em>z</em>’s children were already NIL.) Third, line 16 colors <em>z</em> red. Fourth, because coloring <em>z</em> red may cause a violation of one of the red-black properties, line 17 of RB-INSERT calls RB-INSERT-FIXUP(<em>T</em>, <em>z</em>) in order to restore the red-black properties.

<a id="b3"></a>

```
RB-INSERT-FIXUP(T, z)
 1  while z.p.color == RED
 2      if z.p == z.p.p.left   // is z’s parent a left child?
 3          y = z.p.p.right   // y is z’s uncle
 4          if y.color == RED   // are z’s parent and uncle both red?
 5              z.p.color = BLACK    // case 1 (5–8)
 6              y.color = BLACK
 7              z.p.p.color = RED
 8              z = z.p.p
 9          else
10              if z == z.p.right
11                  z = z.p    // case 2 (11–12)
12                  LEFT-ROTATE(T, z)
13              z.p.color = BLACK    // case 3 (13–15)
14              z.p.p.color = RED
15              RIGHT-ROTATE(T, z.p.p)
16      else   // same as lines 3–15, but with “right” and “left” exchanged
17          y = z.p.p.left
18          if y.color == RED
19              z.p.color = BLACK
20              y.color = BLACK
21              z.p.p.color = RED
22              z = z.p.p
23          else
24              if z == z.p.left
25                  z = z.p
26                  RIGHT-ROTATE(T, z)
27              z.p.color = BLACK
28              z.p.p.color = RED
29              LEFT-ROTATE(T, z.p.p)
30  T.root.color = BLACK
```

<a id="b4"></a>

To understand how RB-INSERT-FIXUP works, let’s examine the code in three major steps. First, we’ll determine which violations of the red-black properties might arise in RB-INSERT upon inserting node <em>z</em> and coloring it red. Second, we’ll consider the overall goal of the <strong>while</strong> loop in lines 1–29. Finally, we’ll explore each of the three cases within the <strong>while</strong> loop’s body (case 2 falls through into case 3, so these two cases are not mutually exclusive) and see how they accomplish the goal.

<a id="b5"></a>

In describing the structure of a red-black tree, we’ll often need to refer to the sibling of a node’s parent. We use the term <strong><em>uncle</em></strong> for such a node.[<sup>1</sup>](clrs-13-notes.md#b6) [Figure 13.4](clrs-13-3.md#b13) shows how RB-INSERT-FIXUP operates on a sample red-black tree, with cases depending in part on the colors of a node, its parent, and its uncle.

<a id="b6"></a>

What violations of the red-black properties might occur upon the call to RB-INSERT-FIXUP? Property 1 certainly continues to hold (every node is either red or black), as does property 3 (every leaf is black), since both children of the newly inserted red node are the sentinel <em>T</em><em>.nil</em>. Property 5, which says that the number of black nodes is the same on every simple path from a given node, is satisfied as well, because node <em>z</em> replaces the (black) sentinel, and node <em>z</em> is red with sentinel children. Thus, the only properties that might be violated are property 2, which requires the root to be black, and property 4, which says that a red node cannot have a red child. Both possible violations may arise because <em>z</em> is colored red. Property 2 is violated if <em>z</em> is the root, and property 4 is violated if <em>z</em>’s parent is red. [Figure 13.4](clrs-13-3.md#b13)(a) shows a violation of property 4 after the node <em>z</em> has been inserted.

<a id="b7"></a>

The <strong>while</strong> loop of lines 1–29 has two symmetric possibilities: lines 3– 15 deal with the situation in which node <em>z</em>’s parent <em>z</em><em>.</em><em>p</em> is a left child of <em>z</em>’s grandparent <em>z</em><em>.</em><em>p</em><em>.</em><em>p</em>, and lines 17–29 apply when <em>z</em>’s parent is a right child. Our proof will focus only on lines 3–15, relying on the symmetry in lines 17–29.

<a id="b8"></a>

We’ll show that the <strong>while</strong> loop maintains the following three-part invariant at the start of each iteration of the loop:

<a id="b9"></a>

a. Node <em>z</em> is red.

<a id="b10"></a>

b. If <em>z</em><em>.</em><em>p</em> is the root, then <em>z</em><em>.</em><em>p</em> is black.

<a id="b11"></a>

c. If the tree violates any of the red-black properties, then it violates at most one of them, and the violation is of either property 2 or property 4, but not both. If the tree violates property 2, it is because <em>z</em> is the root and is red. If the tree violates property 4, it is because both <em>z</em> and <em>z</em><em>.</em><em>p</em> are red.

<a id="b12"></a>

Part (c), which deals with violations of red-black properties, is more central to showing that RB-INSERT-FIXUP restores the red-black properties than parts (a) and (b), which we’ll use along the way to understand situations in the code. Because we’ll be focusing on node <em>z</em> and nodes near it in the tree, it helps to know from part (a) that <em>z</em> is red. Part (b) will help show that <em>z</em>’s grandparent <em>z</em><em>.</em><em>p</em><em>.</em><em>p</em> exists when it’s referenced in lines 2, 3, 7, 8, 14, and 15 (recall that we’re focusing only on lines 3–15).

<a id="b13"></a>

![Figure 13.4 The operation of RB-INSERT-FIXUP. (a) A node z after insertion. Because bot…](../../assets/credC1/fig-13-4-en.svg)

<a id="b14"></a>

<strong>[Figure 13.4](clrs-13-3.md#b13)</strong> The operation of RB-INSERT-FIXUP. <strong>(a)</strong> A node <em>z</em> after insertion. Because both <em>z</em> and its parent <em>z</em><em>.</em><em>p</em> are red, a violation of property 4 occurs. Since <em>z</em>’s uncle <em>y</em> is red, case 1 in the code applies. Node <em>z</em>’s grandparent <em>z</em><em>.</em><em>p</em><em>.</em><em>p</em> must be black, and its blackness transfers down one level to <em>z</em>’s parent and uncle. Once the pointer <em>z</em> moves up two levels in the tree, the tree shown in <strong>(b)</strong> results. Once again, <em>z</em> and its parent are both red, but this time <em>z</em>’s uncle <em>y</em> is black. Since <em>z</em> is the right child of <em>z</em><em>.</em><em>p</em>, case 2 applies. Performing a left rotation results in the tree in <strong>(c)</strong>. Now <em>z</em> is the left child of its parent, and case 3 applies. Recoloring and right rotation yield the tree in <strong>(d)</strong>, which is a legal red-black tree.

<a id="b15"></a>

Recall that to use a loop invariant, we need to show that the invariant is true upon entering the first iteration of the loop, that each iteration maintains it, that the loop terminates, and that the loop invariant gives us a useful property at loop termination. We’ll see that each iteration of the loop has two possible outcomes: either the pointer <em>z</em> moves up the tree, or some rotations occur and then the loop terminates.

<a id="b16"></a>

<strong>Initialization:</strong> Before RB-INSERT is called, the red-black tree has no violations. RB-INSERT adds a red node <em>z</em> and calls RB-INSERT-FIXUP. We’ll show that each part of the invariant holds at the time RB-INSERT-FIXUP is called:

<a id="b17"></a>

a. When RB-INSERT-FIXUP is called, <em>z</em> is the red node that was added.

<a id="b18"></a>

b. If <em>z</em><em>.</em><em>p</em> is the root, then <em>z</em><em>.</em><em>p</em> started out black and did not change before the call of RB-INSERT-FIXUP.

<a id="b19"></a>

c. We have already seen that properties 1, 3, and 5 hold when RB-INSERTFIXUP is called.

<a id="b20"></a>

If the tree violates property 2 (the root must be black), then the red root must be the newly added node <em>z</em>, which is the only internal node in the tree. Because the parent and both children of <em>z</em> are the sentinel, which is black, the tree does not also violate property 4 (both children of a red node are black). Thus this violation of property 2 is the only violation of red-black properties in the entire tree.

<a id="b21"></a>

If the tree violates property 4, then, because the children of node <em>z</em> are black sentinels and the tree had no other violations prior to <em>z</em> being added, the violation must be because both <em>z</em> and <em>z</em><em>.</em><em>p</em> are red. Moreover, the tree violates no other red-black properties.

<a id="b22"></a>

<strong>Maintenance:</strong> There are six cases within the <strong>while</strong> loop, but we’ll examine only the three cases in lines 3–15, when node <em>z</em>’s parent <em>z</em><em>.</em><em>p</em> is a left child of <em>z</em>’s grandparent <em>z</em><em>.</em><em>p</em><em>.</em><em>p</em>. The proof for lines 17–29 is symmetric. The node <em>z</em><em>.</em><em>p</em><em>.</em><em>p</em> exists, since by part (b) of the loop invariant, if <em>z</em><em>.</em><em>p</em> is the root, then <em>z</em><em>.</em><em>p</em> is black. Since RB-INSERT-FIXUP enters a loop iteration only if <em>z</em><em>.</em><em>p</em> is red, we know that <em>z</em><em>.</em><em>p</em> cannot be the root. Hence, <em>z</em><em>.</em><em>p</em><em>.</em><em>p</em> exists.

<a id="b23"></a>

Case 1 differs from cases 2 and 3 by the color of <em>z</em>’s uncle <em>y</em>. Line 3 makes <em>y</em> point to <em>z</em>’s uncle <em>z</em><em>.</em><em>p</em><em>.</em><em>p</em><em>.</em><em>right</em>, and line 4 tests <em>y</em>’s color. If <em>y</em> is red, then case 1 executes. Otherwise, control passes to cases 2 and 3. In all three cases, <em>z</em>’s grandparent <em>z</em><em>.</em><em>p</em><em>.</em><em>p</em> is black, since its parent <em>z</em><em>.</em><em>p</em> is red, and property 4 is violated only between <em>z</em> and <em>z</em><em>.</em><em>p</em>.

<a id="b24"></a>

![Figure 13.5 · Insertion fix-up, case 1](../../assets/art4/i7439-en.svg)

<a id="b25"></a>

<strong>[Figure 13.5](clrs-13-3.md#b24)</strong> Case 1 of the procedure RB-INSERT-FIXUP. Both <em>z</em> and its parent <em>z</em><em>.</em><em>p</em> are red, violating property 4. In case 1, <em>z</em>’s uncle <em>y</em> is red. The same action occurs regardless of whether <strong>(a)</strong> <em>z</em> is a right child or <strong>(b)</strong> <em>z</em> is a left child. Each of the subtrees <em>α</em>, <em>β</em>, <em>γ</em>, <em>δ</em>, and <em>ϵ</em> has a black root—possibly the sentinel—and each has the same black-height. The code for case 1 moves the blackness of <em>z</em>’s grandparent down to <em>z</em>’s parent and uncle, preserving property 5: all downward simple paths from a node to a leaf have the same number of blacks. The <strong>while</strong> loop continues with node <em>z</em>’s grandparent <em>z</em><em>.</em><em>p</em><em>.</em><em>p</em> as the new <em>z</em>. If the action of case 1 causes a new violation of property 4 to occur, it must be only between the new <em>z</em>, which is red, and its parent, if it is red as well.

<a id="b26"></a>

![Figure 13.6 · Insertion fix-up, cases 2 and 3](../../assets/art4/i7443-en.svg)

<a id="b27"></a>

<strong>[Figure 13.6](clrs-13-3.md#b26)</strong> Cases 2 and 3 of the procedure RB-INSERT-FIXUP. As in case 1, property 4 is violated in either case 2 or case 3 because <em>z</em> and its parent <em>z</em><em>.</em><em>p</em> are both red. Each of the subtrees <em>α</em>, <em>β</em>, <em>γ</em>, and <em>δ</em> has a black root (<em>α</em>, <em>β</em>, and <em>γ</em> from property 4, and <em>δ</em> because otherwise case 1 would apply), and each has the same black-height. Case 2 transforms into case 3 by a left rotation, which preserves property 5: all downward simple paths from a node to a leaf have the same number of blacks. Case 3 causes some color changes and a right rotation, which also preserve property 5. The <strong>while</strong> loop then terminates, because property 4 is satisfied: there are no longer two red nodes in a row.

<a id="b28"></a>

> <strong><em>Case 1. z’s uncle y is red</em></strong> [Figure 13.5](clrs-13-3.md#b24) shows the situation for case 1 (lines 5–8), which occurs when both <em>z</em><em>.</em><em>p</em> and <em>y</em> are red. Because <em>z</em>’s grandparent <em>z</em><em>.</em><em>p</em><em>.</em><em>p</em> is black, its blackness can transfer down one level to both <em>z</em><em>.</em><em>p</em> and <em>y</em>, thereby fixing the problem of <em>z</em> and <em>z</em><em>.</em><em>p</em> both being red. Having had its blackness transferred down one level, <em>z</em>’s grandparent becomes red, thereby maintaining property 5. The <strong>while</strong> loop repeats with <em>z</em><em>.</em><em>p</em><em>.</em><em>p</em> as the new node <em>z</em>, so that the pointer <em>z</em> moves up two levels in the tree. Now, we show that case 1 maintains the loop invariant at the start of the next iteration. We use <em>z</em> to denote node <em>z</em> in the current iteration, and <em>z</em>′ = <em>z</em><em>.</em><em>p</em><em>.</em><em>p</em> to denote the node that will be called node <em>z</em> at the test in line 1 upon the next iteration. a. Because this iteration colors <em>z</em><em>.</em><em>p</em><em>.</em><em>p</em> red, node <em>z</em>′ is red at the

<a id="b29"></a>

start of the next iteration.

<a id="b30"></a>

> b. The node <em>z</em>′.<em>p</em> is <em>z</em><em>.</em><em>p</em><em>.</em><em>p</em><em>.</em><em>p</em> in this iteration, and the color of this

<a id="b31"></a>

node does not change. If this node is the root, it was black prior to this iteration, and it remains black at the start of the next iteration.

<a id="b32"></a>

> c. We have already argued that case 1 maintains property 5, and

<a id="b33"></a>

it does not introduce a violation of properties 1 or 3.

<a id="b34"></a>

If node <em>z</em>′ is the root at the start of the next iteration, then case 1 corrected the lone violation of property 4 in this iteration. Since <em>z</em>′ is red and it is the root, property 2 becomes the only one that is violated, and this violation is due to <em>z</em>′.

<a id="b35"></a>

If node <em>z</em>′ is not the root at the start of the next iteration, then case 1 has not created a violation of property 2. Case 1 corrected the lone violation of property 4 that existed at the start of this iteration. It then made <em>z</em>′ red and left <em>z</em>′.<em>p</em> alone. If <em>z</em>′.<em>p</em> was black, there is no violation of property 4. If <em>z</em>′.<em>p</em> was red, coloring <em>z</em>′ red created one violation of property 4, between <em>z</em>′ and <em>z</em>′.<em>p</em>.

<a id="b36"></a>

> <strong><em>Case 2. z’s uncle y is black and z is a right child Case 3. z’s uncle y is black and z is a left child</em></strong> In cases 2 and 3, the color of <em>z</em>’s uncle <em>y</em> is black. We distinguish the two cases, which assume that <em>z</em>’s parent <em>z</em><em>.</em><em>p</em> is red and a left child, according to whether <em>z</em> is a right or left child of <em>z</em><em>.</em><em>p</em>. Lines 11–12 constitute case 2, which is shown in [Figure 13.6](clrs-13-3.md#b26) together with case 3. In case 2, node <em>z</em> is a right child of its parent. A left rotation immediately transforms the situation into case 3 (lines 13–15), in which node <em>z</em> is a left child. Because both <em>z</em> and <em>z</em><em>.</em><em>p</em> are red, the rotation affects neither the black-heights of nodes nor property 5. Whether case 3 executes directly or through case 2, <em>z</em>’s uncle <em>y</em> is black, since otherwise case 1 would have run. Additionally, the node <em>z</em><em>.</em><em>p</em><em>.</em><em>p</em> exists, since we have argued that this node existed at the time that lines 2 and 3 were executed, and after moving <em>z</em> up one level in line 11 and then down one level in line 12, the identity of <em>z</em><em>.</em><em>p</em><em>.</em><em>p</em> remains unchanged. Case 3 performs some color changes and a right rotation, which preserve property 5. At this point, there are no longer two red nodes in a row. The <strong>while</strong> loop terminates upon the next test in line 1, since <em>z</em><em>.</em><em>p</em> is now black. We now show that cases 2 and 3 maintain the loop invariant. (As we have just argued, <em>z</em><em>.</em><em>p</em> will be black upon the next test in line 1, and the loop body will not execute again.) a. Case 2 makes <em>z</em> point to <em>z</em><em>.</em><em>p</em>, which is red. No further change

<a id="b37"></a>

to <em>z</em> or its color occurs in cases 2 and 3.

<a id="b38"></a>

> b. Case 3 makes <em>z</em><em>.</em><em>p</em> black, so that if <em>z</em><em>.</em><em>p</em> is the root at the start of

<a id="b39"></a>

the next iteration, it is black.

<a id="b40"></a>

> c. As in case 1, properties 1, 3, and 5 are maintained in cases 2

<a id="b41"></a>

and 3.

<a id="b42"></a>

Since node <em>z</em> is not the root in cases 2 and 3, we know that there is no violation of property 2. Cases 2 and 3 do not introduce a violation of property 2, since the only node that is made red becomes a child of a black node by the rotation in case 3.

<a id="b43"></a>

Cases 2 and 3 correct the lone violation of property 4, and they do not introduce another violation.

<a id="b44"></a>

<strong>Termination:</strong> To see that the loop terminates, observe that if only case 1 occurs, then the node pointer <em>z</em> moves toward the root in each iteration, so that eventually <em>z</em><em>.</em><em>p</em> is black. (If <em>z</em> is the root, then <em>z</em><em>.</em><em>p</em> is the sentinel <em>T</em><em>.nil</em>, which is black.) If either case 2 or case 3 occurs, then we’ve seen that the loop terminates. Since the loop terminates because <em>z</em><em>.</em><em>p</em> is black, the tree does not violate property 4 at loop termination. By the loop invariant, the only property that might fail to hold is property 2. Line 30 restores this property by coloring the root black, so that when RB-INSERT-FIXUP terminates, all the red-black properties hold.

<a id="b45"></a>

Thus, we have shown that RB-INSERT-FIXUP correctly restores the red-black properties.

<a id="b46"></a>

### Analysis

<a id="b47"></a>

What is the running time of RB-INSERT? Since the height of a red-black tree on <em>n</em> nodes is <em>O</em>(lg <em>n</em>), lines 1–16 of RB-INSERT take <em>O</em>(lg <em>n</em>) time. In RB-INSERTFIXUP, the <strong>while</strong> loop repeats only if case 1 occurs, and then the pointer <em>z</em> moves two levels up the tree. The total number of times the <strong>while</strong> loop can be executed is therefore <em>O</em>(lg <em>n</em>). Thus, RB-INSERT takes a total of <em>O</em>(lg <em>n</em>) time. Moreover, it never performs more than two rotations, since the <strong>while</strong> loop terminates if case 2 or case 3 is executed.

<a id="b48"></a>

### Exercises

<a id="b49"></a>

<strong>13.3-1</strong> Line 16 of RB-INSERT sets the color of the newly inserted node <em>z</em> to red. If instead <em>z</em>’s color were set to black, then property 4 of a red-black tree would not be violated. Why not set <em>z</em>’s color to black?

[Solution](clrs-sup-3-s-13-3-1.md#b0) · [Manual](clrs-sup-2-s-13-3-1.md#b0)

<a id="b50"></a>

<strong>13.3-2</strong> Show the red-black trees that result after successively inserting the keys 41, 38, 31, 12, 19, 8 into an initially empty red-black tree.

<a id="b51"></a>

<strong>13.3-3</strong> Suppose that the black-height of each of the subtrees <em>α</em>, <em>β</em>, <em>γ</em>, <em>δ</em>, <em>ϵ</em> in [Figures 13.5](clrs-13-3.md#b24) and [13.6](clrs-13-3.md#b26) is <em>k</em>. Label each node in each figure with its black-height to verify that the indicated transformation preserves property 5.

[Solution](clrs-sup-3-s-13-3-3.md#b0) · [Manual](clrs-sup-2-s-13-3-3.md#b0)

<a id="b52"></a>

<strong>13.3-4</strong> Professor Teach is concerned that RB-INSERT-FIXUP might set <em>T</em><em>.nil.</em><em>color</em> to RED, in which case the test in line 1 would not cause the loop to terminate when <em>z</em> is the root. Show that the professor’s concern is unfounded by arguing that RB-INSERT-FIXUP never sets <em>T</em><em>.nil.</em><em>color</em> to RED.

[Solution](clrs-sup-3-s-13-3-4.md#b0) · [Manual](clrs-sup-2-s-13-3-4.md#b0)

<a id="b53"></a>

<strong>13.3-5</strong> Consider a red-black tree formed by inserting <em>n</em> nodes with RB-INSERT. Argue that if <em>n</em> &gt; 1, the tree has at least one red node.

[Solution](clrs-sup-3-s-13-3-5.md#b0) · [Manual](clrs-sup-2-s-13-3-5.md#b0)

<a id="b54"></a>

<strong>13.3-6</strong> Suggest how to implement RB-INSERT efficiently if the representation for red-black trees includes no storage for parent pointers.
