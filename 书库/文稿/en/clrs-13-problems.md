# Problems

Source pages 473–476 · [中文](../zh/clrs-13-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>13-1 Persistent dynamic sets</em></strong>

[答案](clrs-sup-3-s-13-1.md#b0) · [手册](clrs-sup-2-s-13-1.md#b0)

<a id="b1"></a>

During the course of an algorithm, you sometimes find that you need to maintain past versions of a dynamic set as it is updated. We call such a set <strong><em>persistent</em></strong>. One way to implement a persistent set is to copy the entire set whenever it is modified, but this approach can slow down a program and also consume a lot of space. Sometimes, you can do much better.

<a id="b2"></a>

Consider a persistent set <em>S</em> with the operations INSERT, DELETE, and SEARCH, which you implement using binary search trees as shown in [Figure 13.8](clrs-13-problems.md#b5)(a). Maintain a separate root for every version of the set. In order to insert the key 5 into the set, create a new node with key 5. This node becomes the left child of a new node with key 7, since you cannot modify the existing node with key 7. Similarly, the new node with key 7 becomes the left child of a new node with key 8 whose right child is the existing node with key 10. The new node with key 8 becomes, in turn, the right child of a new root <em>r</em>′ with key 4 whose left child is the existing node with key 3. Thus, you copy only part of the tree and share some of the nodes with the original tree, as shown in [Figure 13.8](clrs-13-problems.md#b5)(b).

<a id="b3"></a>

Assume that each tree node has the attributes <em>key</em>, <em>left</em>, and <em>right</em> but no parent. (See also [Exercise 13.3-6](clrs-13-3.md#b54) on page 346.)

<a id="b4"></a>

<strong><em>a.</em></strong> For a persistent binary search tree (not a red-black tree, just a binary search tree), identify the nodes that need to change to insert or delete a node.

<a id="b5"></a>

![Figure 13.8 (a) A binary search tree with keys 2, 3, 4, 7, 8, 10. (b) The persistent bi…](../../assets/clrs/i7494.jpg)

<a id="b6"></a>

<strong>[Figure 13.8](clrs-13-problems.md#b5) (a)</strong> A binary search tree with keys 2, 3, 4, 7, 8, 10. <strong>(b)</strong> The persistent binary search tree that results from the insertion of key 5. The most recent version of the set consists of the nodes reachable from the root <em>r</em>′, and the previous version consists of the nodes reachable from <em>r</em>. Blue nodes are added when key 5 is inserted.

<a id="b7"></a>

<strong><em>b.</em></strong> Write a procedure PERSISTENT-TREE-INSERT(<em>T</em>, <em>z</em>) that, given a persistent binary search tree <em>T</em> and a node <em>z</em> to insert, returns a new persistent tree <em>T</em>′ that is the result of inserting <em>z</em> into <em>T</em>. Assume that you have a procedure COPY-NODE(<em>x</em>) that makes a copy of node <em>x</em>, including all of its attributes.

<a id="b8"></a>

<strong><em>c.</em></strong> If the height of the persistent binary search tree <em>T</em> is <em>h</em>, what are the time and space requirements of your implementation of PERSISTENT-TREE-INSERT? (The space requirement is proportional to the number of nodes that are copied.)

<a id="b9"></a>

<strong><em>d.</em></strong> Suppose that you include the parent attribute in each node. In this case, the PERSISTENT-TREE-INSERT procedure needs to perform additional copying. Prove that PERSISTENT-TREE-INSERT then requires Ω(<em>n</em>) time and space, where <em>n</em> is the number of nodes in the tree.

<a id="b10"></a>

<strong><em>e.</em></strong> Show how to use red-black trees to guarantee that the worst-case running time and space are <em>O</em>(lg <em>n</em>) per insertion or deletion. You may assume that all keys are distinct.

<a id="b11"></a>

<strong><em>13-2 Join operation on red-black trees</em></strong>

[答案](clrs-sup-3-s-13-2.md#b0) · [手册](clrs-sup-2-s-13-2.md#b0)

<a id="b12"></a>

The <strong><em>join</em></strong> operation takes two dynamic sets <em>S</em><sub>1</sub> and <em>S</em><sub>2</sub> and an element <em>x</em> such that for any <em>x</em><sub>1</sub> ∈ <em>S</em><sub>1</sub> and <em>x</em><sub>2</sub> ∈ <em>S</em><sub>2</sub>, we have <em>x</em><sub>1</sub>.<em>key</em> ≤ <em>x</em><em>.</em><em>key</em> ≤ <em>x</em><sub>2</sub>.<em>key</em>. It returns a set <em>S</em> = <em>S</em><sub>1</sub> ⋃ {<em>x</em>} ⋃ <em>S</em><sub>2</sub>. In this problem, we investigate how to implement the join operation on red-black trees.

<a id="b13"></a>

<strong><em>a.</em></strong> Suppose that you store the black-height of a red-black tree <em>T</em> as the new attribute <em>T</em><em>.</em><em>bh</em>. Argue that RB-INSERT and RB-DELETE can maintain the <em>bh</em> attribute without requiring extra storage in the nodes of the tree and without increasing the asymptotic running times. Show how to determine the black-height of each node visited while descending through <em>T</em>, using <em>O</em>(1) time per node visited.

<a id="b14"></a>

Let <em>T</em><sub>1</sub> and <em>T</em><sub>2</sub> be red-black trees and <em>x</em> be a key value such that for any nodes <em>x</em><sub>1</sub> in <em>T</em><sub>1</sub> and <em>x</em><sub>2</sub> in <em>T</em><sub>2</sub>, we have <em>x</em><sub>1</sub>.<em>key</em> ≤ <em>x</em><em>.</em><em>key</em> ≤ <em>x</em><sub>2</sub>.<em>key</em>. You will show how to implement the operation RB-JOIN(<em>T</em><sub>1</sub>, <em>x</em>, <em>T</em><sub>2</sub>), which destroys <em>T</em><sub>1</sub> and <em>T</em><sub>2</sub> and returns a red-black tree <em>T</em> = <em>T</em><sub>1</sub> ⋃ {<em>x</em>} ⋃ <em>T</em><sub>2</sub>. Let <em>n</em> be the total number of nodes in <em>T</em><sub>1</sub> and <em>T</em><sub>2</sub>.

<a id="b15"></a>

<strong><em>b.</em></strong> Assume that <em>T</em><sub>1</sub>.<em>bh</em> ≥ <em>T</em><sub>2</sub>.<em>bh</em>. Describe an <em>O</em>(lg <em>n</em>)-time algorithm that finds a black node <em>y</em> in <em>T</em><sub>1</sub> with the largest key from among those nodes whose black-height is <em>T</em><sub>2</sub>.<em>bh</em>.

<a id="b16"></a>

<strong><em>c.</em></strong> Let <em>T</em><sub><em>y</em></sub> be the subtree rooted at <em>y</em>. Describe how <em>T</em><sub><em>y</em></sub> ⋃ {<em>x</em>} ⋃ <em>T</em><sub>2</sub> can replace <em>T</em><sub><em>y</em></sub> in <em>O</em>(1) time without destroying the binary-search-tree property.

<a id="b17"></a>

<strong><em>d.</em></strong> What color should you make <em>x</em> so that red-black properties 1, 3, and 5 are maintained? Describe how to enforce properties 2 and 4 in <em>O</em>(lg <em>n</em>) time.

<a id="b18"></a>

<strong><em>e.</em></strong> Argue that no generality is lost by making the assumption in part (b). Describe the symmetric situation that arises when <em>T</em><sub>1</sub>.<em>bh</em> ≤ <em>T</em><sub>2</sub>.<em>bh</em>.

<a id="b19"></a>

<strong><em>f.</em></strong> Argue that the running time of RB-JOIN is <em>O</em>(lg <em>n</em>).

<a id="b20"></a>

<strong><em>13-3 AVL trees</em></strong>

[答案](clrs-sup-3-s-13-3.md#b0) · [手册](clrs-sup-2-s-13-3.md#b0)

<a id="b21"></a>

An <strong><em>AVL tree</em></strong> is a binary search tree that is <strong><em>height balanced</em></strong>: for each node <em>x</em>, the heights of the left and right subtrees of <em>x</em> differ by at most 1. To implement an AVL tree, maintain an extra attribute <em>h</em> in each node such that <em>x</em><em>.</em><em>h</em> is the height of node <em>x</em>. As for any other binary search tree <em>T</em>, assume that <em>T</em><em>.</em><em>root</em> points to the root node.

<a id="b22"></a>

<strong><em>a.</em></strong> Prove that an AVL tree with <em>n</em> nodes has height <em>O</em>(lg <em>n</em>). (<em>Hint:</em> Prove that an AVL tree of height <em>h</em> has at least <em>F</em><sub><em>h</em></sub> nodes, where <em>F</em><sub><em>h</em></sub> is the <em>h</em>th Fibonacci number.)

<a id="b23"></a>

<strong><em>b.</em></strong> To insert into an AVL tree, first place a node into the appropriate place in binary search tree order. Afterward, the tree might no longer be height balanced. Specifically, the heights of the left and right children of some node might differ by 2. Describe a procedure BALANCE(<em>x</em>), which takes a subtree rooted at <em>x</em> whose left and right children are height balanced and have heights that differ by at most 2, so that |<em>x</em><em>.</em><em>right</em><em>.</em><em>h</em> − <em>x</em><em>.</em><em>left</em><em>.</em><em>h</em>| ≤ 2, and alters the subtree rooted at <em>x</em> to be height balanced. The procedure should return a pointer to the node that is the root of the subtree after alterations occur. (<em>Hint:</em> Use rotations.)

<a id="b24"></a>

<strong><em>c.</em></strong> Using part (b), describe a recursive procedure AVL-INSERT(<em>T</em>, <em>z</em>) that takes an AVL tree <em>T</em> and a newly created node <em>z</em> (whose key has already been filled in), and adds <em>z</em> into <em>T</em>, maintaining the property that <em>T</em> is an AVL tree. As in TREE-INSERT from [Section 12.3](clrs-12-3.md), assume that <em>z</em><em>.</em><em>key</em> has already been filled in and that <em>z</em><em>.</em><em>left</em> = NIL and <em>z</em><em>.</em><em>right</em> = NIL. Assume as well that <em>z</em><em>.</em><em>h</em> = 0.

<a id="b25"></a>

<strong><em>d.</em></strong> Show that AVL-INSERT, run on an <em>n</em>-node AVL tree, takes <em>O</em>(lg <em>n</em>) time and performs <em>O</em>(lg <em>n</em>) rotations.
