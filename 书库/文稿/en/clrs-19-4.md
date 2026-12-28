# ★ 19.4 Analysis of union by rank with path compression

Source pages 697–709 · [中文](../zh/clrs-19-4.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 21.4 带路径压缩的按秩合并的分析 · 第 345 页

<a id="b0"></a>

As noted in [Section 19.3](clrs-19-3.md), the combined union-by-rank and path-compression heuristic runs in <em>O</em>(<em>m α</em>(<em>n</em>)) time for <em>m</em> disjoint-set operations on <em>n</em> elements. In this section, we’ll explore the function <em>α</em> to see just how slowly it grows. Then we’ll analyze the running time using the potential method of amortized analysis.

<a id="b1"></a>

### A very quickly growing function and its very slowly growing inverse

<a id="b2"></a>

For integers <em>j</em>, <em>k</em> ≥ 0, we define the function <em>A</em><sub><em>k</em></sub>(<em>j</em>) as

<a id="b3"></a>

$$
A_k(j)=\begin{cases}j+1&\text{if }k=0\,,\\A_{k-1}^{(j+1)}(j)&\text{if }k\ge1\,,\end{cases}\tag{19.1}
$$

<a id="b4"></a>

where the expression A<sub>k−1</sub><sup>(j+1)</sup>(j) uses the functional-iteration notation defined in equation (3.30) on page 68. Specifically, equation (3.30) gives A<sub>k−1</sub><sup>(0)</sup>(j) = j and A<sub>k−1</sub><sup>(i)</sup>(j) = A<sub>k−1</sub>(A<sub>k−1</sub><sup>(i−1)</sup>(j)) for <em>i</em> ≥ 1. We call the parameter <em>k</em> the <strong><em>level</em></strong> of the function <em>A</em>.

<a id="b5"></a>

The function <em>A</em><sub><em>k</em></sub>(<em>j</em>) strictly increases with both <em>j</em> and <em>k</em>. To see just how quickly this function grows, we first obtain closed-form expressions for <em>A</em><sub>1</sub>(<em>j</em>) and <em>A</em><sub>2</sub>(<em>j</em>).

<a id="b6"></a>

> <strong><em>Lemma 19.2</em></strong>

<a id="b7"></a>

For any integer <em>j</em> ≥ 1, we have <em>A</em><sub>1</sub>(<em>j</em>) = 2<em>j</em> + 1.

<a id="b8"></a>

<strong><em>Proof</em></strong> We first use induction on <em>i</em> to show that A<sub>0</sub><sup>(i)</sup>(j) = j + i. For the base case, A<sub>0</sub><sup>(0)</sup>(j) = j = j + 0. For the inductive step, assume that A<sub>0</sub><sup>(i−1)</sup>(j) = j + (i − 1). Then A<sub>0</sub><sup>(i)</sup>(j) = A<sub>0</sub>(A<sub>0</sub><sup>(i−1)</sup>(j)) = (j + (i − 1)) + 1 = j + i. Finally, we note that A<sub>1</sub>(j) = A<sub>0</sub><sup>(j+1)</sup>(j) = j + (j + 1) = 2j + 1. ▪

<a id="b9"></a>

> <strong><em>Lemma 19.3</em></strong>

<a id="b10"></a>

For any integer <em>j</em> ≥ 1, we have <em>A</em><sub>2</sub> (<em>j</em>) = 2<sup><em>j</em>+1</sup>(<em>j</em> + 1) − 1.

<a id="b11"></a>

<strong><em>Proof</em></strong> We first use induction on <em>i</em> to show that A<sub>1</sub><sup>(i)</sup>(j) = 2<sup>i</sup>(j + 1) − 1. For the base case, we have A<sub>1</sub><sup>(0)</sup>(j) = j = 2<sup>0</sup>(j + 1) − 1. For the inductive step, assume that A<sub>0</sub><sup>(i−1)</sup>(j) = j + (i − 1). Then

> 校注　原页的归纳假设沿用了 A₀ 的迭代式。这里要证明 A₁ 的迭代式，根据下一行的代入，归纳假设应为 A₁⁽ⁱ⁻¹⁾(j) = 2^(i−1) · (j + 1) − 1。

<a id="b12"></a>

<math><msubsup><mi>A</mi><mn>1</mn><mrow><mo>(</mo><mi>i</mi><mo>)</mo></mrow></msubsup><mrow><mo>(</mo><mi>j</mi><mo>)</mo></mrow></math> <math><mo>=</mo><msub><mi>A</mi><mn>1</mn></msub><mrow><mo>(</mo><msubsup><mi>A</mi><mn>1</mn><mrow><mo>(</mo><mi>i</mi><mo>−</mo><mn>1</mn><mo>)</mo></mrow></msubsup><mrow><mo>(</mo><mi>j</mi><mo>)</mo></mrow><mo>)</mo></mrow></math> <math><mo>=</mo><msub><mi>A</mi><mn>1</mn></msub><mrow><mo>(</mo><msup><mn>2</mn><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow></msup><mrow><mo>(</mo><mi>j</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow><mo>−</mo><mn>1</mn><mo>)</mo></mrow></math> <math><mo>=</mo><mn>2</mn><mo>·</mo><mrow><mo>(</mo><msup><mn>2</mn><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow></msup><mrow><mo>(</mo><mi>j</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow><mo>−</mo><mn>1</mn><mo>)</mo></mrow><mo>+</mo><mn>1</mn></math> <math><mo>=</mo><msup><mn>2</mn><mrow><mi>i</mi></mrow></msup><mrow><mo>(</mo><mi>j</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow><mo>−</mo><mn>2</mn><mo>+</mo><mn>1</mn></math> <math><mo>=</mo><msup><mn>2</mn><mrow><mi>i</mi></mrow></msup><mrow><mo>(</mo><mi>j</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow><mo>−</mo><mn>1</mn><mo>.</mo></math>

<a id="b13"></a>

Finally, we note that A<sub>2</sub>(j) = A<sub>1</sub><sup>(j+1)</sup>(j) = 2<sup>j+1</sup>(j + 1) − 1.

<a id="b14"></a>

Now we can see how quickly <em>A</em><sub><em>k</em></sub>(<em>j</em>) grows by simply examining <em>A</em><sub><em>k</em></sub>(1) for levels <em>k</em> = 0, 1, 2, 3, 4. From the definition of <em>A</em><sub>0</sub>(<em>j</em>) and the above lemmas, we have <em>A</em><sub>0</sub>(1) = 1 + 1 = 2, <em>A</em><sub>1</sub>(1) = 2 <em>·</em> 1 + 1 = 3, and <em>A</em><sub>2</sub>(1) = 2<sup>1+1</sup> · (1 + 1) − 1 = 7. We also have

<a id="b15"></a>

<em>A</em><sub>3</sub>(1) = A<sub>2</sub><sup>(2)</sup>(1)

<a id="b16"></a>

= <em>A</em><sub>2</sub>(<em>A</em><sub>2</sub>(1))<br>= <em>A</em><sub>2</sub>(7)<br>= 2<sup>8</sup> · 8 − 1<br>= 2<sup>11</sup> − 1<br>= 2047

<a id="b17"></a>

and

<a id="b18"></a>

<em>A</em><sub>4</sub>(1) = A<sub>3</sub><sup>(2)</sup>(1)

<a id="b19"></a>

= <em>A</em><sub>3</sub>(<em>A</em><sub>3</sub>(1)) = <em>A</em><sub>3</sub>(2047) = A<sub>2</sub><sup>(2048)</sup>(2047) ≫<em>A</em><sub>2</sub>(2047) = 2<sup>2048</sup> · 2048 − 1 = 2<sup>2059</sup> − 1 &gt; 2<sup>2056</sup> = (2<sup>4</sup>)<sup>514</sup> = 16<sup>514</sup> ≫10<sup>80</sup>,

<a id="b20"></a>

which is the estimated number of atoms in the observable universe. (The symbol “≫” denotes the “much-greater-than” relation.)

<a id="b21"></a>

We define the inverse of the function <em>A</em><sub><em>k</em></sub>(<em>n</em>), for integer <em>n</em> ≥ 0, by

<a id="b22"></a>

α(n) = min {k : A<sub>k</sub>(1) ≥ n}.  (19.2)

<a id="b23"></a>

In words, <em>α</em>(<em>n</em>) is the lowest level <em>k</em> for which <em>A</em><sub><em>k</em></sub>(1) is at least <em>n</em>. From the above values of <em>A</em><sub><em>k</em></sub>(1), we see that

<a id="b24"></a>

$$
\alpha(n)=\begin{cases}0&\text{for }0\le n\le2\,,\\1&\text{for }n=3\,,\\2&\text{for }4\le n\le7\,,\\3&\text{for }8\le n\le2047\,,\\4&\text{for }2048\le n\le A_4(1)\,.\end{cases}
$$

<a id="b25"></a>

It is only for values of <em>n</em> so large that the term “astronomical” understates them (greater than <em>A</em><sub>4</sub>(1), a huge number) that <em>α</em>(<em>n</em>) &gt; 4, and so <em>α</em>(<em>n</em>) ≤ 4 for all practical purposes.

<a id="b26"></a>

### Properties of ranks

<a id="b27"></a>

In the remainder of this section, we prove an <em>O</em>(<em>mα</em>(<em>n</em>)) bound on the running time of the disjoint-set operations with union by rank and path compression. In order to prove this bound, we first prove some simple properties of ranks.

<a id="b28"></a>

> <strong><em>Lemma 19.4</em></strong>

<a id="b29"></a>

For all nodes <em>x</em>, we have <em>x</em>.<em>rank</em> ≤ <em>x</em>.<em>p</em>.<em>rank</em>, with strict inequality if <em>x</em> ≠ <em>x</em>.<em>p</em> (<em>x</em> is not a root). The value of <em>x</em>.<em>rank</em> is initially 0, increases through time until <em>x</em> ≠ <em>x</em>.<em>p</em>, and from then on, <em>x</em>.<em>rank</em> does not change. The value of <em>x</em>.<em>p</em>.<em>rank</em> monotonically increases over time.

<a id="b30"></a>

<strong><em>Proof</em></strong> The proof is a straightforward induction on the number of operations, using the implementations of [MAKE-SET](clrs-19-3.md#b14), [UNION](clrs-19-3.md#b15), and [FIND-SET](clrs-19-3.md#b17), and is left as [Exercise 19.4-1](clrs-19-4.md#b119). ▪

<a id="b31"></a>

> <strong><em>Corollary 19.5</em></strong>

<a id="b32"></a>

On the simple path from any node going up toward a root, node ranks strictly increase. ▪

<a id="b33"></a>

> <strong><em>Lemma 19.6</em></strong>

<a id="b34"></a>

Every node has rank at most <em>n</em> − 1.

<a id="b35"></a>

<strong><em>Proof</em></strong> Each node’s rank starts at 0, and it increases only upon LINK operations. Because there are at most <em>n</em> − 1 UNION operations, there are also at most <em>n</em> − 1 LINK operations. Because each LINK operation either leaves all ranks alone or increases some node’s rank by 1, all ranks are at most <em>n</em> − 1. ▪

<a id="b36"></a>

[Lemma 19.6](clrs-19-4.md#b33) provides a weak bound on ranks. In fact, every node has rank at most ⌊lg <em>n</em>⌋ (see [Exercise 19.4-2](clrs-19-4.md#b120)). The looser bound of [Lemma 19.6](clrs-19-4.md#b33) suffices for our purposes, however.

<a id="b37"></a>

### Proving the time bound

<a id="b38"></a>

In order to prove the <em>O</em>(<em>mα</em>(<em>n</em>)) time bound, we’ll use the potential method of amortized analysis from [Section 16.3](clrs-16-3.md). In performing the amortized analysis, it will be convenient to assume that we invoke the LINK operation rather than the UNION operation. That is, since the parameters of the LINK procedure are pointers to two roots, we act as though we perform the appropriate FIND-SET operations separately. The following lemma shows that even if we count the extra FIND-SET operations induced by UNION calls, the asymptotic running time remains unchanged.

<a id="b39"></a>

> <strong><em>Lemma 19.7</em></strong>

<a id="b40"></a>

Suppose that we convert a sequence <em>S</em>′ of <em>m</em>′ MAKE-SET, UNION, and FIND-SET operations into a sequence <em>S</em> of <em>m</em> MAKE-SET, LINK, and FIND-SET operations by turning each UNION into two FIND-SET operations followed by one LINK. Then, if sequence <em>S</em> runs in <em>O</em>(<em>mα</em>(<em>n</em>)) time, sequence <em>S</em>′ runs in <em>O</em>(<em>m</em>′ <em>α</em>(<em>n</em>)) time.

<a id="b41"></a>

<strong><em>Proof</em></strong> Since each UNION operation in sequence <em>S</em>′ is converted into three operations in <em>S</em>, we have <em>m</em>′ ≤ <em>m</em> ≤ 3<em>m</em>′, so that <em>m</em> = Θ(<em>m</em>′), Thus, an <em>O</em>(<em>m α</em>(<em>n</em>)) time bound for the converted sequence <em>S</em> implies an <em>O</em>(<em>m</em>′ <em>α</em>(<em>n</em>)) time bound for the original sequence <em>S</em>′. ▪

<a id="b42"></a>

From now on, we assume that the initial sequence of <em>m</em>′ MAKE-SET, UNION, and FIND-SET operations has been converted to a sequence of <em>m</em> MAKE-SET, LINK, and FIND-SET operations. We now prove an <em>O</em>(<em>m α</em>(<em>n</em>)) time bound for the converted sequence and appeal to [Lemma 19.7](clrs-19-4.md#b39) to prove the <em>O</em>(<em>m</em>′ <em>α</em>(<em>n</em>)) running time of the original sequence of <em>m</em>′ operations.

<a id="b43"></a>

### Potential function

<a id="b44"></a>

The potential function we use assigns a potential <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) to each node <em>x</em> in the disjoint-set forest after <em>q</em> operations. For the potential Φ<sub><em>q</em></sub> of the entire forest after <em>q</em> operations, sum the individual node potentials: Φ<sub>q</sub> = ∑<sub>x</sub> ϕ<sub>q</sub>(x). Because the forest is empty before the first operation, the sum is taken over an empty set, and so Φ<sub>0</sub> = 0. No potential Φ<sub><em>q</em></sub> is ever negative.

<a id="b45"></a>

The value of <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) depends on whether <em>x</em> is a tree root after the <em>q</em>th operation. If it is, or if <em>x</em>.<em>rank</em> = 0, then <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) = <em>α</em>(<em>n</em>) · <em>x</em>.<em>rank</em>.

<a id="b46"></a>

Now suppose that after the <em>q</em>th operation, <em>x</em> is not a root and that <em>x</em>.<em>rank</em> ≥ 1. We need to define two auxiliary functions on <em>x</em> before we can define <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>). First we define

<a id="b47"></a>

level(x) = max {k : x.p.rank ≥ A<sub>k</sub>(x.rank)}.  (19.3)

<a id="b48"></a>

That is, level(<em>x</em>) is the greatest level <em>k</em> for which <em>A</em><sub><em>k</em></sub>, applied to <em>x</em>’s rank, is no greater than <em>x</em>’s parent’s rank.

<a id="b49"></a>

We claim that

<a id="b50"></a>

0 ≤ level(x) &lt; α(n),  (19.4)

<a id="b51"></a>

which we see as follows. We have

<a id="b52"></a>

<em>x</em>.<em>p</em>.<em>rank</em> ≥ <em>x</em>.<em>rank</em> + 1 (by [Lemma 19.4](clrs-19-4.md#b28) because <em>x</em> is not a root)<br>= <em>A</em><sub>0</sub>(<em>x</em>.<em>rank</em>) (by the definition (19.1) of <em>A</em><sub>0</sub>(<em>j</em>)),

<a id="b53"></a>

which implies that level(<em>x</em>) ≥ 0, and

<a id="b54"></a>

<em>A</em><sub><em>α</em>(<em>n</em>)</sub>(<em>x</em>.<em>rank</em>) ≥ <em>A</em><sub><em>α</em>(<em>n</em>)</sub>(1) (because <em>A</em><sub><em>k</em></sub>(<em>j</em>) is strictly increasing)<br>≥ <em>n</em> (by the definition (19.2) of <em>α</em>(<em>n</em>))<br>&gt; <em>x</em>.<em>p</em>.<em>rank</em> (by [Lemma 19.6](clrs-19-4.md#b33)),

<a id="b55"></a>

which implies that level(<em>x</em>) &lt; <em>α</em>(<em>n</em>).

<a id="b56"></a>

For a given nonroot node <em>x</em>, the value of level(<em>x</em>) monotonically increases over time. Why? Because <em>x</em> is not a root, its rank does not change. The rank of <em>x</em>.<em>p</em> monotonically increases over time, since if <em>x</em>.<em>p</em> is not a root then its rank does not change, and if <em>x</em>.<em>p</em> is a root then its rank can never decrease. Thus, the difference between <em>x</em>.<em>rank</em> and <em>x</em>.<em>p</em>.<em>rank</em> monotonically increases over time. Therefore, the value of <em>k</em> needed for <em>A</em><sub><em>k</em></sub>(<em>x</em>.<em>rank</em>) to overtake <em>x</em>.<em>p</em>.<em>rank</em> monotonically increases over time as well.

<a id="b57"></a>

The second auxiliary function applies when <em>x</em>.<em>rank</em> ≥ 1: iter(<em>x</em>) = max

<a id="b58"></a>

<math displaystyle="true"><mi mathvariant="normal">iter</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>x</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><mi mathvariant="normal">max</mi><mo stretchy="false" lspace="0" rspace="0">{</mo><mi>i</mi><mo>:</mo></math> <math displaystyle="true"><mi>x</mi><mo lspace="0" rspace="0">.</mo><mi>p</mi><mo lspace="0" rspace="0">.</mo><mi>𝑟𝑎𝑛𝑘</mi></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">≥</mo><msubsup><mi>A</mi><mrow><mi mathvariant="normal">level</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>x</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>i</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msubsup><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>x</mi><mo lspace="0" rspace="0">.</mo><mi>𝑟𝑎𝑛𝑘</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo stretchy="false" lspace="0" rspace="0">}</mo><mo lspace="0" rspace="0">.</mo></math>(19.5)

<a id="b59"></a>

That is, iter(<em>x</em>) is the largest number of times we can iteratively apply <em>A</em><sub>level(<em>x</em>)</sub>, applied initially to <em>x</em>’s rank, before exceeding <em>x</em>’s parent’s rank.

<a id="b60"></a>

We claim that when <em>x</em>.<em>rank</em> ≥ 1, we have

<a id="b61"></a>

1 ≤ iter(x) ≤ x.rank,  (19.6)

<a id="b62"></a>

which we see as follows. We have

<a id="b63"></a>

<em>x</em>.<em>p</em>.<em>rank</em> ≥ <em>A</em><sub>level(<em>x</em>)</sub>(<em>x</em>.<em>rank</em>) (by the definition (19.3) of level(<em>x</em>)) = A<sub>level(x)</sub><sup>(1)</sup>(x.rank) (by the definition (3.30) of functional iteration),

<a id="b64"></a>

which implies that iter(<em>x</em>) ≥ 1. We also have

<a id="b65"></a>

A<sub>level(x)</sub><sup>(x.rank+1)</sup>(x.rank) = <em>A</em><sub>level(<em>x</em>)+1</sub>(<em>x</em>.<em>rank</em>) (by the definition (19.1) of <em>A</em><sub><em>k</em></sub>(<em>j</em>))

<a id="b66"></a>

&gt; <em>x</em>.<em>p</em>.<em>rank</em> (by the definition (19.3) of level(<em>x</em>)),

<a id="b67"></a>

which implies that iter(<em>x</em>) ≤ <em>x</em>.<em>rank</em>. Note that because <em>x</em>.<em>p</em>.<em>rank</em> monotonically increases over time, in order for iter(<em>x</em>) to decrease, level(<em>x</em>) must increase. As long as level(<em>x</em>) remains unchanged, iter(<em>x</em>) must either increase or remain unchanged.

<a id="b68"></a>

With these auxiliary functions in place, we are ready to define the potential of node <em>x</em> after <em>q</em> operations:

<a id="b69"></a>

$$
\phi_q(x)=\left\{\begin{aligned}&\alpha(n)\cdot x.\mathit{rank}&&\text{if }x\text{ is a root or }x.\mathit{rank}=0\,,\\&(\alpha(n)-\mathrm{level}(x))\cdot x.\mathit{rank}-\mathrm{iter}(x)\\&&&\text{if }x\text{ is not a root and }x.\mathit{rank}\ge1\,.\end{aligned}\right.\tag{19.7}
$$

<a id="b70"></a>

We next investigate some useful properties of node potentials.

<a id="b71"></a>

> <strong><em>Lemma 19.8</em></strong>

<a id="b72"></a>

For every node <em>x</em>, and for all operation counts <em>q</em>, we have

<a id="b73"></a>

0 ≤ <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) ≤ <em>α</em>(<em>n</em>) · <em>x</em>.<em>rank</em>.

<a id="b74"></a>

<strong><em>Proof</em></strong> If <em>x</em> is a root or <em>x</em>.<em>rank</em> = 0, then <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) = <em>α</em>(<em>n</em>) · <em>x</em>.<em>rank</em> by definition. Now suppose that <em>x</em> is not a root and that <em>x</em>.<em>rank</em> ≥ 1. We can obtain a lower bound on <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) by maximizing level(<em>x</em>) and iter(<em>x</em>). The bounds (19.4) and (19.6) give <em>α</em>(<em>n</em>) − level(<em>x</em>) ≥ 1 and iter(<em>x</em>) ≤ <em>x</em>.<em>rank</em>. Thus, we have

<a id="b75"></a>

<em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) = (<em>α</em>(<em>n</em>) − level(<em>x</em>)) · <em>x</em>.<em>rank</em> − iter(<em>x</em>)<br>≥ <em>x</em>.<em>rank</em> − <em>x</em>.<em>rank</em><br>= 0.

<a id="b76"></a>

Similarly, minimizing level(<em>x</em>) and iter(<em>x</em>) provides an upper bound on <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>). By the bound (19.4), level(<em>x</em>) ≥ 0, and by the bound (19.6), iter(<em>x</em>) ≥ 1. Thus, we have

<a id="b77"></a>

<em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) ≤ (<em>α</em>(<em>n</em>) − 0) · <em>x</em>.<em>rank</em> − 1 = <em>α</em>(<em>n</em>) · <em>x</em>.<em>rank</em> − 1 &lt; <em>α</em>(<em>n</em>) · <em>x</em>.<em>rank</em>. ▪

<a id="b78"></a>

> <strong><em>Corollary 19.9</em></strong>

<a id="b79"></a>

If node <em>x</em> is not a root and <em>x</em>.<em>rank &gt;</em> 0, then <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) &lt; <em>α</em>(<em>n</em>) · <em>x</em>.<em>rank</em>.

<a id="b80"></a>

### Potential changes and amortized costs of operations

<a id="b81"></a>

We are now ready to examine how the disjoint-set operations affect node potentials. Once we understand how each operation can change the potential, we can determine the amortized costs.

<a id="b82"></a>

> <strong><em>Lemma 19.10</em></strong>

<a id="b83"></a>

Let <em>x</em> be a node that is not a root, and suppose that the <em>q</em>th operation is either a LINK or a FIND-SET. Then after the <em>q</em>th operation, <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) ≤ <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>). Moreover, if <em>x</em>.<em>rank</em> ≥ 1 and either level(<em>x</em>) or iter(<em>x</em>) changes due to the <em>q</em>th operation, then <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) ≤ <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>) − 1. That is, <em>x</em>’s potential cannot increase, and if it has positive rank and either level(<em>x</em>) or iter(<em>x</em>) changes, then <em>x</em>’s potential drops by at least 1.

