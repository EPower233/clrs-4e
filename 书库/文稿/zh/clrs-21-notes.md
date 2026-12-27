# 本章注记

原版第 783–784 页 · [English](../en/clrs-21-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Tarjan [\[429\]](clrs-bibliography-401.md#b28) 综述了最小生成树问题，并提供了出色的进阶材料。Graham 和 Hell [\[198\]](clrs-bibliography-151.md#b47) 编写了最小生成树问题的发展史。

<a id="b1"></a>

据 Tarjan 考证，第一个最小生成树算法出自 O. Borůvka 于 1926 年发表的一篇论文。Borůvka 算法由[思考题 21-2](clrs-21-problems.md#b7) 中描述的 MST-REDUCE 过程迭代 <em>O</em>(lg <em>V</em>) 次构成。Kruskal 于 1956 年发表了 Kruskal 算法 [\[272\]](clrs-bibliography-251.md#b21)。通常所称的 Prim 算法确实由 Prim [\[367\]](clrs-bibliography-351.md#b16) 发明，不过 V. Jarník 早在 1930 年就已发明了这一算法。

<a id="b2"></a>

当 |<em>E</em>| = Ω(<em>V</em> lg <em>V</em>) 时，用斐波那契堆实现的 Prim 算法的运行时间为 <em>O</em>(<em>E</em>)。对于更稀疏的图，Fredman 和 Tarjan [\[156\]](clrs-bibliography-151.md#b5) 融合 Prim 算法、Kruskal 算法与 Borůvka 算法的思想，结合高级数据结构，给出了一个运行时间为 <em>O</em>(<em>E</em> lg\* <em>V</em>) 的算法。Gabow、Galil、Spencer 和 Tarjan [\[165\]](clrs-bibliography-151.md#b14) 改进了这个算法，使运行时间降至 <em>O</em>(<em>E</em> lg lg\* <em>V</em>)。Chazelle [\[83\]](clrs-bibliography-51.md#b32) 给出了一个运行时间为 <em>O</em>(<em>E</em> α̂(<em>E</em>, <em>V</em>)) 的算法，其中 α̂(<em>E</em>, <em>V</em>) 是 Ackermann 函数的反函数。（关于 Ackermann 函数及其反函数的简要讨论，见[第 19 章](clrs-19.md)的本章注记。）与以往的最小生成树算法不同，Chazelle 的算法没有采用贪心方法。Pettie 和 Ramachandran [\[356\]](clrs-bibliography-351.md#b5) 给出了一个基于预先计算的“最小生成树决策树”的算法，其运行时间也是 <em>O</em>(<em>E</em> α̂(<em>E</em>, <em>V</em>))。

<a id="b3"></a>

一个相关的问题是生成树验证，即给定图 <em>G</em> = (<em>V</em>, <em>E</em>) 和树 <em>T</em> ⊆ <em>E</em>，判定 <em>T</em> 是否为 <em>G</em> 的一棵最小生成树。King [\[254\]](clrs-bibliography-251.md#b3) 在 Komlós [\[269\]](clrs-bibliography-251.md#b18) 以及 Dixon、Rauch 和 Tarjan [\[120\]](clrs-bibliography-101.md#b19) 的早期工作基础上，给出了一个验证生成树的线性时间算法。

<a id="b4"></a>

上述算法都是确定性算法，均属于[第 8 章](clrs-8.md)介绍的基于比较的模型。Karger、Klein 和 Tarjan [\[243\]](clrs-bibliography-201.md#b42) 给出了一种期望运行时间为 <em>O</em>(<em>V</em> + <em>E</em>) 的随机化最小生成树算法。它使用递归的方式类似于[第 9.3 节](clrs-9-3.md)中线性时间选择算法的做法。先递归求解一个辅助问题，找出不可能属于任何最小生成树的一个边子集 <em>E</em>′，再对 <em>E</em> – <em>E</em>′ 做一次递归调用，找出最小生成树。该算法还采用了 Borůvka 算法和 King 的生成树验证算法中的思想。

<a id="b5"></a>

Fredman 和 Willard [\[158\]](clrs-bibliography-151.md#b7) 说明了如何用不基于比较的确定性算法在 <em>O</em>(<em>V</em> + <em>E</em>) 时间内找出一棵最小生成树。其算法假设数据是 <em>b</em> 位整数，计算机内存由可寻址的 <em>b</em> 位字组成。

<a id="b6"></a>

> [<sup>1</sup>](../../original/0.pdf#page=762) “最小生成树”是“权重最小的生成树”的简称。将 <em>T</em> 中的边数最小化没有意义，因为根据第 1169 页的[定理 B.2](clrs-b-5.md#b4)，所有生成树都恰有 |<em>V</em>| − 1 条边。
