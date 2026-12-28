# Chapter notes

Source page 441 · [中文](../zh/clrs-12-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Knuth [\[261\]](clrs-bibliography-251.md#b10) contains a good discussion of simple binary search trees as well as many variations. Binary search trees seem to have been independently discovered by a number of people in the late 1950s. Radix trees are often called “tries,” which comes from the middle letters in the word <em>retrieval</em>. Knuth [\[261\]](clrs-bibliography-251.md#b10) also discusses them.

<a id="b1"></a>

Many texts, including the first two editions of this book, describe a somewhat simpler method of deleting a node from a binary search tree when both of its children are present. Instead of replacing node <em>z</em> by its successor <em>y</em>, delete node <em>y</em> but copy its key and satellite data into node <em>z</em>. The downside of this approach is that the node actually deleted might not be the node passed to the delete procedure. If other components of a program maintain pointers to nodes in the tree, they could mistakenly end up with “stale” pointers to nodes that have been deleted. Although the deletion method presented in this edition of this book is a bit more complicated, it guarantees that a call to delete node <em>z</em> deletes node <em>z</em> and only node <em>z</em>.

<a id="b2"></a>

[Section 14.5](clrs-14-5.md) will show how to construct an optimal binary search tree when you know the search frequencies before constructing the tree. That is, given the frequencies of searching for each key and the frequencies of searching for values that fall between keys in the tree, a set of searches in the constructed binary search tree examines the minimum number of nodes.
