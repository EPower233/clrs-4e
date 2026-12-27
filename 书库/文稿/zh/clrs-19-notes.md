# 本章注记

原版第 713–714 页 · [English](../en/clrs-19-notes.md) · [目录](../目录.md)

<a id="b0"></a>

不相交集合数据结构的许多重要成果至少有一部分应归功于 R. E. Tarjan。Tarjan \[427, 429\] 利用聚合分析，首次以增长极其缓慢的 Ackermann 函数的反函数 α̂(m, n) 给出了一个紧上界。（[第 19.4 节](clrs-19-4.md)给出的函数 <em>A</em><sub><em>k</em></sub>(<em>j</em>) 类似于 Ackermann 函数，函数 <em>α</em>(<em>n</em>) 类似于 α̂(m, n)。对所有可以想象到的 <em>m</em> 和 <em>n</em> 的取值，<em>α</em>(<em>n</em>) 和 α̂(m, n) 都至多为 4。）更早以前，Hopcroft 和 Ullman \[5, 227\] 已经证明了上界 <em>O</em>(<em>m</em> lg\* <em>n</em>)。[第 19.4 节](clrs-19-4.md)的论述改编自 Tarjan [\[431\]](clrs-bibliography-401.md#b30) 后来的一项分析，该分析以 Kozen [\[270\]](clrs-bibliography-251.md#b19) 的分析为基础。Harfst 和 Reingold [\[209\]](clrs-bibliography-201.md#b8) 采用势能法给出了 Tarjan 早期所得界的另一种证明。

<a id="b1"></a>

Tarjan 和 van Leeuwen [\[432\]](clrs-bibliography-401.md#b31) 讨论了路径压缩启发式策略的几种变体，其中包括“一趟法”，其性能的常数因子有时优于两趟法。与 Tarjan 早先对基本路径压缩启发式策略的分析一样，Tarjan 和 van Leeuwen 采用的也是聚合分析。Harfst 和 Reingold [\[209\]](clrs-bibliography-201.md#b8) 后来说明，只需稍微改动势函数，就能将他们对路径压缩的分析应用于这些一趟法变体。Goel 等人 [\[182\]](clrs-bibliography-151.md#b31) 证明，随机链接不相交集合树与按秩合并的渐近运行时间相同。Gabow 和 Tarjan [\[166\]](clrs-bibliography-151.md#b15) 证明，在某些应用中，可以使不相交集合操作在 <em>O</em>(<em>m</em>) 时间内完成。

<a id="b2"></a>

Tarjan [\[428\]](clrs-bibliography-401.md#b27) 证明，在满足某些技术条件的任意不相交集合数据结构上执行操作，所需时间的下界为 Ω(m α̂(m, n))。后来 Fredman 和 Saks [\[155\]](clrs-bibliography-151.md#b4) 推广了这个下界，证明最坏情况下必须访问 Ω(m α̂(m, n)) (lg <em>n</em>) 位的存储字。