<a id="b84"></a>

<strong><em>Proof</em></strong> Because <em>x</em> is not a root, the <em>q</em>th operation does not change <em>x</em>.<em>rank</em>, and because <em>n</em> does not change after the initial <em>n</em> MAKE-SET operations, <em>α</em>(<em>n</em>) remains unchanged as well. Hence, these components of the formula for <em>x</em>’s potential remain the same after the <em>q</em>th operation. If <em>x</em>.<em>rank</em> = 0, then <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) = <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>) = 0.

<a id="b85"></a>

Now assume that <em>x</em>.<em>rank</em> ≥ 1. Recall that level(<em>x</em>) monotonically increases over time. If the <em>q</em>th operation leaves level(<em>x</em>) unchanged, then iter(<em>x</em>) either increases or remains unchanged. If both level(<em>x</em>) and iter(<em>x</em>) are unchanged, then <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) = <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>). If level(<em>x</em>) is unchanged and iter(<em>x</em>) increases, then it increases by at least 1, and so <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) ≤ <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>) − 1.

<a id="b86"></a>

Finally, if the <em>q</em>th operation increases level(<em>x</em>), it increases by at least 1, so that the value of the term (<em>α</em>(<em>n</em>) − level(<em>x</em>)) · <em>x</em>.<em>rank</em> drops by at least <em>x</em>.<em>rank</em>. Because level(<em>x</em>) increased, the value of iter(<em>x</em>) might drop, but according to the bound (19.6), the drop is by at most <em>x</em>.<em>rank</em> − 1. Thus, the increase in potential due to the change in iter(<em>x</em>) is less than the decrease in potential due to the change in level(<em>x</em>), yielding <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) ≤ <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>) − 1. ▪

