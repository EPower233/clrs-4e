# 33.3 Gradient descent

Source pages 1317–1337 · [中文](../zh/clrs-33-3.md) · [目录](../目录.md)

<a id="b0"></a>

Suppose that you have a set {<em>p</em><sub>1</sub>, <em>p</em><sub>2</sub>, …, <em>p</em><sub><em>n</em></sub>} of points and you want to find the line that best fits these points. For any line ℓ, there is a distance <em>d</em><sub><em>i</em></sub> between each point <em>p</em><sub><em>i</em></sub> and the line. You want to find the line that minimizes some function <em>f</em>(<em>d</em><sub>1</sub>, …, <em>d</em><sub><em>n</em></sub>). There are many possible choices for the definition of distance and for the function <em>f</em>. For example, the distance can be the projection distance to the line and the function can be the sum of the squares of the distances. This type of problem is common in data science and machine learning—the line is the hypothesis that best describes the data—where the particular definition of best is determined by the definition of distance and the objective <em>f</em>. If the definition of distance and the function <em>f</em> are linear, then we have a linear-programming problem, as discussed in [Chapter 29](clrs-29.md). Although the linear-programming framework captures several important problems, many other problems, including various machine-learning problems, have objectives and constraints that are not necessarily linear. We need frameworks and algorithms to solve such problems.

<a id="b1"></a>

In this section, we consider the problem of optimizing a continuous function and discuss one of the most popular methods to do so: gradient descent. Gradient descent is a general method for finding a local minimum of a function <em>f</em> : ℝ<sup><em>n</em></sup> → ℝ, where informally, a local minimum of a function <em>f</em> is a point <strong>x</strong> for which <em>f</em>(<strong>x</strong>) ≤ <em>f</em>(<strong>x</strong>′) for all <strong>x</strong>′ that are “near” <strong>x</strong>. When the function is convex, it can find a point near the <strong><em>global minimizer</em></strong> of <em>f</em>: an <em>n</em>-vector argument <strong>x</strong> = (<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>n</em></sub>) such that <em>f</em>(<strong>x</strong>) is minimum. For the intuitive idea behind gradient descent, imagine being in a landscape of hills and valleys, and wanting to get to a low point as quickly as possible. You survey the terrain and choose to move in the direction that takes you downhill the fastest from your current position. You move in that direction, but only for a short while, because as you proceed, the terrain changes and you might need to choose a different direction. So you stop, reevaluate the possible directions and move another short distance in the steepest downhill direction, which might differ from the direction of your previous movement. You continue this process until you reach a point from which all directions lead up. Such a point is a local minimum.

<a id="b2"></a>

In order to make this informal procedure more formal, we need to define the gradient of a function, which in the analogy above is a measure of the steepness of the various directions. Given a function <em>f</em> : ℝ<sup><em>n</em></sup> → ℝ, its <strong><em>gradient</em></strong> ∇<em>f</em> is a function ∇<em>f</em> : ℝ<sup><em>n</em></sup> → ℝ<sup><em>n</em></sup> comprising <em>n</em> partial derivatives: $(\nabla f)(\mathbf x)=\left(\frac{\partial f}{\partial x_1},\frac{\partial f}{\partial x_2},\ldots,\frac{\partial f}{\partial x_n}\right)$. Analogous to the derivative of a function of a single variable, the gradient can be viewed as a direction in which the function value locally increases the fastest, and the rate of that increase. This view is informal; in order to make it formal we would have to define what local means and place certain conditions, such as continuity or existence of derivatives, on the function. Nevertheless, this view motivates the key step of gradient descent—move in the direction opposite to the gradient, by a distance influenced by the magnitude of the gradient.

<a id="b3"></a>

The general procedure of gradient descent proceeds in steps. You start at some initial point <strong>x</strong><sup><strong>(0)</strong></sup>, which is an <em>n</em>-vector. At each step <em>t</em>, you compute the value of the gradient of <em>f</em> at point <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>, that is, (∇<em>f</em>)(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>), which is also an <em>n</em>-vector. You then move in the direction opposite to the gradient in each dimension at <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup> to arrive at the next point <strong>x</strong><sup><strong>(<em>t</em>+1)</strong></sup>, which again is an <em>n</em>-vector. Because you moved in a monotonically decreasing direction in each dimension, you should have that <em>f</em>(<strong>x</strong><sup><strong>(<em>t</em>+1)</strong></sup>) ≤ <em>f</em>(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>). Several details are needed to turn this idea into an actual algorithm. The two main details are that you need an initial point and that you need to decide how far to move in the direction of the negative gradient. You also need to understand when to stop and what you can conclude about the quality of the solution found. We will explore these issues further in this section, for both constrained minimization, where there are additional constraints on the points, and unconstrained minimization, where there are none.

<a id="b4"></a>

### Unconstrained gradient descent

<a id="b5"></a>

