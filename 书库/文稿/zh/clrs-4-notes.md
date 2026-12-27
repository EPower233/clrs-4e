# 本章注记

原版第 181–183 页 · [English](../en/clrs-4-notes.md) · [目录](../目录.md)

<a id="b0"></a>

作为一种算法设计技术，分治法至少可以追溯到 Karatsuba 和 Ofman [\[242\]](clrs-bibliography-201.md#b41) 于 1962 年发表的一篇论文，但其实际使用时间可能更早。据 Heideman、Johnson 和 Burrus [\[211\]](clrs-bibliography-201.md#b10) 记载，C. F. Gauss 在 1805 年就设计出了第一个快速傅里叶变换算法。高斯的方案将问题分解成规模较小的子问题，再把子问题的解合并起来。

<a id="b1"></a>

斯特拉森算法 [\[424\]](clrs-bibliography-401.md#b23) 在 1969 年问世时引起了轰动。在此之前，很少有人想到会有算法在渐近意义上比基本的 MATRIX-MULTIPLY 过程更快。不久之后，S. Winograd 在仍然只做 7 次子矩阵乘法的情况下，将子矩阵加法的次数从 18 次减至 15 次。Winograd 似乎从未发表过这一改进（文献中也常常误引），它也许能提高该方法的实用性，但并不影响其渐近性能。Probert [\[368\]](clrs-bibliography-351.md#b17) 描述了 Winograd 的算法，并证明在使用 7 次乘法时，最少也要做 15 次加法。

<a id="b2"></a>

斯特拉森给出的矩阵乘法的界 Θ(<em>n</em><sup>lg 7</sup>) = <em>O</em>(<em>n</em><sup>2.81</sup>) 一直保持到 1987 年。那一年，Coppersmith 和 Winograd [\[103\]](clrs-bibliography-101.md#b2) 取得重大进展，利用一种基于张量积的算法将时间界改进到 <em>O</em>(<em>n</em><sup>2.376</sup>)，这种算法在数学上十分精妙，却极不实用。此后又过了约 25 年，这个渐近上界才再次得到改进。2012 年，Vassilevska Williams [\[445\]](clrs-bibliography-401.md#b44) 将它改进到 <em>O</em>(<em>n</em><sup>2.37287</sup>)，两年后，Le Gall [\[278\]](clrs-bibliography-251.md#b27) 又达到了 <em>O</em>(<em>n</em><sup>2.37286</sup>)。两人所用的算法在数学上都很精彩，却缺乏实用性。迄今为止，已知最好的下界仍只是显而易见的 Ω(<em>n</em><sup>2</sup>)（因为任何矩阵乘法算法都必须填入乘积矩阵的 <em>n</em><sup>2</sup> 个元素）。

<a id="b3"></a>

在实践中，增大递归树叶结点处理的子问题规模，可以提高 MATRIX-MULTIPLY-RECURSIVE 的性能。它对高速缓存的利用也优于 MATRIX-MULTIPLY，不过可以通过“分块”来改进 MATRIX-MULTIPLY。Leiserson 等人 [\[293\]](clrs-bibliography-251.md#b42) 对矩阵乘法进行了一项性能工程研究，其中一种经过并行化和向量化的分治算法取得了最高性能。对于大型稠密矩阵，Strassen 算法有实用价值，不过大型矩阵往往是稀疏的，而利用稀疏性的方法可能快得多。使用有限精度的浮点数时，Strassen 算法产生的数值误差比 Θ(<em>n</em><sup>3</sup>) 算法更大，不过 Higham [\[215\]](clrs-bibliography-201.md#b14) 证明，对某些应用来说，Strassen 算法的精度绰绰有余。

<a id="b4"></a>

早在 1202 年，Leonardo Bonacci [\[66\]](clrs-bibliography-51.md#b15) 就已开始研究递归式。他也被称为斐波那契，斐波那契数便是以他的名字命名的，尽管印度数学家早在几个世纪以前就发现了这些数。法国数学家 De Moivre [\[108\]](clrs-bibliography-101.md#b7) 引入了生成函数法，并用它研究斐波那契数（见[思考题 4-5](clrs-4-problems.md#b43)）。Knuth [\[259\]](clrs-bibliography-251.md#b8) 和 Liu [\[302\]](clrs-bibliography-301.md#b1) 的著作是学习生成函数法的好材料。

<a id="b5"></a>

Aho、Hopcroft 和 Ullman \[5, 6\] 提出了求解分治算法分析中出现的递归式的最早几种通用方法之一。主方法改编自 Bentley、Haken 和 Saxe [\[52\]](clrs-bibliography-51.md#b1) 的工作。Akra-Bazzi 方法自然是由 Akra 和 Bazzi [\[13\]](clrs-bibliography.md#b12) 提出的。许多研究者都研究过分治递归式，包括 Campbell [\[79\]](clrs-bibliography-51.md#b28)，Graham、Knuth 和 Patashnik [\[199\]](clrs-bibliography-151.md#b48)，Kuszmaul 和 Leiserson [\[274\]](clrs-bibliography-251.md#b23)，Leighton [\[287\]](clrs-bibliography-251.md#b36)，Purdom 和 Brown [\[371\]](clrs-bibliography-351.md#b20)，Roura [\[389\]](clrs-bibliography-351.md#b38)，Verma [\[447\]](clrs-bibliography-401.md#b46) 以及 Yap [\[462\]](clrs-bibliography-451.md#b11)。

<a id="b6"></a>

Leighton [\[287\]](clrs-bibliography-251.md#b36) 研究了分治递归式中的向下取整和向上取整问题，其研究内容包括一个与[定理 4.5](clrs-4-7.md#b14) 类似的定理。Leighton 提出了多项式增长条件的一种表述。Campbell [\[79\]](clrs-bibliography-51.md#b28) 去掉了 Leighton 表述中的若干限制，并证明有些具有多项式界的函数不满足 Leighton 的条件。Campbell 还仔细研究了许多其他技术问题，包括分治递归式是否有明确定义。Kuszmaul 和 Leiserson [\[274\]](clrs-bibliography-251.md#b23) 给出了[定理 4.5](clrs-4-7.md#b14) 的一个证明，其中没有用到微积分或其他高等数学知识。Campbell 和 Leighton 都曾探讨过简单的向下取整和向上取整之外的自变量扰动。

<a id="b7"></a>

> [<sup>1</sup>](../../original/0.pdf#page=160) 这一术语并不要求 <em>T</em> (<em>n</em>) 或 <em>f</em> (<em>n</em>) 连续，只表示 <em>T</em> (<em>n</em>) 的定义域取自实数集，而非整数集。
