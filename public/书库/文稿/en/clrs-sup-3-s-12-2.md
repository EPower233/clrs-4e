# Solution to Problem 12-2

Source pages 160–161 · [中文](../zh/clrs-sup-3-s-12-2.md) · [目录](../目录.md)

[Question](clrs-12-problems.md#b7)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

To sort the strings of S, first insert them into a radix tree and then use a preorder tree walk to extract them in lexicographically sorted order. The tree walk outputs strings only for nodes that indicate the existence of a string (i.e., those that correspond to tan nodes in [Figure 12.5](clrs-12-problems.md#b13) of the text).

<a id="b2"></a>

#### Correctness

<a id="b3"></a>

The preorder ordering is the correct order because:

<a id="b4"></a>

- Any node’s string is a prefix of all its descendants’ strings and hence belongs before them in the sorted order (rule 2).

<a id="b5"></a>

- A node’s left descendants belong before its right descendants because the corresponding strings are identical up to that parent node, and in the next position the left subtree’s strings have 0 whereas the right subtree’s strings have 1 (rule 1).

<a id="b6"></a>

#### Time

<a id="b7"></a>

$$
\Theta (n) .
$$

<a id="b8"></a>

- Insertion takes Θ(n) time, since the insertion of each string takes time proportional to its length (traversing a path through the tree whose length is the length of the string), and the sum of all the string lengths is n.

<a id="b9"></a>

- The preorder tree walk takes O(n) time. It prints the current node and calls itself recursively on the left and right subtrees, so that it takes time proportional to the number of nodes in the tree. The number of nodes is at most 1 plus the sum (n) of the lengths of the binary strings in the tree, because a length-i string corresponds to a path through the root and i other nodes, but a single node may be shared among many string paths.

<a id="b10"></a>

Here is pseudocode for the preorder tree walk. It assumes that each node has attributes <em>left</em> and <em>right</em>, pointing to its children (`NIL` for children that are not present), and a boolean attribute <em>string</em> to indicate whether the node indicates an actual string (i.e., a tan node in [Figure 12.5](clrs-12-problems.md#b13) of the text). The initial call is `PREORDER-RADIX-TREE-WALK`(T.root, ε), where ε denotes an empty string. The symbol ‖ denotes the concatenation of strings.

<a id="b11"></a>

```
PREORDER-RADIX-TREE-WALK(x, string-so-far)
  if x.string == TRUE
    print string-so-far
  if x.left ≠ NIL
    PREORDER-RADIX-TREE-WALK(x.left, string-so-far ‖ 0)
  if x.right ≠ NIL
    PREORDER-RADIX-TREE-WALK(x.left, string-so-far ‖ 1)
```
