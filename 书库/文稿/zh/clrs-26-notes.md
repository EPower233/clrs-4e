# 本章注记

原版第 1023–1024 页 · [English](../en/clrs-26-notes.md) · [目录](../目录.md)

<a id="b0"></a>

多种形式的并行计算机和用于并行编程的算法模型已经存在多年。本书早期版本曾介绍排序网络和 PRAM（并行随机存取机）模型。数据并行模型 \[58, 217\] 是另一种流行的算法编程模型，其特点是以向量和矩阵运算为原语。顺序一致性的概念由 Lamport [\[275\]](clrs-bibliography-251.md#b24) 提出。

<a id="b1"></a>

Graham [\[197\]](clrs-bibliography-151.md#b46) 和 Brent [\[71\]](clrs-bibliography-51.md#b20) 证明了存在达到[定理 26.1](clrs-26-1.md#b55) 所给界的调度器。Eager、Zahorjan 和 Lazowska [\[129\]](clrs-bibliography-101.md#b28) 证明了任意贪心调度器都能达到这个界，并提出用工作量和跨度分析并行算法的方法（尽管他们当时使用的并非这两个名称）。Blelloch [\[57\]](clrs-bibliography-51.md#b6) 开发了一种用于数据并行编程的算法编程模型，以工作量和跨度（他称为“深度”）为基础。Blumofe 和 Leiserson [\[63\]](clrs-bibliography-51.md#b12) 给出了一种基于随机化“工作窃取”的任务并行计算分布式调度算法，并证明它能达到界 <em>E</em>\[<em>T</em><sub><em>P</em></sub>\] ≤ <em>T</em><sub>1</sub>/<em>P</em> + <em>O</em>(<em>T</em><sub>∞</sub>)。Arora、Blumofe 和 Plaxton [\[20\]](clrs-bibliography.md#b19) 以及 Blelloch、Gibbons 和 Matias [\[61\]](clrs-bibliography-51.md#b10) 也给出了可证明性能良好的任务并行计算调度算法。近年来的文献中有许多调度并行程序的算法和策略。

<a id="b2"></a>

并行伪代码和编程模型受到了 Cilk \[290, 291, 383, 396\] 的影响。开源项目 OpenCilk（www.opencilk.org）通过扩展 C 和 C++ 编程语言来支持 Cilk 编程。本章的所有并行算法都可以直接用 Cilk 编写。

<a id="b3"></a>

Lee [\[281\]](clrs-bibliography-251.md#b30) 以及 Bocchino、Adve、Adve 和 Snir [\[64\]](clrs-bibliography-51.md#b13) 表达了对非确定性并行程序的担忧。算法研究文献中提出了许多用于检测竞争以及扩充分叉–汇合模型以避免或安全地容纳各种非确定性的算法策略（例如，见 \[60, 85, 118, 140, 160, 282, 283, 412, 461\]）。Blelloch、Fineman、Gibbons 和 Shun [\[59\]](clrs-bibliography-51.md#b8) 表明，确定性并行算法通常能与相应的非确定性算法一样快，甚至更快。

<a id="b4"></a>

本章中的几个并行算法曾出现在 C. E. Leiserson 和 H. Prokop 未发表的讲义中，最初用 Cilk 实现。并行归并排序算法的灵感来自 Akl [\[12\]](clrs-bibliography.md#b11) 提出的一种算法。

<a id="b5"></a>

> [<sup>1</sup>](../../original/0.pdf#page=975) 在数学中，投影是一种幂等函数，即满足 <em>f</em> ○ <em>f</em> = <em>f</em> 的函数 <em>f</em>。这里，函数 <em>f</em> 将分叉–汇合程序的集合 𝒫 映射到串行程序的集合 𝒫<sub><em>S</em></sub> ⊂ 𝒫，这些串行程序本身也是没有并行性的分叉–汇合程序。对于分叉–汇合程序 <em>x</em> ∈ 𝒫，由于 <em>f</em> (<em>f</em> (<em>x</em>)) = <em>f</em> (<em>x</em>)，因此我们所定义的串行投影确实是数学意义上的投影。

<a id="b6"></a>

> [<sup>2</sup>](../../original/0.pdf#page=976) 在文献中也称为计算有向无环图。
