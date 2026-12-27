# 12.1 What is a binary search tree?

原版第 418–423 页 · [中文](../zh/clrs-12-1.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 12.1 什么是二叉搜索树](../../references/clrs.pdf#page=175)

<a id="b0"></a>

A binary search tree is organized, as the name suggests, in a binary tree, as shown in [Figure 12.1](clrs-12-1.md#b1). You can represent such a tree with a linked data structure, as in [Section 10.3](clrs-10-3.md). In addition to a <em>key</em> and satellite data, each node object contains attributes <em>left</em>, <em>right</em>, and <em>p</em> that point to the nodes corresponding to its left child, its right child, and its parent, respectively. If a child or the parent is missing, the appropriate attribute contains the value NIL. The tree itself has an attribute <em>root</em> that points to the root node, or NIL if the tree is empty. The root node <em>T</em><em>.</em><em>root</em> is the only node in a tree <em>T</em> whose parent is NIL.

<a id="b1"></a>

![Figure 12.1 Binary search trees. For any node x, the keys in the left subtree of x are …](../../assets/clrs/i7000.jpg)

<a id="b2"></a>

<strong>[Figure 12.1](clrs-12-1.md#b1)</strong> Binary search trees. For any node <em>x</em>, the keys in the left subtree of <em>x</em> are at most <em>x</em><em>.</em><em>key</em>, and the keys in the right subtree of <em>x</em> are at least <em>x</em><em>.</em><em>key</em>. Different binary search trees can represent the same set of values. The worst-case running time for most search-tree operations is proportional to the height of the tree. <strong>(a)</strong> A binary search tree on 6 nodes with height 2. The top figure shows how to view the tree conceptually, and the bottom figure shows the <em>left</em>, <em>right</em>, and <em>p</em> attributes in each node, in the style of [Figure 10.6](clrs-10-3.md#b10) on page 266. <strong>(b)</strong> A less efficient binary search tree, with height 4, that contains the same keys.

<a id="b3"></a>

The keys in a binary search tree are always stored in such a way as to satisfy the <strong><em>binary-search-tree property</em></strong>:

<a id="b4"></a>

> Let <em>x</em> be a node in a binary search tree. If <em>y</em> is a node in the left subtree of <em>x</em>, then <em>y</em><em>.</em><em>key</em> ≤ <em>x</em><em>.</em><em>key</em>. If <em>y</em> is a node in the right subtree of <em>x</em>, then <em>y</em><em>.</em><em>key</em> ≥ <em>x</em><em>.</em><em>key</em>.

<a id="b5"></a>

Thus, in [Figure 12.1](clrs-12-1.md#b1)(a), the key of the root is 6, the keys 2, 5, and 5 in its left subtree are no larger than 6, and the keys 7 and 8 in its right subtree are no smaller than 6. The same property holds for every node in the tree. For example, looking at the root’s left child as the root of a subtree, this subtree root has the key 5, the key 2 in its left subtree is no larger than 5, and the key 5 in its right subtree is no smaller than 5.

<a id="b6"></a>

Because of the binary-search-tree property, you can print out all the keys in a binary search tree in sorted order by a simple recursive algorithm, called an <strong><em>inorder tree walk</em></strong>, given by the procedure INORDER-TREE-WALK. This algorithm is so named because it prints the key of the root of a subtree between printing the values in its left subtree and printing those in its right subtree. (Similarly, a <strong><em>preorder tree walk</em></strong> prints the root before the values in either subtree, and a <strong><em>postorder tree walk</em></strong> prints the root after the values in its subtrees.) To print all the elements in a binary search tree <em>T</em>, call INORDER-TREE-WALK(<em>T.root</em>). For example, the inorder tree walk prints the keys in each of the two binary search trees from [Figure 12.1](clrs-12-1.md#b1) in the order 2, 5, 5, 6, 7, 8. The correctness of the algorithm follows by induction directly from the binary-search-tree property.

<a id="b7"></a>

```
INORDER-TREE-WALK(x)
1  if x ≠ NIL
2      INORDER-TREE-WALK(x.left)
3      print x.key
4      INORDER-TREE-WALK(x.right)
```

<a id="b8"></a>

It takes Θ(<em>n</em>) time to walk an <em>n</em>-node binary search tree, since after the initial call, the procedure calls itself recursively exactly twice for each node in the tree—once for its left child and once for its right child. The following theorem gives a formal proof that it takes linear time to perform an inorder tree walk.

<a id="b9"></a>

> <strong><em>Theorem 12.1</em></strong>

<a id="b10"></a>

If <em>x</em> is the root of an <em>n</em>-node subtree, then the call INORDER-TREE-WALK(<em>x</em>) takes Θ(<em>n</em>) time.

<a id="b11"></a>

<strong><em>Proof</em></strong> Let <em>T</em>(<em>n</em>) denote the time taken by INORDER-TREE-WALK when it is called on the root of an <em>n</em>-node subtree. Since INORDER-TREE-WALK visits all <em>n</em> nodes of the subtree, we have <em>T</em>(<em>n</em>) = Ω(<em>n</em>). It remains to show that <em>T</em>(<em>n</em>) = <em>O</em>(<em>n</em>).

<a id="b12"></a>

Since INORDER-TREE-WALK takes a small, constant amount of time on an empty subtree (for the test <em>x</em> ≠ NIL), we have <em>T</em>(0) = <em>c</em> for some constant <em>c</em> &gt; 0.

<a id="b13"></a>

For <em>n</em> &gt; 0, suppose that INORDER-TREE-WALK is called on a node <em>x</em> whose left subtree has <em>k</em> nodes and whose right subtree has <em>n</em> − <em>k</em> − 1 nodes. The time to perform INORDER-TREE-WALK(<em>x</em>) is bounded by <em>T</em>(<em>n</em>) ≤ <em>T</em>(<em>k</em>) + <em>T</em>(<em>n</em> − <em>k</em> − 1) + <em>d</em> for some constant <em>d</em> &gt; 0 that reflects an upper bound on the time to execute the body of INORDER-TREE-WALK(<em>x</em>), exclusive of the time spent in recursive calls.

<a id="b14"></a>

We use the substitution method to show that <em>T</em>(<em>n</em>) = <em>O</em>(<em>n</em>) by proving that <em>T</em>(<em>n</em>) ≤ (<em>c</em> + <em>d</em>)<em>n</em> + <em>c</em>. For <em>n</em> = 0, we have (<em>c</em> + <em>d</em>) · 0 + <em>c</em> = <em>c</em> = <em>T</em>(0). For <em>n</em> &gt; 0, we have

<a id="b15"></a>

<em>T</em>(<em>n</em>) ≤ <em>T</em>(<em>k</em>) + <em>T</em>(<em>n</em> − <em>k</em> − 1) + <em>d</em><br>≤ ((<em>c</em> + <em>d</em>)<em>k</em> + <em>c</em>) + ((<em>c</em> + <em>d</em>)(<em>n</em> − <em>k</em> − 1) + <em>c</em>) + <em>d</em><br>= (<em>c</em> + <em>d</em>)<em>n</em> + <em>c</em> − (<em>c</em> + <em>d</em>) + <em>c</em> + <em>d</em><br>= (<em>c</em> + <em>d</em>)<em>n</em> + <em>c</em>,

<a id="b16"></a>

which completes the proof. ▪

<a id="b17"></a>

### Exercises

<a id="b18"></a>

<strong>12.1-1</strong> For the set {1, 4, 5, 10, 16, 17, 21} of keys, draw binary search trees of heights 2, 3, 4, 5, and 6.

<a id="b19"></a>

<strong>12.1-2</strong> What is the difference between the binary-search-tree property and the min-heap property on page 163? Can the min-heap property be used to print out the keys of an <em>n</em>-node tree in sorted order in <em>O</em>(<em>n</em>) time? Show how, or explain why not.

[答案](clrs-sup-3-s-12-1-2.md#b0) · [手册](clrs-sup-2-s-12-1-2.md#b0)

<a id="b20"></a>

<strong>12.1-3</strong> Give a nonrecursive algorithm that performs an inorder tree walk. (<em>Hint:</em> An easy solution uses a stack as an auxiliary data structure. A more complicated, but elegant, solution uses no stack but assumes that you can test two pointers for equality.)

[答案](clrs-sup-3-s-12-1-3.md#b0) · [手册](clrs-sup-2-s-12-1-3.md#b0)

<a id="b21"></a>

<strong>12.1-4</strong> Give recursive algorithms that perform preorder and postorder tree walks in Θ(<em>n</em>) time on a tree of <em>n</em> nodes.

[答案](clrs-sup-3-s-12-1-4.md#b0) · [手册](clrs-sup-2-s-12-1-4.md#b0)

<a id="b22"></a>

<strong>12.1-5</strong> Argue that since sorting <em>n</em> elements takes Ω(<em>n</em> lg <em>n</em>) time in the worst case in the comparison model, any comparison-based algorithm for constructing a binary search tree from an arbitrary list of <em>n</em> elements takes Ω(<em>n</em> lg <em>n</em>) time in the worst case.

[答案](clrs-sup-3-s-12-1-5.md#b0) · [手册](clrs-sup-2-s-12-1-5.md#b0)
