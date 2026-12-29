# Solution to Exercise 12.2-8

Source page 285 · [中文](../zh/clrs-sup-2-s-12-2-8.md) · [目录](../目录.md)

[Question](clrs-12-2.md#b37)

<a id="b0"></a>

Denote the starting node by x and its kth successor, where the series of calls to `TREE-SUCCESSOR` winds up, by y. Let node z be the lowest common ancestor of x and y. Since successive calls to `TREE-SUCCESSOR` perform an inorder walk, each node is visited at most three times. Either a node is one of the first k successors of x or it is not. If it is, then the time to visit it is O(k). If not, then the node is either on the path from x to z or the path from z to y. The total lengths on these two paths is at most 2h, so that the time spent visiting nodes not among the first k successors of x is O(h). Thus, the total time for k successive calls to `TREE-SUCCESSOR` is O(k + h).
