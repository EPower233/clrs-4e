# 13 Red-Black Trees

Source page 442 · [中文](../zh/clrs-13.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-13-1.md#b0) · [Manual](clrs-sup-2-l-13-1.md#b0)

参校 · 中文第 3 版 · 第13章 红黑树 · 第 188 页

<a id="b0"></a>

[Chapter 12](clrs-12.md) showed that a binary search tree of height <em>h</em> can support any of the basic dynamic-set operations—such as SEARCH, PREDECESSOR, SUCCESSOR, MINIMUM, MAXIMUM, INSERT, and DELETE—in <em>O</em>(<em>h</em>) time. Thus, the set operations are fast if the height of the search tree is small. If its height is large, however, the set operations may run no faster than with a linked list. Red-black trees are one of many search-tree schemes that are “balanced” in order to guarantee that basic dynamic-set operations take <em>O</em>(lg <em>n</em>) time in the worst case.
