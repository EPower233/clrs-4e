# 本章注记

原版第 549–551 页 · [English](../en/clrs-14-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Bellman [\[44\]](clrs-bibliography.md#b43) 于 1955 年开始系统研究动态规划，并于 1957 年出版了一部相关著作。动态规划和线性规划中的“规划”（programming）一词都指采用制表法求解。虽然更早以前人们就已知道一些包含动态规划思想的最优化技术，但 Bellman 为这一领域奠定了坚实的数学基础。

<a id="b1"></a>

Galil 和 Park [\[172\]](clrs-bibliography-151.md#b21) 按照表的大小以及每个表项所依赖的其他表项的数目，对动态规划算法进行分类。如果表的大小为 <em>O</em>(<em>n</em><sup><em>t</em></sup>)，且每个表项依赖于 <em>O</em>(<em>n</em><sup><em>e</em></sup>) 个其他表项，他们就称该动态规划算法为 <em>tD</em>/<em>eD</em> 型。例如，[第 14.2 节](clrs-14-2.md)的矩阵链乘法算法是 2<em>D</em>/1<em>D</em> 型，[第 14.4 节](clrs-14-4.md)的最长公共子序列算法是 2<em>D</em>/0<em>D</em> 型。

<a id="b2"></a>

第 378 页的 MATRIX-CHAIN-ORDER 算法由 Muraoka 和 Kuck [\[339\]](clrs-bibliography-301.md#b38) 提出。Hu 和 Shing \[230, 231\] 给出了一个在 <em>O</em>(<em>n</em> lg <em>n</em>) 时间内求解矩阵链乘法问题的算法。

<a id="b3"></a>

求解最长公共子序列问题的 <em>O</em>(<em>mn</em>) 时间算法似乎是一种在民间流传的算法。Knuth [\[95\]](clrs-bibliography-51.md#b44) 提出了 LCS 问题是否存在次二次时间算法这一问题。Masek 和 Paterson [\[316\]](clrs-bibliography-301.md#b15) 给出了肯定的回答，他们给出了一种运行时间为 <em>O</em>(<em>mn</em>/lg <em>n</em>) 的算法，其中 <em>n</em> ≤ <em>m</em>，且序列的元素取自一个大小有界的集合。对于任一元素在每个输入序列中至多出现一次的特殊情况，Szymanski [\[425\]](clrs-bibliography-401.md#b24) 说明了如何在 <em>O</em>((<em>n</em> + <em>m</em>) lg(<em>n</em> + <em>m</em>)) 时间内解决这个问题。其中许多结果都可推广到计算字符串编辑距离的问题（[思考题 14-5](clrs-14-problems.md#b14)）。

<a id="b4"></a>

Gilbert 和 Moore [\[181\]](clrs-bibliography-151.md#b30) 早期关于变长二进制编码的一篇论文给出了一种 <em>O</em>(<em>n</em><sup>3</sup>) 时间算法，该文的研究成果可用于在所有概率 <em>p</em><sub><em>i</em></sub> 均为 0 的情况下构造最优二叉搜索树。Aho、Hopcroft 和 Ullman [\[5\]](clrs-bibliography.md#b4) 介绍了[第 14.5 节](clrs-14-5.md)中的算法。伸展树 [\[418\]](clrs-bibliography-401.md#b17) 会根据查找请求调整树的结构，即使初始化时不提供查找频率，也能达到与最优界只相差常数因子的性能。[练习 14.5-4](clrs-14-5.md#b49) 出自 Knuth [\[264\]](clrs-bibliography-251.md#b13)。针对所有概率 <em>p</em><sub><em>i</em></sub> 均为 0 的情况，Hu 和 Tucker [\[232\]](clrs-bibliography-201.md#b31) 设计了一种使用 <em>O</em>(<em>n</em><sup>2</sup>) 时间和 <em>O</em>(<em>n</em>) 空间的算法。随后，Knuth [\[261\]](clrs-bibliography-251.md#b10) 把时间降到了 <em>O</em>(<em>n</em> lg <em>n</em>)。

<a id="b5"></a>

[思考题 14-8](clrs-14-problems.md#b42) 出自 Avidan 和 Shamir [\[30\]](clrs-bibliography.md#b29)，他们在网上发布了一段精彩的视频，演示了这种图像压缩技术。

<a id="b6"></a>

> [<sup>1</sup>](../../original/0.pdf#page=483) 若要求按长度单调递增的次序切下各段，需要考虑的方案就会少一些。当 <em>n</em> = 4 时，只有 5 种这样的方案，即[图 14.2](clrs-14-1.md#b8) 中的 (a)、(b)、(c)、(e) 和 (h)。这种方案数称为分拆函数，近似等于 $e^{\pi\sqrt{2n/3}}/4n\sqrt3$。这个量虽然小于 2<sup><em>n</em>−1</sup>，但仍远大于 <em>n</em> 的任何多项式。这里就不沿这个方向继续探讨了。

<a id="b7"></a>

> [<sup>2</sup>](../../original/0.pdf#page=488) 术语“memoization”并非“memorization”的误拼。“memoization”一词来自“memo”（备忘录），因为这项技术的做法就是把一个值记录下来，留待以后查用。

<a id="b8"></a>

> [<sup>3</sup>](../../original/0.pdf#page=495) [第 4.1 节](clrs-4-1.md)和[第 4.2 节](clrs-4-2.md)中的三种方法都不能直接使用，因为它们只适用于方阵。

<a id="b9"></a>

> [<sup>4</sup>](../../original/0.pdf#page=501) 其中 $\binom n2$ 这一项统计了满足 <em>i</em> &lt; <em>j</em> 的所有数对。由于 <em>i</em> 和 <em>j</em> 可能相等，还需加上 <em>n</em> 这一项。

<a id="b10"></a>

> [<sup>5</sup>](../../original/0.pdf#page=510) 我们用“无权”一词将本问题与边带权的最短路径问题区分开来，后者将在[第 22 章](clrs-22.md)和第 [23](../../original/0.pdf#page=838) 章介绍。无权问题可以用[第 20 章](clrs-20.md)的广度优先搜索技术求解。

<a id="b11"></a>

> [<sup>6</sup>](../../original/0.pdf#page=513) 动态规划要求子问题既相互独立又相互重叠，这似乎有些奇怪。两项要求听起来可能互相矛盾，其实它们描述的是两个不同的概念，并非同一坐标轴上的两个点。对于同一个问题的两个子问题，若它们不共享资源，就说它们相互独立。若两个子问题实际上是同一个子问题，只是分别作为不同问题的子问题出现，就说它们相互重叠。

<a id="b12"></a>

> [<sup>7</sup>](../../original/0.pdf#page=517) 这种方法的前提是，你知道子问题参数的所有可能取值构成的集合，并且已经建立了表中位置与子问题之间的对应关系。另一种更通用的做法是用子问题的参数作为键，通过散列实现备忘。

<a id="b13"></a>

> [<sup>8</sup>](../../original/0.pdf#page=529) 如果文章的主题是古罗马，你或许会希望 naumachia 一词出现在靠近根的位置。

<a id="b14"></a>

> [<sup>9</sup>](../../original/0.pdf#page=529) 没错，naumachia 在拉脱维亚语中确实有对应的词，即 nomačija。

<a id="b15"></a>

> [<sup>10</sup>](../../original/0.pdf#page=548) 虽然棒球队有九个位置，但 <em>N</em> 并不一定等于 9，因为有些总经理对位置有自己的划分方法。例如，一位总经理可能把右投手和左投手看成不同的“位置”，也可能把先发投手、长中继投手（能投好几局的后援投手）和短中继投手（通常最多只投一局的后援投手）分别视为不同的“位置”。

<a id="b16"></a>

> [<sup>11</sup>](../../original/0.pdf#page=549) 棒球统计分析学将统计分析应用于棒球比赛记录，提供了多种比较球员个人相对价值的方法。
