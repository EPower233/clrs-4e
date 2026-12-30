# 17.1 Dynamic order statistics

Source pages 633–640 · [中文](../zh/clrs-17-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-17-2.md#b0) · [Manual](clrs-sup-2-l-17-2.md#b0)

参校 · 中文第 3 版 · 14.1 动态顺序统计 · 第 207 页

<a id="b0"></a>

[Chapter 9](clrs-9.md) introduced the notion of an order statistic. Specifically, the <em>i</em>th order statistic of a set of <em>n</em> elements, where <em>i</em> ∈ {1, 2, … , <em>n</em>}, is simply the element in the set with the <em>i</em>th smallest key. In [Chapter 9](clrs-9.md), you saw how to determine any order statistic in <em>O</em>(<em>n</em>) time from an unordered set. This section shows how to modify red-black trees so that you can determine any order statistic for a dynamic set in <em>O</em>(lg <em>n</em>) time and also compute the <strong><em>rank</em></strong> of an element—its position in the linear order of the set—in <em>O</em>(lg <em>n</em>) time.

<a id="b1"></a>

![Figure 17.1 An order-statistic tree, which is an augmented red-black tree. In addition …](../../assets/credC1/fig-17-1.svg)

<a id="b2"></a>

<strong>[Figure 17.1](clrs-17-1.md#b1)</strong> An order-statistic tree, which is an augmented red-black tree. In addition to its usual attributes, each node <em>x</em> has an attribute <em>x</em>.<em>size</em>, which is the number of nodes, other than the sentinel, in the subtree rooted at <em>x</em>.

<a id="b3"></a>

[Figure 17.1](clrs-17-1.md#b1) shows a data structure that can support fast order-statistic operations. An <strong><em>order-statistic tree</em></strong> <em>T</em> is simply a red-black tree with additional information stored in each node. Each node <em>x</em> contains the usual red-black tree attributes <em>x</em>.<em>key</em>, <em>x</em>.<em>color</em>, <em>x</em>.<em>p</em>, <em>x</em>.<em>left</em>, and <em>x</em>.<em>right</em>, along with a new attribute, <em>x</em>.<em>size</em>. This attribute contains the number of internal nodes in the subtree rooted at <em>x</em> (including <em>x</em> itself, but not including any sentinels), that is, the size of the subtree. If we define the sentinel’s size to be 0—that is, we set <em>T</em>.<em>nil</em>.<em>size</em> to be 0—then we have the identity

<a id="b4"></a>

$$
x.\mathrm{size} = x.\mathrm{left}.\mathrm{size} + x.\mathrm{right}.\mathrm{size} + 1.
$$

<a id="b5"></a>

Keys need not be distinct in an order-statistic tree. For example, the tree in [Figure 17.1](clrs-17-1.md#b1) has two keys with value 14 and two keys with value 21.

<a id="b6"></a>

When equal keys are present, the above notion of rank is not well defined. We remove this ambiguity for an order-statistic tree by defining the rank of an element as the position at which it would be printed in an inorder walk of the tree. In [Figure 17.1](clrs-17-1.md#b1), for example, the key 14 stored in a black node has rank 5, and the key 14 stored in a red node has rank 6.

<a id="b7"></a>

### Retrieving the element with a given rank

<a id="b8"></a>

Before we show how to maintain the size information during insertion and deletion, let’s see how to implement two order-statistic queries that use this additional information. We begin with an operation that retrieves the element with a given rank. The procedure [OS-SELECT](clrs-17-1.md#b10)(<em>x</em>, <em>i</em>) returns a pointer to the node containing the <em>i</em>th smallest key in the subtree rooted at <em>x</em>. To find the node with the <em>i</em>th smallest key in an order-statistic tree <em>T</em>, call OS-SELECT(<em>T</em>.<em>root</em>, <em>i</em>).

<a id="b9"></a>

Here is how OS-SELECT works. Line 1 computes <em>r</em>, the rank of node <em>x</em> within the subtree rooted at <em>x</em>. The value of <em>x</em>.<em>left</em>.<em>size</em> is the number of nodes that come before <em>x</em> in an inorder tree walk of the subtree rooted at <em>x</em>. Thus, <em>x</em>.<em>left</em>.<em>size</em> + 1 is the rank of <em>x</em> within the subtree rooted at <em>x</em>. If <em>i</em> = <em>r</em>, then node <em>x</em> is the <em>i</em>th smallest element, and so line 3 returns <em>x</em>. If <em>i &lt; r</em>, then the <em>i</em>th smallest element resides in <em>x</em>’s left subtree, and therefore, line 5 recurses on <em>x</em>.<em>left</em>. If <em>i &gt; r</em>, then the <em>i</em>th smallest element resides in <em>x</em>’s right subtree. Since the subtree rooted at <em>x</em> contains <em>r</em> elements that come before <em>x</em>’s right subtree in an inorder tree walk, the <em>i</em>th smallest element in the subtree rooted at <em>x</em> is the (<em>i</em> − <em>r</em>)th smallest element in the subtree rooted at <em>x</em>.<em>right</em>. Line 6 determines this element recursively.

<a id="b10"></a>

```
OS-SELECT(x, i)
1  r = x.left.size + 1   // rank of x within the subtree rooted at x
2  if i == r
3      return x
4  elseif i < r
5      return OS-SELECT(x.left, i)
6  else return OS-SELECT(x.right, i − r)
```

<a id="b11"></a>

As an example of how OS-SELECT operates, consider a search for the 17th smallest element in the order-statistic tree of [Figure 17.1](clrs-17-1.md#b1). The search starts with <em>x</em> as the root, whose key is 26, and with <em>i</em> = 17. Since the size of 26’s left subtree is 12, its rank is 13. Thus, the node with rank 17 is the 17 − 13 = 4th smallest element in 26’s right subtree. In the recursive call, <em>x</em> is the node with key 41, and <em>i</em> = 4. Since the size of 41’s left subtree is 5, its rank within its subtree is 6. Therefore, the node with rank 4 is the 4th smallest element in 41’s left subtree. In the recursive call, <em>x</em> is the node with key 30, and its rank within its subtree is 2. The procedure recurses once again to find the 4 − 2 = 2nd smallest element in the subtree rooted at the node with key 38. Its left subtree has size 1, which means it is the second smallest element. Thus, the procedure returns a pointer to the node with key 38.

<a id="b12"></a>

Because each recursive call goes down one level in the order-statistic tree, the total time for OS-SELECT is at worst proportional to the height of the tree. Since the tree is a red-black tree, its height is <em>O</em>(lg <em>n</em>), where <em>n</em> is the number of nodes. Thus, the running time of OS-SELECT is <em>O</em>(lg <em>n</em>) for a dynamic set of <em>n</em> elements.

<a id="b13"></a>

### Determining the rank of an element

<a id="b14"></a>

Given a pointer to a node <em>x</em> in an order-statistic tree <em>T</em>, the procedure [OS-RANK](clrs-17-1.md#b15) returns the position of <em>x</em> in the linear order determined by an inorder tree walk of <em>T</em>.

<a id="b15"></a>

```
OS-RANK(T, x)
1  r = x.left.size + 1   // rank of x within the subtree rooted at x
2  y = x   // root of subtree being examined
3  while y ≠ T.root
4      if y == y.p.right   // if root of a right subtree …
5          r = r + y.p.left.size + 1   // … add in parent and its left subtree
6      y = y.p   // move y toward the root
7  return r
```

<a id="b16"></a>

The OS-RANK procedure works as follows. You can think of node <em>x</em>’s rank as the number of nodes preceding <em>x</em> in an inorder tree walk, plus 1 for <em>x</em> itself. OS-RANK maintains the following loop invariant:

<a id="b17"></a>

> At the start of each iteration of the <strong>while</strong> loop of lines 3–6, <em>r</em> is the rank of <em>x</em>.<em>key</em> in the subtree rooted at node <em>y</em>.

<a id="b18"></a>

We use this loop invariant to show that OS-RANK works correctly as follows:

<a id="b19"></a>

<strong>Initialization:</strong> Prior to the first iteration, line 1 sets <em>r</em> to be the rank of <em>x</em>.<em>key</em> within the subtree rooted at <em>x</em>. Setting <em>y</em> = <em>x</em> in line 2 makes the invariant true the first time the test in line 3 executes.

<a id="b20"></a>

<strong>Maintenance:</strong> At the end of each iteration of the <strong>while</strong> loop, line 6 sets <em>y</em> = <em>y</em>.<em>p</em>. Thus, we must show that if <em>r</em> is the rank of <em>x</em>.<em>key</em> in the subtree rooted at <em>y</em> at the start of the loop body, then <em>r</em> is the rank of <em>x</em>.<em>key</em> in the subtree rooted at <em>y</em>.<em>p</em> at the end of the loop body. In each iteration of the <strong>while</strong> loop, consider the subtree rooted at <em>y</em>.<em>p</em>. The value of <em>r</em> already includes the number of nodes in the subtree rooted at node <em>y</em> that precede <em>x</em> in an inorder walk, and so the procedure must add the nodes in the subtree rooted at <em>y</em>’s sibling that precede <em>x</em> in an inorder walk, plus 1 for <em>y</em>.<em>p</em> if it, too, precedes <em>x</em>. If <em>y</em> is a left child, then neither <em>y</em>.<em>p</em> nor any node in <em>y</em>.<em>p</em>’s right subtree precedes <em>x</em>, and so OS-RANK leaves <em>r</em> alone. Otherwise, <em>y</em> is a right child and all the nodes in <em>y</em>.<em>p</em>’s left subtree precede <em>x</em>, as does <em>y</em>.<em>p</em> itself. In this case, line 5 adds <em>y</em>.<em>p</em>.<em>left</em>.<em>size</em> + 1 to the current value of <em>r</em>.

<a id="b21"></a>

<strong>Termination:</strong> Because each iteration of the loop moves <em>y</em> toward the root and the loop terminates when <em>y</em> = <em>T</em>.<em>root</em>, the loop eventually terminates. Moreover, the subtree rooted at <em>y</em> is the entire tree. Thus, the value of <em>r</em> is the rank of <em>x</em>.<em>key</em> in the entire tree.

<a id="b22"></a>

As an example, when OS-RANK runs on the order-statistic tree of [Figure 17.1](clrs-17-1.md#b1) to find the rank of the node with key 38, the following sequence of values of <em>y</em>.<em>key</em> and <em>r</em> occurs at the top of the <strong>while</strong> loop:

<a id="b23"></a>

| iteration | <em>y</em>.<em>key</em> | <em>r</em> |
| --- | --- | --- |
| 1 | 38 | 2 |
| 2 | 30 | 4 |
| 3 | 41 | 4 |
| 4 | 26 | 17 |

<a id="b24"></a>

The procedure returns the rank 17.

<a id="b25"></a>

Since each iteration of the <strong>while</strong> loop takes <em>O</em>(1) time, and <em>y</em> goes up one level in the tree with each iteration, the running time of OS-RANK is at worst proportional to the height of the tree: <em>O</em>(lg <em>n</em>) on an <em>n</em>-node order-statistic tree.

<a id="b26"></a>

### Maintaining subtree sizes

<a id="b27"></a>

Given the <em>size</em> attribute in each node, OS-SELECT and OS-RANK can quickly compute order-statistic information. But if the basic modifying operations on red-black trees cannot efficiently maintain the <em>size</em> attribute, our work will have been for naught. Let’s see how to maintain subtree sizes for both insertion and deletion without affecting the asymptotic running time of either operation.

<a id="b28"></a>

Recall from [Section 13.3](clrs-13-3.md) that insertion into a red-black tree consists of two phases. The first phase goes down the tree from the root, inserting the new node as a child of an existing node. The second phase goes up the tree, changing colors and performing rotations to maintain the red-black properties.

<a id="b29"></a>

To maintain the subtree sizes in the first phase, simply increment <em>x</em>.<em>size</em> for each node <em>x</em> on the simple path traversed from the root down toward the leaves. The new node added gets a <em>size</em> of 1. Since there are <em>O</em>(lg <em>n</em>) nodes on the traversed path, the additional cost of maintaining the <em>size</em> attributes is <em>O</em>(lg <em>n</em>).

<a id="b30"></a>

In the second phase, the only structural changes to the underlying red-black tree are caused by rotations, of which there are at most two. Moreover, a rotation is a local operation: only two nodes have their <em>size</em> attributes invalidated. The link around which the rotation is performed is incident on these two nodes. Referring to the code for [LEFT-ROTATE](clrs-13-2.md#b5)(<em>T</em>, <em>x</em>), add the following lines:

<a id="b31"></a>

```
13  y.size = x.size
14  x.size = x.left.size + x.right.size + 1
```

<a id="b32"></a>

[Figure 17.2](clrs-17-1.md#b34) illustrates how the attributes are updated. The change to RIGHT-ROTATE is symmetric.

<a id="b33"></a>

Since inserting into a red-black tree requires at most two rotations, updating the <em>size</em> attributes in the second phase costs only <em>O</em>(1) additional time. Thus, the total time for insertion into an <em>n</em>-node order-statistic tree is <em>O</em>(lg <em>n</em>), which is asymptotically the same as for an ordinary red-black tree.

<a id="b34"></a>

![Figure 17.2 · Updating subtree sizes during rotation](../../assets/art4/i9905-en.svg)

<a id="b35"></a>

<strong>[Figure 17.2](clrs-17-1.md#b34)</strong> Updating subtree sizes during rotations. The updates are local, requiring only the <em>size</em> information stored in <em>x</em>, <em>y</em>, and the roots of the subtrees shown as triangles.

<a id="b36"></a>

Deletion from a red-black tree also consists of two phases: the first operates on the underlying search tree, and the second causes at most three rotations and otherwise performs no structural changes. (See [Section 13.4](clrs-13-4.md).) The first phase removes one node <em>z</em> from the tree and could move at most two other nodes within the tree (nodes <em>y</em> and <em>x</em> in [Figure 12.4](clrs-12-3.md#b14) on page 323). To update the subtree sizes, simply traverse a simple path from the lowest node that moves (starting from its original position within the tree) up to the root, decrementing the <em>size</em> attribute of each node on the path. Since this path has length <em>O</em>(lg <em>n</em>) in an <em>n</em>-node red-black tree, the additional time spent maintaining <em>size</em> attributes in the first phase is <em>O</em>(lg <em>n</em>). For the <em>O</em>(1) rotations in the second phase of deletion, handle them in the same manner as for insertion. Thus, both insertion and deletion, including maintaining the <em>size</em> attributes, take <em>O</em>(lg <em>n</em>) time for an <em>n</em>-node order-statistic tree.

<a id="b37"></a>

### Exercises

<a id="b38"></a>

<strong>17.1-1</strong> Show how OS-SELECT(<em>T</em>.<em>root</em>, 10) operates on the red-black tree <em>T</em> shown in [Figure 17.1](clrs-17-1.md#b1).

[Solution](clrs-sup-3-s-17-1-1.md#b0) · [Manual](clrs-sup-2-s-17-1-1.md#b0)

<a id="b39"></a>

<strong>17.1-2</strong> Show how OS-RANK(<em>T</em>, <em>x</em>) operates on the red-black tree <em>T</em> shown in [Figure 17.1](clrs-17-1.md#b1) and the node <em>x</em> with <em>x</em>.<em>key</em> = 35.

[Solution](clrs-sup-3-s-17-1-2.md#b0) · [Manual](clrs-sup-2-s-17-1-2.md#b0)

<a id="b40"></a>

<strong>17.1-3</strong> Write a nonrecursive version of OS-SELECT.

[Solution](clrs-sup-3-s-17-1-3.md#b0) · [Manual](clrs-sup-2-s-17-1-3.md#b0)

<a id="b41"></a>

<strong>17.1-4</strong> Write a procedure OS-KEY-RANK(<em>T</em>, <em>k</em>) that takes an order-statistic tree <em>T</em> and a key <em>k</em> and returns the rank of <em>k</em> in the dynamic set represented by <em>T</em>. Assume that the keys of <em>T</em> are distinct.

[Solution](clrs-sup-3-s-17-1-4.md#b0) · [Manual](clrs-sup-2-s-17-1-4.md#b0)

<a id="b42"></a>

<strong>17.1-5</strong> Given an element <em>x</em> in an <em>n</em>-node order-statistic tree and a natural number <em>i</em>, show how to determine the <em>i</em>th successor of <em>x</em> in the linear order of the tree in <em>O</em>(lg <em>n</em>) time.

[Solution](clrs-sup-3-s-17-1-5.md#b0) · [Manual](clrs-sup-2-s-17-1-5.md#b0)

<a id="b43"></a>

<strong>17.1-6</strong> The procedures OS-SELECT and OS-RANK use the <em>size</em> attribute of a node only to compute a rank. Suppose that you store in each node its rank in the subtree of which it is the root instead of the <em>size</em> attribute. Show how to maintain this information during insertion and deletion. (Remember that these two operations can cause rotations.)

[Solution](clrs-sup-3-s-17-1-6.md#b0) · [Manual](clrs-sup-2-s-17-1-6.md#b0)

<a id="b44"></a>

<strong>17.1-7</strong> Show how to use an order-statistic tree to count the number of inversions (see [Problem 2-4](clrs-2-problems.md#b28) on page 47) in an array of <em>n</em> distinct elements in <em>O</em>(<em>n</em> lg <em>n</em>) time.

[Solution](clrs-sup-3-s-17-1-7.md#b0) · [Manual](clrs-sup-2-s-17-1-7.md#b0)

<a id="b45"></a>

<strong>★ 17.1-8</strong> Consider <em>n</em> chords on a circle, each defined by its endpoints. Describe an <em>O</em>(<em>n</em> lg <em>n</em>)-time algorithm to determine the number of pairs of chords that intersect inside the circle. (For example, if the <em>n</em> chords are all diameters that meet at the center, then the answer is $\binom n2$.) Assume that no two chords share an endpoint.

[Solution](clrs-sup-3-s-17-1-8.md#b0) · [Manual](clrs-sup-2-s-17-1-8.md#b0)
