# 附录注记

原版第 1555–1556 页 · [English](../en/clrs-c-notes.md) · [目录](../目录.md)

<a id="b0"></a>

最早讨论求解概率问题的一般方法的，是 B. Pascal 与 P. de Fermat 从 1654 年开始的一系列著名通信，以及 C. Huygens 于 1657 年出版的一本书。严格的概率论始于 J. Bernoulli 在 1713 年和 A. De Moivre 在 1730 年的工作。P.-S. Laplace、S.-D. Poisson 和 C. F. Gauss 进一步发展了这一理论。

<a id="b1"></a>

P. L. Chebyshev 和 A. A. Markov 最早研究了随机变量之和。A. N. Kolmogorov 于 1933 年将概率论公理化。Chernoff [\[91\]](clrs-bibliography-51.md#b40) 和 Hoeffding [\[222\]](clrs-bibliography-201.md#b21) 给出了分布尾部的界。P. Erdős 在随机组合结构方面做出了开创性的工作。

<a id="b2"></a>

Knuth [\[259\]](clrs-bibliography-251.md#b8) 和 Liu [\[302\]](clrs-bibliography-301.md#b1) 的著作是初等组合数学和计数方面的好参考书。Billingsley [\[56\]](clrs-bibliography-51.md#b5)、Chung [\[93\]](clrs-bibliography-51.md#b42)、Drake [\[125\]](clrs-bibliography-101.md#b24)、Feller [\[139\]](clrs-bibliography-101.md#b38) 和 Rozanov [\[390\]](clrs-bibliography-351.md#b39) 等人的经典教材全面介绍了概率论。

<a id="b3"></a>

> [<sup>1</sup>](../../original/0.pdf#page=1522) 对于一般的概率分布，样本空间 <em>S</em> 的某些子集可能不被视为事件。这种情况通常出现在样本空间为不可数无穷集时。对于哪些子集能作为事件，主要要求是样本空间的事件集必须对以下运算封闭：取一个事件的补集，取有限个或可数个事件的并集，以及取有限个或可数个事件的交集。本书中遇到的概率分布大多定义在有限或可数的样本空间上，我们通常把样本空间的所有子集都视为事件。一个值得注意的例外是稍后将要介绍的连续均匀概率分布。
