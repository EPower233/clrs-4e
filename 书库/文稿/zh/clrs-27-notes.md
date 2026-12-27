# 本章注记

原版第 1058–1059 页 · [English](../en/clrs-27-notes.md) · [目录](../目录.md)

<a id="b0"></a>

在线算法广泛应用于许多领域。Borodin 和 El-Yaniv [\[68\]](clrs-bibliography-51.md#b17) 的教材、Fiat 和 Woeginger [\[142\]](clrs-bibliography-101.md#b41) 主编的综述文集以及 Albers [\[14\]](clrs-bibliography.md#b13) 的综述都是很好的入门资料。

<a id="b1"></a>

Sleator 和 Tarjan \[416, 417\] 在早期研究摊还分析时，分析了[第 27.2 节](clrs-27-2.md)中的移至表头启发式策略。这条规则在实践中效果相当好。

<a id="b2"></a>

在线缓存的竞争分析也源自 Sleator 和 Tarjan [\[417\]](clrs-bibliography-401.md#b16) 的工作。随机化标记算法由 Fiat 等人 [\[141\]](clrs-bibliography-101.md#b40) 提出并分析。Young [\[464\]](clrs-bibliography-451.md#b13) 综述了在线缓存和分页算法，Buchbinder 和 Naor [\[76\]](clrs-bibliography-51.md#b25) 综述了原始–对偶在线算法。

<a id="b3"></a>

有些特定类型的在线算法还有其他名称。动态图算法是作用在图上的在线算法，每一步都会修改一个顶点或一条边。通常是插入或删除一个顶点或一条边，或改变某个关联属性，如边的权重。有些图问题在图每次发生变化后都需要重新求解，而好的动态图算法无需从头求解。例如，在插入和删除边的过程中，每当图发生变化，就重新计算最小生成树。[练习 21.2-8](clrs-21-2.md#b37) 问的正是这样一个问题。对最短路径、连通性或匹配等其他图算法，也可以提出类似的问题。这一领域的第一篇论文通常归功于 Even 和 Shiloach [\[138\]](clrs-bibliography-101.md#b37)，他们研究了在不断从图中删除边的过程中如何维护一棵最短路径树。此后已有数百篇论文发表。Demetrescu 等人 [\[110\]](clrs-bibliography-101.md#b9) 综述了动态图算法的早期进展。

<a id="b4"></a>

对于海量数据集，输入数据可能太多，无法全部存储。流式算法通过要求算法所用的内存远小于输入规模来模拟这种情形。例如，可能有一个包含 <em>n</em> 个顶点和 <em>m</em> 条边的图，其中 <em>m</em> ≫ <em>n</em>，但允许使用的内存可能只有 <em>O</em>(<em>n</em>)。又如，可能有 <em>n</em> 个数，但允许使用的内存只有 <em>O</em>(lg <em>n</em>) 或 O(√n)。衡量流式算法时，除了算法的运行时间外，还要考虑扫描数据的遍数。McGregor [\[322\]](clrs-bibliography-301.md#b21) 综述了用于图的流式算法，Muthukrishnan [\[341\]](clrs-bibliography-301.md#b40) 则综述了一般的流式算法。

<a id="b5"></a>

> [<sup>1</sup>](../../original/0.pdf#page=1032) [第 19.3 节](clrs-19-3.md)的路径压缩启发式策略与 MOVE-TO-FRONT 类似，不过更准确地说，它是“移至紧随表头的位置”。与双向链表上的 MOVE-TO-FRONT 不同，路径压缩可以把多个元素移到“紧随表头的位置”。

<a id="b6"></a>

> [<sup>2</sup>](../../original/0.pdf#page=1055) 这本书很重。不建议你背着它去长途徒步旅行。

<a id="b7"></a>

> [<sup>3</sup>](../../original/0.pdf#page=1056) 如果你正纳闷这个问题与牛有什么关系，那是因为有些研究它的论文把问题描述为一头牛在寻找可以吃草的牧场。
