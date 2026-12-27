# 本章注记

原版第 1130–1131 页 · [English](../en/clrs-29-notes.md) · [目录](../目录.md)

<a id="b0"></a>

本章只是初步探讨了线性规划这一广阔领域。有许多专门论述线性规划的书籍，包括 Chvátal [\[94\]](clrs-bibliography-51.md#b43)、Gass [\[178\]](clrs-bibliography-151.md#b27)、Karloff [\[246\]](clrs-bibliography-201.md#b45)、Schrijver [\[398\]](clrs-bibliography-351.md#b47) 和 Vanderbei [\[444\]](clrs-bibliography-401.md#b43) 的著作。许多其他书籍也很好地介绍了线性规划，其中包括 Papadimitriou 和 Steiglitz [\[353\]](clrs-bibliography-351.md#b2) 以及 Ahuja、Magnanti 和 Orlin [\[7\]](clrs-bibliography.md#b6) 的著作。本章的介绍借鉴了 Chvátal 的处理方法。

<a id="b1"></a>

求解线性规划的单纯形算法由 G. Dantzig 于 1947 年发明。不久之后，研究人员就发现了如何将多个领域中的许多问题表述为线性规划并用单纯形算法求解。由此，线性规划的应用蓬勃发展，多种算法也随之发展起来。单纯形算法的各种变体至今仍是求解线性规划问题最常用的方法。许多文献都介绍了这段历史，包括 [\[94\]](clrs-bibliography-51.md#b43) 和 [\[246\]](clrs-bibliography-201.md#b45) 中的注记。

<a id="b2"></a>

椭球算法是第一个求解线性规划的多项式时间算法，由 L. G. Khachian 于 1979 年提出。该算法以 N. Z. Shor、D. B. Judin 和 A. S. Nemirovskii 早先的工作为基础。Grötschel、Lovász 和 Schrijver [\[201\]](clrs-bibliography-201.md#b0) 介绍了如何用椭球算法求解组合优化中的多种问题。迄今为止，在实际应用中，椭球算法似乎还不足以与单纯形算法竞争。

<a id="b3"></a>

Karmarkar 的论文 [\[247\]](clrs-bibliography-201.md#b46) 描述了第一个内点算法。后来许多研究人员也设计了内点算法。Goldfarb 和 Todd 的文章 [\[189\]](clrs-bibliography-151.md#b38) 以及 Ye 的著作 [\[463\]](clrs-bibliography-451.md#b12) 都对此作了很好的综述。

<a id="b4"></a>

对单纯形算法的分析仍是一个活跃的研究领域。V. Klee 和 G. J. Minty 构造了一个例子，在该例中单纯形算法要经过 2<sup><em>n</em></sup> − 1 次迭代。单纯形算法在实践中通常表现良好，许多研究人员都尝试为这一经验观察提供理论依据。K. H. Borgwardt 开创、随后由许多人继续开展的一系列研究表明，在对输入作某些概率假设的条件下，单纯形算法能在期望多项式时间内收敛。Spielman 和 Teng [\[421\]](clrs-bibliography-401.md#b20) 在这方面取得了进展，引入了“算法的平滑分析”，并将其应用于单纯形算法。

<a id="b5"></a>

已知单纯形算法在某些特殊情况下能够高效运行。尤其值得注意的是网络单纯形算法，即专门用于网络流问题的单纯形算法。对于某些网络问题，包括最短路径、最大流和最小费用流问题，网络单纯形算法的变体可以在多项式时间内运行。例如，参见 Orlin 的文章 [\[349\]](clrs-bibliography-301.md#b48) 及其中引用的文献。

<a id="b6"></a>

> [<sup>1</sup>](../../original/0.pdf#page=1104) 凸区域的一个直观定义是，对于区域内任意两点，连接它们的线段上的所有点也都在该区域内。
