# Solution to Exercise 13.3-5

Source page 311 · [中文](../zh/clrs-sup-2-s-13-3-5.md) · [目录](../目录.md)

[Question](clrs-13-3.md#b53)

<a id="b0"></a>

If n &gt; 1, then the inserted node is not the root. In case 1, the node z that is inserted remains red. If case 3 occurs without coming from case 2, then the inserted node z remains red. If case 2 occurs, both the inserted node z and its parent are red. The original parent of z becomes the new z, and this node remains red after case 3.
