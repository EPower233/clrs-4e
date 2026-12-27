# 本章注记

原版第 1463–1465 页 · [English](../en/clrs-35-notes.md) · [目录](../目录.md)

<a id="b0"></a>

尽管几千年前人们就已知道一些不一定算出精确解的方法（例如计算 <em>π</em> 的近似值的方法），但近似算法的概念出现得晚得多。据 Hochbaum [\[221\]](clrs-bibliography-201.md#b20) 介绍，Garey、Graham 和 Ullman [\[175\]](clrs-bibliography-151.md#b24) 以及 Johnson [\[236\]](clrs-bibliography-201.md#b35) 将多项式时间近似算法的概念形式化。第一个这样的算法通常归功于 Graham [\[197\]](clrs-bibliography-151.md#b46)。

<a id="b1"></a>

自这些早期工作以来，人们已针对各种问题设计了数千种近似算法，这一领域的文献十分丰富。Ausiello 等人 [\[29\]](clrs-bibliography.md#b28)、Hochbaum [\[221\]](clrs-bibliography-201.md#b20)、Vazirani [\[446\]](clrs-bibliography-401.md#b45) 以及 Williamson 和 Shmoys [\[459\]](clrs-bibliography-451.md#b8) 的教材都专门研究近似算法，Shmoys [\[409\]](clrs-bibliography-401.md#b8) 以及 Klein 和 Young [\[256\]](clrs-bibliography-251.md#b5) 的综述也是如此。其他一些教材，如 Garey 和 Johnson [\[176\]](clrs-bibliography-151.md#b25) 以及 Papadimitriou 和 Steiglitz [\[353\]](clrs-bibliography-351.md#b2) 的著作，也用了相当大的篇幅介绍近似算法。Lawler、Lenstra、Rinnooy Kan 和 Shmoys [\[277\]](clrs-bibliography-251.md#b26) 主编的书以及 Gutin 和 Punnen [\[204\]](clrs-bibliography-201.md#b3) 主编的书，都对旅行商问题的近似算法和启发式方法做了详尽的论述。

<a id="b2"></a>

Papadimitriou 和 Steiglitz 将算法 APPROX-VERTEX-COVER 归功于 F. Gavril 和 M. Yannakakis。顶点覆盖问题得到了广泛的研究（Hochbaum [\[221\]](clrs-bibliography-201.md#b20) 列出了这个问题的 16 种不同的近似算法），但所有这些算法的近似比都至少为 2 − <em>o</em>(1)。

<a id="b3"></a>

算法 APPROX-TSP-TOUR 见 Rosenkrantz、Stearns 和 Lewis 的论文 [\[384\]](clrs-bibliography-351.md#b33)。Christofides 改进了这个算法，为满足三角不等式的旅行商问题给出了一个 3/2 近似算法。Arora [\[23\]](clrs-bibliography.md#b22) 和 Mitchell [\[330\]](clrs-bibliography-301.md#b29) 已经证明，如果各点位于欧几里得平面上，就存在多项式时间近似方案。[定理 35.3](clrs-35-2.md#b36) 由 Sahni 和 Gonzalez [\[392\]](clrs-bibliography-351.md#b41) 提出。

<a id="b4"></a>

算法 APPROX-SUBSET-SUM 及其分析大致借鉴了 Ibarra 和 Kim [\[234\]](clrs-bibliography-201.md#b33) 为背包问题和子集和问题设计的相关近似算法。

<a id="b5"></a>

[思考题 35-7](clrs-35-problems.md#b45) 是 Bienstock 和 McClosky [\[55\]](clrs-bibliography-51.md#b4) 关于背包型整数规划近似求解的一个更一般的结果的组合版本。

<a id="b6"></a>

Johnson [\[236\]](clrs-bibliography-201.md#b35) 的工作中隐含了求解 MAX-3-CNF 可满足性问题的随机化算法。带权顶点覆盖算法由 Hochbaum [\[220\]](clrs-bibliography-201.md#b19) 提出。[第 35.4 节](clrs-35-4.md)对随机化和线性规划在设计近似算法时的威力仅略作介绍。将这两种思想结合起来，就得到一种称为“随机舍入”的技巧。先把问题表述为整数线性规划，求解其线性规划松弛问题，再把解中的变量解释为概率，用这些概率来指导原问题的求解。Raghavan 和 Thompson [\[374\]](clrs-bibliography-351.md#b23) 最早使用了这一技巧，此后它又得到了许多应用（综述见 Motwani、Naor 和 Raghavan [\[335\]](clrs-bibliography-301.md#b34)）。近似算法领域还有其他一些值得注意的思想，包括原始对偶法（综述见 Goemans 和 Williamson [\[184\]](clrs-bibliography-151.md#b33)）、寻找稀疏割以用于分治算法 [\[288\]](clrs-bibliography-251.md#b37)，以及使用半定规划 [\[183\]](clrs-bibliography-151.md#b32)。

<a id="b7"></a>

正如[第 34 章](clrs-34.md)的本章注记中所说，概率可检验证明方面的成果为许多问题的可近似性给出了下界，其中包括本章讨论的几个问题。除那里列出的参考文献外，Arora 和 Lund 撰写的章节 [\[26\]](clrs-bibliography.md#b25) 也很好地介绍了概率可检验证明与各种问题的近似求解难度之间的关系。

<a id="b8"></a>

> [<sup>1</sup>](../../original/0.pdf#page=1424) 当近似比与 <em>n</em> 无关时，我们使用“近似比为 <em>ρ</em>”和“<em>ρ</em> 近似算法”这两种说法，以表明它不依赖于 <em>n</em>。