In order to gain intuition, let’s consider unconstrained gradient descent in just one dimension, that is, when <em>f</em> is a function of a scalar <em>x</em>, so that <em>f</em> : ℝ → ℝ. In this case, the gradient ∇<em>f</em> of <em>f</em> is just <em>f</em>′(<em>x</em>), the derivative of <em>f</em> with respect to <em>x</em>. Consider the function <em>f</em> shown in blue in [Figure 33.3](clrs-33-3.md#b6), with minimizer <em>x</em><sup>\*</sup> and starting point <em>x</em><sup>(0)</sup>. The gradient (derivative) <em>f</em>′ (<em>x</em><sup>(0)</sup>), shown in orange, has a negative slope, so that a small step from <em>x</em><sup>(0)</sup> in the direction of increasing <em>x</em> results in a point <em>x</em>′ for which <em>f</em>(<em>x</em>′) &lt; <em>f</em>(<em>x</em><sup>(0)</sup>). Too large a step, however, results in a

<a id="b6"></a>

![Figure 33.3 A function f : ℝ → ℝ, shown in blue. Its gradient at point x(0), in orange,…](../../assets/clrs/i18934.jpg)

<a id="b7"></a>

<strong>[Figure 33.3](clrs-33-3.md#b6)</strong> A function <em>f</em> : ℝ → ℝ, shown in blue. Its gradient at point <em>x</em><sup>(0)</sup>, in orange, has a negative slope, and so a small increase in <em>x</em> from <em>x</em><sup>(0)</sup> to <em>x</em>′ results in <em>f</em>(<em>x</em>′) &lt; <em>f</em>(<em>x</em><sup>(0)</sup>). Small increases in <em>x</em> from <em>x</em><sup>(0)</sup> head toward x̂, which gives a local minimum. Too large an increase in <em>x</em> can end up at <em>x</em>″, where <em>f</em>(<em>x</em>″) &gt; <em>f</em>(<em>x</em><sup>(0)</sup>). Small steps starting from <em>x</em><sup>(0)</sup> and going only in the direction of decreasing values of <em>f</em> cannot end up at the global minimizer <em>x</em><sup>\*</sup>.

<a id="b8"></a>

point <em>x</em>″ for which <em>f</em>(<em>x</em>″) &gt; <em>f</em>(<em>x</em><sup>(0)</sup>), so this is a bad idea. Restricting ourselves to small steps, where each one has <em>f</em>(<em>x</em>′) &lt; <em>f</em>(<em>x</em>), eventually results in getting close to point x̂, which gives a local minimum. By taking only small downhill steps, however, gradient descent has no chance to get to the global minimizer <em>x</em><sup>\*</sup>, given the starting point <em>x</em><sup>(0)</sup>.

<a id="b9"></a>

We draw two observations from this simple example. First, gradient descent converges toward a local minimum, and not necessarily a global minimum. Second, the speed at which it converges and how it behaves are related to properties of the function, to the initial point, and to the step size of the algorithm.

<a id="b10"></a>

The procedure [GRADIENT-DESCENT](clrs-33-3.md#b11) takes as input a function <em>f</em>, an initial point <strong>x</strong><sup><strong>(0)</strong></sup> ∈ ℝ<sup><em>n</em></sup>, a fixed step-size multiplier <em>γ</em> &gt; 0, and a number <em>T</em> &gt; 0 of steps to take. Each iteration of the <strong>for</strong> loop of lines 2–4 performs a step by computing the <em>n</em>-dimensional gradient at point <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup> and then moving distance <em>γ</em> in the opposite direction in the <em>n</em>-dimensional space. The complexity of computing the gradient depends on the function <em>f</em> and can sometimes be expensive. Line 3 sums the points visited. After the loop terminates, line 6 returns <strong>x-avg</strong>, the average of all the points visited except for the last one, <strong>x</strong><sup><strong>(<em>T</em>)</strong></sup>. It might seem more natural to return <strong>x</strong><sup><strong>(<em>T</em>)</strong></sup>, and in fact, in many circumstances, you might prefer to have the function return <strong>x</strong><sup><strong>(<em>T</em>)</strong></sup>. For the version we will analyze, however, we use <strong>x-avg</strong>.

<a id="b11"></a>

```
GRADIENT-DESCENT(f, x^{(0)}, γ, T)
1  sum = 0   // n-dimensional vector, initially all 0
2  for t = 0 to T – 1
3      sum = sum + x^{(t)}   // add each of n dimensions into sum
4      x^{(t+1)} = x^{(t)} – γ · (∇f)(x^{(t)})   // (∇f)(x^{(t)}), x^{(t+1)} are  n-dimensional
5  x-avg = sum/T   // divide each of n dimensions by T
6  return x-avg
```

<a id="b12"></a>

[Figure 33.4](clrs-33-3.md#b17) depicts how gradient descent ideally runs on a convex 1-dimensional function.[<sup>1</sup>](clrs-33-notes.md#b7) We’ll define convexity more formally below, but the figure shows that each iteration moves in the direction opposite to the gradient, with the distance moved being proportional to the magnitude of the gradient. As the iterations proceed, the magnitude of the gradient decreases, and thus the distance moved along the horizontal axis decreases. After each iteration, the distance to the optimal point <strong>x</strong><sup>\*</sup> decreases. This ideal behavior is not guaranteed to occur in general, but the analysis in the remainder of this section formalizes when this behavior occurs and quantifies the number of iterations needed. Gradient descent does not always work, however. We have already seen that if the function is not convex, gradient descent can converge to a local, rather than global, minimum. We have also seen that if the step size is too large, GRADIENT-DESCENT can overshoot the minimum and wind up farther away. (It is also possible to overshoot the minimum and wind up closer to the optimum.)

<a id="b13"></a>

### Analysis of unconstrained gradient descent for convex functions

<a id="b14"></a>

Our analysis of gradient descent focuses on convex functions. Inequality (C.29) on page 1194 defines a convex function of one variable, as shown in [Figure 33.5](clrs-33-3.md#b19). We can extend that definition to a function <em>f</em> : ℝ<sup><em>n</em></sup> → ℝ and say that <em>f</em> is <strong><em>convex</em></strong> if for all <strong>x</strong>, <strong>y</strong> ∈ ℝ<sup><em>n</em></sup> and for all 0 ≤ λ ≤ 1, we have

<a id="b15"></a>

$$
f(\lambda x + (1 - \lambda )y) \le  \lambda f(x) + (1 - \lambda ) f(y).\tag{33.18}
$$

<a id="b16"></a>

(Inequalities (33.18) and (C.29) are the same, except for the dimensions of <strong>x</strong> and <strong>y</strong>.) We also assume that our convex functions are closed[<sup>2</sup>](clrs-33-notes.md#b8) and differentiable.

<a id="b17"></a>

![Figure 33.4 An example of running gradient descent on a convex function f : ℝ → ℝ, show…](../../assets/credC4/fig-33-4.svg)

<a id="b18"></a>

<strong>[Figure 33.4](clrs-33-3.md#b17)</strong> An example of running gradient descent on a convex function <em>f</em> : ℝ → ℝ, shown in blue. Beginning at point <strong>x</strong><sup><strong>(0)</strong></sup>, each iteration moves in the direction opposite to the gradient, and the distance moved is proportional to the magnitude of the gradient. Orange lines represent the negative of the gradient at each point, scaled by the step size <em>γ</em>. As the iterations proceed, the magnitude of the gradient decreases, and the distance moved decreases correspondingly. After each iteration, the distance to the optimal point <strong>x</strong><sup>\*</sup> decreases.

<a id="b19"></a>

![Figure 33.5 A convex function f : ℝ → ℝ, shown in blue, with local and global minimizer…](../../assets/credC4/fig-33-5.svg)

<a id="b20"></a>

<strong>[Figure 33.5](clrs-33-3.md#b19)</strong> A convex function <em>f</em> : ℝ → ℝ, shown in blue, with local and global minimizer <strong>x</strong><sup>\*</sup>. Because <em>f</em> is convex, <em>f</em>(<em>λ</em><strong>x</strong> + (1 – <em>λ</em>)<strong>y</strong>) ≤ <em>λf</em>(<strong>x</strong>) + (1 – <em>λ</em>)<em>f</em>(<strong>y</strong>) for any two values <strong>x</strong> and <strong>y</strong> and all 0 ≤ <em>λ</em> ≤ 1, shown for a particular value of <em>λ</em>. Here, the orange line segment represents all values <em>λf</em>(<strong>x</strong>) + (1 – <em>λ</em>)<em>f</em>(<strong>y</strong>) for 0 ≤ <em>λ</em> ≤ 1, and it is above the blue line.

<a id="b21"></a>

A convex function has the property that any local minimum is also a global minimum. To verify this property, consider inequality (33.18), and suppose for the purpose of contradiction that <strong>x</strong> is a local minimum but not a global minimum and <strong>y</strong> ≠ <strong>x</strong> is a global minimum, so <em>f</em>(<strong>y</strong>) &lt; <em>f</em>(<strong>x</strong>). Then we have

<a id="b22"></a>

<em>f</em>(<em>λ</em><strong>x</strong> + (1 – <em>λ</em>)<strong>y</strong>) ≤ <em>λf</em>(<strong>x</strong>) + (1 – <em>λ</em>)<em>f</em>(<strong>y</strong>) (by inequality (33.18))<br>&lt; <em>λf</em>(<strong>x</strong>) + (1 – <em>λ</em>)<em>f</em>(<strong>x</strong>)<br>= <em>f</em>(<strong>x</strong>).

<a id="b23"></a>

Thus, letting approach 1, we see that there is another point near <strong>x</strong>, say <strong>x</strong>′, such that <em>f</em>(<strong>x</strong>′) &lt; <em>f</em>(<strong>x</strong>), so <strong>x</strong> is not a local minimum.

> 校注　原页在 letting 和 approach 之间留空。上式中的插值参数是 λ，这里是让 λ 趋近于 1。

<a id="b24"></a>

Convex functions have several useful properties. The first property, whose proof we leave as [Exercise 33.3-1](clrs-33-3.md#b115), says that a convex function always lies above its tangent hyperplane. In the context of gradient descent, angle brackets denote the notation for inner product defined on page 1219 rather than denoting a sequence.

<a id="b25"></a>

> <strong><em>Lemma 33.6</em></strong>

<a id="b26"></a>

For any convex differentiable function <em>f</em> : ℝ<sup><em>n</em></sup> → ℝ and for all <em>x</em>, <em>y</em> ∈ ℝ<sup><em>n</em></sup>, we have

$$
f(\mathbf{x})\le f(\mathbf{y})+\langle(\nabla f)(\mathbf{x}),\mathbf{x}-\mathbf{y}\rangle.
$$

▪

> 校注　底本在 f(x) 前多印了一个 ≤。结合上文的切平面说明及式 (33.30) 下方引用，本行从 f(x) ≤ f(y) 开始读。本页已据此改排。

<a id="b27"></a>

The second property, which [Exercise 33.3-2](clrs-33-3.md#b116) asks you to prove, is a repeated application of the definition of convexity in inequality (33.18).

<a id="b28"></a>

> <strong><em>Lemma 33.7</em></strong>

<a id="b29"></a>

For any convex function <em>f</em> : ℝ<sup><em>n</em></sup> → ℝ, for any integer <em>T</em> ≥ 1, and for all <strong>x</strong><sup><strong>(0)</strong></sup>, …, <strong>x</strong><sup><strong>(<em>T</em>–1)</strong></sup> ∈ ℝ<sup><em>n</em></sup>, we have

<a id="b30"></a>

$$
f\left(\frac{\mathbf x^{(0)}+\cdots+\mathbf x^{(T-1)}}{T}\right)\le\frac{f(\mathbf x^{(0)})+\cdots+f(\mathbf x^{(T-1)})}{T}.\tag{33.19}
$$

▪

<a id="b31"></a>

The left-hand side of inequality (33.19) is the value of <em>f</em> at the vector <strong>x-avg</strong> that GRADIENT-DESCENT returns.

<a id="b32"></a>

We now proceed to analyze GRADIENT-DESCENT. It might not return the exact global minimizer <strong>x</strong><sup>\*</sup>. We use an error bound <em>ϵ</em>, and we want to choose <em>T</em> so that <em>f</em>(<strong>x-avg</strong>) – <em>f</em>(<strong>x</strong><sup>\*</sup>) ≤ <em>ϵ</em> at termination. The value of <em>ϵ</em> depends on the number <em>T</em> of iterations and two additional values. First, since you expect it to be better to start close to the global minimizer, <em>ϵ</em> is a function of

<a id="b33"></a>

$$
R = \Vert x^{(0)} - x^{*}\Vert ,\allowbreak \tag{33.20}
$$

<a id="b34"></a>

the euclidean norm (or distance, defined on page 1219) of the difference between <strong>x</strong><sup><strong>(0)</strong></sup> and <strong>x</strong><sup>\*</sup>. The error bound <em>ϵ</em> is also a function of a quantity we call <em>L</em>, which is an upper bound on the magnitude ∥(∇<em>f</em>)(<strong>x</strong>)∥ of the gradient, so that

<a id="b35"></a>

$$
\Vert (∇f)(x)\Vert  \le  L,\allowbreak \tag{33.21}
$$

<a id="b36"></a>

where <strong>x</strong> ranges over all the points <strong>x</strong><sup><strong>(0)</strong></sup>, …, <strong>x</strong><sup><strong>(<em>T</em>–1)</strong></sup> whose gradients are computed by GRADIENT-DESCENT. Of course, we don’t know the values of <em>L</em> and <em>R</em>, but for now let’s assume that we do. We’ll discuss later how to remove these assumptions. The analysis of GRADIENT-DESCENT is summarized in the following theorem.

<a id="b37"></a>

> <strong><em>Theorem 33.8</em></strong>

<a id="b38"></a>

Let <strong>x</strong><sup>\*</sup> ∈ ℝ<sup><em>n</em></sup> be the minimizer of a convex function <em>f</em>, and suppose that an execution of GRADIENT-DESCENT(<em>f</em>, <strong>x</strong><sup><strong>(0)</strong></sup>, <em>γ</em>, <em>T</em>) returns <strong>x-avg</strong>, where γ = R/(L√T) and <em>R</em> and <em>L</em> are defined in equations (33.20) and (33.21). Let ϵ = RL/√T. Then we have <em>f</em>(<strong>x-avg</strong>) – <em>f</em>(<strong>x</strong><sup>\*</sup>) ≤ <em>ϵ</em>. ▪

<a id="b39"></a>

We now prove this theorem. We do not give an absolute bound on how much progress each iteration makes. Instead, we use a potential function, as in [Section 16.3](clrs-16-3.md). Here, we define a potential Φ(<em>t</em>) after computing <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>, such that Φ(<em>t</em>) ≥ 0 for <em>t</em> = 0, …, <em>T</em>. We define the <strong><em>amortized progress</em></strong> in the iteration that computes <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup> as

<a id="b40"></a>

$$
p(t) = f(x^{(t)}) - f(x^{*}) + \Phi (t + 1) - \Phi (t).\tag{33.22}
$$

<a id="b41"></a>

Along with including the change in potential (Φ(<em>t</em> + 1) – Φ(<em>t</em>)), equation (33.22) also subtracts the minimum value <em>f</em>(<strong>x</strong><sup>\*</sup>) because ultimately, you care not about the values <em>f</em>(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>) but about how close they are to <em>f</em>(<strong>x</strong><sup>\*</sup>). Suppose that we can show that <em>p</em>(<em>t</em>) ≤ <em>B</em> for some value <em>B</em> and <em>t</em> = 0, …, <em>T</em> – 1. Then we can substitute for <em>p</em>(<em>t</em>) using equation (33.22), giving

<a id="b42"></a>

$$
f(x^{(t)}) - f(x^{*}) \le  B - \Phi (t + 1) + \Phi (t).\tag{33.23}
$$

<a id="b43"></a>

Summing inequality (33.23) over <em>t</em> = 0, …, <em>T</em> – 1 yields

<a id="b44"></a>

$$
\sum_{t=0}^{T-1}(f(\mathbf{x}^{(t)})-f(\mathbf{x}^*))\le\sum_{t=0}^{T-1}(B-\Phi(t+1)+\Phi(t)).
$$

<a id="b45"></a>

Observing that we have a telescoping series on the right and regrouping terms, we have that

<a id="b46"></a>

$$
\left(\sum_{t=0}^{T-1}f(\mathbf{x}^{(t)})\right)-T\cdot f(\mathbf{x}^*)\le TB-\Phi(T)+\Phi(0).
$$

<a id="b47"></a>

Dividing by <em>T</em> and dropping the positive term Φ(<em>T</em>) gives

<a id="b48"></a>

$$
\frac{\sum_{t=0}^{T-1}f(\mathbf{x}^{(t)})}{T}-f(\mathbf{x}^*)\le B+\frac{\Phi(0)}{T},\tag{33.24}
$$

<a id="b49"></a>

and thus we have

<a id="b50"></a>

$$
\begin{aligned}f(\textbf{x-avg})-f(\mathbf{x}^*)&=f\left(\frac{\sum_{t=0}^{T-1}\mathbf{x}^{(t)}}{T}\right)-f(\mathbf{x}^*)&&\text{(by the definition of } \textbf{x-avg}\text{)}\\&\le\frac{\sum_{t=0}^{T-1}f(\mathbf{x}^{(t)})}{T}-f(\mathbf{x}^*)&&\text{(by Lemma 33.7)}\\&\le B+\frac{\Phi(0)}{T}&&\text{(by inequality (33.24))}.\end{aligned}\tag{33.25}
$$

<a id="b51"></a>

In other words, if we can show that <em>p</em>(<em>t</em>) ≤ <em>B</em> for some value <em>B</em> and choose a potential function where Φ(0) is not too large, then inequality (33.25) tells us how close the function value <em>f</em>(<strong>x-avg</strong>) is to the function value <em>f</em>(<strong>x</strong><sup>\*</sup>) after <em>T</em> iterations. That is, we can set the error bound <em>ϵ</em> to <em>B</em> + Φ(0)/<em>T</em>.

<a id="b52"></a>

In order to bound the amortized progress, we need to come up with a concrete potential function. Define the potential function Φ(<em>t</em>) by

<a id="b53"></a>

$$
\Phi(t)=\frac{\lVert \mathbf{x}^{(t)}-\mathbf{x}^*\rVert^2}{2\gamma},\tag{33.26}
$$

<a id="b54"></a>

that is, the potential function is proportional to the square of the distance between the current point and the minimizer <strong>x</strong><sup>\*</sup>. With this potential function in hand, the next lemma provides a bound on the amortized progress made in any iteration of GRADIENT-DESCENT.

<a id="b55"></a>

> <strong><em>Lemma 33.9</em></strong>

<a id="b56"></a>

Let <strong>x</strong><sup>\*</sup> ∈ ℝ<sup><em>n</em></sup> be the minimizer of a convex function <em>f</em>, and consider an execution of GRADIENT-DESCENT(<em>f</em>, <strong>x</strong><sup><strong>(0)</strong></sup>, <em>γ</em>, <em>T</em>). Then for each point <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup> computed by the procedure, we have that

<a id="b57"></a>

$$
p(t)=f(\mathbf{x}^{(t)})-f(\mathbf{x}^*)+\Phi(t+1)-\Phi(t)\le \frac{\gamma L^2}{2}.
$$

<a id="b58"></a>

<strong><em>Proof</em></strong> We first bound the potential change Φ(<em>t</em> + 1) – Φ(<em>t</em>). Using the definition of Φ(<em>t</em>) from equation (33.26), we have

<a id="b59"></a>

$$
\Phi(t+1)-\Phi(t)=\frac{1}{2\gamma}\lVert \mathbf{x}^{(t+1)}-\mathbf{x}^*\rVert^2-\frac{1}{2\gamma}\lVert \mathbf{x}^{(t)}-\mathbf{x}^*\rVert^2.\tag{33.27}
$$

<a id="b60"></a>

From line 4 in GRADIENT-DESCENT, we know that

<a id="b61"></a>

$$
x^{(t+1)} - x^{(t)} = -\gamma  \cdot  (∇f)(x^{(t)}),\allowbreak \tag{33.28}
$$

<a id="b62"></a>

and so we would like to rewrite equation (33.27) to have <strong>x</strong><sup><strong>(<em>t</em>+1)</strong></sup> – <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup> terms. As [Exercise 33.3-3](clrs-33-3.md#b117) asks you to prove, for any two vectors <strong>a</strong>, <strong>b</strong> ∈ ℝ<sup><em>n</em></sup>, we have

<a id="b63"></a>

$$
\Vert a + b\Vert ^{2} - \Vert a\Vert ^{2} = 2\langle b,\allowbreak  a\rangle  + \Vert b\Vert ^{2}.\tag{33.29}
$$

<a id="b64"></a>

Letting <strong>a</strong> = <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup> – <strong>x</strong><sup>\*</sup> and <strong>b</strong> = <strong>x</strong><sup><strong>(<em>t</em>+1)</strong></sup> – <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>, we can write the right-hand side of equation (33.27) as

$$
\begin{aligned}&\frac{1}{2\gamma}\left(\lVert\mathbf{a}+\mathbf{b}\rVert^2-\lVert\mathbf{a}\rVert^2\right)\,.\end{aligned}
$$

 Then we can express the potential change as

<a id="b65"></a>

$$
\begin{aligned}&\Phi(t+1)-\Phi(t)\\&\quad=\frac{1}{2\gamma}\lVert \mathbf{x}^{(t+1)}-\mathbf{x}^*\rVert^2-\frac{1}{2\gamma}\lVert \mathbf{x}^{(t)}-\mathbf{x}^*\rVert^2&& \text{(by equation (33.27))}\\&\quad=\frac{1}{2\gamma}\left(2\langle \mathbf{x}^{(t+1)}-\mathbf{x}^{(t)},\mathbf{x}^{(t)}-\mathbf{x}^*\rangle+\lVert \mathbf{x}^{(t+1)}-\mathbf{x}^{(t)}\rVert^2\right)&& \text{(by equation (33.29))}\\&\quad=\frac{1}{2\gamma}\left(2\langle-\gamma\cdot (\nabla f)(\mathbf{x}^{(t)}),\mathbf{x}^{(t)}-\mathbf{x}^*\rangle+\lVert-\gamma\cdot (\nabla f)(\mathbf{x}^{(t)})\rVert^2\right)\\&\qquad \text{(by equation (33.28))}\\&\quad=-\langle (\nabla f)(\mathbf{x}^{(t)}),\mathbf{x}^{(t)}-\mathbf{x}^*\rangle+\frac{\gamma}{2}\lVert (\nabla f)(\mathbf{x}^{(t)})\rVert^2\\&\qquad\text{(by equation (D.3) on page 1219)}\\&\quad\le-(f(\mathbf{x}^{(t)})-f(\mathbf{x}^*))+\frac{\gamma}{2}\lVert (\nabla f)(\mathbf{x}^{(t)})\rVert^2&& \text{(by Lemma 33.6)},\end{aligned}\tag{33.30}
$$

<a id="b66"></a>

and thus we have

<a id="b67"></a>

<math displaystyle="true"><mi>Φ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>t</mi><mo>+</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>−</mo><mi>Φ</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>t</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">≤</mo><mo>−</mo><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>𝐱</mi><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>t</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">−</mo><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>𝐱</mi><mo lspace="0" rspace="0">∗</mo></msup><mo stretchy="false" lspace="0" rspace="0">)</mo><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">+</mo><mfrac><mi>γ</mi><mn>2</mn></mfrac><msup><mrow><mo stretchy="false" lspace="0" rspace="0">‖</mo><mo stretchy="false" lspace="0" rspace="0">(</mo><mo lspace="0" rspace="0">∇</mo><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo stretchy="false" lspace="0" rspace="0">(</mo><msup><mi>𝐱</mi><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>t</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msup><mo stretchy="false" lspace="0" rspace="0">)</mo><mo stretchy="false" lspace="0" rspace="0">‖</mo></mrow><mn>2</mn></msup></math>(33.31)

<a id="b68"></a>

We can now proceed to bound <em>p</em>(<em>t</em>). By the bound on the potential change from inequality (33.31), and using the definition of <em>L</em> (inequality (33.21)), we have

<a id="b69"></a>

$$
\begin{aligned}p(t)&= f(\mathbf{x}^{(t)})-f(\mathbf{x}^*)+\Phi(t+1)-\Phi(t)&& \text{(by equation (33.22))}\\&\le f(\mathbf{x}^{(t)})-f(\mathbf{x}^*)-(f(\mathbf{x}^{(t)})-f(\mathbf{x}^*))+\frac{\gamma}{2}\lVert (\nabla f)(\mathbf{x}^{(t)})\rVert^2\\&\qquad \text{(by inequality (33.31))}\\&=\frac{\gamma}{2}\lVert (\nabla f)(\mathbf{x}^{(t)})\rVert^2\\&\le \frac{\gamma L^2}{2}&& \text{(by inequality (33.21))}.\end{aligned}
$$

▪

<a id="b70"></a>

sult in the following theorem

> 校注　此处仅剩一个残句，原页和下一段之间没有更多文字。可直接接着读对定理 33.8 的证明。

<a id="b71"></a>

Having bounded the amortized progress in one step, we now analyze the entire GRADIENT-DESCENT procedure, completing the proof of [Theorem 33.8](clrs-33-3.md#b37).

<a id="b72"></a>

<strong><em>Proof of [Theorem 33.8](clrs-33-3.md#b37)</em></strong> Inequality (33.25) tells us that if we have an upper bound of <em>B</em> for <em>p</em>(<em>t</em>), then we also have the bound <em>f</em>(<strong>x-avg</strong>) – <em>f</em>(<strong>x</strong><sup>\*</sup>) ≤ <em>B</em> + Φ(0)/<em>T</em>. By equations (33.20) and (33.26), we have that Φ(0) = <em>R</em><sup>2</sup>/(2<em>γ</em>). [Lemma 33.9](clrs-33-3.md#b55) gives us the upper bound of <em>B</em> = <em>γL</em><sup>2</sup>/2, and so we have

<a id="b73"></a>

$$
\begin{aligned}f(\textbf{x-avg})-f(\mathbf{x}^*)&\le B+\frac{\Phi(0)}{T}&& \text{(by inequality (33.25))}\\&=\frac{\gamma L^2}{2}+\frac{R^2}{2\gamma T}.\end{aligned}
$$

<a id="b74"></a>

Our choice of γ = R/(L√T) in the statement of [Theorem 33.8](clrs-33-3.md#b37) balances the two terms, and we obtain

<a id="b75"></a>

$$
\begin{aligned}\frac{\gamma L^2}{2}+\frac{R^2}{2\gamma T}&=\frac{R}{L\sqrt T}\cdot\frac{L^2}{2}+\frac{R^2}{2T}\cdot\frac{L\sqrt T}{R}\\&=\frac{RL}{2\sqrt T}+\frac{RL}{2\sqrt T}\\&=\frac{RL}{\sqrt T}.\end{aligned}
$$

<a id="b76"></a>

Since we chose ϵ = RL/√T in the theorem statement, the proof is complete. ▪

<a id="b77"></a>

Continuing under the assumption that we know <em>R</em> (from equation (33.20)) and <em>L</em> (from inequality (33.21)), we can think of the analysis in a slightly different way. We can presume that we have a target accuracy <em>ϵ</em> and then compute the number of iterations needed. That is, we can solve ϵ = RL/√T for <em>T</em>, obtaining <em>T</em> = <em>R</em><sup>2</sup><em>L</em><sup>2</sup>/<em>ϵ</em><sup>2</sup>. The number of iterations thus depends on the square of <em>R</em> and <em>L</em> and, most importantly, on 1/<em>ϵ</em><sup>2</sup>. (The definition of <em>L</em> from inequality (33.21) depends on <em>T</em>, but we may know an upper bound on <em>L</em> that doesn’t depend on the particular value of <em>T</em>.) Thus, if you want to halve your error bound, you need to run four times as many iterations.

<a id="b78"></a>

It is quite possible that we don’t really know <em>R</em> and <em>L</em>, since you’d need to know <strong>x</strong><sup>\*</sup> in order to know <em>R</em> (since <em>R</em> = ∥<strong>x</strong><sup><strong>(0)</strong></sup> – <strong>x</strong><sup>\*</sup>∥), and you might not have an explicit upper bound on the gradient, which would provide <em>L</em>. You can, however, interpret the analysis of gradient descent as a proof that there is some step size for which the procedure makes progress toward the minimum. You can then compute a step size for which <em>f</em>(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>) – <em>f</em>(<strong>x</strong><sup><strong>(<em>t</em>+1)</strong></sup>) is large enough. In fact, not having a fixed step size multiplier can actually help in practice, as you are free to use any step size <em>s</em> that achieves sufficient decrease in the value of <em>f</em>. You can search for a step size that achieves a large decrease via a binary-search-like routine, which is often called <strong><em>line search</em></strong>. For a given function <em>f</em> and step size <em>s</em>, define the function <em>g</em>(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>, <em>s</em>) = <em>f</em>(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>) – <em>s</em>(∇<em>f</em>)(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>). Start with a small step size <em>s</em> for which <em>g</em>(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>, <em>s</em>) ≤ <em>f</em>(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>). Then repeatedly double <em>s</em> until <em>g</em>(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>, 2<em>s</em>) ≥ <em>g</em>(<strong>x</strong><sup><strong>(<em>t</em>)</strong></sup>, <em>s</em>), and then perform a binary search in the interval \[<em>s</em>, 2<em>s</em>\]. This procedure can produce a step size that achieves a significant decrease in the objective function. In other circumstances, however, you may know good upper bounds on <em>R</em> and <em>L</em>, typically from problem-specific information, which can suffice.

<a id="b79"></a>

The dominant computational step in each iteration of the <strong>for</strong> loop of lines 2–4 is computing the gradient. The complexity of computing and evaluating a gradient varies widely, depending on the application at hand. We’ll discuss several applications later.

<a id="b80"></a>

### Constrained gradient descent

<a id="b81"></a>

We can adapt gradient descent for constrained minimization to minimize a closed convex function <em>f</em>(<strong>x</strong>), subject to the additional requirement that <strong>x</strong> ∈ <em>K</em>, where <em>K</em> is a closed convex body. A <strong><em>body</em></strong> <em>K</em> ⊆ ℝ<sup><em>n</em></sup> is <strong><em>convex</em></strong> if for all <strong>x</strong>, <strong>y</strong> ∈ <em>K</em>, the convex combination <em>λ</em><strong>x</strong>+(1–<em>λ</em>)<strong>y</strong> ∈ <em>K</em> for all 0 ≤ <em>λ</em> ≤ 1. A <strong><em>closed</em></strong> convex body contains its limit points. Somewhat surprisingly, restricting to the constrained problem does not significantly increase the number of iterations of gradient descent. The idea is that you run the same algorithm, but in each iteration, check whether the current point <strong>x</strong><sup><strong>(<em>t</em>)</strong></sup> is still within the convex body <em>K</em>. If it is not, just move to the closest point in <em>K</em>. Moving to the closest point is known as <strong><em>projection</em></strong>. We formally define the projection ∏<sub><em>K</em></sub>(<strong>x</strong>) of a point <strong>x</strong> in <em>n</em> dimensions onto a convex body <em>K</em> as the point <strong>y</strong> ∈ <em>K</em> such that ∥<strong>x</strong> – <strong>y</strong>∥ = min {∥<strong>x</strong> – <strong>z</strong>∥ : <em>z</em> ∈ <em>K</em>}. If we have <strong>x</strong> ∈ <em>K</em>, then ∏<sub><em>K</em></sub>(<strong>x</strong>) = <strong>x</strong>.

<a id="b82"></a>

This one change yields the procedure GRADIENT-DESCENT-CONSTRAINED, in which line 4 of GRADIENT-DESCENT is replaced by two lines. It assumes that <strong>x</strong><sup><strong>(0)</strong></sup> ∈ <em>K</em>. Line 4 of GRADIENT-DESCENT-CONSTRAINED moves in the direction of the negative gradient, and line 5 projects back onto <em>K</em>. The lemma that follows helps to show that when <strong>x</strong><sup>\*</sup> ∈ <em>K</em>, if the projection step in line 5 moves from a point outside of <em>K</em> to a point in <em>K</em>, it cannot be moving away from <strong>x</strong><sup>\*</sup>.

<a id="b83"></a>

```
GRADIENT-DESCENT-CONSTRAINED(f, x^{(0)}, γ, T, K)
1  sum = 0   // n-dimensional vector, initially all 0
2  for t = 0 to T – 1
3      sum = sum + x^{(t)}   // add each of n dimensions into sum
4      x′^{(t+1)} = x^{(t)} – γ · (∇f)(x^{(t)})   // (∇f)(x^{(t)}),  x′^{(t+1)} are  n-dimensional
5      x^{(t+1)} = ∏_{K}(x^{(t+1)})   // project onto K
6  x-avg = sum/T   // divide each of n dimensions by T
7  return x-avg
```

<a id="b84"></a>

> <strong><em>Lemma 33.10</em></strong>

<a id="b85"></a>

Consider a convex body <em>K</em> ⊆ ℝ<sup><em>n</em></sup> and points <strong>a</strong> ∈ <em>K</em> and <strong>b</strong>′ ∈ ℝ<sup><em>n</em></sup>. Let <strong>b</strong> = ∏<sub><em>K</em></sub>(<strong>b</strong>′). Then ∥<strong>b</strong> – <strong>a</strong>∥<sup>2</sup> ≤ ∥<strong>b</strong>′ – <strong>a</strong>∥<sup>2</sup>.

<a id="b86"></a>

<strong><em>Proof</em></strong> If <strong>b</strong>′ ∈ <em>K</em>, then <strong>b</strong> = <strong>b</strong>′ and the claim is true. Otherwise, <strong>b</strong>′ ≠ <strong>b</strong>, and as [Figure 33.6](clrs-33-3.md#b87) shows, we can extend the line segment between <strong>b</strong> and <strong>b</strong>′ to a line ℓ. Let <strong>c</strong> be the projection of <strong>a</strong> onto ℓ. Point <strong>c</strong> may or may not be in <em>K</em>, and if <strong>a</strong> is on the boundary of <em>K</em>, then <strong>c</strong> could coincide with <strong>b</strong>. If <strong>c</strong> coincides with <strong>b</strong> (part (c) of the figure), then <strong>abb</strong>′ is a right triangle, and so ∥<strong>b</strong> – <strong>a</strong>∥<sup>2</sup> ≤ ∥<strong>b</strong>′ – <strong>a</strong>∥<sup>2</sup>. If <strong>c</strong> does not coincide with <strong>b</strong> (parts (a) and (b) of the figure), then because of convexity, the angle ∠<strong>abb</strong>′ must be obtuse. Because angle ∠<strong>abb</strong>′ is obtuse, <strong>b</strong> lies between <strong>c</strong> and <strong>b</strong>′ on ℓ. Furthermore, because <strong>c</strong> is the projection of <strong>a</strong> onto line ℓ, <strong>acb</strong> and <strong>acb</strong>′ must be right triangles. By the Pythagorean theorem, we have that ∥b′ – <strong>a</strong>∥<sup>2</sup> = ∥<strong>a</strong> – <strong>c</strong>∥<sup>2</sup>+∥<strong>c</strong> – <strong>b</strong>′∥<sup>2</sup> and ∥<strong>b</strong> – <strong>a</strong>∥<sup>2</sup> = ∥<strong>a</strong> – <strong>c</strong>∥<sup>2</sup>+∥<strong>c</strong> – <strong>b</strong>∥<sup>2</sup>. Subtracting these two equations gives ∥<strong>b</strong>′ – <strong>a</strong>∥<sup>2</sup> – ∥<strong>b</strong> – <strong>a</strong>∥<sup>2</sup> = ∥<strong>c</strong> – <strong>b</strong>′∥<sup>2</sup> – ∥<strong>c</strong> – <strong>b</strong>∥<sup>2</sup>. Because <strong>b</strong> is between <strong>c</strong> and <strong>b</strong>′, we must have ∥<strong>c</strong> – <strong>b</strong>′∥<sup>2</sup> ≥ ∥<strong>c</strong> – <strong>b</strong>∥<sup>2</sup>, and thus ∥<strong>b</strong>′ – <strong>a</strong>∥<sup>2</sup> – ∥<strong>b</strong> – <strong>a</strong>∥<sup>2</sup> ≥ 0. The lemma follows.

<a id="b87"></a>

![Figure 33.6 Projecting a point b′ outside the convex body K to the closest point b = ∏K…](../../assets/credC4/fig-33-6.svg)

<a id="b88"></a>

<strong>[Figure 33.6](clrs-33-3.md#b87)</strong> Projecting a point <strong>b</strong>′ outside the convex body <em>K</em> to the closest point <strong>b</strong> = ∏<sub><em>K</em></sub>(<strong>b</strong>′) in <em>K</em>. Line ℓ is the line containing <strong>b</strong> and <strong>b</strong>′, and point <strong>c</strong> is the projection of <strong>a</strong> onto ℓ. <strong>(a)</strong> When <strong>c</strong> is in <em>K</em>. <strong>(b)</strong> When <strong>c</strong> is not in <em>K</em>. <strong>(c)</strong> When <strong>a</strong> is on the boundary of <em>K</em> and <strong>c</strong> coincides with <strong>b</strong>. ▪

<a id="b89"></a>

We can now repeat the entire proof for the unconstrained case and obtain the same bounds. [Lemma 33.10](clrs-33-3.md#b84) with <strong>a</strong> = <strong>x</strong><sup>\*</sup>, <strong>b</strong> = <strong>x</strong><sup><strong>(<em>t</em>+1)</strong></sup>, and <strong>b</strong>′ = <strong>x</strong><strong>′</strong><sup><strong>(<em>t</em>+1)</strong></sup> tells us that ∥<strong>x</strong><sup><strong>(<em>t</em>+1)</strong></sup>–<strong>x</strong><sup>\*</sup>∥<sup>2</sup> ≤ ∥<strong>x</strong><strong>′</strong><sup><strong>(<em>t</em>+1)</strong></sup>–<strong>x</strong><sup>\*</sup>∥<sup>2</sup>. We can therefore derive an upper bound that matches inequality (33.31). We continue to define Φ(<em>t</em>) as in equation (33.26), but noting that <strong>x</strong><sup><strong>(<em>t</em>+1)</strong></sup>, computed in line 5 of GRADIENT-DESCENT-CONSTRAINED, has a different meaning here from in inequality (33.31):

<a id="b90"></a>

$$
\begin{aligned}&\Phi(t+1)-\Phi(t)\\&\quad=\frac{1}{2\gamma}\lVert \mathbf{x}^{(t+1)}-\mathbf{x}^*\rVert^2-\frac{1}{2\gamma}\lVert \mathbf{x}^{(t)}-\mathbf{x}^*\rVert^2&& \text{(by equation (33.27))}\\&\quad\le \frac{1}{2\gamma}\lVert \mathbf{x}^{\prime(t+1)}-\mathbf{x}^*\rVert^2-\frac{1}{2\gamma}\lVert \mathbf{x}^{(t)}-\mathbf{x}^*\rVert^2&& \text{(by Lemma 33.10)}\\&\quad=\frac{1}{2\gamma}\left(2\langle \mathbf{x}^{\prime(t+1)}-\mathbf{x}^{(t)},\mathbf{x}^{(t)}-\mathbf{x}^*\rangle+\lVert \mathbf{x}^{\prime(t+1)}-\mathbf{x}^{(t)}\rVert^2\right)\\&\qquad \text{(by equation (33.29))}\\&\quad=\frac{1}{2\gamma}\left(2\langle-\gamma\cdot (\nabla f)(\mathbf{x}^{(t)}),\mathbf{x}^{(t)}-\mathbf{x}^*\rangle+\lVert-\gamma\cdot (\nabla f)(\mathbf{x}^{(t)})\rVert^2\right)\\&\qquad\text{(by line 4 of GRADIENT-DESCENT-CONSTRAINED)}\\&\quad=-\langle (\nabla f)(\mathbf{x}^{(t)}),\mathbf{x}^{(t)}-\mathbf{x}^*\rangle+\frac{\gamma}{2}\lVert (\nabla f)(\mathbf{x}^{(t)})\rVert^2.\end{aligned}
$$

> 校注　用式（33.29）展开时，括号内的最后一项应为 ‖x′⁽ᵗ⁺¹⁾ − x⁽ᵗ⁾‖²，即投影前这一步的位移的平方范数。原式把这里的 x⁽ᵗ⁾ 印成了 x\*。本页已据此改排。

<a id="b91"></a>

With the same upper bound on the change in the potential function as in equation (33.30), the entire proof of [Lemma 33.9](clrs-33-3.md#b55) can proceed as before. We can therefore conclude that the procedure GRADIENT-DESCENT-CONSTRAINED has the same asymptotic complexity as GRADIENT-DESCENT. We summarize this result in the following theorem.

<a id="b92"></a>

> <strong><em>Theorem 33.11</em></strong>

<a id="b93"></a>

Let <em>K</em> ⊆ ℝ<sup><em>n</em></sup> be a convex body, <strong>x</strong><sup>\*</sup> ∈ ℝ<sup><em>n</em></sup> be the minimizer of a convex function <em>f</em> over <em>K</em>, and γ = R/(L√T), where <em>R</em> and <em>L</em> are defined in equations (33.20) and (33.21). Suppose that the vector <strong>x-avg</strong> is returned by an execution of GRADIENT-DESCENT-CONSTRAINED(<em>f</em>, <strong>x</strong><sup><strong>(0)</strong></sup>, <em>γ</em>, <em>T</em>, <em>K</em>). Let ϵ = RL/√T. Then we have <em>f</em>(<strong>x-avg</strong>) – <em>f</em>(<strong>x</strong><sup>\*</sup>) ≤ <em>ϵ</em>. ▪

<a id="b94"></a>

### Applications of gradient descent

<a id="b95"></a>

Gradient descent has many applications to minimizing functions and is widely used in optimization and machine learning. Here we sketch how it can be used to solve linear systems. Then we discuss an application to machine learning: prediction using linear regression.

<a id="b96"></a>

In [Chapter 28](clrs-28.md), we saw how to use Gaussian elimination to solve a system of linear equations <em>A</em><strong>x</strong> = <strong>b</strong>, thereby computing <strong>x</strong> = <em>A</em><sup>−1</sup><strong>b</strong>. If <em>A</em> is an <em>n</em> × <em>n</em> matrix and <strong>b</strong> is a length-<em>n</em> vector, then the running time of Gaussian elimination is Θ(<em>n</em><sup>3</sup>), which for large matrices might be prohibitively expensive. If an approximate solution is acceptable, however, you can use gradient descent.

<a id="b97"></a>

First, let’s see how to use gradient descent as a roundabout—and admittedly inefficient—way to solve for <em>x</em> in the scalar equation <em>ax</em> = <em>b</em>, where <em>a</em>, <em>x</em>, <em>b</em> ∈ ℝ. This equation is equivalent to <em>ax</em> – <em>b</em> = 0. If <em>ax</em> – <em>b</em> is the derivative of a convex function <em>f</em>(<em>x</em>), then <em>ax</em> – <em>b</em> = 0 for the value of <em>x</em> that minimizes <em>f</em>(<em>x</em>). Given <em>f</em>(<em>x</em>), gradient descent can then determine this minimizer. Of course, <em>f</em>(<em>x</em>) is just the integral of <em>ax</em> – <em>b</em>, that is, f(x) = ½ax<sup>2</sup> − bx, which is convex if <em>a</em> ≥ 0. Therefore, one way to solve <em>ax</em> = <em>b</em> for <em>a</em> ≥ 0 is to find the minimizer for ½ax<sup>2</sup> − bx via gradient descent.

<a id="b98"></a>

We now generalize this idea to higher dimensions, where using gradient descent may actually lead to a faster algorithm. One <em>n</em>-dimensional analog is the function f(x) = ½x<sup>T</sup>Ax − b<sup>T</sup>x, where <em>A</em> is an <em>n</em> × <em>n</em> matrix. The gradient of <em>f</em> with respect to <strong>x</strong> is the function <em>A</em><strong>x</strong> – <strong>b</strong>. To find the value of <strong>x</strong> that minimizes <em>f</em>, we set the gradient of <em>f</em> to 0 and solve for <strong>x</strong>. Solving <em>A</em><strong>x</strong>–<strong>b</strong> = 0 for <strong>x</strong>, we obtain <strong>x</strong> = <em>A</em><sup>−1</sup><strong>b</strong>, Thus, minimizing <em>f</em>(<strong>x</strong>) is equivalent to solving <em>A</em><strong>x</strong> = <strong>b</strong>. If <em>f</em>(<strong>x</strong>) is convex, then gradient descent can approximately compute this minimum.

<a id="b99"></a>

A 1-dimensional function is convex when its second derivative is positive. The equivalent definition for a multidimensional function is that it is convex when its Hessian matrix is positive-semidefinite (see page 1222 for a definition), where the <strong><em>Hessian matrix</em></strong> (∇<sup>2</sup><em>f</em>)(<strong>x</strong>) of a function <em>f</em>(<strong>x</strong>) is the matrix in which entry (<em>i</em>, <em>j</em>) is the partial derivative of <em>f</em> with respect to <em>i</em> and <em>j</em>:

<a id="b100"></a>

$$
(\nabla^2 f)(\mathbf{x})=\begin{bmatrix}\dfrac{\partial^2 f}{\partial x_1\partial x_1}&\dfrac{\partial^2 f}{\partial x_1\partial x_2}&\cdots&\dfrac{\partial^2 f}{\partial x_1\partial x_n}\\[5pt]\dfrac{\partial^2 f}{\partial x_2\partial x_1}&\dfrac{\partial^2 f}{\partial x_2\partial x_2}&\cdots&\dfrac{\partial^2 f}{\partial x_2\partial x_n}\\ \vdots&\vdots&\ddots&\vdots\\[4pt]\dfrac{\partial^2 f}{\partial x_n\partial x_1}&\dfrac{\partial^2 f}{\partial x_n\partial x_2}&\cdots&\dfrac{\partial^2 f}{\partial x_n\partial x_n}\end{bmatrix}.
$$

<a id="b101"></a>

Analogous to the 1-dimensional case, the Hessian of <em>f</em> is just <em>A</em>, and so if <em>A</em> is a positive-semidefinite matrix, then we can use gradient descent to find a point <strong>x</strong> where <em>A</em><strong>x</strong> ≈ <strong>b</strong>. If <em>R</em> and <em>L</em> are not too large, then this method is faster than using Gaussian elimination.

<a id="b102"></a>

### Gradient descent in machine learning

<a id="b103"></a>

As a concrete example of supervised learning for prediction, suppose that you want to predict whether a patient will develop heart disease. For each of <em>m</em> patients, you have <em>n</em> different attributes. For example, you might have <em>n</em> = 4 and the four pieces of data are age, height, blood pressure, and number of close family members with heart disease. Denote the data for patient <em>i</em> as a vector <strong>x</strong><sup><strong>(<em>i</em>)</strong></sup> ∈ ℝ<sup><em>n</em></sup>, with x<sub>j</sub><sup>(i)</sup> giving the <em>j</em>th entry in vector <strong>x</strong><sup><strong>(<em>i</em>)</strong></sup>. The <strong><em>label</em></strong> of patient <em>i</em> is denoted by a scalar <em>y</em><sup>(<em>i</em>)</sup> ∈ ℝ, signifying the severity of the patient’s heart disease. The hypothesis should capture a relationship between the <strong>x</strong><sup><strong>(<em>i</em>)</strong></sup> values and <em>y</em><sup>(<em>i</em>)</sup>. For this example, we make the modeling assumption that the relationship is linear, and therefore the goal is to compute the “best” linear relationship between the <strong>x</strong><sup><strong>(<em>i</em>)</strong></sup> values and <em>y</em><sup>(<em>i</em>)</sup>: a linear function <em>f</em> : ℝ<sup><em>n</em></sup> → ℝ such that <em>f</em>(<strong>x</strong><sup><strong>(<em>i</em>)</strong></sup>) ≈ <em>y</em><sup>(<em>i</em>)</sup> for each patient <em>i</em>. Of course, no such function may exist, but you would like one that comes as close as possible. A linear function <em>f</em> can be defined by a vector of weights <strong>w</strong> = (<em>w</em><sub>0</sub>, <em>w</em><sub>1</sub>, …, <em>w</em><sub><em>n</em></sub>), with

<a id="b104"></a>

$$
f(\mathbf{x})=w_0+\sum_{j=1}^n w_jx_j.\tag{33.32}
$$

<a id="b105"></a>

When evaluating a machine-learning model, you need to measure how close each value <em>f</em>(<strong>x</strong><sup><strong>(<em>i</em>)</strong></sup>) is to its corresponding label <em>y</em><sup>(<em>i</em>)</sup>. In this example, we define the error <em>e</em><sup>(<em>i</em>)</sup> ∈ ℝ associated with patient <em>i</em> as <em>e</em><sup>(<em>i</em>)</sup> = <em>f</em>(<strong>x</strong><sup><strong>(<em>i</em>)</strong></sup>) – <em>y</em><sup>(<em>i</em>)</sup>. The objective function we choose is to minimize the sum of squares of the errors, which is

<a id="b106"></a>

$$
\begin{aligned}\sum_{i=1}^m(e^{(i)})^2&=\sum_{i=1}^m(f(\mathbf{x}^{(i)})-y^{(i)})^2\\&=\sum_{i=1}^m\left(w_0+\sum_{j=1}^n w_jx_j^{(i)}-y^{(i)}\right)^2.\end{aligned}\tag{33.33}
$$

<a id="b107"></a>

The objective function is typically called the <strong><em>loss function</em></strong>, and the <strong><em>least-squares error</em></strong> given by equation (33.33) is just one example of many possible loss functions. The goal is then, given the <strong>x</strong><sup><strong>(<em>i</em>)</strong></sup> and <em>y</em><sup>(<em>i</em>)</sup> values, to compute the weights <em>w</em><sub>0</sub>, <em>w</em><sub>1</sub>, …, <em>w</em><sub><em>n</em></sub> so as to minimize the loss function in equation (33.33). The variables here are the weights <em>w</em><sub>0</sub>, <em>w</em><sub>1</sub>, …, <em>w</em><sub><em>n</em></sub> and not the <strong>x</strong><sup><strong>(<em>i</em>)</strong></sup> or <em>y</em><sup>(<em>i</em>)</sup> values.

<a id="b108"></a>

This particular objective is sometimes known as a <strong><em>least-squares fit</em></strong>, and the problem of finding a linear function to fit data and minimize the least-squares error is called <strong><em>linear regression</em></strong>. Finding a least-squares fit is also addressed in [Section 28.3](clrs-28-3.md).

<a id="b109"></a>

When the function <em>f</em> is linear, the loss function defined in equation (33.33) is convex, because it is the sum of squares of linear functions, which are themselves convex. Therefore, we can apply gradient descent to compute a set of weights to approximately minimize the least-squares error. The concrete goal of learning is to be able to make predictions on new data. Informally, if the features are all reported in the same units and are from the same range (perhaps from being normalized), then the weights tend to have a natural interpretation because the features of the data that are better predictors of the label have a larger associated weight. For example, you would expect that, after normalization, the weight associated with the number of family members with heart disease would be larger than the weight associated with height.

<a id="b110"></a>

The computed weights form a model of the data. Once you have a model, you can make predictions, so that given new data, you can predict its label. In our example, given a new patient <strong>x</strong>′ who is not part of the original training data set, you would still hope to predict the chance that the new patient develops heart disease. You can do so by computing the label <em>f</em>(<strong>x</strong>′), incorporating the weights computed by gradient descent.

<a id="b111"></a>

For this linear-regression problem, the objective is to minimize the expression in equation (33.33), which is a quadratic in each of the <em>n</em>+1 weights <em>w</em><sub><em>j</em></sub>. Thus, entry <em>j</em> in the gradient is linear in <em>w</em><sub><em>j</em></sub>. [Exercise 33.3-5](clrs-33-3.md#b119) asks you to explicitly compute the gradient and see that it can be computed in <em>O</em>(<em>nm</em>) time, which is linear in the input size. Compared with the exact method of solving equation (33.33) in [Chapter 28](clrs-28.md), which needs to invert a matrix, gradient descent is typically much faster.

<a id="b112"></a>

[Section 33.1](clrs-33-1.md) briefly discussed regularization—the idea that a complicated hypothesis should be penalized in order to avoid overfitting the training data. Regularization often involves adding a term to the objective function, but it can also be achieved by adding a constraint. One way to regularize this example would be to explicitly limit the norm of the weights, adding a constraint that ∥<strong>w</strong>∥ ≤ <em>B</em> for some bound <em>B</em> &gt; 0. (Recall again that the components of the vector <strong>w</strong> are the variables in the present application.) Adding this constraint controls the complexity of the model, as the number of values <em>w</em><sub><em>j</em></sub> that can have large absolute value is now limited.

<a id="b113"></a>

In order to run GRADIENT-DESCENT-CONSTRAINED for any problem, you need to implement the projection step, as well as to compute bounds on <em>R</em> and <em>L</em>. We conclude this section by describing these calculations for gradient descent with the constraint ∥<strong>w</strong>∥ ≤ <em>B</em>. First, consider the projection step in line 5. Suppose that the update in line 4 results in a vector <strong>w</strong>′. The projection is implemented by computing ∏<sub><em>k</em></sub>(<strong>w</strong>′) where <em>K</em> is defined by ∥<strong>w</strong>∥ ≤ <em>B</em>. This particular projection can be accomplished by simply scaling <strong>w</strong>′, since we know that closest point in <em>K</em> to <strong>w</strong>′ must be the point along the vector whose norm is exactly <em>B</em>. The amount <em>z</em> by which we need to scale <strong>w</strong>′ to hit the boundary of <em>K</em> is the solution to the equation <em>z</em> ∥<strong>w</strong>′∥ = <em>B</em>, which is solved by <em>z</em> = <em>B</em>/∥<strong>w</strong>′∥. Hence line 5 is implemented by computing <strong>w</strong> = <strong>w</strong>′<em>B</em>/∥<strong>w</strong>′∥. Because we always have ∥<strong>w</strong>∥ ≤ <em>B</em>, [Exercise 33.3-6](clrs-33-3.md#b120) asks you to show that the upper bound on the magnitude <em>L</em> of the gradient is <em>O</em>(<em>B</em>). We also get a bound on <em>R</em>, as follows. By the constraint ∥<strong>w</strong>∥ ≤ <em>B</em>, we know that both ∥<strong>w</strong><sup><strong>(0)</strong></sup>∥ ≤ <em>B</em> and ∥<strong>w</strong><sup>\*</sup>∥ ≤ <em>B</em>, and thus ∥<strong>w</strong><sup><strong>(0)</strong></sup> – <strong>w</strong><sup>\*</sup>∥ ≤ 2<em>B</em>. Using the definition of <em>R</em> in equation (33.20), we have <em>R</em> = <em>O</em>(<em>B</em>). The bound RL/√T on the accuracy of the solution after <em>T</em> iterations in [Theorem 33.11](clrs-33-3.md#b92) becomes O(B)L/√T = O(B<sup>2</sup>/√T).

<a id="b114"></a>

### Exercises

<a id="b115"></a>

<strong>33.3-1</strong> Prove [Lemma 33.6](clrs-33-3.md#b25). Start from the definition of a convex function given in equation (33.18). (<em>Hint:</em> You can prove the statement when <em>n</em> = 1 first. The proof for general values of <em>n</em> is similar.)

<a id="b116"></a>

<strong>33.3-2</strong> Prove [Lemma 33.7](clrs-33-3.md#b28).

<a id="b117"></a>

<strong>33.3-3</strong> Prove equation (33.29). (<em>Hint:</em> The proof for <em>n</em> = 1 dimension is straightforward. The proof for general values of <em>n</em> dimensions follows along similar lines.)

<a id="b118"></a>

<strong>33.3-4</strong> Show that the function <em>f</em> in equation (33.32) is a convex function of the variables <em>w</em><sub>0</sub>, <em>w</em><sub>1</sub>, …, <em>w</em><sub><em>n</em></sub>.

<a id="b119"></a>

<strong>33.3-5</strong> Compute the gradient of expression (33.33) and explain how to evaluate the gradient in <em>O</em>(<em>nm</em>) time.

<a id="b120"></a>

<strong>33.3-6</strong> Consider the function <em>f</em> defined in equation (33.32), and suppose that you have a bound ∥<strong>w</strong>∥ ≤ <em>B</em>, as is considered in the discussion on regularization. Show that <em>L</em> = <em>O</em>(<em>B</em>) in this case.

<a id="b121"></a>

<strong>33.3-7</strong> Equation (33.2) on page 1009 gives a function that, when minimized, gives an optimal solution to the <em>k</em>-means problem. Explain how to use gradient descent to solve the <em>k</em>-means problem.
