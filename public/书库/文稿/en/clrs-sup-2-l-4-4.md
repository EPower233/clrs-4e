# Recursion trees

Source pages 74–77 · [中文](../zh/clrs-sup-2-l-4-4.md) · [目录](../目录.md)

[Textbook](clrs-4-4.md#b0)

<a id="b0"></a>

Use to generate a guess. Then verify by substitution method.

<a id="b1"></a>

#### Example

<a id="b2"></a>

$$
T(n) = 3T\left(\frac{n}{4}\right) + \Theta (n^{2}) .
$$

<a id="b3"></a>

Draw out a recursion tree for T(n) = 3T(n/4) + cn<sup>2</sup>:

<a id="b4"></a>

![Diagram from Recursion trees](../../assets/supfig/c012.svg)

<a id="b5"></a>

> \[You might want to draw it out progressively, as in [Figure 4.1](clrs-4-4.md#b7) in the book.\]

<a id="b6"></a>

For simplicity, assume that n is a power of 4 and the base case is T(1) = Θ(1). Subproblem size for nodes at depth i is n/4<sup>i</sup>. Get to base case when n/4<sup>i</sup> = 1 ⇒

<a id="b7"></a>

$$
n = 4^{i} ⇒ i = \log _{4} n .
$$

<a id="b8"></a>

Each level has 3 times as many nodes as the level above, so that depth i has 3<sup>i</sup> nodes. Each internal node at depth i has cost c(n/4<sup>i</sup>)<sup>2</sup> ⇒ total cost at depth i (except for leaves) is 3<sup>i</sup>c(n/4<sup>i</sup>)<sup>2</sup> = (3/16)<sup>i</sup>cn<sup>2</sup>. Bottom level has depth log<sub>4</sub> n ⇒ number of leaves is $3^{\log_{4}n}=n^{\log_{4}3}$. Since each leaf contributes Θ(1), total cost of leaves is $\Theta(n^{\log_{4}3})$.

<a id="b9"></a>

Add up costs over all levels to determine cost for the entire tree:

<a id="b10"></a>

$$
\begin{aligned}T(n)&=\sum_{i=0}^{\log_4 n}\left(\frac{3}{16}\right)^i cn^2+\Theta(n^{\log_4 3})\\&<\sum_{i=0}^{\infty}\left(\frac{3}{16}\right)^i cn^2+\Theta(n^{\log_4 3})\\&=\frac{1}{1-\left(\frac{3}{16}\right)}cn^2+\Theta(n^{\log_4 3})\\&=\frac{16}{13}cn^2+\Theta(n^{\log_4 3})\\&=O(n^2).\end{aligned}
$$

<a id="b11"></a>

<strong><em>Idea:</em></strong> Coefficients of cn<sup>2</sup> form a decreasing geometric series. Bound it by an infinite series, and get a bound of 16/13 on the coefficients.

<a id="b12"></a>

Use substitution method to verify O(n<sup>2</sup>) upper bound. Show that T(n) ≤ dn<sup>2</sup> for constant d &gt; 0:

<a id="b13"></a>

$$
\begin{aligned}T(n)&\le 3T\left(\frac{n}{4}\right)+cn^2\\&\le 3d\left(\frac{n}{4}\right)^2+cn^2\\&=\frac{3}{16}dn^2+cn^2\\&\le dn^2,\end{aligned}
$$

<a id="b14"></a>

by choosing d ≥ (16/13)c. \[Again, we get to name but not choose c, and we get to name and choose d.\]

<a id="b15"></a>

That gives an upper bound of O(n<sup>2</sup>). The lower bound of Ω(n<sup>2</sup>) is obvious because the recurrence contains a Θ(n<sup>2</sup>) term. Hence, T(n) = Θ(n<sup>2</sup>).

<a id="b16"></a>

#### Irregular example

<a id="b17"></a>

$$
T(n) = T\left(\frac{n}{3}\right) + T\left(\frac{2n}{3}\right) + \Theta (n) .
$$

<a id="b18"></a>

For upper bound, rewrite as T(n) ≤ T(n/3) + T(2n/3) + cn; for lower bound, as

<a id="b19"></a>

$$
T(n) \ge T\left(\frac{n}{3}\right) + T\left(\frac{2n}{3}\right) + cn .
$$

<a id="b20"></a>

By summing across each level, the recursion tree shows the cost at each level of recursion (minus the costs of recursive calls, which appear in subtrees):

<a id="b21"></a>

![Diagram from Recursion trees](../../assets/supfig/c013.svg)

<a id="b22"></a>

> \[This is a simpler way to draw the recursion tree than in [Figure 4.2](clrs-4-4.md#b27) in the book.\]

<a id="b23"></a>

- There are log<sub>3</sub> n full levels (going down the left side), and after log<sub>3/2</sub> n levels, the problem size is down to 1 (going down the right side).

<a id="b24"></a>

- Each level contributes ≤ cn.

<a id="b25"></a>

- Lower bound guess: ≥ dn log<sub>3</sub> n = Ω(n lg n) for some positive constant d.

<a id="b26"></a>

- Upper bound guess: ≤ dn log<sub>3/2</sub> n = O(n lg n) for some positive constant d.

<a id="b27"></a>

- Then <em>prove</em> by substitution.

<a id="b28"></a>

1\. <strong><em>Upper bound:</em></strong>

<a id="b29"></a>

<em>Guess:</em> T(n) ≤ dn lg n.

<a id="b30"></a>

<em>Substitution:</em>

<a id="b31"></a>

$$
\begin{aligned}T(n)&\le T\left(\frac{n}{3}\right)+T\left(\frac{2n}{3}\right)+cn\\&\le d\left(\frac{n}{3}\right)\lg\left(\frac{n}{3}\right)+d\left(\frac{2n}{3}\right)\lg\left(\frac{2n}{3}\right)+cn\end{aligned}
$$

<a id="b32"></a>

$$
\begin{aligned}&=\left(d\left(\frac{n}{3}\right)\lg n-d\left(\frac{n}{3}\right)\lg 3\right)\\&\qquad\quad{}+\left(d\left(\frac{2n}{3}\right)\lg n-d\left(\frac{2n}{3}\right)\lg\left(\frac{3}{2}\right)\right)+cn\\&=dn\lg n-d\left(\left(\frac{n}{3}\right)\lg 3+\left(\frac{2n}{3}\right)\lg\left(\frac{3}{2}\right)\right)+cn\\&=dn\lg n-d\left(\left(\frac{n}{3}\right)\lg 3+\left(\frac{2n}{3}\right)\lg 3-\left(\frac{2n}{3}\right)\lg 2\right)+cn\\&=dn\lg n-dn\left(\lg 3-\frac{2}{3}\right)+cn\\&\le dn\lg n\qquad\text{if }-dn\left(\lg 3-\frac{2}{3}\right)+cn\le 0,\\&\qquad\qquad\qquad\qquad d\ge\frac{c}{\lg 3-\frac{2}{3}}.\end{aligned}
$$

<a id="b33"></a>

Therefore, T(n) = O(n lg n).

<a id="b34"></a>

> \[As before, can name but not choose the constant c hidden in the additive term of Θ(n). Can both name and choose the constant d in the guess (inductive hypothesis).\]

<a id="b35"></a>

2\. <strong><em>Lower bound:</em></strong>

<a id="b36"></a>

<em>Guess:</em> T(n) ≥ dn lg n.

<a id="b37"></a>

<em>Substitution:</em> Same as for the upper bound, but replacing ≤ by ≥. End up needing

<a id="b38"></a>

$$
0<d\le\frac{c}{\lg3-\frac{2}{3}}.
$$

<a id="b39"></a>

Therefore, T(n) = Ω(n lg n).

<a id="b40"></a>

Since T(n) = O(n lg n) and T(n) = Ω(n lg n), conclude that T(n) = Θ(n lg n).

<a id="b41"></a>

> \[Omitting the analysis for the number of leaves.\]
