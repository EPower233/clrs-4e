# 本章注记

原版第 283 页 · [English](../en/clrs-7-notes.md) · [目录](../目录.md)

<a id="b0"></a>

快速排序由 Hoare [\[219\]](clrs-bibliography-201.md#b18) 发明，他给出的 PARTITION 版本见[思考题 7-1](clrs-7-problems.md#b0)。据 Bentley \[51，第 117 页\] 记载，[第 7.1 节](clrs-7-1.md)给出的 PARTITION 过程出自 N. Lomuto。[第 7.4 节](clrs-7-4.md)的分析以 Motwani 和 Raghavan [\[336\]](clrs-bibliography-301.md#b35) 的分析为基础。有关实现细节及其影响，可参考 Sedgewick [\[401\]](clrs-bibliography-401.md#b0) 和 Bentley [\[51\]](clrs-bibliography-51.md#b0) 的著作。

<a id="b1"></a>

McIlroy [\[323\]](clrs-bibliography-301.md#b22) 展示了如何设计一个“致命对手”，由它生成一个数组，使得几乎任何快速排序实现都需要花费 Θ(<em>n</em><sup>2</sup>) 时间来对其排序。

<a id="b2"></a>

> [<sup>1</sup>](../../original/0.pdf#page=255) 要使数组 <em>A</em> 中各值互异这一假设成立，只需将每个输入值 <em>A</em>\[<em>i</em>\] 转换为有序对 (<em>A</em>\[<em>i</em>\], <em>i</em>)，并规定当 <em>A</em>\[<em>i</em>\] &lt; <em>A</em>\[<em>j</em>\] 或者当 <em>A</em>\[<em>i</em>\] = <em>A</em>\[<em>j</em>\] 且 <em>i</em> &lt; <em>j</em> 时，(<em>A</em>\[<em>i</em>\], <em>i</em>) &lt; (<em>A</em>\[<em>j</em>\], <em>j</em>)。这样做需要 Θ(<em>n</em>) 的额外空间，运行时间仅增加一个常数因子的开销。快速排序还有一些更实用的变体，即使元素不全相异，效果也很好。
