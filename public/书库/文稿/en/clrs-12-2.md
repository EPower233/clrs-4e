# 12.2 Querying a binary search tree

Source pages 423–429 · [中文](../zh/clrs-12-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-12-3.md#b0) · [Manual](clrs-sup-2-l-12-3.md#b0)

参校 · 中文第 3 版 · 12.2 查询二叉搜索树 · 第 177 页

<a id="b0"></a>

Binary search trees can support the queries MINIMUM, MAXIMUM, SUCCESSOR, and PREDECESSOR, as well as SEARCH. This section examines these operations and shows how to support each one in <em>O</em>(<em>h</em>) time on any binary search tree of height <em>h</em>.

<a id="b1"></a>

### Searching

<a id="b2"></a>

To search for a node with a given key in a binary search tree, call the TREE-SEARCH procedure. Given a pointer <em>x</em> to the root of a subtree and a key <em>k</em>, TREE-SEARCH(<em>x</em>, <em>k</em>) returns a pointer to a node with key <em>k</em> if one exists in the subtree; otherwise, it returns NIL. To search for key <em>k</em> in the entire binary search tree <em>T</em>, call TREE-SEARCH(<em>T.root</em>, <em>k</em>).

<a id="b3"></a>

```
TREE-SEARCH(x, k)
1  if x == NIL or k == x.key
2      return x
3  if k < x.key
4      return TREE-SEARCH(x.left, k)
5  else return TREE-SEARCH(x.right, k)
```

<a id="b4"></a>

```
ITERATIVE-TREE-SEARCH(x, k)
1  while x ≠ NIL and k ≠ x.key
2      if k < x.key
3          x = x.left
4      else x = x.right
5  return x
```

<a id="b5"></a>

The TREE-SEARCH procedure begins its search at the root and traces a simple path downward in the tree, as shown in [Figure 12.2](clrs-12-2.md#b6)(a). For each node <em>x</em> it encounters, it compares the key <em>k</em> with <em>x</em><em>.</em><em>key</em>. If the two keys are equal, the search terminates. If <em>k</em> is smaller than <em>x</em><em>.</em><em>key</em>, the search continues in the left subtree of <em>x</em>, since the binary-search-tree property implies that <em>k</em> cannot reside in the right subtree. Symmetrically, if <em>k</em> is larger than <em>x</em><em>.</em><em>key</em>, the search continues in the right subtree. The nodes encountered during the recursion form a simple path downward from the root of the tree, and thus the running time of TREE-SEARCH is <em>O</em>(<em>h</em>), where <em>h</em> is the height of the tree.

<a id="b6"></a>

![Figure 12.2 · Queries on a binary search tree](../../assets/art4/i7018-en.svg)

<a id="b7"></a>

<strong>[Figure 12.2](clrs-12-2.md#b6)</strong> Queries on a binary search tree. Nodes and paths followed in each query are colored blue. <strong>(a)</strong> A search for the key 13 in the tree follows the path 15 → 6 → 7 → 13 from the root. <strong>(b)</strong> The minimum key in the tree is 2, which is found by following <em>left</em> pointers from the root. The maximum key 20 is found by following <em>right</em> pointers from the root. <strong>(c)</strong> The successor of the node with key 15 is the node with key 17, since it is the minimum key in the right subtree of 15. <strong>(d)</strong> The node with key 13 has no right subtree, and thus its successor is its lowest ancestor whose left child is also an ancestor. In this case, the node with key 15 is its successor.

<a id="b8"></a>

Since the TREE-SEARCH procedure recurses on either the left subtree or the right subtree, but not both, we can rewrite the algorithm to “unroll” the recursion into a <strong>while</strong> loop. On most computers, the [ITERATIVE-TREE-SEARCH](clrs-12-2.md#b4) procedure is more efficient.

<a id="b9"></a>

### Minimum and maximum

<a id="b10"></a>

To find an element in a binary search tree whose key is a minimum, just follow <em>left</em> child pointers from the root until you encounter a NIL, as shown in [Figure 12.2](clrs-12-2.md#b6)(b). The TREE-MINIMUM procedure returns a pointer to the minimum element in the subtree rooted at a given node <em>x</em>, which we assume to be non-NIL.

<a id="b11"></a>

```
TREE-MINIMUM(x)
1  while x.left ≠ NIL
2      x = x.left
3  return x
```

<a id="b12"></a>

```
TREE-MAXIMUM(x)
1  while x.right ≠ NIL
2      x = x.right
3  return x
```

<a id="b13"></a>

The binary-search-tree property guarantees that TREE-MINIMUM is correct. If node <em>x</em> has no left subtree, then since every key in the right subtree of <em>x</em> is at least as large as <em>x</em><em>.</em><em>key</em>, the minimum key in the subtree rooted at <em>x</em> is <em>x</em><em>.</em><em>key</em>. If node <em>x</em> has a left subtree, then since no key in the right subtree is smaller than <em>x</em><em>.</em><em>key</em> and every key in the left subtree is not larger than <em>x</em><em>.</em><em>key</em>, the minimum key in the subtree rooted at <em>x</em> resides in the subtree rooted at <em>x</em><em>.</em><em>left</em>.

<a id="b14"></a>

The pseudocode for TREE-MAXIMUM is symmetric. Both TREE-MINIMUM and TREE-MAXIMUM run in <em>O</em>(<em>h</em>) time on a tree of height <em>h</em> since, as in TREE-SEARCH, the sequence of nodes encountered forms a simple path downward from the root.

<a id="b15"></a>

### Successor and predecessor

<a id="b16"></a>

Given a node in a binary search tree, how can you find its successor in the sorted order determined by an inorder tree walk? If all keys are distinct, the successor of a node <em>x</em> is the node with the smallest key greater than <em>x</em><em>.</em><em>key</em>. Regardless of whether the keys are distinct, we define the <strong><em>successor</em></strong> of a node as the next node visited in an inorder tree walk. The structure of a binary search tree allows you to determine the successor of a node without comparing keys. The [TREE-SUCCESSOR](clrs-12-2.md#b19) procedure returns the successor of a node <em>x</em> in a binary search tree if it exists, or NIL if <em>x</em> is the last node that would be visited during an inorder walk.

<a id="b17"></a>

The code for TREE-SUCCESSOR has two cases. If the right subtree of node <em>x</em> is nonempty, then the successor of <em>x</em> is just the leftmost node in <em>x</em>’s right subtree, which line 2 finds by calling TREE-MINIMUM(<em>x.right</em>). For example, the successor of the node with key 15 in [Figure 12.2](clrs-12-2.md#b6)(c) is the node with key 17.

<a id="b18"></a>

On the other hand, as [Exercise 12.2-6](clrs-12-2.md#b35) asks you to show, if the right subtree of node <em>x</em> is empty and <em>x</em> has a successor <em>y</em>, then <em>y</em> is the lowest ancestor of <em>x</em> whose left child is also an ancestor of <em>x</em>. In [Figure 12.2](clrs-12-2.md#b6)(d), the successor of the node with key 13 is the node with key 15. To find <em>y</em>, go up the tree from <em>x</em> until you encounter either the root or a node that is the left child of its parent. Lines 4–8 of TREE-SUCCESSOR handle this case.

<a id="b19"></a>

```
TREE-SUCCESSOR(x)
1  if x.right ≠ NIL
2      return TREE-MINIMUM(x.right)   // leftmost node in right subtree
3  else   // find the lowest ancestor of x whose left child is an ancestor of x
4      y = x.p
5      while y ≠ NIL and x == y.right
6          x = y
7          y = y.p
8      return y
```

<a id="b20"></a>

The running time of TREE-SUCCESSOR on a tree of height <em>h</em> is <em>O</em>(<em>h</em>), since it either follows a simple path up the tree or follows a simple path down the tree. The procedure TREE-PREDECESSOR, which is symmetric to TREE-SUCCESSOR, also runs in <em>O</em>(<em>h</em>) time.

<a id="b21"></a>

In summary, we have proved the following theorem.

<a id="b22"></a>

> <strong><em>Theorem 12.2</em></strong>

<a id="b23"></a>

The dynamic-set operations SEARCH, MINIMUM, MAXIMUM, SUCCESSOR, and PREDECESSOR can be implemented so that each one runs in <em>O</em>(<em>h</em>) time on a binary search tree of height <em>h</em>. ▪

<a id="b24"></a>

### Exercises

<a id="b25"></a>

<strong>12.2-1</strong> You are searching for the number 363 in a binary search tree containing numbers between 1 and 1000. Which of the following sequences <em>cannot</em> be the sequence of nodes examined?

[Solution](clrs-sup-3-s-12-2-1.md#b0) · [Manual](clrs-sup-2-s-12-2-1.md#b0)

<a id="b26"></a>

<strong><em>a.</em></strong> 2, 252, 401, 398, 330, 344, 397, 363.

<a id="b27"></a>

<strong><em>b.</em></strong> 924, 220, 911, 244, 898, 258, 362, 363.

<a id="b28"></a>

<strong><em>c.</em></strong> 925, 202, 911, 240, 912, 245, 363.

<a id="b29"></a>

<strong><em>d.</em></strong> 2, 399, 387, 219, 266, 382, 381, 278, 363.

<a id="b30"></a>

<strong><em>e.</em></strong> 935, 278, 347, 621, 299, 392, 358, 363.

<a id="b31"></a>

<strong>12.2-2</strong> Write recursive versions of TREE-MINIMUM and TREE-MAXIMUM.

[Solution](clrs-sup-3-s-12-2-2.md#b0) · [Manual](clrs-sup-2-s-12-2-2.md#b0)

<a id="b32"></a>

<strong>12.2-3</strong> Write the TREE-PREDECESSOR procedure.

[Solution](clrs-sup-3-s-12-2-3.md#b0) · [Manual](clrs-sup-2-s-12-2-3.md#b0)

<a id="b33"></a>

<strong>12.2-4</strong> Professor Kilmer claims to have discovered a remarkable property of binary search trees. Suppose that the search for key <em>k</em> in a binary search tree ends up at a leaf. Consider three sets: <em>A</em>, the keys to the left of the search path; <em>B</em>, the keys on the search path; and <em>C</em>, the keys to the right of the search path. Professor Kilmer claims that any three keys <em>a</em> ∈ <em>A</em>, <em>b</em> ∈ <em>B</em>, and <em>c</em> ∈ <em>C</em> must satisfy <em>a</em> ≤ <em>b</em> ≤ <em>c</em>. Give a smallest possible counterexample to the professor’s claim.

[Solution](clrs-sup-3-s-12-2-4.md#b0) · [Manual](clrs-sup-2-s-12-2-4.md#b0)

<a id="b34"></a>

<strong>12.2-5</strong> Show that if a node in a binary search tree has two children, then its successor has no left child and its predecessor has no right child.

[Solution](clrs-sup-3-s-12-2-5.md#b0) · [Manual](clrs-sup-2-s-12-2-5.md#b0)

<a id="b35"></a>

<strong>12.2-6</strong> Consider a binary search tree <em>T</em> whose keys are distinct. Show that if the right subtree of a node <em>x</em> in <em>T</em> is empty and <em>x</em> has a successor <em>y</em>, then <em>y</em> is the lowest ancestor of <em>x</em> whose left child is also an ancestor of <em>x</em>. (Recall that every node is its own ancestor.)

[Solution](clrs-sup-3-s-12-2-6.md#b0) · [Manual](clrs-sup-2-s-12-2-6.md#b0)

<a id="b36"></a>

<strong>12.2-7</strong> An alternative method of performing an inorder tree walk of an <em>n</em>-node binary search tree finds the minimum element in the tree by calling TREE-MINIMUM and then making <em>n</em> − 1 calls to TREE-SUCCESSOR. Prove that this algorithm runs in Θ(<em>n</em>) time.

[Solution](clrs-sup-3-s-12-2-7.md#b0) · [Manual](clrs-sup-2-s-12-2-7.md#b0)

<a id="b37"></a>

<strong>12.2-8</strong> Prove that no matter what node you start at in a height-<em>h</em> binary search tree, <em>k</em> successive calls to TREE-SUCCESSOR take <em>O</em>(<em>k</em> + <em>h</em>) time.

[Solution](clrs-sup-3-s-12-2-8.md#b0) · [Manual](clrs-sup-2-s-12-2-8.md#b0)

<a id="b38"></a>

<strong>12.2-9</strong> Let <em>T</em> be a binary search tree whose keys are distinct, let <em>x</em> be a leaf node, and let <em>y</em> be its parent. Show that <em>y</em><em>.</em><em>key</em> is either the smallest key in <em>T</em> larger than <em>x</em><em>.</em><em>key</em> or the largest key in <em>T</em> smaller than <em>x</em><em>.</em><em>key</em>.

[Solution](clrs-sup-3-s-12-2-9.md#b0) · [Manual](clrs-sup-2-s-12-2-9.md#b0)
