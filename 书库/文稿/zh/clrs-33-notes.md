# 本章注记

原版第 1340–1342 页 · [English](../en/clrs-33-notes.md) · [目录](../目录.md)

<a id="b0"></a>

要全面了解人工智能的基础知识，推荐阅读 Russell 和 Norvig 的著作 [\[391\]](clrs-bibliography-351.md#b40)。要全面了解机器学习的基础知识，推荐阅读 Murphy 的著作 [\[340\]](clrs-bibliography-301.md#b39)。

<a id="b1"></a>

求解 <em>k</em> 均值问题的 Lloyd 过程最早由 Lloyd [\[304\]](clrs-bibliography-301.md#b3) 提出，后来 Forgy [\[151\]](clrs-bibliography-151.md#b0) 也提出了这一过程。它有时称为“Lloyd 算法”或“Lloyd-Forgy 算法”。尽管 Mahajan 等人 [\[310\]](clrs-bibliography-301.md#b9) 证明即使在平面上，求最优聚类方案也是 NP 难的，但 Kanungo 等人 [\[241\]](clrs-bibliography-201.md#b40) 已经证明，对任意 <em>ϵ</em> &gt; 0，<em>k</em> 均值问题都存在近似比为 9 + <em>ϵ</em> 的近似算法。

<a id="b2"></a>

Arora、Hazan 和 Kale [\[25\]](clrs-bibliography.md#b24) 对乘法权重方法做了综述。根据反馈更新权重这一核心思想曾被多次独立发现。早期的一个应用来自博弈论。Brown 定义了“虚拟博弈”[\[74\]](clrs-bibliography-51.md#b23)，并猜想它会收敛到零和博弈的值。Robinson [\[382\]](clrs-bibliography-351.md#b31) 证明了其收敛性质。

<a id="b3"></a>

在机器学习中，Littlestone 最早在 Winnow 算法 [\[300\]](clrs-bibliography-251.md#b49) 中使用乘法权重。后来，Littlestone 和 Warmuth 将其扩展为[第 33.2 节](clrs-33-2.md)介绍的加权多数算法 [\[301\]](clrs-bibliography-301.md#b0)。这项工作与最初由 Freund 和 Shapire [\[159\]](clrs-bibliography-151.md#b8) 提出的提升算法密切相关。乘法权重的思想还与几种更一般的优化算法密切相关，包括感知机算法 [\[328\]](clrs-bibliography-301.md#b27) 以及求解装箱型线性规划等优化问题的算法 \[177, 359\]。

<a id="b4"></a>

本章对梯度下降法的介绍在很大程度上借鉴了 Bansal 和 Gupta 未发表的手稿 [\[35\]](clrs-bibliography.md#b34)。他们强调使用势函数，并运用摊还分析的思想来解释梯度下降法。关于梯度下降法的其他介绍和分析，见 Bubeck [\[75\]](clrs-bibliography-51.md#b24)、Boyd 和 Vanderberghe [\[69\]](clrs-bibliography-51.md#b18) 以及 Nesterov [\[343\]](clrs-bibliography-301.md#b42) 的著作。

<a id="b5"></a>

已知当函数具有比一般凸性更强的性质时，梯度下降法收敛得更快。例如，如果对所有 <strong>x</strong>，<strong>y</strong> ∈ ℝ<sup><em>n</em></sup> 都有 <em>f</em>(<strong>y</strong>) ≥ <em>f</em>(<strong>x</strong>) + 〈(∇<em>f</em>)(<strong>x</strong>), (<strong>y</strong> – <strong>x</strong>)〉 + <em>α</em>∥<strong>y</strong> – <strong>x</strong>∥，就称函数 <em>f</em> 是 <strong><em>α</em></strong> 强凸的。在这种情况下，GRADIENT-DESCENT 可以使用可变步长，并返回 <strong>x</strong><sup><strong>(<em>T</em>)</strong></sup>。第 <em>t</em> 步的步长改为 <em>γ</em><sub><em>t</em></sub> = 1/(<em>α</em>(<em>t</em> + 1))，过程返回的点满足 <em>f</em>(x-avg) – <em>f</em>(<strong>x</strong><sup>\*</sup>) ≤ <em>L</em><sup>2</sup>/(<em>α</em>(<em>T</em> + 1))。这样的收敛性优于[定理 33.8](clrs-33-3.md#b37) 中的结果，因为所需迭代次数对目标误差参数 <em>ϵ</em> 的依赖由二次降为线性，而且算法的性能与初始点无关。

> 校注　原页把强凸性不等式末项印为 α∥y − x∥，疑漏了平方。可微时，扣除一阶项的余量除以 ∥y − x∥ 后随 y 趋于 x 而趋于零，无法始终大于等于正数 α。常用定义采用 ∥y − x∥²，其系数随参数约定而异。原页随后又分别用了末次迭代点和平均点，阅读误差界时需留意这一区别。

<a id="b6"></a>

对于光滑凸函数，同样可以证明梯度下降法的表现优于[第 33.3 节](clrs-33-3.md)分析所得的结果。如果 $f(\mathbf{y})\le f(\mathbf{x})+\langle(\nabla f)(\mathbf{x}),(\mathbf{y}-\mathbf{x})\rangle+\tfrac{\beta}{2}\lVert\mathbf{y}-\mathbf{x}\rVert^2$，就称函数是 <strong><em>β</em></strong> 光滑的。这个不等式的方向与 <em>≈</em> 强凸性对应的不等式相反。此时也能为梯度下降法得到更好的界。

> 校注　原页将强凸性的参数印成了 ≈。对照上一段的定义，应读作 α 强凸性。

<a id="b7"></a>

> [<sup>1</sup>](../../original/0.pdf#page=1321) 尽管[图 33.4](clrs-33-3.md#b17) 中的曲线看上去是凹的，但按照下文将要给出的凸性定义，图中的函数 <em>f</em> 是凸的。

<a id="b8"></a>

> [<sup>2</sup>](../../original/0.pdf#page=1322) 如果对每个 <em>α</em> ∈ ℝ，集合 {<strong>x</strong> ∈ dom(<em>f</em>) : <em>f</em>(<strong>x</strong>) ≤ <em>α</em>} 都是闭集，就称函数 <em>f</em> : ℝ<sup><em>n</em></sup> → ℝ 是闭函数，其中 dom(<em>f</em>) 为 <em>f</em> 的定义域。
