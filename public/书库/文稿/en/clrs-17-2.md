# 17.2 How to augment a data structure

Source pages 641–644 · [中文](../zh/clrs-17-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-17-3.md#b0) · [Manual](clrs-sup-2-l-17-3.md#b0)

参校 · 中文第 3 版 · 14.2 如何扩张数据结构 · 第 210 页

<a id="b0"></a>

The process of augmenting a basic data structure to support additional functionality occurs quite frequently in algorithm design. We’ll use it again in the next section to design a data structure that supports operations on intervals. This section examines the steps involved in such augmentation. It includes a useful theorem that allows you to augment red-black trees easily in many cases.

<a id="b1"></a>

You can break the process of augmenting a data structure into four steps:

<a id="b2"></a>

1\. Choose an underlying data structure.

<a id="b3"></a>

2\. Determine additional information to maintain in the underlying data structure.

<a id="b4"></a>

3\. Verify that you can maintain the additional information for the basic modifying operations on the underlying data structure.

<a id="b5"></a>

4\. Develop new operations.

<a id="b6"></a>

As with any prescriptive design method, you’ll rarely be able to follow the steps precisely in the order given. Most design work contains an element of trial and error, and progress on all steps usually proceeds in parallel. There is no point, for example, in determining additional information and developing new operations (steps 2 and 4) if you cannot maintain the additional information efficiently. Nevertheless, this four-step method provides a good focus for your efforts in augmenting a data structure, and it is also a good framework for documenting an augmented data structure.

<a id="b7"></a>

We followed these four steps in [Section 17.1](clrs-17-1.md) to design order-statistic trees. For step 1, we chose red-black trees as the underlying data structure. Red-black trees seemed like a good starting point because they efficiently support other dynamic-set operations on a total order, such as MINIMUM, MAXIMUM, SUCCESSOR, and PREDECESSOR.

<a id="b8"></a>

In Step 2, we added the <em>size</em> attribute, so that each node <em>x</em> stores the size of the subtree rooted at <em>x</em>. Generally, the additional information makes operations more efficient. For example, it is possible to implement OS-SELECT and OS-RANK using just the keys stored in the tree, but then they would not run in <em>O</em>(lg <em>n</em>) time. Sometimes, the additional information is pointer information rather than data, as in [Exercise 17.2-1](clrs-17-2.md#b21).

<a id="b9"></a>

For step 3, we ensured that insertion and deletion can maintain the <em>size</em> attributes while still running in <em>O</em>(lg <em>n</em>) time. Ideally, you would like to update only a few elements of the data structure in order to maintain the additional information. For example, if each node simply stores its rank in the tree, the OS-SELECT and OS-RANK procedures run quickly, but inserting a new minimum element might cause a change to this information in every node of the tree. Because we chose to store subtree sizes instead, inserting a new element causes information to change in only <em>O</em>(lg <em>n</em>) nodes.

<a id="b10"></a>

In Step 4, we developed the operations OS-SELECT and OS-RANK. After all, the need for new operations is why anyone bothers to augment a data structure in the first place. Occasionally, rather than developing new operations, you can use the additional information to expedite existing ones, as in [Exercise 17.2-1](clrs-17-2.md#b21).

<a id="b11"></a>

### Augmenting red-black trees

<a id="b12"></a>

When red-black trees underlie an augmented data structure, we can prove that insertion and deletion can always efficiently maintain certain kinds of additional information, thereby simplifying step 3. The proof of the following theorem is similar to the argument from [Section 17.1](clrs-17-1.md) that we can maintain the <em>size</em> attribute for order-statistic trees.

<a id="b13"></a>

> <strong><em>Theorem 17.1 (Augmenting a red-black tree)</em></strong>

<a id="b14"></a>

Let <em>f</em> be an attribute that augments a red-black tree <em>T</em> of <em>n</em> nodes, and suppose that the value of <em>f</em> for each node <em>x</em> depends only the information in nodes <em>x</em>, <em>x</em>.<em>left</em>, and <em>x</em>.<em>right</em> (possibly including <em>x</em>.<em>left</em>.<em>f</em> and <em>x</em>.<em>right</em>.<em>f</em>), and that the value of <em>x</em>.<em>f</em> can be computed from this information in <em>O</em>(1) time. Then, the insertion and deletion operations can maintain the values of <em>f</em> in all nodes of <em>T</em> without asymptotically affecting the <em>O</em>(lg <em>n</em>) running times of these operations.

<a id="b15"></a>

<strong><em>Proof</em></strong> The main idea of the proof is that a change to an <em>f</em> attribute in a node <em>x</em> propagates only to ancestors of <em>x</em> in the tree. That is, changing <em>x</em>.<em>f</em> may require <em>x</em>.<em>p</em>.<em>f</em> to be updated, but nothing else; updating <em>x</em>.<em>p</em>.<em>f</em> may require <em>x</em>.<em>p</em>.<em>p</em>.<em>f</em> to be updated, but nothing else; and so on up the tree. After updating <em>T</em>.<em>root</em>.<em>f</em>, no other node depends on the new value, and so the process terminates. Since the height of a red-black tree is <em>O</em>(lg <em>n</em>), changing an <em>f</em> attribute in a node costs <em>O</em>(lg <em>n</em>) time in updating all nodes that depend on the change.

<a id="b16"></a>

As we saw in [Section 13.3](clrs-13-3.md), insertion of a node <em>x</em> into red-black tree <em>T</em> consists of two phases. If the tree <em>T</em> is empty, then the first phase simply makes <em>x</em> be the root of <em>T</em>. If <em>T</em> is not empty, then the first phase inserts <em>x</em> as a child of an existing node. Because we assume that the value of <em>x</em>.<em>f</em> depends only on information in the other attributes of <em>x</em> itself and the information in <em>x</em>’s children, and because <em>x</em>’s children are both the sentinel <em>T</em>.<em>nil</em>, it takes only <em>O</em>(1) time to compute the value of <em>x</em>.<em>f</em>. Having computed <em>x</em>.<em>f</em>, the change propagates up the tree. Thus, the total time for the first phase of insertion is <em>O</em>(lg <em>n</em>). During the second phase, the only structural changes to the tree come from rotations. Since only two nodes change in a rotation, but a change to an attribute might need to propagate up to the root, the total time for updating the <em>f</em> attributes is <em>O</em>(lg <em>n</em>) per rotation. Since the number of rotations during insertion is at most two, the total time for insertion is <em>O</em>(lg <em>n</em>).

<a id="b17"></a>

Like insertion, deletion has two phases, as [Section 13.4](clrs-13-4.md) discusses. In the first phase, changes to the tree occur when a node is deleted, and at most two other nodes could move within the tree. Propagating the updates to <em>f</em> caused by these changes costs at most <em>O</em>(lg <em>n</em>), since the changes modify the tree locally along a simple path from the lowest changed node to the root. Fixing up the red-black tree during the second phase requires at most three rotations, and each rotation requires at most <em>O</em>(lg <em>n</em>) time to propagate the updates to <em>f</em>. Thus, like insertion, the total time for deletion is <em>O</em>(lg <em>n</em>). ▪

<a id="b18"></a>

In many cases, such as maintaining the <em>size</em> attributes in order-statistic trees, the cost of updating after a rotation is <em>O</em>(1), rather than the <em>O</em>(lg <em>n</em>) derived in the proof of [Theorem 17.1](clrs-17-2.md#b13). [Exercise 17.2-3](clrs-17-2.md#b23) gives an example.

<a id="b19"></a>

On the other hand, when an update after a rotation requires a traversal all the way up to the root, it is important that insertion into and deletion from a red-black tree require a constant number of rotations. The chapter notes for [Chapter 13](clrs-13.md) list other schemes for balancing search trees that do not bound the number of rotations per insertion or deletion by a constant. If each operation might require Θ(lg <em>n</em>) rotations and each rotation traverses a path up to the root, then a single operation could require Θ(lg<sup>2</sup><em>n</em>) time, rather than the <em>O</em>(lg <em>n</em>) time bound given by [Theorem 17.1](clrs-17-2.md#b13).

<a id="b20"></a>

### Exercises

<a id="b21"></a>

<strong>17.2-1</strong> Show, by adding pointers to the nodes, how to support each of the dynamic-set queries MINIMUM, MAXIMUM, SUCCESSOR, and PREDECESSOR in <em>O</em>(1) worst-case time on an augmented order-statistic tree. The asymptotic performance of other operations on order-statistic trees should not be affected.

[Solution](clrs-sup-3-s-17-2-1.md#b0) · [Manual](clrs-sup-2-s-17-2-1.md#b0)

<a id="b22"></a>

<strong>17.2-2</strong> Can you maintain the black-heights of nodes in a red-black tree as attributes in the nodes of the tree without affecting the asymptotic performance of any of the red-black tree operations? Show how, or argue why not. How about maintaining the depths of nodes?

[Solution](clrs-sup-3-s-17-2-2.md#b0) · [Manual](clrs-sup-2-s-17-2-2.md#b0)

<a id="b23"></a>

<strong>17.2-3</strong> Let ⊗ be an associative binary operator, and let <em>a</em> be an attribute maintained in each node of a red-black tree. Suppose that you want to include in each node <em>x</em> an additional attribute <em>f</em> such that <em>x</em>.<em>f</em> = <em>x</em><sub>1</sub>.<em>a</em> ⊗ <em>x</em><sub>2</sub>.<em>a</em> ⊗ … ⊗ <em>x</em><sub><em>m</em></sub>.<em>a</em>, where <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>m</em></sub> is the inorder listing of nodes in the subtree rooted at <em>x</em>. Show how to update the <em>f</em> attributes in <em>O</em>(1) time after a rotation. Modify your argument slightly to apply it to the <em>size</em> attributes in order-statistic trees.

[Solution](clrs-sup-3-s-17-2-3.md#b0) · [Manual](clrs-sup-2-s-17-2-3.md#b0)
