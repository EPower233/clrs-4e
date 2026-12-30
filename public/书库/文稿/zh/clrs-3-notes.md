# 本章注记

原版第 117–118 页 · [English](../en/clrs-3-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Knuth [\[259\]](clrs-bibliography-251.md#b8) 将 <em>O</em> 记号的起源追溯到 P. Bachmann 于 1892 年撰写的一本数论教材。E. Landau 在 1909 年为讨论素数的分布而发明了 <em>o</em> 记号。当时文献中普遍用 <em>O</em> 记号同时表示上界和下界，这种做法在技术上欠严谨，Knuth [\[265\]](clrs-bibliography-251.md#b14) 为纠正它而提倡使用 Ω 和 Θ 记号。正如本章前面所说，许多人在严格说来用 Θ 记号更确切的地方，仍然沿用 <em>O</em> 记号。[思考题 3-6](clrs-3-problems.md#b39) 中的软 O 记号 Õ 由 Babai、Luks 和 Seress [\[31\]](clrs-bibliography.md#b30) 引入，最初写作 <em>O</em> \~。现在有些作者将 Õ(g(n)) 定义为忽略关于 <em>g</em>(<em>n</em>) 的对数因子，而非关于 <em>n</em> 的对数因子。按这一定义，可以说 n2<sup>n</sup> = Õ(2<sup>n</sup>)，但按[思考题 3-6](clrs-3-problems.md#b39) 的定义，这一说法不成立。关于渐近记号的历史和发展的进一步讨论，见 Knuth \[259, 265\] 以及 Brassard 和 Bratley [\[70\]](clrs-bibliography-51.md#b19) 的著作。

<a id="b1"></a>

并非所有作者都以相同的方式定义渐近记号，不过各种定义在大多数常见情形下是一致的。有些定义还允许函数不满足渐近非负条件，只要它们的绝对值有适当的界即可。

<a id="b2"></a>

式 [(3.29)](clrs-3-3.md#b72) 由 Robbins [\[381\]](clrs-bibliography-351.md#b30) 给出。关于初等数学函数的其他性质，可以查阅任何一本优秀的数学参考书，如 Abramowitz 和 Stegun [\[1\]](clrs-bibliography.md#b0) 或 Zwillinger [\[468\]](clrs-bibliography-451.md#b17) 的著作，也可以查阅微积分教材，如 Apostol [\[19\]](clrs-bibliography.md#b18) 或 Thomas 等人 [\[433\]](clrs-bibliography-401.md#b32) 的著作。Knuth [\[259\]](clrs-bibliography-251.md#b8) 的著作以及 Graham、Knuth 和 Patashnik [\[199\]](clrs-bibliography-151.md#b48) 的著作中，都包含大量有关计算机科学中所用离散数学的内容。

<a id="b3"></a>

> [<sup>1</sup>](clrs-3-2.md#b6) 在集合记号中，冒号表示“使得”。
