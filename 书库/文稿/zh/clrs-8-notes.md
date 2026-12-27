# 本章注记

原版第 310–311 页 · [English](../en/clrs-8-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Ford 和 Johnson [\[150\]](clrs-bibliography-101.md#b49) 引入了研究比较排序的决策树模型。Knuth 关于排序的综合性专著 [\[261\]](clrs-bibliography-251.md#b10) 讨论了排序问题的许多变体，也介绍了这里给出的排序复杂度的信息论下界。Ben-Or [\[46\]](clrs-bibliography.md#b45) 利用推广的决策树模型研究了排序的下界。

<a id="b1"></a>

据 Knuth 记载，H. H. Seward 于 1954 年发明了计数排序，并提出了将计数排序与基数排序结合起来的想法。从最低有效位开始的基数排序似乎是一种在机械式卡片分类机操作员之间广为流传的算法。据 Knuth 考证，最早公开提及这一方法的是 L. J. Comrie 于 1929 年撰写的一份介绍穿孔卡片设备的文献。桶排序自 1956 年 Isaac 和 Singleton [\[235\]](clrs-bibliography-201.md#b34) 提出其基本思想以来，一直沿用至今。

<a id="b2"></a>

Munro 和 Raman [\[338\]](clrs-bibliography-301.md#b37) 给出了一种稳定的排序算法，它在最坏情况下进行 <em>O</em>(<em>n</em><sup>1+<em>ϵ</em></sup>) 次比较，其中 0 &lt; <em>ϵ</em> ≤ 1 为任意固定常数。尽管任何运行时间为 <em>O</em>(<em>n</em> lg <em>n</em>) 的算法所做的比较都更少，但 Munro 和 Raman 的算法只移动 <em>O</em>(<em>n</em>) 次数据，而且能原地排序。

<a id="b3"></a>

许多研究人员都考虑过如何在 <em>o</em>(<em>n</em> lg <em>n</em>) 时间内对 <em>n</em> 个 <em>b</em> 位整数排序。人们取得了若干肯定的结果，各自对计算模型所做的假设以及对算法所加的限制略有不同。所有结果都假设计算机内存被划分为可寻址的 <em>b</em> 位字。Fredman 和 Willard [\[157\]](clrs-bibliography-151.md#b6) 引入了融合树这种数据结构，用它在 <em>O</em>(<em>n</em> lg <em>n</em>/lg lg <em>n</em>) 时间内对 <em>n</em> 个整数排序。后来，Andersson [\[17\]](clrs-bibliography.md#b16) 将这个时间界改进到 O(n√(lg n))。这些算法需要使用乘法和若干预先算好的常数。Andersson、Hagerup、Nilsson 和 Raman [\[18\]](clrs-bibliography.md#b17) 说明了如何在不使用乘法的情况下，在 <em>O</em>(<em>n</em> lg lg <em>n</em>) 时间内对 <em>n</em> 个整数排序，但他们的方法所需的存储空间可能无法用 <em>n</em> 的函数给出上界。借助乘法散列，可以将所需的存储空间降到 <em>O</em>(<em>n</em>)，但这时运行时间的最坏情况界 <em>O</em>(<em>n</em> lg lg <em>n</em>) 就变成了期望时间界。Thorup [\[434\]](clrs-bibliography-401.md#b33) 推广了 Andersson [\[17\]](clrs-bibliography.md#b16) 的指数搜索树，给出了一个时间复杂度为 <em>O</em>(<em>n</em>(lg lg <em>n</em>)<sup>2</sup>) 的排序算法，无须使用乘法或随机化，只用线性空间。Han [\[207\]](clrs-bibliography-201.md#b6) 将这些技术与一些新思路相结合，把排序的时间界改进到了 <em>O</em>(<em>n</em> lg lg <em>n</em> lg lg lg <em>n</em>)。 尽管这些算法在理论上取得了重大突破，但它们都相当复杂，目前看来在实践中还很难与现有的排序算法竞争。

<a id="b4"></a>

[思考题 8-7](clrs-8-problems.md#b45) 中的列排序算法由 Leighton [\[286\]](clrs-bibliography-251.md#b35) 提出。

<a id="b5"></a>

> [<sup>1</sup>](../../original/0.pdf#page=295) 选取 <em>r</em> = ⌊lg <em>n</em>⌋ 的前提是 <em>n</em> &gt; 1。如果 <em>n</em> ≤ 1，就没有什么需要排序了。