<a id="b87"></a>

Our final three lemmas show that the amortized cost of each MAKE-SET, LINK, and FIND-SET operation is <em>O</em>(<em>α</em>(<em>n</em>)). Recall from equation (16.2) on page 456 that the amortized cost of each operation is its actual cost plus the change in potential due to the operation.

<a id="b88"></a>

> <strong><em>Lemma 19.11</em></strong>

<a id="b89"></a>

The amortized cost of each MAKE-SET operation is <em>O</em>(1).

<a id="b90"></a>

<strong><em>Proof</em></strong> Suppose that the <em>q</em>th operation is MAKE-SET(<em>x</em>). This operation creates node <em>x</em> with rank 0, so that <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) = 0. No other ranks or potentials change, and so Φ<sub><em>q</em></sub> = Φ<sub><em>q</em>−1</sub>. Noting that the actual cost of the MAKE-SET operation is <em>O</em>(1) completes the proof. ▪

<a id="b91"></a>

> <strong><em>Lemma 19.12</em></strong>

<a id="b92"></a>

The amortized cost of each LINK operation is <em>O</em>(<em>α</em>(<em>n</em>)).

<a id="b93"></a>

<strong><em>Proof</em></strong> Suppose that the <em>q</em>th operation is LINK(<em>x</em>, <em>y</em>). The actual cost of the LINK operation is <em>O</em>(1). Without loss of generality, suppose that the LINK makes <em>y</em> the parent of <em>x</em>.

