# Chapter notes

原版第 1340–1342 页 · [中文](../zh/clrs-33-notes.md) · [目录](../目录.md)

<a id="b0"></a>

For a general introduction to artificial intelligence, we recommend Russell and Norvig [\[391\]](clrs-bibliography-351.md#b40). For a general introduction to machine learning, we recommend Murphy [\[340\]](clrs-bibliography-301.md#b39).

<a id="b1"></a>

Lloyd’s procedure for the <em>k</em>-means problem was first proposed by Lloyd [\[304\]](clrs-bibliography-301.md#b3) and also later by Forgy [\[151\]](clrs-bibliography-151.md#b0). It is sometimes called “Lloyd’s algorithm” or the “Lloyd-Forgy algorithm.” Although Mahajan et al. [\[310\]](clrs-bibliography-301.md#b9) showed that finding an optimal clustering is NP-hard, even in the plane, Kanungo et al. [\[241\]](clrs-bibliography-201.md#b40) have shown that there is an approximation algorithm for the <em>k</em>-means problem with approximation ratio 9 + <em>ϵ</em>, for any <em>ϵ</em> &gt; 0.

<a id="b2"></a>

The multiplicative-weights method is surveyed by Arora, Hazan, and Kale [\[25\]](clrs-bibliography.md#b24). The main idea of updating weights based on feedback has been rediscovered many times. One early use is in game theory, where Brown defined “Fictitious Play” [\[74\]](clrs-bibliography-51.md#b23) and conjectured its convergence to the value of a zero-sum game. The convergence properties were established by Robinson [\[382\]](clrs-bibliography-351.md#b31).

<a id="b3"></a>

In machine learning, the first use of multiplicative weights was by Littlestone in the Winnow algorithm [\[300\]](clrs-bibliography-251.md#b49), which was later extended by Littlestone and Warmuth to the weighted-majority algorithm described in [Section 33.2](clrs-33-2.md) [\[301\]](clrs-bibliography-301.md#b0). This work is closely connected to the boosting algorithm, originally due to Freund and Shapire [\[159\]](clrs-bibliography-151.md#b8). The multiplicative-weights idea is also closely related to several more general optimization algorithms, including the perceptron algorithm [\[328\]](clrs-bibliography-301.md#b27) and algorithms for optimization problems such as packing linear programs \[177, 359\].

<a id="b4"></a>

The treatment of gradient descent in this chapter draws heavily on the unpublished manuscript of Bansal and Gupta [\[35\]](clrs-bibliography.md#b34). They emphasize the idea of using a potential function and using ideas from amortized analysis to explain gradient descent. Other presentations and analyses of gradient descent include works by Bubeck [\[75\]](clrs-bibliography-51.md#b24), Boyd and Vanderberghe [\[69\]](clrs-bibliography-51.md#b18), and Nesterov [\[343\]](clrs-bibliography-301.md#b42).

<a id="b5"></a>

Gradient descent is known to converge faster when functions obey stronger properties than general convexity. For example, a function <em>f</em> is <strong><em>α</em></strong><strong><em>-strongly convex</em></strong> if <em>f</em>(<strong>y</strong>) ≥ <em>f</em>(<strong>x</strong>) + 〈(∇<em>f</em>)(<strong>x</strong>), (<strong>y</strong> – <strong>x</strong>)〉 + <em>α</em>∥<strong>y</strong> – <strong>x</strong>∥ for all <strong>x</strong>, <strong>y</strong> ∈ ℝ<sup><em>n</em></sup>. In this case, GRADIENT-DESCENT can use a variable step size and return <strong>x</strong><sup><strong>(<em>T</em>)</strong></sup>. The step size at step <em>t</em> becomes <em>γ</em><sub><em>t</em></sub> = 1/(<em>α</em>(<em>t</em> + 1)), and the procedure returns a point such that <em>f</em>(<strong>x-avg</strong>) – <em>f</em>(<strong>x</strong><sup>\*</sup>) ≤ <em>L</em><sup>2</sup>/(<em>α</em>(<em>T</em> + 1)). This convergence is better than that of [Theorem 33.8](clrs-33-3.md#b37) because the number of iterations needed is linear, rather than quadratic, in the desired error parameter <em>ϵ</em>, and because the performance is independent of the initial point.

> 校注　原页把强凸性不等式末项印为 α∥y − x∥，疑漏了平方。可微时，扣除一阶项的余量除以 ∥y − x∥ 后随 y 趋于 x 而趋于零，无法始终大于等于正数 α。常用定义采用 ∥y − x∥²，其系数随参数约定而异。原页随后又分别用了末次迭代点和平均点，阅读误差界时需留意这一区别。

<a id="b6"></a>

Another case in which gradient descent can be shown to perform better than the analysis in [Section 33.3](clrs-33-3.md) suggests is for smooth convex functions. We say that a function is <strong><em>β</em></strong><strong><em>-smooth</em></strong> if $f(\mathbf{y})\le f(\mathbf{x})+\langle(\nabla f)(\mathbf{x}),(\mathbf{y}-\mathbf{x})\rangle+\tfrac{\beta}{2}\lVert\mathbf{y}-\mathbf{x}\rVert^2$. This inequality goes in the opposite direction from the one for <em>≈</em>-strong convexity. Better bounds on gradient descent are possible here as well.

> 校注　原页将强凸性的参数印成了 ≈。对照上一段的定义，应读作 α 强凸性。

<a id="b7"></a>

> [<sup>1</sup>](../../original/0.pdf#page=1321) Although the curve in [Figure 33.4](clrs-33-3.md#b17) looks concave, according to the definition of convexity that we’ll see below, the function <em>f</em> in the figure is convex.

<a id="b8"></a>

> [<sup>2</sup>](../../original/0.pdf#page=1322) A function <em>f</em> : ℝ<sup><em>n</em></sup> → ℝ is closed if, for each <em>α</em> ∈ ℝ, the set {<strong>x</strong> ∈ dom(<em>f</em>) : <em>f</em>(<strong>x</strong>) ≤ <em>α</em>} is closed, where dom(<em>f</em>) is the domain of <em>f</em>.
