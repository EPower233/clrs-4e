# 本章注记

原版第 962–963 页 · [English](../en/clrs-25-notes.md) · [目录](../目录.md)

<a id="b0"></a>

匹配算法有着悠久的历史，在算法设计与分析的许多突破中发挥了核心作用。Lovász 和 Plummer [\[306\]](clrs-bibliography-301.md#b5) 的著作是研究匹配问题的优秀参考书，Ahuja、Magnanti 和 Orlin [\[10\]](clrs-bibliography.md#b9) 的著作中讨论匹配的章节也列出了大量参考文献。

<a id="b1"></a>

Hopcroft-Karp 算法由 Hopcroft 和 Karp [\[224\]](clrs-bibliography-201.md#b23) 提出。Madry [\[308\]](clrs-bibliography-301.md#b7) 给出了一个运行时间为 <em>Õ</em>(<em>E</em><sup>10/7</sup>) 的算法，对于稀疏图，它的渐近速度快于 Hopcroft-Karp 算法。

<a id="b2"></a>

[推论 25.4](clrs-25-1.md#b23) 由 Berge [\[53\]](clrs-bibliography-51.md#b2) 提出，对非二分图也成立。一般图中的匹配问题需要更复杂的算法。第一个多项式时间算法由 Edmonds [\[130\]](clrs-bibliography-101.md#b29) 提出，运行时间为 <em>O</em>(<em>V</em> <sup>4</sup>)（他在同一篇论文中还引入了多项式时间算法的概念）。与二分图的情形一样，该算法也使用增广路径，不过，在一般图中寻找增广路径的算法比二分图中的更复杂。随后又出现了几种 O(√V E) 时间算法，包括 Gabow 和 Tarjan [\[168\]](clrs-bibliography-151.md#b17) 作为带权匹配算法的一部分提出的算法，以及 Gabow [\[164\]](clrs-bibliography-151.md#b13) 提出的一种更简单的算法。

<a id="b3"></a>

Bondy 和 Murty [\[67\]](clrs-bibliography-51.md#b16) 的书中介绍了匈牙利算法，该算法以 Kuhn [\[273\]](clrs-bibliography-251.md#b22) 和 Munkres [\[337\]](clrs-bibliography-301.md#b36) 的工作为基础。Kuhn 采用“匈牙利算法”这一名称，是因为该算法源于匈牙利数学家 D. Kőnig 和 J. Egervéry 的研究。这是原始–对偶算法的早期例子之一。当边权为 0 到 <em>W</em> 之间的整数时，Gabow 和 Tarjan [\[167\]](clrs-bibliography-151.md#b16) 给出了一种更快的算法，其运行时间为 O(√V E log(VW))。Duan、Pettie 和 Su [\[127\]](clrs-bibliography-101.md#b26) 给出了求一般图中最大权重匹配的算法，具有相同的时间界。

<a id="b4"></a>

稳定婚姻问题最早由 Gale 和 Shapley [\[169\]](clrs-bibliography-151.md#b18) 定义和分析。稳定婚姻问题有许多变体。要了解这些变体的分类和求解方法，可以参考 Gusfield 和 Irving [\[203\]](clrs-bibliography-201.md#b2)、Knuth [\[266\]](clrs-bibliography-251.md#b15) 以及 Manlove [\[313\]](clrs-bibliography-301.md#b12) 的著作。

<a id="b5"></a>

> [<sup>1</sup>](../../original/0.pdf#page=927) 完全二分图的定义与第 1167 页给出的完全图的定义不同，因为在二分图中，<em>L</em> 内部的顶点之间没有边，<em>R</em> 内部的顶点之间也没有边。

<a id="b6"></a>

> [<sup>2</sup>](../../original/0.pdf#page=927) 尽管婚姻观念在变化，传统上还是从异性婚姻的角度来看待稳定婚姻问题。
