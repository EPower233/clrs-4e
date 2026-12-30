# Problems

Source pages 679–681 · [中文](../zh/clrs-18-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>18-1 Stacks on secondary storage</em></strong>

<a id="b1"></a>

Consider implementing a stack in a computer that has a relatively small amount of fast primary memory and a relatively large amount of slower disk storage. The operations PUSH and POP work on single-word values. The stack can grow to be much larger than can fit in memory, and thus most of it must be stored on disk.

<a id="b2"></a>

A simple, but inefficient, stack implementation keeps the entire stack on disk. Maintain in memory a stack pointer, which is the disk address of the top element on the stack. Indexing block numbers and word offsets within blocks from 0, if the pointer has value <em>p</em>, the top element is the (<em>p</em> mod <em>m</em>)th word on block ⌊<em>p</em>/<em>m</em>⌋ of the disk, where <em>m</em> is the number of words per block.

<a id="b3"></a>

To implement the PUSH operation, increment the stack pointer, read the appropriate block into memory from disk, copy the element to be pushed to the appropriate word on the block, and write the block back to disk. A POP operation is similar. Read in the appropriate block from disk, save the top of the stack, decrement the stack pointer, and return the saved value. You need not write back the block, since it was not modified, and the word in the block that contained the popped value is ignored.

<a id="b4"></a>

As in the analyses of B-tree operations, two costs matter: the total number of disk accesses and the total CPU time. A disk access also incurs a cost in CPU time. In particular, any disk access to a block of <em>m</em> words incurs charges of one disk access and Θ(<em>m</em>) CPU time.

<a id="b5"></a>

<strong><em>a.</em></strong> Asymptotically, what is the worst-case number of disk accesses for <em>n</em> stack operations using this simple implementation? What is the CPU time for <em>n</em> stack operations? Express your answer in terms of <em>m</em> and <em>n</em> for this and subsequent parts.

<a id="b6"></a>

Now consider a stack implementation in which you keep one block of the stack in memory. (You also maintain a small amount of memory to record which block is currently in memory.) You can perform a stack operation only if the relevant disk block resides in memory. If necessary, you can write the block currently in memory to the disk and read the new block from the disk into memory. If the relevant disk block is already in memory, then no disk accesses are required.

<a id="b7"></a>

<strong><em>b.</em></strong> What is the worst-case number of disk accesses required for <em>n</em> PUSH operations? What is the CPU time?

<a id="b8"></a>

<strong><em>c.</em></strong> What is the worst-case number of disk accesses required for <em>n</em> stack operations? What is the CPU time?

<a id="b9"></a>

Suppose that you now implement the stack by keeping two blocks in memory (in addition to a small number of words for bookkeeping).

<a id="b10"></a>

<strong><em>d.</em></strong> Describe how to manage the stack blocks so that the amortized number of disk accesses for any stack operation is <em>O</em>(1/<em>m</em>) and the amortized CPU time for any stack operation is <em>O</em>(1).

<a id="b11"></a>

<strong><em>18-2 Joining and splitting 2-3-4 trees</em></strong>

<a id="b12"></a>

The <strong><em>join</em></strong> operation takes two dynamic sets <em>S</em>′ and <em>S</em>″ and an element <em>x</em> such that <em>x</em>′.<em>key</em> <em>&lt;</em> <em>x</em>.<em>key</em> <em>&lt;</em> <em>x</em>″.<em>key</em> for any <em>x</em>′ ∈ <em>S</em>′ and <em>x</em>″ ∈ <em>S</em>″. It returns a set <em>S</em> = <em>S</em>′ ∪ {<em>x</em>} ∪ <em>S</em>″. The <strong><em>split</em></strong> operation is like an “inverse” join: given a dynamic set <em>S</em> and an element <em>x</em> ∈ <em>S</em>, it creates a set <em>S</em>′ that consists of all elements in <em>S</em> − {<em>x</em>} whose keys are less than <em>x</em>.<em>key</em> and another set <em>S</em>″ that consists of all elements in <em>S</em> − {<em>x</em>} whose keys are greater than <em>x</em>.<em>key</em>. This problem investigates how to implement these operations on 2-3-4 trees (B-trees with <em>t</em> = 2). Assume for convenience that elements consist only of keys and that all key values are distinct.

<a id="b13"></a>

<strong><em>a.</em></strong> Show how to maintain, for every node <em>x</em> of a 2-3-4 tree, the height of the subtree rooted at <em>x</em> as an attribute <em>x</em>.<em>height</em>. Make sure that your implementation does not affect the asymptotic running times of searching, insertion, and deletion.

<a id="b14"></a>

<strong><em>b.</em></strong> Show how to implement the join operation. Given two 2-3-4 trees <em>T</em>′ and <em>T</em>″ and a key <em>k</em>, the join operation should run in <em>O</em>(1 + |<em>h</em>′ − <em>h</em>″|) time, where <em>h</em>′ and <em>h</em>″ are the heights of <em>T</em>′ and <em>T</em>″, respectively.

<a id="b15"></a>

<strong><em>c.</em></strong> Consider the simple path <em>p</em> from the root of a 2-3-4 tree <em>T</em> to a given key <em>k</em>, the set <em>S</em>′ of keys in <em>T</em> that are less than <em>k</em>, and the set <em>S</em>″ of keys in <em>T</em> that are greater than <em>k</em>. Show that <em>p</em> breaks <em>S</em>′ into a set of trees {T′<sub>0</sub>, T′<sub>1</sub>, …, T′<sub>m</sub>} and a set of keys {k′<sub>1</sub>, k′<sub>2</sub>, …, k′<sub>m</sub>} such that y &lt; k′<sub>i</sub> &lt; z for <em>i</em> = 1, 2, … , <em>m</em> and any keys y ∈ T′<sub>i−1</sub> and z ∈ T′<sub>i</sub>. What is the relationship between the heights of T′<sub>i−1</sub> and T′<sub>i</sub>? Describe how <em>p</em> breaks <em>S</em>″ into sets of trees and keys.

<a id="b16"></a>

<strong><em>d.</em></strong> Show how to implement the split operation on <em>T</em>. Use the join operation to assemble the keys in <em>S</em>′ into a single 2-3-4 tree <em>T</em>′ and the keys in <em>S</em>″ into a single 2-3-4 tree <em>T</em>″. The running time of the split operation should be <em>O</em>(lg <em>n</em>), where <em>n</em> is the number of keys in <em>T</em>. (<em>Hint</em>: The costs for joining should telescope.)
