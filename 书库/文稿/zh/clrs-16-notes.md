# 本章注记

原版第 627–628 页 · [English](../en/clrs-16-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Aho、Hopcroft 和 Ullman [\[5\]](clrs-bibliography.md#b4) 使用聚合分析确定了不相交集合森林上各种操作的运行时间。[第 19 章](clrs-19.md)将用势能法分析这一数据结构。Tarjan [\[430\]](clrs-bibliography-401.md#b29) 综述了摊还分析中的记账法和势能法，并介绍了若干应用。他将记账法归功于多位作者，包括 M. R. Brown、R. E. Tarjan、S. Huddleston 和 K. Mehlhorn，将势能法归功于 D. D. Sleator。“摊还”一词由 D. D. Sleator 和 R. E. Tarjan 提出。

<a id="b1"></a>

势函数也可用于证明某些类型的问题的下界。对问题的每种配置，定义一个将该配置映射为实数的势函数。然后确定初始配置的势能 Φ<sub>init</sub>、最终配置的势能 Φ<sub>final</sub> 以及任一步骤引起的最大势能变化量 ΔΦ<sub>max</sub>。这样，所需的步骤数就至少为 |Φ<sub>final</sub> − Φ<sub>init</sub>| / |ΔΦ<sub>max</sub>|。Cormen、Sundquist 和 Wisniewski [\[105\]](clrs-bibliography-101.md#b4)、Floyd [\[146\]](clrs-bibliography-101.md#b45) 以及 Aggarwal 和 Vitter [\[3\]](clrs-bibliography.md#b2) 的著作中都有用势函数证明 I/O 复杂度下界的例子。Krumme、Cybenko 和 Venkataraman [\[271\]](clrs-bibliography-251.md#b20) 用势函数证明了消息互传问题的下界。在这个问题中，图中每个顶点都要将其独有的一条消息传给所有其他顶点。

<a id="b2"></a>

> [<sup>1</sup>](../../original/0.pdf#page=609) 在某些情况下，例如使用开放寻址散列表时，最好在表的装载因子达到某个严格小于 1 的常数时就将表视为已满。（见[练习 16.4-2](clrs-16-4.md#b79)。）
