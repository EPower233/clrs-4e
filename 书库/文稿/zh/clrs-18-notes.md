# 本章注记

原版第 682 页 · [English](../en/clrs-18-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Knuth [\[261\]](clrs-bibliography-251.md#b10)、Aho、Hopcroft 和 Ullman [\[5\]](clrs-bibliography.md#b4) 以及 Sedgewick 和 Wayne [\[402\]](clrs-bibliography-401.md#b1) 进一步讨论了各种平衡树方案和 B 树。Comer [\[99\]](clrs-bibliography-51.md#b48) 对 B 树做了全面综述。Guibas 和 Sedgewick [\[202\]](clrs-bibliography-201.md#b1) 讨论了包括红黑树和 2-3-4 树在内的各种平衡树方案之间的关系。

<a id="b1"></a>

1970 年，J. E. Hopcroft 发明了 2-3 树，这是 B 树和 2-3-4 树的前身，其中每个内部结点都有两个或 3 个孩子。Bayer 和 McCreight [\[39\]](clrs-bibliography.md#b38) 于 1972 年提出 B 树，但没有解释选择这个名称的原因。

<a id="b2"></a>

Bender、Demaine 和 Farach-Colton [\[47\]](clrs-bibliography.md#b46) 研究了如何在存储器层次结构的影响下使 B 树仍保持良好性能。他们的缓存无关算法无须明确知道存储器层次结构中数据传输的大小就能高效工作。

<a id="b3"></a>

> [<sup>1</sup>](../../original/0.pdf#page=656) 标明磁盘容量时，1 太字节是 1 万亿字节，而非 2<sub>40</sub> 字节。

<a id="b4"></a>

> [<sup>2</sup>](../../original/0.pdf#page=658) 固态硬盘（SSD）的时延也比主存大，也按块访问数据。

<a id="b5"></a>

> [<sup>3</sup>](../../original/0.pdf#page=662) B 树的另一种常见变体称为 <strong><em>B</em></strong><sup><strong>\*</strong></sup> 树，要求每个内部结点的占用率至少为 2/3，而普通 B 树只要求至少半满。
