# Problems

Source pages 1338–1340 · [中文](../zh/clrs-33-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>33-1 Newton’s method</em></strong>

<a id="b1"></a>

Gradient descent iteratively moves closer to a desired value (the minimum) of a function. Another algorithm in this spirit is known as <strong><em>Newton’s method</em></strong>, which is an iterative algorithm that finds the root of a function. Here, we consider Newton’s method which, given a function <em>f</em> : ℝ → ℝ, finds a value <em>x</em><sup>\*</sup> such that <em>f</em>(<em>x</em><sup>\*</sup> ) = 0. The algorithm moves through a series of points <em>x</em><sup>(0)</sup>, <em>x</em><sup>(1)</sup>, …. If the algorithm is currently at a point <em>x</em><sup>(<em>t</em>)</sup>, then to find point <em>x</em><sup>(<em>t</em>+1)</sup>, it first takes the equation of the line tangent to the curve at <em>x</em> = <em>x</em><sup>(<em>t</em>)</sup>,

<a id="b2"></a>

<em>y</em> = <em>f</em>′(<em>x</em><sup>(<em>t</em>)</sup>)(<em>x</em> – <em>x</em><sup>(<em>t</em>)</sup>) + <em>f</em>(<em>x</em><sup>(<em>t</em>)</sup>).

<a id="b3"></a>

It then uses the <em>x</em>-intercept of this line as the next point <em>x</em><sup>(<em>t</em>+1)</sup>.

<a id="b4"></a>

<strong><em>a.</em></strong> Show that the algorithm described above can be summarized by the update rule

<a id="b5"></a>

$$
x^{(t+1)}=x^{(t)}-\frac{f(x^{(t)})}{f'(x^{(t)})}.
$$

<a id="b6"></a>

We restrict our attention to some domain <em>I</em> and assume that <em>f</em>′(<em>x</em>) ≠ 0 for all <em>x</em> ∈ <em>I</em> and that <em>f</em>″(<em>x</em>) is continuous. We also assume that the starting point <em>x</em><sup>(0)</sup> is sufficiently close to <em>x</em><sup>\*</sup>, where “sufficiently close” means that we can use only the first two terms of the Taylor expansion of <em>f</em>(<em>x</em><sup>\*</sup>) about <em>x</em><sup>(0)</sup>, namely

<a id="b7"></a>

<math displaystyle="true"><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>x</mi><mo lspace="0" rspace="0">∗</mo></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>x</mi><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>0</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">+</mo><mi>f</mi><mo lspace="0" rspace="0">′</mo><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>x</mi><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>0</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>x</mi><mo lspace="0" rspace="0">∗</mo></msup><mo>−</mo><msup><mi>x</mi><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>0</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">+</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>f</mi><mo lspace="0" rspace="0">″</mo><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>γ</mi><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>0</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><msup><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>x</mi><mo lspace="0" rspace="0">∗</mo></msup><mo>−</mo><msup><mi>x</mi><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>0</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow><mn>2</mn></msup><mo>,</mo></math>(33.34)

<a id="b8"></a>

where <em>γ</em><sup>(0)</sup> is some value between <em>x</em><sup>(0)</sup> and <em>x</em><sup>\*</sup>. If the approximation in equation (33.34) holds for <em>x</em><sup>(0)</sup>, it also holds for any point closer to <em>x</em><sup>\*</sup>.

<a id="b9"></a>

<strong><em>b.</em></strong> Assume that the function <em>f</em> has exactly one point <em>x</em><sup>\*</sup> for which <em>f</em>(<em>x</em><sup>\*</sup>) = 0.

<a id="b10"></a>

Let <em>ϵ</em><sup>(<em>t</em>)</sup> = |<em>x</em><sup>(<em>t</em>)</sup> – <em>x</em><sup>\*</sup>|. Using the Taylor expansion in equation (33.34), show that

<a id="b11"></a>

$$
\epsilon^{(t+1)}=\frac{|f''(\gamma^{(t)})|}{2|f'(\gamma^{(t)})|}\epsilon^{(t)},
$$

> 校注　由牛顿迭代式和式（33.34），分母应为 2|f′(x⁽ᵗ⁾)|，最右侧的因子应为 (ε⁽ᵗ⁾)²。只有二阶导数取在中间点 γ⁽ᵗ⁾。

<a id="b12"></a>

where <em>γ</em><sup>(<em>t</em>)</sup> is some value between <em>x</em><sup>(<em>t</em>)</sup> and <em>x</em><sup>\*</sup>.

<a id="b13"></a>

<strong><em>c.</em></strong> If

<a id="b14"></a>

$$
\frac{|f''(\gamma^{(t)})|}{2|f'(\gamma^{(t)})|}\le c
$$

<a id="b15"></a>

for some constant <em>c</em> and <em>ϵ</em><sup>(0)</sup> &lt; 1, then we say that the function <em>f</em> has <strong><em>quadratic convergence</em></strong>, since the error decreases quadratically. Assuming that <em>f</em> has quadratic convergence, how many iterations are needed to find a root of <em>f</em>(<em>x</em>) to an accuracy of <em>δ</em>? Your answer should include <em>δ</em>.

<a id="b16"></a>

<strong><em>d.</em></strong> Suppose you wish to find a root of the function <em>f</em>(<em>x</em>) = (<em>x</em> – 3)<sup>2</sup>, which is also the minimizer, and you start at <em>x</em><sup>(0)</sup> = 3.5. Compare the number of iterations needed by gradient descent to find the minimizer and Newton’s method to find the root.

<a id="b17"></a>

<strong><em>33-2 Hedge</em></strong>

<a id="b18"></a>

Another variant in the multiplicative-weights framework is known as HEDGE. It differs from WEIGHTED MAJORITY in two ways. First, HEDGE makes the prediction randomly—in iteration <em>t</em>, it assigns a probability p<sub>i</sub><sup>(t)</sup> = w<sub>i</sub><sup>(t)</sup>/Z<sup>(t)</sup> to expert <em>E</em><sub><em>i</em></sub>, where Z<sup>(t)</sup> = ∑<sub>i=1</sub><sup>n</sup> w<sub>i</sub><sup>(t)</sup>. It then chooses an expert <em>E</em><sub><em>i</em>′</sub> according to this probability distribution and predicts according to <em>E</em><sub><em>i</em>′</sub>. Second, the update rule is different. If an expert makes a mistake, line 16 updates that expert’s weight by the rule w<sub>i</sub><sup>(t+1)</sup> = w<sub>i</sub><sup>(t)</sup>e<sup>−ϵ</sup>, for some 0 &lt; <em>ϵ</em> &lt; 1. Show that the expected number of mistakes made by HEDGE, running for <em>T</em> rounds, is at most <em>m</em><sup>\*</sup> + (ln <em>n</em>)/<em>ϵ</em> + <em>ϵT</em>.

<a id="b19"></a>

<strong><em>33-3 Nonoptimality of Lloyd’s procedure in one dimension</em></strong>

<a id="b20"></a>

Give an example to show that even in one dimension, Lloyd’s procedure for finding clusters does not always return an optimum result. That is, Lloyd’s procedure may terminate and return as a result a set <em>C</em> of clusters that does not minimize <em>f</em>(<em>S</em>, <em>C</em>), even when <em>S</em> is a set of points on a line.

<a id="b21"></a>

<strong><em>33-4 Stochastic gradient descent</em></strong>

<a id="b22"></a>

Consider the problem described in [Section 33.3](clrs-33-3.md) of fitting a line <em>f</em>(<em>x</em>) = <em>ax</em> + <em>b</em> to a given set of point/value pairs <em>S</em> = {(<em>x</em><sub>1</sub>, <em>y</em><sub>1</sub>), …, (<em>x</em><sub><em>T</em></sub>, <em>y</em><sub><em>T</em></sub>)} by optimizing the choice of the parameters <em>a</em> and <em>b</em> using gradient descent to find a best least-squares fit. Here we consider the case where <em>x</em> is a real-valued variable, rather than a vector.

<a id="b23"></a>

Suppose that you are not given the point/value pairs in <em>S</em> all at once, but only one at a time in an online manner. Furthermore, the points are given in random order. That is, you know that there are <em>n</em> points, but in iteration <em>t</em> you are given only (<em>x</em><sub><em>i</em></sub>, <em>y</em><sub><em>i</em></sub>) where <em>i</em> is independently and randomly chosen from {1, …, <em>T</em>}.

<a id="b24"></a>

You can use gradient descent to compute an estimate to the function. As each point (<em>x</em><sub><em>i</em></sub>, <em>y</em><sub><em>i</em></sub>) is considered, you can update the current values of <em>a</em> and <em>b</em> by taking the derivative with respect to <em>a</em> and <em>b</em> of the term of the objective function depending on (<em>x</em><sub><em>i</em></sub>, <em>y</em><sub><em>i</em></sub>). Doing so gives you a stochastic estimate of the gradient, and you can then take a small step in the opposite direction.

<a id="b25"></a>

Give pseudcode to implement this variant of gradient descent. What would the expected value of the error be as a function of <em>T</em>, <em>L</em>, and <em>R</em>? (<em>Hint:</em> Replicate the analysis of GRADIENT-DESCENT in [Section 33.3](clrs-33-3.md) for this variant.)

<a id="b26"></a>

This procedure and its variants are known as <strong><em>stochastic gradient descent</em></strong>.
