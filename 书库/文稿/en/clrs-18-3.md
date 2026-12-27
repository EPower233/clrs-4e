# 18.3 Deleting a key from a B-tree

原版第 675–679 页 · [中文](../zh/clrs-18-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 18.3 从B树中删除关键字](../../references/clrs.pdf#page=300)

<a id="b0"></a>

Deletion from a B-tree is analogous to insertion but a little more complicated, because you can delete a key from any node—not just a leaf—and when you delete a key from an internal node, you must rearrange the node’s children. As in insertion, you must guard against deletion producing a tree whose structure violates the B-tree properties. Just as a node should not get too big due to insertion, a node must not get too small during deletion (except that the root is allowed to have fewer than the minimum number <em>t</em> − 1 of keys). And just as a simple insertion algorithm might have to back up if a node on the path to where the key is to be inserted is full, a simple approach to deletion might have to back up if a node (other than the root) along the path to where the key is to be deleted has the minimum number of keys.

<a id="b1"></a>

The procedure B-TREE-DELETE deletes the key <em>k</em> from the subtree rooted at <em>x</em>. Unlike the procedures TREE-DELETE on page 325 and RB-DELETE on page 348, which are given the node to delete—presumably as the result of a prior search—B-TREE-DELETE combines the search for key <em>k</em> with the deletion process. Why do we combine search and deletion in B-TREE-DELETE? Just as B-TREE-INSERT prevents any node from becoming overfull (having more than 2<em>t</em> − 1 keys) while making a single pass down the tree, B-TREE-DELETE prevents any node from becoming underfull (having fewer than <em>t</em> − 1 keys) while also making a single pass down the tree, searching for and ultimately deleting the key.

<a id="b2"></a>

To prevent any node from becoming underfull, the design of B-TREE-DELETE guarantees that whenever it calls itself recursively on a node <em>x</em>, the number of keys in <em>x</em> is at least the minimum degree <em>t</em> at the time of the call. (Although the root may have fewer than <em>t</em> keys and a recursive call may be made <em>from</em> the root, no recursive call is made <em>on</em> the root.) This condition requires one more key than the minimum required by the usual B-tree conditions, and so a key might have to be moved from <em>x</em> into one of its child nodes (still leaving <em>x</em> with at least the minimum <em>t</em> − 1 keys) before a recursive call is made on that child, thus allowing deletion to occur in one downward pass without having to traverse back up the tree.

<a id="b3"></a>

We describe how the procedure B-TREE-DELETE(<em>T</em>, <em>k</em>) deletes a key <em>k</em> from a B-tree <em>T</em> instead of presenting detailed pseudocode. We examine three cases, illustrated in [Figure 18.8](clrs-18-3.md#b4). The cases are for when the search arrives at a leaf, at an internal node containing key <em>k</em>, and at an internal node not containing key <em>k</em>. As mentioned above, in all three cases node <em>x</em> has at least <em>t</em> keys (with the possible exception of when <em>x</em> is the root). Cases 2 and 3—when <em>x</em> is an internal node—guarantee this property as the recursion descends through the B-tree.

<a id="b4"></a>

![Figure 18.8 Deleting keys from a B-tree. The minimum degree for this B-tree is t = 3, s…](../../assets/clrs/i10321.jpg)

<a id="b5"></a>

![Figure 18.8 (d)–(f) · 重绘 / reconstructed from the English caption](../../assets/verified/clrs-18-8-d-f.svg)

<a id="b6"></a>

<strong>[Figure 18.8](clrs-18-3.md#b4)</strong> Deleting keys from a B-tree. The minimum degree for this B-tree is <em>t</em> = 3, so that, other than the root, every node must have at least 2 keys. Blue nodes are those that are modified by the deletion process. <strong>(a)</strong> The B-tree of [Figure 18.7](clrs-18-2.md#b33)(e). <strong>(b)</strong> Deletion of <em>F</em>, which is case 1: simple deletion from a leaf when all nodes visited during the search (other than the root) have at least <em>t</em> = 3 keys. <strong>(c)</strong> Deletion of <em>M</em>, which is case 2a: the predecessor <em>L</em> of <em>M</em> moves up to take <em>M</em>’s position. <strong>(d)</strong> Deletion of <em>G</em>, which is case 2c: push <em>G</em> down to make node <em>DEGJK</em> and then delete <em>G</em> from this leaf (case 1). <strong>(e)</strong> Deletion of <em>D</em>, which is case 3b: since the recursion cannot descend to node <em>CL</em> because it has only 2 keys, push <em>P</em> down and merge it with <em>CL</em> and <em>TX</em> to form <em>CLP TX</em>. Then delete <em>D</em> from a leaf (case 1). <strong>(e</strong><sup>0</sup><strong>)</strong> After (e), delete the empty root. The tree shrinks in height by 1. <strong>(f)</strong> Deletion of <em>B</em>, which is case 3a: <em>C</em> moves to fill <em>B</em>’s position and <em>E</em> moves to fill <em>C</em>’s position.

> 校注　英文原件第 676–677 页重复印了 (a) 至 (c)。下半图 (d) 至 (f) 依据本页图注重绘，并与中文第 3 版 PDF 第 301 页的树结构逐项核对。标为 (e′) 的一步是移除空根。

<a id="b7"></a>

<strong><em>Case 1:</em></strong> <em>The search arrives at a leaf node x.</em> If <em>x</em> contains key <em>k</em>, then delete <em>k</em> from <em>x</em>. If <em>x</em> does not contain key <em>k</em>, then <em>k</em> was not in the B-tree and nothing else needs to be done.

<a id="b8"></a>

<strong><em>Case 2:</em></strong> <em>The search arrives at an internal node x that contains key k.</em> Let <em>k</em> = <em>x</em>.<em>key</em><sub><em>i</em></sub>. One of the following three cases applies, depending on the number of keys in <em>x</em>.<em>c</em><sub><em>i</em></sub> (the child of <em>x</em> that precedes <em>k</em>) and <em>x</em>.<em>c</em><sub><em>i</em>+1</sub> (the child of <em>x</em> that follows <em>k</em>).

<a id="b9"></a>

<strong><em>Case 2a:</em></strong> <em>x</em>.<em>c</em><sub><em>i</em></sub> <em>has at least t keys.</em> Find the predecessor <em>k</em>′ of <em>k</em> in the subtree rooted at <em>x</em>.<em>c</em><sub><em>i</em></sub>. Recursively delete <em>k</em>′ from <em>x</em>.<em>c</em><sub><em>i</em></sub>, and replace <em>k</em> by <em>k</em>′ in <em>x</em>. (Key <em>k</em>′ can be found and deleted in a single downward pass.)

<a id="b10"></a>

<strong><em>Case 2b:</em></strong> <em>x</em>.<em>c</em><sub><em>i</em></sub> <em>has t</em> − 1 <em>keys and x</em>.<em>c</em><sub><em>i</em>+1</sub><em>has at least t keys.</em> This case is symmetric to case 2a. Find the successor <em>k</em>′ of <em>k</em> in the subtree rooted at <em>x</em>.<em>c</em><sub><em>i</em>+1</sub>. Recursively delete <em>k</em>′ from <em>x</em>.<em>c</em><sub><em>i</em>+1</sub>, and replace <em>k</em> by <em>k</em>′ in <em>x</em>. (Again, finding and deleting <em>k</em>′ can be done in a single downward pass.)

<a id="b11"></a>

<strong><em>Case 2c</em>:</strong> <em>Both x</em>.<em>c</em><sub><em>i</em></sub> <em>and x</em>.<em>c</em><sub><em>i</em>+1</sub><em>have t</em> <em>− 1</em> <em>keys.</em> Merge <em>k</em> and all of <em>x</em>.<em>c</em><sub><em>i</em>+1</sub> into <em>x</em>.<em>c</em><sub><em>i</em></sub>, so that <em>x</em> loses both <em>k</em> and the pointer to <em>x</em>.<em>c</em><sub><em>i</em>+1</sub>, and <em>x</em>.<em>c</em><sub><em>i</em></sub> now contains 2<em>t</em> − 1 keys. Then free <em>x</em>.<em>c</em><sub><em>i</em>+1</sub> and recursively delete <em>k</em> from <em>x</em>.<em>c</em><sub><em>i</em></sub>.

<a id="b12"></a>

<strong><em>Case 3</em>:</strong> <em>The search arrives at an internal node x that does not contain key</em> <em>k</em><em>.</em> Continue searching down the tree while ensuring that each node visited has at least <em>t</em> keys. To do so, determine the root <em>x</em>.<em>c</em><sub><em>i</em></sub> of the appropriate subtree that must contain <em>k</em>, if <em>k</em> is in the tree at all. If <em>x</em>.<em>c</em><sub><em>i</em></sub> has only <em>t</em> − 1 keys, execute case 3a or 3b as necessary to guarantee descending to a node containing at least <em>t</em> keys. Then finish by recursing on the appropriate child of <em>x</em>.

<a id="b13"></a>

<strong><em>Case 3a</em>:</strong> <em>x</em>.<em>c</em><sub><em>i</em></sub> <em>has only t</em> − 1 <em>keys but has an immediate sibling with at least t keys.</em> Give <em>x</em>.<em>c</em><sub><em>i</em></sub> an extra key by moving a key from <em>x</em> down into <em>x</em>.<em>c</em><sub><em>i</em></sub>, moving a key from <em>x</em>.<em>c</em><sub><em>i</em></sub>’s immediate left or right sibling up into <em>x</em>, and moving the appropriate child pointer from the sibling into <em>x</em>.<em>c</em><sub><em>i</em></sub>.

<a id="b14"></a>

<strong><em>Case 3b</em>:</strong> <em>x</em>.<em>c</em><sub><em>i</em></sub> <em>and each of x</em>.<em>c</em><sub><em>i</em></sub><em>’s immediate siblings have t</em> − 1 <em>keys.</em> (It is possible for <em>x</em>.<em>c</em><sub><em>i</em></sub> to have either one or two siblings.) Merge <em>x</em>.<em>c</em><sub><em>i</em></sub> with one sibling, which involves moving a key from <em>x</em> down into the new merged node to become the median key for that node.

<a id="b15"></a>

In cases 2c and 3b, if node <em>x</em> is the root, it could end up having no keys. When this situation occurs, then <em>x</em> is deleted, and <em>x</em>’s only child <em>x</em>.<em>c</em><sub>1</sub> becomes the new root of the tree. This action decreases the height of the tree by one and preserves the property that the root of the tree contains at least one key (unless the tree is empty).

<a id="b16"></a>

Since most of the keys in a B-tree are in the leaves, deletion operations often end up deleting keys from leaves. The B-TREE-DELETE procedure then acts in one downward pass through the tree, without having to back up. When deleting a key in an internal node <em>x</em>, however, the procedure might make a downward pass through the tree to find the key’s predecessor or successor and then return to node <em>x</em> to replace the key with its predecessor or successor (cases 2a and 2b). Returning to node <em>x</em> does not require a traversal through all the levels between <em>x</em> and the node containing the predecessor or successor, however, since the procedure can just keep a pointer to <em>x</em> and the key position within <em>x</em> and put the predecessor or successor key directly there.

<a id="b17"></a>

Although this procedure seems complicated, it involves only <em>O</em>(<em>h</em>) disk operations for a B-tree of height <em>h</em>, since only <em>O</em>(1) calls to DISK-READ and DISK-WRITE are made between recursive invocations of the procedure. The CPU time required is <em>O</em>(<em>th</em>) = <em>O</em>(<em>t</em> log<sub><em>t</em></sub><em>n</em>).

<a id="b18"></a>

### Exercises

<a id="b19"></a>

<strong>18.3-1</strong> Show the results of deleting <em>C</em>, <em>P</em>, and <em>V</em>, in order, from the tree of [Figure 18.8](clrs-18-3.md#b4)(f).

<a id="b20"></a>

<strong>18.3-2</strong> Write pseudocode for B-TREE-DELETE.