<a id="b94"></a>

To determine the change in potential due to the LINK, note that the only nodes whose potentials may change are <em>x</em>, <em>y</em>, and the children of <em>y</em> just prior to the operation. We’ll show that the only node whose potential can increase due to the LINK is <em>y</em>, and that its increase is at most <em>α</em>(<em>n</em>):

<a id="b95"></a>

- By [Lemma 19.10](clrs-19-4.md#b82), any node that is <em>y</em>’s child just before the LINK cannot have its potential increase due to the LINK.

<a id="b96"></a>

- From the definition (19.7) of <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>), note that, since <em>x</em> was a root just before the <em>q</em>th operation, <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>) = <em>α</em>(<em>n</em>) · <em>x</em>.<em>rank</em> at that time. If <em>x</em>.<em>rank</em> = 0, then <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) = <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>) = 0. Otherwise,

<a id="b97"></a>

<em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) &lt; <em>α</em>(<em>n</em>) · <em>x</em>.<em>rank</em> (by [Corollary 19.9](clrs-19-4.md#b78))<br>= <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>),

<a id="b98"></a>

and so <em>x</em>’s potential decreases.

<a id="b99"></a>

- Because <em>y</em> is a root prior to the LINK, <em>ϕ</em><sub><em>q</em>−1</sub>(<em>y</em>) = <em>α</em>(<em>n</em>) · <em>y</em>.<em>rank</em>. After the LINK operation, <em>y</em> remains a root, so that <em>y</em>’s potential still equals <em>α</em>(<em>n</em>) times its rank after the operation. The LINK operation either leaves <em>y</em>’s rank alone or increases <em>y</em>’s rank by 1. Therefore, either <em>ϕ</em><sub><em>q</em></sub>(<em>y</em>) = <em>ϕ</em><sub><em>q</em>−1</sub>(<em>y</em>) or <em>ϕ</em><sub><em>q</em></sub>(<em>y</em>) = <em>ϕ</em><sub><em>q</em>−1</sub>(<em>y</em>) + <em>α</em>(<em>n</em>).

<a id="b100"></a>

The increase in potential due to the LINK operation, therefore, is at most <em>α</em>(<em>n</em>). The amortized cost of the LINK operation is <em>O</em>(1) + <em>α</em>(<em>n</em>) = <em>O</em>(<em>α</em>(<em>n</em>)). ▪

<a id="b101"></a>

> <strong><em>Lemma 19.13</em></strong>

<a id="b102"></a>

The amortized cost of each FIND-SET operation is <em>O</em>(<em>α</em>(<em>n</em>)).

<a id="b103"></a>

<strong><em>Proof</em></strong> Suppose that the <em>q</em>th operation is a FIND-SET and that the find path contains <em>s</em> nodes. The actual cost of the FIND-SET operation is <em>O</em>(<em>s</em>). We will show that no node’s potential increases due to the FIND-SET and that at least max {0, <em>s</em> − (<em>α</em>(<em>n</em>) + 2)} nodes on the find path have their potential decrease by at least 1.

<a id="b104"></a>

We first show that no node’s potential increases. [Lemma 19.10](clrs-19-4.md#b82) takes care of all nodes other than the root. If <em>x</em> is the root, then its potential is <em>α</em>(<em>n</em>) · <em>x</em>.<em>rank</em>, which does not change due to the FIND-SET operation.

<a id="b105"></a>

Now we show that at least max {0, <em>s</em> − (<em>α</em>(<em>n</em>) + 2)} nodes have their potential decrease by at least 1. Let <em>x</em> be a node on the find path such that <em>x</em>.<em>rank &gt;</em> 0 and <em>x</em> is followed somewhere on the find path by another node <em>y</em> that is not a root, where level(<em>y</em>) = level(<em>x</em>) just before the FIND-SET operation. (Node <em>y</em> need not <em>immediately</em> follow <em>x</em> on the find path.) All but at most <em>α</em>(<em>n</em>) + 2 nodes on the find path satisfy these constraints on <em>x</em>. Those that do not satisfy them are the first node on the find path (if it has rank 0), the last node on the path (i.e., the root), and the last node <em>w</em> on the path for which level(<em>w</em>) = <em>k</em>, for each <em>k</em> = 0, 1, 2, … , <em>α</em>(<em>n</em>) −1.

<a id="b106"></a>

Consider such a node <em>x</em>. It has positive rank and is followed somewhere on the find path by nonroot node <em>y</em> such that level(<em>y</em>) = level(<em>x</em>) before the path compression occurs. We claim that the path compression decreases <em>x</em>’s potential by at least 1. To prove this claim, let <em>k</em> = level(<em>x</em>) = level(<em>y</em>) and <em>i</em> = iter(<em>x</em>) before the path compression occurs. Just prior to the path compression caused by the FIND-SET, we have

<a id="b107"></a>

<em>x</em>.<em>p</em>.<em>rank</em> ≥ A<sub>k</sub><sup>(i)</sup>(x.rank) (by the definition (19.5) of iter(<em>x</em>)),

<a id="b108"></a>

<em>y</em>.<em>p</em>.<em>rank</em> ≥ <em>A</em><sub><em>k</em></sub>(<em>y</em>.<em>rank</em>) (by the definition (19.3) of level(<em>y</em>)), <em>y</em>.<em>rank</em> ≥ <em>x</em>.<em>p</em>.<em>rank</em> (by [Corollary 19.5](clrs-19-4.md#b31) and because <em>y</em> follows <em>x</em> on the find path).

<a id="b109"></a>

Putting these inequalities together gives

<a id="b110"></a>

<em>y</em>.<em>p</em>.<em>rank</em> ≥ <em>A</em><sub><em>k</em></sub>(<em>y</em>.<em>rank</em>)<br>≥ <em>A</em><sub><em>k</em></sub>(<em>x</em>.<em>p</em>.<em>rank</em>) (because <em>A</em><sub><em>k</em></sub>(<em>j</em>) is strictly increasing)<br>≥ $A_k(A_k^{(i)}$

> 校注　这一行的右端漏了自变量和右括号，应为 Aₖ(Aₖ⁽ⁱ⁾(x.rank))。按式（3.30），这就是对 x.rank 连续应用 i + 1 次 Aₖ。

<a id="b111"></a>

= A<sub>k</sub><sup>(i+1)</sup>(x.rank) (by the definition (3.30) of functional iteration).

<a id="b112"></a>

Because path compression makes <em>x</em> and <em>y</em> have the same parent, after path compression we have <em>x</em>.<em>p</em>.<em>rank</em> = <em>y</em>.<em>p</em>.<em>rank</em>. The parent of <em>y</em> might change due to the path compression, but if it does, the rank of <em>y</em>’s new parent compared with the rank of <em>y</em>’s parent before path compression is either the same or greater. Since <em>x</em>.<em>rank</em> does not change, x.p.rank = y.p.rank ≥ A<sub>k</sub><sup>(i+1)</sup>(x.rank) after path compression. By the definition (19.5) of the iter function, the value of iter(<em>x</em>) increases from <em>i</em> to at least <em>i</em> + 1. By Lemma 19.10, <em>ϕ</em><sub><em>q</em></sub>(<em>x</em>) ≤ <em>ϕ</em><sub><em>q</em>−1</sub>(<em>x</em>) − 1, so that <em>x</em>’s potential decreases by at least 1.

<a id="b113"></a>

The amortized cost of the FIND-SET operation is the actual cost plus the change in potential. The actual cost is <em>O</em>(<em>s</em>), and we have shown that the total potential decreases by at least max {0, <em>s</em> − (<em>α</em>(<em>n</em>) + 2)}. The amortized cost, therefore, is at most <em>O</em>(<em>s</em>) − (<em>s</em> − (<em>α</em>(<em>n</em>) + 2)) = <em>O</em>(<em>s</em>) − <em>s</em> + <em>O</em>(<em>α</em>(<em>n</em>)) = <em>O</em>(<em>α</em>(<em>n</em>)), since we can scale up the units of potential to dominate the constant hidden in <em>O</em>(<em>s</em>). (See [Exercise 19.4-6](clrs-19-4.md#b124).) ▪

<a id="b114"></a>

Putting the preceding lemmas together yields the following theorem.

<a id="b115"></a>

> <strong><em>Theorem 19.14</em></strong>

<a id="b116"></a>

A sequence of <em>m</em> MAKE-SET, UNION, and FIND-SET operations, <em>n</em> of which are MAKE-SET operations, can be performed on a disjoint-set forest with union by rank and path compression in <em>O</em>(<em>m α</em>(<em>n</em>)) time.

<a id="b117"></a>

<strong><em>Proof</em></strong> Immediate from [Lemmas 19.7](clrs-19-4.md#b39), [19.11](clrs-19-4.md#b88), [19.12](clrs-19-4.md#b91), and [19.13](clrs-19-4.md#b101). ▪

<a id="b118"></a>

### Exercises

<a id="b119"></a>

<strong>19.4-1</strong> Prove [Lemma 19.4](clrs-19-4.md#b28).

[答案](clrs-sup-3-s-19-4-1.md#b0) · [手册](clrs-sup-2-s-19-4-1.md#b0)

<a id="b120"></a>

<strong>19.4-2</strong> Prove that every node has rank at most ⌊lg <em>n</em>⌋.

[答案](clrs-sup-3-s-19-4-2.md#b0) · [手册](clrs-sup-2-s-19-4-2.md#b0)

<a id="b121"></a>

<strong>19.4-3</strong> In light of [Exercise 19.4-2](clrs-19-4.md#b120), how many bits are necessary to store <em>x</em>.<em>rank</em> for each node <em>x</em>?

[答案](clrs-sup-3-s-19-4-3.md#b0) · [手册](clrs-sup-2-s-19-4-3.md#b0)

<a id="b122"></a>

<strong>19.4-4</strong> Using [Exercise 19.4-2](clrs-19-4.md#b120), give a simple proof that operations on a disjoint-set forest with union by rank but without path compression run in <em>O</em>(<em>m</em> lg <em>n</em>) time.

[答案](clrs-sup-3-s-19-4-4.md#b0) · [手册](clrs-sup-2-s-19-4-4.md#b0)

<a id="b123"></a>

<strong>19.4-5</strong> Professor Dante reasons that because node ranks increase strictly along a simple path to the root, node levels must monotonically increase along the path. In other words, if <em>x</em>.<em>rank &gt;</em> 0 and <em>x</em>.<em>p</em> is not a root, then level(<em>x</em>) ≤ level(<em>x</em>.<em>p</em>). Is the professor correct?

[答案](clrs-sup-3-s-19-4-5.md#b0) · [手册](clrs-sup-2-s-19-4-5.md#b0)

<a id="b124"></a>

<strong>19.4-6</strong> The proof of [Lemma 19.13](clrs-19-4.md#b101) ends with scaling the units of potential to dominate the constant hidden in the <em>O</em>(<em>s</em>) term. To be more precise in the proof, you need to change the definition (19.7) of the potential function to multiply each of the two cases by a constant, say <em>c</em>, that dominates the constant in the <em>O</em>(<em>s</em>) term. How must the rest of the analysis change to accommodate this updated potential function?

[答案](clrs-sup-3-s-19-4-6.md#b0) · [手册](clrs-sup-2-s-19-4-6.md#b0)

<a id="b125"></a>

<strong>★ 19.4-7</strong> Consider the function <em>α</em>′(<em>n</em>) = min {<em>k</em> : <em>A</em><sub><em>k</em></sub>(1) ≥ lg(<em>n</em> + 1)}. Show that <em>α</em>′(<em>n</em>) ≤ 3 for all practical values of <em>n</em> and, using [Exercise 19.4-2](clrs-19-4.md#b120), show how to modify the potential-function argument to prove that performing a sequence of <em>m</em> MAKE-SET, UNION, and FIND-SET operations, <em>n</em> of which are MAKE-SET operations, on a disjoint-set forest with union by rank and path compression takes <em>O</em>(<em>mα</em>′(<em>n</em>)) time.

[答案](clrs-sup-3-s-19-4-7.md#b0) · [手册](clrs-sup-2-s-19-4-7.md#b0)
