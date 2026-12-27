# 29.3 Duality

原版第 1118–1127 页 · [中文](../zh/clrs-29-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 29.4 对偶性](../../references/clrs.pdf#page=530)

<a id="b0"></a>

We will now introduce a powerful concept called <strong><em>linear-programming duality</em></strong>. In general, given a maximization problem, duality allows you to formulate a related minimization problem that has the same objective value. The idea of duality is actually more general than linear programming, but we restrict our attention to linear programming in this section.

<a id="b1"></a>

Duality enables us to prove that a solution is indeed optimal. We saw an example of duality in [Chapter 24](clrs-24.md) with [Theorem 24.6](clrs-24-2.md#b83), the max-flow min-cut theorem. Suppose that, given an instance of a maximum-flow problem, you find a flow <em>f</em> with value |<em>f</em>|. How do you know whether <em>f</em> is a maximum flow? By the max-flow min-cut theorem, if you can find a cut whose value is also |<em>f</em>|, then you have verified that <em>f</em> is indeed a maximum flow. This relationship provides an example of duality: given a maximization problem, define a related minimization problem such that the two problems have the same optimal objective values.

<a id="b2"></a>

Given a linear program in standard form in which the objective is to maximize, let’s see how to formulate a <strong><em>dual</em></strong> linear program in which the objective is to minimize and whose optimal value is identical to that of the original linear program. When referring to dual linear programs, we call the original linear program the <strong><em>primal</em></strong>.

<a id="b3"></a>

Given the primal linear program

<a id="b4"></a>

$$
\text{maximize}\quad\sum_{j=1}^n c_j x_j\tag{29.31}
$$

<a id="b5"></a>

subject to

<a id="b6"></a>

$$
\begin{aligned}\sum_{j=1}^n a_{ij}x_j&\le b_i&&\text{for }i=1,2,\ldots,m&&\quad(29.32)\\x_j&\ge0&&\text{for }j=1,2,\ldots,n,&&\quad(29.33)\end{aligned}
$$

<a id="b7"></a>

its dual is

<a id="b8"></a>

$$
\text{minimize}\quad\sum_{i=1}^m b_i y_i\tag{29.34}
$$

<a id="b9"></a>

subject to

<a id="b10"></a>

$$
\begin{aligned}\sum_{i=1}^m a_{ij}y_i&\ge c_j&&\text{for }j=1,2,\ldots,n&&\quad(29.35)\\y_i&\ge0&&\text{for }i=1,2,\ldots,m.&&\quad(29.36)\end{aligned}
$$

<a id="b11"></a>

Mechanically, to form the dual, change the maximization to a minimization, exchange the roles of coefficients on the right-hand sides and in the objective function, and replace each ≤ by ≥. Each of the <em>m</em> constraints in the primal corresponds to a variable <em>y</em><sub><em>i</em></sub> in the dual. Likewise, each of the <em>n</em> constraints in the dual corresponds to a variable <em>x</em><sub><em>j</em></sub> in the primal. For example, consider the following primal linear program:

<a id="b12"></a>

maximize 3x<sub>1</sub> + x<sub>2</sub> + 4x<sub>3</sub>  (29.37)

<a id="b13"></a>

subject to

<a id="b14"></a>

x<sub>1</sub> + x<sub>2</sub> + 3x<sub>3</sub> ≤ 30  (29.38)<br>2x<sub>1</sub> + 2x<sub>2</sub> + 5x<sub>3</sub> ≤ 24  (29.39)<br>4x<sub>1</sub> + x<sub>2</sub> + 2x<sub>3</sub> ≤ 36  (29.40)<br>x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub> ≥ 0.  (29.41)

<a id="b15"></a>

Its dual is

<a id="b16"></a>

minimize 30y<sub>1</sub> + 24y<sub>2</sub> + 36y<sub>3</sub>  (29.42)

<a id="b17"></a>

subject to

<a id="b18"></a>

y<sub>1</sub> + 2y<sub>2</sub> + 4y<sub>3</sub> ≥ 3  (29.43)<br>y<sub>1</sub> + 2y<sub>2</sub> + y<sub>3</sub> ≥ 1  (29.44)<br>3y<sub>1</sub> + 5y<sub>2</sub> + 2y<sub>3</sub> ≥ 4  (29.45)<br>y<sub>1</sub>, y<sub>2</sub>, y<sub>3</sub> ≥ 0.  (29.46)

<a id="b19"></a>

Although forming the dual can be considered a mechanical operation, there is an intuitive explanation. Consider the primal maximization problem (29.37)–(29.41). Each constraint gives an upper bound on the objective function. In addition, if you take one or more constraints and add together nonnegative multiples of them, you get a valid constraint. For example, you can add constraints (29.38) and (29.39) to obtain the constraint 3<em>x</em><sub>1</sub> + 3<em>x</em><sub>2</sub> + 8<em>x</em><sub>3</sub> ≤ 54. Any feasible solution to the primal must satisfy this new constraint, but there is something else interesting about it. Comparing this new constraint to the objective function (29.37), you can see that for each variable, the corresponding coefficient is at least as large as the coefficient in the objective function. Thus, since the variables <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub> and <em>x</em><sub>3</sub> are nonnegative, we have that

<a id="b20"></a>

3<em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> + 4<em>x</em><sub>3</sub> ≤ 3<em>x</em><sub>1</sub> + 3<em>x</em><sub>2</sub> + 8<em>x</em><sub>3</sub> ≤ 54,

<a id="b21"></a>

and so the solution value to the primal is at most 54. In other words, adding these two constraints together has generated an upper bound on the objective value.

<a id="b22"></a>

In general, for any nonnegative multipliers <em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>, and <em>y</em><sub>3</sub>, you can generate a constraint

<a id="b23"></a>

<em>y</em><sub>1</sub>(<em>x</em><sub>1</sub>+<em>x</em><sub>2</sub>+3<em>x</em><sub>3</sub>)+<em>y</em><sub>2</sub>(2<em>x</em><sub>1</sub>+2<em>x</em><sub>2</sub>+5<em>x</em><sub>3</sub>)+<em>y</em><sub>3</sub>(4<em>x</em><sub>1</sub>+<em>x</em><sub>2</sub>+2<em>x</em><sub>3</sub>) ≤ 30<em>y</em><sub>1</sub>+24<em>y</em><sub>2</sub>+36<em>y</em><sub>3</sub> from the primal constraints or, by distributing and regrouping,

<a id="b24"></a>

(<em>y</em><sub>1</sub>+2<em>y</em><sub>2</sub>+4<em>y</em><sub>3</sub>)<em>x</em><sub>1</sub>+(<em>y</em><sub>1</sub>+2<em>y</em><sub>2</sub>+<em>y</em><sub>3</sub>)<em>x</em><sub>2</sub>+(3<em>y</em><sub>1</sub>+5<em>y</em><sub>2</sub>+2<em>y</em><sub>3</sub>)<em>x</em><sub>3</sub> ≤ 30<em>y</em><sub>1</sub>+24<em>y</em><sub>2</sub>+36<em>y</em><sub>3</sub>.

<a id="b25"></a>

Now, as long as this constraint has coefficients of <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, and <em>x</em><sub>3</sub> that are at least their objective-function coefficients, it is a valid upper bound. That is, as long as

<a id="b26"></a>

<em>y</em><sub>1</sub> + 2<em>y</em><sub>2</sub> + 4<em>y</em><sub>3</sub> ≥ 3,<br><em>y</em><sub>1</sub> + 2<em>y</em><sub>2</sub> + <em>y</em><sub>3</sub> ≥ 1,<br>3<em>y</em><sub>1</sub> + 5<em>y</em><sub>2</sub> + 2<em>y</em><sub>3</sub> ≥ 4,

<a id="b27"></a>

you have a valid upper bound of 30<em>y</em><sub>1</sub>+24<em>y</em><sub>2</sub>+36<em>y</em><sub>3</sub>. The multipliers <em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>, and <em>y</em><sub>3</sub> must be nonnegative, because otherwise you cannot combine the inequalities. Of course, you would like the upper bound to be as small as possible, and so you want to choose <em>y</em> to minimize 30<em>y</em><sub>1</sub> + 24<em>y</em><sub>2</sub> + 36<em>y</em><sub>3</sub>. Observe that we have just described the dual linear program as the problem of finding the smallest possible upper bound on the primal.

<a id="b28"></a>

We’ll formalize this idea and show in [Theorem 29.4](clrs-29-3.md#b43) that, if the linear program and its dual are feasible and bounded, then the optimal value of the dual linear program is always equal to the optimal value of the primal linear program. We begin by demonstrating <strong><em>weak duality</em></strong>, which states that any feasible solution to the primal linear program has a value no greater than that of any feasible solution to the dual linear program.

<a id="b29"></a>

> <strong><em>Lemma 29.1 (Weak linear-programming duality)</em></strong>

<a id="b30"></a>

Let <span style="text-decoration:overline"><em>x</em></span> be any feasible solution to the primal linear program in (29.31)– (29.33), and let <span style="text-decoration:overline"><em>y</em></span> be any feasible solution to its dual linear program in (29.34)–(29.36). Then

<a id="b31"></a>

$$
\sum_{j=1}^n c_j\bar{x}_j\le\sum_{i=1}^m b_i\bar{y}_i.
$$

<a id="b32"></a>

<strong><em>Proof</em></strong> We have

<a id="b33"></a>

$\begin{aligned}\sum_{j=1}^n c_j\bar{x}_j&\le\sum_{j=1}^n\left(\sum_{i=1}^m a_{ij}\bar{y}_i\right)\bar{x}_j&&\text{(by inequalities (29.35))}\\&=\sum_{i=1}^m\left(\sum_{j=1}^n a_{ij}\bar{x}_j\right)\bar{y}_i\\&\le\sum_{i=1}^m b_i\bar{y}_i&&\text{(by inequalities (29.32))}.\end{aligned}$ ▪

<a id="b34"></a>

> <strong><em>Corollary 29.2</em></strong>

<a id="b35"></a>

Let <span style="text-decoration:overline"><em>x</em></span> be a feasible solution to the primal linear program in (29.31)– (29.33), and let <span style="text-decoration:overline"><em>y</em></span> be a feasible solution to its dual linear program in (29.34)–(29.36). If

<a id="b36"></a>

$$
\sum_{j=1}^n c_j\bar{x}_j=\sum_{i=1}^m b_i\bar{y}_i,
$$

<a id="b37"></a>

then <span style="text-decoration:overline"><em>x</em></span> and <span style="text-decoration:overline"><em>y</em></span> are optimal solutions to the primal and dual linear programs, respectively.

<a id="b38"></a>

<strong><em>Proof</em></strong> By [Lemma 29.1](clrs-29-3.md#b29), the objective value of a feasible solution to the primal cannot exceed that of a feasible solution to the dual. The primal linear program is a maximization problem and the dual is a minimization problem. Thus, if feasible solutions <span style="text-decoration:overline"><em>x</em></span> and <span style="text-decoration:overline"><em>y</em></span> have the same objective value, neither can be improved. ▪

<a id="b39"></a>

We now show that, at optimality, the primal and dual objective values are indeed equal. To prove linear programming duality, we will require one lemma from linear algebra, known as Farkas’s lemma, the proof of which [Problem 29-4](clrs-29-problems.md#b21) asks you to provide. Farkas’s lemma can take several forms, each of which is about when a set of linear equalities has a solution. In stating the lemma, we use <em>m</em> + 1 as a dimension because it matches our use below.

<a id="b40"></a>

> <strong><em>Lemma 29.3 (Farkas’s lemma)</em></strong>

<a id="b41"></a>

Given <em>M</em> ∈ ℝ<sup>(<em>m</em>+1)×<em>n</em></sup> and <em>g</em> ∈ ℝ<sup><em>m</em>+1</sup>, exactly one of the following statements is true: 1. There exists <em>v</em> ∈ ℝ<sup><em>n</em></sup> such that <em>Mv</em> ≤ <em>g</em>,

<a id="b42"></a>

2\. There exists <em>w</em> ∈ ℝ<sup><em>m</em>+1</sup> such that <em>w</em> ≥ 0, <em>w</em><sup>T</sup><em>M</em> = 0 (an <em>n</em>-vector of all zeros), and <em>w</em><sup>T</sup>g &lt; 0. ▪

<a id="b43"></a>

> <strong><em>Theorem 29.4 (Linear-programming duality)</em></strong>

<a id="b44"></a>

Given the primal linear program in (29.31)–(29.33) and its corresponding dual in (29.34)–(29.36), if both are feasible and bounded, then for optimal solutions <em>x</em><sup>\*</sup> and <em>y</em><sup>\*</sup>, we have <em>c</em><sup>T</sup><em>x</em><sup>\*</sup> = <em>b</em><sup>T</sup><em>y</em><sup>\*</sup>.

<a id="b45"></a>

<strong><em>Proof</em></strong> Let <em>μ</em> = <em>b</em><sup>T</sup><em>y</em><sup>\*</sup> be the optimal value of the dual linear program given in (29.34)–(29.36). Consider an augmented set of primal constraints in which we add a constraint to (29.31)–(29.33) that the objective value is at least <em>μ</em>. We write out this <strong><em>augmented primal</em></strong> as

<a id="b46"></a>

Ax ≤ b,  (29.47)<br>c<sup>T</sup>x ≥ μ.  (29.48)

<a id="b47"></a>

We can multiply (29.48) through by −1 and rewrite (29.47)–(29.48) as

<a id="b48"></a>

$$
\begin{pmatrix}A\\-c^{\mathrm T}\end{pmatrix}x\le\begin{pmatrix}b\\-\mu\end{pmatrix}.\tag{29.49}
$$

<a id="b49"></a>

Here, $\begin{pmatrix}A\\-c^{\mathrm T}\end{pmatrix}$ denotes an (<em>m</em>+1)×<em>n</em> matrix, <em>x</em> is an <em>n</em>-vector, and $\begin{pmatrix}b\\-\mu\end{pmatrix}$ denotes an (<em>m</em> + 1)-vector.

<a id="b50"></a>

We claim that if there is a feasible solution <span style="text-decoration:overline"><em>x</em></span> to the augmented primal, then the theorem is proved. To establish this claim, observe that <span style="text-decoration:overline"><em>x</em></span> is also a feasible solution to the original primal and that it has objective value at least <em>μ</em>. We can then apply [Lemma 29.1](clrs-29-3.md#b29), which states that the objective value of the primal is at most <em>μ</em>, to complete the proof of the theorem.

<a id="b51"></a>

It therefore remains to show that the augmented primal has a feasible solution. Suppose, for the purpose of contradiction, that the augmented primal is infeasible, which means that there is no <em>v</em> ∈ ℝ<sup><em>n</em></sup> such that $\begin{pmatrix}A\\-c^{\mathrm T}\end{pmatrix}v\le\begin{pmatrix}b\\-\mu\end{pmatrix}$. We can apply Farkas’s lemma, [Lemma 29.3](clrs-29-3.md#b40), to inequalty (29.49) with

<a id="b52"></a>

$$
M=\begin{pmatrix}A\\-c^{\mathrm T}\end{pmatrix}\quad\text{and}\quad g=\begin{pmatrix}b\\-\mu\end{pmatrix}.
$$

<a id="b53"></a>

Because the augmented primal is infeasible, condition 1 of Farkas’s lemma does not hold. Therefore, condition 2 must apply, so that there must exist a <em>w</em> ∈ ℝ<sup><em>m</em>+1</sup> such that <em>w</em> ≥ 0, <em>w</em><sup>T</sup><em>M</em> = 0, and <em>w</em><sup>T</sup><em>g</em> &lt; 0. Let’s write <em>w</em> as $w=\begin{pmatrix}\bar{y}\\\lambda\end{pmatrix}$ for some <span style="text-decoration:overline"><em>y</em></span> ∈ ℝ<sup><em>m</em></sup> and <em>λ</em> ∈ ℝ, where <span style="text-decoration:overline"><em>y</em></span> ≥ 0 and <em>λ</em> ≥ 0. Substituting for <em>w</em>, <em>M</em>, and <em>g</em> in condition 2 gives

<a id="b54"></a>

$$
\begin{pmatrix}\bar{y}\\\lambda\end{pmatrix}^{\mathrm T}\begin{pmatrix}A\\-c^{\mathrm T}\end{pmatrix}=0\quad\text{and}\quad\begin{pmatrix}\bar{y}\\\lambda\end{pmatrix}^{\mathrm T}\begin{pmatrix}b\\-\mu\end{pmatrix}<0.
$$

<a id="b55"></a>

Unpacking the matrix notation gives

<a id="b56"></a>

$\bar y^{\mathrm T}A-\lambda c^{\mathrm T}=0\quad\text{and}\quad\bar y^{\mathrm T}b-\lambda\mu<0\,.\tag{29.50}$

<a id="b57"></a>

We now show that the requirements in (29.50) contradict the assumption that <em>μ</em> is the optimal solution value for the dual linear program. We consider two cases.

<a id="b58"></a>

The first case is when <em>λ</em> = 0. In this case, (29.50) simplifies to

<a id="b59"></a>

$\bar y^{\mathrm T}A=0\quad\text{and}\quad\bar y^{\mathrm T}b<0\,.\tag{29.51}$

<a id="b60"></a>

We’ll now construct a dual feasible solution <em>y</em>′ with an objective value smaller than <em>b</em><sup>T</sup><em>y</em><sup>\*</sup>. Set <em>y</em>′ = <em>y</em><sup>\*</sup> + <em>ϵ ȳ</em>, for any <em>ϵ</em> &gt; 0. Since

<a id="b61"></a>

$\begin{aligned}(y')^{\mathrm T}A&=(y^*+\epsilon\bar y)^{\mathrm T}A\\&=(y^*)^{\mathrm T}A+\epsilon\bar y^{\mathrm T}A\\&=(y^*)^{\mathrm T}A&&\text{(by (29.51))}\\&\ge c^{\mathrm T}&&\text{(because }y^*\text{ is feasible)},\end{aligned}$

<a id="b62"></a>

<em>y</em>′ is feasible. Now consider the objective value

<a id="b63"></a>

$\begin{aligned}b^{\mathrm T}y'&=b^{\mathrm T}(y^*+\epsilon\bar y)\\&=b^{\mathrm T}y^*+\epsilon b^{\mathrm T}\bar y\\&<b^{\mathrm T}y^*,\end{aligned}$

<a id="b64"></a>

where the last inequality follows because <em>ϵ</em> &gt; 0 and, by (29.51), <span style="text-decoration:overline"><em>y</em></span><sup>T</sup><em>b</em> = <em>b</em><sup>T</sup><span style="text-decoration:overline"><em>y</em></span> &lt; 0 (since both <span style="text-decoration:overline"><em>y</em></span><sup>T</sup><em>b</em> and <em>b</em><sup>T</sup><span style="text-decoration:overline"><em>y</em></span> are the inner product of <em>b</em> and <span style="text-decoration:overline"><em>y</em></span>), and so their product is negative. Thus we have a feasible dual solution of value less than <em>μ</em>, which contradicts <em>μ</em> being the optimal objective value.

<a id="b65"></a>

We now consider the second case, where <em>λ</em> &gt; 0. In this case, we can take (29.50) and divide through by <em>λ</em> to obtain

<a id="b66"></a>

$(\bar y^{\mathrm T}/\lambda)A-(\lambda/\lambda)c^{\mathrm T}=0\quad\text{and}\quad(\bar y^{\mathrm T}/\lambda)b-(\lambda/\lambda)\mu<0\,.\tag{29.52}$

<a id="b67"></a>

Now set <em>y</em>′ = <span style="text-decoration:overline"><em>y</em></span>/<em>λ</em> in (29.52), giving

<a id="b68"></a>

$(y')^{\mathrm T}A=c^{\mathrm T}\quad\text{and}\quad (y')^{\mathrm T}b<\mu\,.$

<a id="b69"></a>

Thus, <em>y</em>′ is a feasible dual solution with objective value strictly less than <em>μ</em>, a contradiction. We conclude that the augmented primal has a feasible solution, and the theorem is proved. ▪

<a id="b70"></a>

### Fundamental theorem of linear programming

<a id="b71"></a>

We conclude this chapter by stating the fundamental theorem of linear programming, which extends [Theorem 29.4](clrs-29-3.md#b43) to the cases when the linear program may be either feasible or unbounded. [Exercise 29.3-8](clrs-29-3.md#b90) asks you to provide the proof.

<a id="b72"></a>

> <strong><em>Theorem 29.5 (Fundamental theorem of linear programming)</em></strong>

<a id="b73"></a>

Any linear program, given in standard form, either

<a id="b74"></a>

1\. has an optimal solution with a finite objective value,

<a id="b75"></a>

2\. is infeasible, or

<a id="b76"></a>

3\. is unbounded. ▪

<a id="b77"></a>

### Exercises

<a id="b78"></a>

<strong>29.3-1</strong> Formulate the dual of the linear program given in lines (29.6)–(29.10) on page 852.

<a id="b79"></a>

<strong>29.3-2</strong> You have a linear program that is not in standard form. You could produce the dual by first converting it to standard form, and then taking the dual. It would be more convenient, however, to produce the dual directly. Explain how to directly take the dual of an arbitrary linear program.

<a id="b80"></a>

<strong>29.3-3</strong> Write down the dual of the maximum-flow linear program, as given in lines (29.25)–(29.28) on page 862. Explain how to interpret this formulation as a minimum-cut problem.

<a id="b81"></a>

<strong>29.3-4</strong> Write down the dual of the minimum-cost-flow linear program, as given in lines (29.29)–(29.30) on page 864. Explain how to interpret this problem in terms of graphs and flows.

<a id="b82"></a>

<strong>29.3-5</strong> Show that the dual of the dual of a linear program is the primal linear program.

<a id="b83"></a>

<strong>29.3-6</strong> Which result from [Chapter 24](clrs-24.md) can be interpreted as weak duality for the maximum-flow problem?

<a id="b84"></a>

<strong>29.3-7</strong> Consider the following 1-variable primal linear program:

<a id="b85"></a>

maximize <em>tx</em> subject to <em>rx</em> ≤ <em>s x</em> ≥ 0, where <em>r</em>, <em>s</em>, and <em>t</em> are arbitrary real numbers. State for which values of <em>r</em>, <em>s</em>, and <em>t</em> you can assert that

<a id="b86"></a>

1\. Both the primal linear program and its dual have optimal solutions with finite objective values.

<a id="b87"></a>

2\. The primal is feasible, but the dual is infeasible.

<a id="b88"></a>

3\. The dual is feasible, but the primal is infeasible.

<a id="b89"></a>

4\. Neither the primal nor the dual is feasible.

<a id="b90"></a>

<strong>29.3-8</strong> Prove the fundamental theorem of linear programming, [Theorem 29.5](clrs-29-3.md#b72).
