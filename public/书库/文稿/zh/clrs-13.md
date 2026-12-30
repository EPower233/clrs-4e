# 13 红黑树

原版第 442 页 · [English](../en/clrs-13.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-13-1.md#b0) · [手册](clrs-sup-2-l-13-1.md#b0)

参校 · 中文第 3 版 · 第13章 红黑树 · 第 188 页

<a id="b0"></a>

[第 12 章](clrs-12.md)已经说明，高度为 <em>h</em> 的二叉搜索树能在 <em>O</em>(<em>h</em>) 时间内支持任一基本动态集合操作，例如 SEARCH、PREDECESSOR、SUCCESSOR、MINIMUM、MAXIMUM、INSERT 和 DELETE。因此，搜索树高度较小时，集合操作很快。但若树的高度很大，集合操作可能并不比用链表实现时快。为了保证基本动态集合操作在最坏情况下只需 <em>O</em>(lg <em>n</em>) 时间，人们设计了许多种“平衡”的搜索树，红黑树就是其中之一。
