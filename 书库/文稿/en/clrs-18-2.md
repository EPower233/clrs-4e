# 18.2 Basic operations on B-trees

Source pages 664–675 · [中文](../zh/clrs-18-2.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 18.2 B树上的基本操作 · 第 295 页

<a id="b0"></a>

This section presents the details of the operations B-TREE-SEARCH, B-TREE-CREATE, and B-TREE-INSERT. These procedures observe two conventions:

<a id="b1"></a>

- The root of the B-tree is always in main memory, so that no procedure ever needs to perform a DISK-READ on the root. If any changes to the root node occur, however, then DISK-WRITE must be called on the root.

<a id="b2"></a>

- Any nodes that are passed as parameters must already have had a DISK-READ operation performed on them.

<a id="b3"></a>

The procedures are all “one-pass” algorithms that proceed downward from the root of the tree, without having to back up.

<a id="b4"></a>

### Searching a B-tree

<a id="b5"></a>

Searching a B-tree is much like searching a binary search tree, except that instead of making a binary, or “two-way,” branching decision at each node, the search makes a multiway branching decision according to the number of the node’s children. More precisely, at each internal node <em>x</em>, the search makes an (<em>x</em>.<em>n</em> + 1)-way branching decision.

<a id="b6"></a>

The procedure B-TREE-SEARCH generalizes the [TREE-SEARCH](clrs-12-2.md#b3) procedure defined for binary search trees. It takes as input a pointer to the root node <em>x</em> of a subtree and a key <em>k</em> to be searched for in that subtree. The top-level call is thus of the form B-TREE-SEARCH(<em>T</em>.<em>root</em>, <em>k</em>). If <em>k</em> is in the B-tree, then B-TREE-SEARCH returns the ordered pair (<em>y</em>, <em>i</em>) consisting of a node <em>y</em> and an index <em>i</em> such that <em>y</em>.<em>key</em><sub><em>i</em></sub> = <em>k</em>. Otherwise, the procedure returns NIL.

<a id="b7"></a>

```
B-TREE-SEARCH(x, k)
1  i = 1
2  while i ≤ x.n and k > x.key_{i}
3      i = i + 1
4  if i ≤ x.n and k == x.key_{i}
5      return (x, i)
6  elseif x.leaf
7      return NIL
8  else DISK-READ(x.c_{i})
9      return B-TREE-SEARCH(x.c_{i}, k)
```

<a id="b8"></a>

Using a linear-search procedure, lines 1–3 of B-TREE-SEARCH find the smallest index <em>i</em> such that <em>k</em> ≤ <em>x</em>.<em>key</em><sub><em>i</em></sub>, or else they set <em>i</em> to <em>x</em>.<em>n</em> + 1. Lines 4–5 check to see whether the search has discovered the key, returning if it has. Otherwise, if <em>x</em> is a leaf, then line 7 terminates the search unsuccessfully, and if <em>x</em> is an internal node, lines 8–9 recurse to search the appropriate subtree of <em>x</em>, after performing the necessary DISK-READ on that child. [Figure 18.1](clrs-18.md#b4) illustrates the operation of B-TREE-SEARCH. The blue nodes are those examined during a search for the key <em>R</em>.

<a id="b9"></a>

As in the TREE-SEARCH procedure for binary search trees, the nodes encountered during the recursion form a simple path downward from the root of the tree. The B-TREE-SEARCH procedure therefore accesses <em>O</em>(<em>h</em>) = <em>O</em>(log<sub><em>t</em></sub> <em>n</em>) disk blocks, where <em>h</em> is the height of the B-tree and <em>n</em> is the number of keys in the B-tree. Since <em>x</em>.<em>n</em> &lt; 2<em>t</em>, the <strong>while</strong> loop of lines 2–3 takes <em>O</em>(<em>t</em>) time within each node, and the total CPU time is <em>O</em>(<em>th</em>) = <em>O</em>(<em>t</em> log<sub><em>t</em></sub><em>n</em>).

<a id="b10"></a>

### Creating an empty B-tree

<a id="b11"></a>

To build a B-tree <em>T</em>, first use the [B-TREE-CREATE](clrs-18-2.md#b12) procedure to create an empty root node and then call the [B-TREE-INSERT](clrs-18-2.md#b26) procedure to add new keys. Both of these procedures use an auxiliary procedure ALLOCATE-NODE, whose pseudocode we omit and which allocates one disk block to be used as a new node in <em>O</em>(1) time. A node created by ALLOCATE-NODE requires no DISK-READ, since there is as yet no useful information stored on the disk for that node. B-TREE-CREATE requires <em>O</em>(1) disk operations and <em>O</em>(1) CPU time.

<a id="b12"></a>

```
B-TREE-CREATE(T)
1  x = ALLOCATE-NODE()
2  x.leaf = TRUE
3  x.n = 0
4  DISK-WRITE(x)
5  T.root = x
```

<a id="b13"></a>

### Inserting a key into a B-tree

<a id="b14"></a>

Inserting a key into a B-tree is significantly more complicated than inserting a key into a binary search tree. As with binary search trees, you search for the leaf position at which to insert the new key. With a B-tree, however, you cannot simply create a new leaf node and insert it, as the resulting tree would fail to be a valid B-tree. Instead, you insert the new key into an existing leaf node. Since you cannot insert a key into a leaf node that is full, you need an operation that <strong><em>splits</em></strong> a full node <em>y</em> (having 2<em>t</em> − 1 keys) around its <strong><em>median key</em></strong> <em>y</em>.<em>key</em><sub><em>t</em></sub> into two nodes having only <em>t</em> − 1 keys each. The median key moves up into <em>y</em>’s parent to identify the dividing point between the two new trees. But if <em>y</em>’s parent is also full, you must split it before you can insert the new key, and thus you could end up splitting full nodes all the way up the tree.

<a id="b15"></a>

To avoid having to go back up the tree, just split every full node you encounter as you go down the tree. In this way, whenever you need to split a full node, you are assured that its parent is not full. Inserting a key into a B-tree then requires only a single pass down the tree from the root to a leaf.

<a id="b16"></a>

### <em>Splitting a node in a B-tree</em>

<a id="b17"></a>

The procedure [B-TREE-SPLIT-CHILD](clrs-18-2.md#b18) takes as input a <em>nonfull</em> internal node <em>x</em> (assumed to reside in main memory) and an index <em>i</em> such that <em>x</em>.<em>c</em><sub><em>i</em></sub> (also assumed to reside in main memory) is a <em>full</em> child of <em>x</em>. The procedure splits this child in two and adjusts <em>x</em> so that it has an additional child. To split a full root, you first need to make the root a child of a new empty root node, so that you can use B-TREE-SPLIT-CHILD. The tree thus grows in height by 1: splitting is the only means by which the tree grows taller.

<a id="b18"></a>

```
B-TREE-SPLIT-CHILD(x, i)
 1  y = x.c_{i}   // full node to split
 2  z = ALLOCATE-NODE()   // z will take half of y
 3  z.leaf = y.leaf
 4  z.n = t − 1
 5  for j = 1 to t − 1   // z gets y’s greatest keys …
 6      z.key_{j} = y.key_{j+t}
 7  if not y.leaf
 8      for j = 1 to t   // … and its corresponding children
 9          z.c_{j} = y.c_{j+t}
10  y.n = t − 1   // y keeps t − 1 keys
11  for j = x.n + 1 downto i + 1   // shift x’s children to the right …
12      x.c_{j+1} = x.c_{j}
13  x.c_{i+1} = z   // … to make room for z as a child
14  for j = x.ndownto i   // shift the corresponding keys in x
15      x.key_{j+1} = x.key_{j}
16  x.key_{i} = y.key_{t}   // insert y’s median key
17  x.n = x.n + 1   // x has gained a child
18  DISK-WRITE(y)
19  DISK-WRITE(z)
20  DISK-WRITE(x)
```

<a id="b19"></a>

[Figure 18.5](clrs-18-2.md#b22) illustrates how a node splits. B-TREE-SPLIT-CHILD splits the full node <em>y</em> = <em>x</em>.<em>c</em><sub><em>i</em></sub> about its median key (<em>S</em> in the figure), which moves up into <em>y</em>’s parent node <em>x</em>. Those keys in <em>y</em> that are greater than the median key move into a new node <em>z</em>, which becomes a new child of <em>x</em>.

<a id="b20"></a>

B-TREE-SPLIT-CHILD works by straightforward cutting and pasting. Node <em>x</em> is the parent of the node <em>y</em> being split, which is <em>x</em>’s <em>i</em>th child (set in line 1). Node <em>y</em> originally has 2<em>t</em> children and 2<em>t</em> − 1 keys, but splitting reduces <em>y</em> to <em>t</em> children and <em>t</em> − 1 keys. The <em>t</em> largest children and <em>t</em> − 1 keys of node <em>y</em> move over to node <em>z</em>, which becomes a new child of <em>x</em>, positioned just after <em>y</em> in <em>x</em>’s table of children. The median key of <em>y</em> moves up to become the key in node <em>x</em> that separates the pointers to nodes <em>y</em> and <em>z</em>.

<a id="b21"></a>

Lines 2–9 create node <em>z</em> and give it the largest <em>t</em> − 1 keys and, if <em>y</em> and <em>z</em> are internal nodes, the corresponding <em>t</em> children of <em>y</em>. Line 10 adjusts the key count for <em>y</em>. Then, lines 11–17 shift keys and child pointers in <em>x</em> to the right in order to make room for <em>x</em>’s new child, insert <em>z</em> as a new child of <em>x</em>, move the median key from <em>y</em> up to <em>x</em> in order to separate <em>y</em> from <em>z</em>, and adjust <em>x</em>’s key count. Lines 18–20 write out all modified disk blocks. The CPU time used by B-TREE-SPLIT-CHILD is Θ(<em>t</em>), due to the <strong>for</strong> loops in lines 5–6 and 8–9. (The <strong>for</strong> loops in lines 11–12 and 14– 15 also run for <em>O</em>(<em>t</em>) iterations.) The procedure performs <em>O</em>(1) disk operations.

<a id="b22"></a>

![Figure 18.5 Splitting a node with t = 4. Node y = x.ci splits into two nodes, y and z, …](../../assets/credC2/fig-18-5.svg)

<a id="b23"></a>

<strong>[Figure 18.5](clrs-18-2.md#b22)</strong> Splitting a node with <em>t</em> = 4. Node <em>y</em> = <em>x</em>.<em>c</em><sub><em>i</em></sub> splits into two nodes, <em>y</em> and <em>z</em>, and the median key <em>S</em> of <em>y</em> moves up into <em>y</em>’s parent.

<a id="b24"></a>

### <em>Inserting a key into a B-tree in a single pass down the tree</em>

<a id="b25"></a>

Inserting a key <em>k</em> into a B-tree <em>T</em> of height <em>h</em> requires just a single pass down the tree and <em>O</em>(<em>h</em>) disk accesses. The CPU time required is <em>O</em>(<em>th</em>) = <em>O</em>(<em>t</em> log<sub><em>t</em></sub> <em>n</em>). The B-TREE-INSERT procedure uses B-TREE-SPLIT-CHILD to guarantee that the recursion never descends to a full node. If the root is full, B-TREE-INSERT splits it by calling the procedure [B-TREE-SPLIT-ROOT](clrs-18-2.md#b30).

<a id="b26"></a>

```
B-TREE-INSERT(T, k)
1  r = T.root
2  if r.n == 2t − 1
3      s = B-TREE-SPLIT-ROOT(T)
4      B-TREE-INSERT-NONFULL(s, k)
5  else B-TREE-INSERT-NONFULL(r, k)
```

<a id="b27"></a>

B-TREE-INSERT works as follows. If the root is full, then line 3 calls B-TREE-SPLIT-ROOT in line 3 to split it. A new node <em>s</em> (with two children) becomes the root and is returned by B-TREE-SPLIT-ROOT. Splitting the root, illustrated in [Figure 18.6](clrs-18-2.md#b28), is the only way to increase the height of a B-tree. Unlike a binary search tree, a B-tree increases in height at the top instead of at the bottom. Regardless of whether the root split, B-TREE-INSERT finishes by calling B-TREE-INSERT-NONFULL to insert key <em>k</em> into the tree rooted at the nonfull root node, which is either the new root (the call in line 4) or the original root (the call in line 5).

<a id="b28"></a>

![Figure 18.6 Splitting the root with t = 4. Root node r splits in two, and a new root no…](../../assets/clrs/i10305.jpg)

<a id="b29"></a>

<strong>[Figure 18.6](clrs-18-2.md#b28)</strong> Splitting the root with <em>t</em> = 4. Root node <em>r</em> splits in two, and a new root node <em>s</em> is created. The new root contains the median key of <em>r</em> and has the two halves of <em>r</em> as children. The B-tree grows in height by one when the root is split. A B-tree’s height increases only when the root splits.

<a id="b30"></a>

```
B-TREE-SPLIT-ROOT(T)
1  s = ALLOCATE-NODE()
2  s.leaf = FALSE
3  s.n = 0
4  s.c₁ = T.root
5  T.root = s
6  B-TREE-SPLIT-CHILD(s, 1)
7  return s
```

<a id="b31"></a>

The auxiliary procedure [B-TREE-INSERT-NONFULL](clrs-18-2.md#b35) inserts key <em>k</em> into node <em>x</em>, which is assumed to be nonfull when the procedure is called. B-TREEINSERT-NONFULL recurses as necessary down the tree, at all times guaranteeing that the node to which it recurses is not full by calling B-TREE-SPLIT-CHILD as necessary. The operation of B-TREE-INSERT and the recursive operation of B-TREE-INSERT-NONFULL guarantee that this assumption is true.

<a id="b32"></a>

[Figure 18.7](clrs-18-2.md#b33) illustrates the various cases of how B-TREE-INSERT-NONFULL inserts a key into a B-tree. Lines 3–8 handle the case in which <em>x</em> is a leaf node by inserting key <em>k</em> into <em>x</em>, shifting to the right all keys in <em>x</em> that are greater than <em>k</em>. If <em>x</em> is not a leaf node, then <em>k</em> should go into the appropriate leaf node in the subtree rooted at internal node <em>x</em>. Lines 9–11 determine the child <em>x</em>.<em>c</em><sub><em>i</em></sub> to which the recursion descends. Line 13 detects whether the recursion would descend to a full child, in which case line 14 calls B-TREE-SPLIT-CHILD to split that child into two nonfull children, and lines 15–16 determine which of the two children is the correct one to descend to. (Note that DISK-READ(<em>x</em>.<em>c</em><sub><em>i</em></sub>) is not needed after line 16 increments <em>i</em>, since the recursion descends in this case to a child that was just created by B-TREE-SPLIT-CHILD.) The net effect of lines 13–16 is thus to guarantee that the procedure never recurses to a full node. Line 17 then recurses to insert <em>k</em> into the appropriate subtree.

<a id="b33"></a>

![Figure 18.7 Inserting keys into a B-tree. The minimum degree t for this B-tree is 3, so…](../../assets/credC2/fig-18-7-en.svg)

<a id="b34"></a>

<strong>[Figure 18.7](clrs-18-2.md#b33)</strong> Inserting keys into a B-tree. The minimum degree <em>t</em> for this B-tree is 3, so that a node can hold at most 5 keys. Blue nodes are modified by the insertion process. <strong>(a)</strong> The initial tree for this example. <strong>(b)</strong> The result of inserting <em>B</em> into the initial tree. This case is a simple insertion into a leaf node. <strong>(c)</strong> The result of inserting <em>Q</em> into the previous tree. The node <em>RST U V</em> splits into two nodes containing <em>RS</em> and <em>U V</em>, the key <em>T</em> moves up to the root, and <em>Q</em> is inserted in the leftmost of the two halves (the <em>RS</em> node). <strong>(d)</strong> The result of inserting <em>L</em> into the previous tree. The root splits right away, since it is full, and the B-tree grows in height by one. Then <em>L</em> is inserted into the leaf containing <em>JK</em>. <strong>(e)</strong> The result of inserting <em>F</em> into the previous tree. The node <em>ABCDE</em> splits before <em>F</em> is inserted into the rightmost of the two halves (the <em>DE</em> node).

<a id="b35"></a>

```
B-TREE-INSERT-NONFULL(x, k)
 1  i = x.n
 2  if x.leaf   // inserting into a leaf?
 3      while i ≥ 1 and k < x.key_{i}   // shift keys in x to make room for k
 4          x.key_{i+1} = x.key_{i}
 5          i = i − 1
 6      x.key_{i+1} = k   // insert key k in x
 7      x.n = x.n + 1   // now x has 1 more key
 8      DISK-WRITE(x)
 9  else while i ≥ 1 and k < x.key_{i}   // find the child where k belongs
10          i = i − 1
11      i = i + 1
12      DISK-READ(x.c_{i})
13      if x.c_{i}.n == 2t − 1   // split the child if it’s full
14          B-TREE-SPLIT-CHILD(x, i)
15          if k > x.key_{i}   // does k go into x.c_{i} or x.c_{i+1}?
16              i = i + 1
17      B-TREE-INSERT-NONFULL(x.c_{i}, k)
```

<a id="b36"></a>

For a B-tree of height <em>h</em>, B-TREE-INSERT performs <em>O</em>(<em>h</em>) disk accesses, since only <em>O</em>(1) DISK-READ and DISK-WRITE operations occur at each level of the tree. The total CPU time used is <em>O</em>(<em>t</em>) in each level of the tree, or <em>O</em>(<em>th</em>) = <em>O</em>(<em>t</em> log<sub><em>t</em></sub> <em>n</em>) overall. Since B-TREE-INSERT-NONFULL is tail-recursive, you can instead implement it with a <strong>while</strong> loop, thereby demonstrating that the number of blocks that need to be in main memory at any time is <em>O</em>(1).

<a id="b37"></a>

### Exercises

<a id="b38"></a>

<strong>18.2-1</strong> Show the results of inserting the keys

<a id="b39"></a>

<em>F</em>, <em>S</em>, <em>Q</em>, <em>K</em>, <em>C</em>, <em>L</em>, <em>H</em>, <em>T</em>, <em>V</em>, <em>W</em>, <em>M</em>, <em>R</em>, <em>N</em>, <em>P</em>, <em>A</em>, <em>B</em>, <em>X</em>, <em>Y</em>, <em>D</em>, <em>Z</em>, <em>E</em> in order into an empty B-tree with minimum degree 2. Draw only the configurations of the tree just before some node must split, and also draw the final configuration.

<a id="b40"></a>

<strong>18.2-2</strong> Explain under what circumstances, if any, redundant DISK-READ or DISK-WRITE operations occur during the course of executing a call to B-TREE-INSERT. (A redundant DISK-READ is a DISK-READ for a block that is already in memory. A redundant DISK-WRITE writes to disk a block of information that is identical to what is already stored there.)

<a id="b41"></a>

<strong>18.2-3</strong> Professor Bunyan asserts that the B-TREE-INSERT procedure always results in a B-tree with the minimum possible height. Show that the professor is mistaken by proving that with <em>t</em> = 2 and the set of keys {1, 2, … , 15}, there is no insertion sequence that results in a B-tree with the minimum possible height.

<a id="b42"></a>

<strong>★ 18.2-4</strong> If you insert the keys {1, 2, … , <em>n</em>} into an empty B-tree with minimum degree 2, how many nodes does the final B-tree have?

<a id="b43"></a>

<strong>18.2-5</strong> Since leaf nodes require no pointers to children, they could conceivably use a different (larger) <em>t</em> value than internal nodes for the same disk block size. Show how to modify the procedures for creating and inserting into a B-tree to handle this variation.

<a id="b44"></a>

<strong>18.2-6</strong> Suppose that you implement B-TREE-SEARCH to use binary search rather than linear search within each node. Show that this change makes the required CPU time <em>O</em>(lg <em>n</em>), independent of how <em>t</em> might be chosen as a function of <em>n</em>.

<a id="b45"></a>

<strong>18.2-7</strong> Suppose that disk hardware allows you to choose the size of a disk block arbitrarily, but that the time it takes to read the disk block is <em>a</em>+<em>bt</em>, where <em>a</em> and <em>b</em> are specified constants and <em>t</em> is the minimum degree for a B-tree using blocks of the selected size. Describe how to choose <em>t</em> so as to minimize (approximately) the B-tree search time. Suggest an optimal value of <em>t</em> for the case in which <em>a</em> = 5 milliseconds and <em>b</em> = 10 microseconds.
