# Chapter notes

原版第 682 页 · [中文](../zh/clrs-18-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Knuth [\[261\]](clrs-bibliography-251.md#b10), Aho, Hopcroft, and Ullman [\[5\]](clrs-bibliography.md#b4), and Sedgewick and Wayne [\[402\]](clrs-bibliography-401.md#b1) give further discussions of balanced-tree schemes and B-trees. Comer [\[99\]](clrs-bibliography-51.md#b48) provides a comprehensive survey of B-trees. Guibas and Sedgewick [\[202\]](clrs-bibliography-201.md#b1) discuss the relationships among various kinds of balanced-tree schemes, including red-black trees and 2-3-4 trees.

<a id="b1"></a>

In 1970, J. E. Hopcroft invented 2-3 trees, a precursor to B-trees and 2-3-4 trees, in which every internal node has either two or three children. Bayer and McCreight [\[39\]](clrs-bibliography.md#b38) introduced B-trees in 1972 with no explanation of their choice of name.

<a id="b2"></a>

Bender, Demaine, and Farach-Colton [\[47\]](clrs-bibliography.md#b46) studied how to make B-trees perform well in the presence of memory-hierarchy effects. Their <strong><em>cache-oblivious</em></strong> algorithms work efficiently without explicitly knowing the data transfer sizes within the memory hierarchy.

<a id="b3"></a>

> [<sup>1</sup>](../../original/0.pdf#page=656) When specifying disk capacities, one terabyte is one trillion bytes, rather than 2<sub>40</sub> bytes.

<a id="b4"></a>

> [<sup>2</sup>](../../original/0.pdf#page=658) SSDs also exhibit greater latency than main memory and access data in blocks.

<a id="b5"></a>

> [<sup>3</sup>](../../original/0.pdf#page=662) Another common variant on a B-tree, known as a <strong><em>B</em></strong><sup><strong>\*</strong></sup><strong>-<em>tree</em></strong>, requires each internal node to be at least 2/3 full, rather than at least half full, as a B-tree requires.
