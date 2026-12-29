# Difference constraints

Source pages 555–558 · [中文](../zh/clrs-sup-2-l-22-5.md) · [目录](../目录.md)

[Textbook](clrs-22-4.md#b0)

<a id="b0"></a>

Special case of linear programming.

<a id="b1"></a>

Given a set of inequalities of the form x<sub>j</sub> − x<sub>i</sub> ≤ b<sub>k</sub>.

<a id="b2"></a>

- x’s are variables, 1 ≤ i, j ≤ n,

<a id="b3"></a>

- b’s are constants, 1 ≤ k ≤ m.

<a id="b4"></a>

Want to find a set of values for the x’s that satisfy all m inequalities, or determine that no such values exist. Call such a set of values a <strong><em>feasible solution</em></strong>.

<a id="b5"></a>

#### Example

<a id="b6"></a>

$$
\begin{aligned}x_1-x_2&\le 5\\x_1-x_3&\le 6\\x_2-x_4&\le -1\\x_3-x_4&\le -2\\x_4-x_1&\le -3\end{aligned}
$$

<a id="b7"></a>

Solution: x = (0, −4, −5, −3)

<a id="b8"></a>

Also: x = (5, 1, 0, 2) = \[above solution\] + 5

<a id="b9"></a>

#### Lemma

<a id="b10"></a>

If x is a feasible solution, then so is x + d for any constant d.

<a id="b11"></a>

<strong><em>Proof</em></strong> x is a feasible solution ⇒ x<sub>j</sub> − x<sub>i</sub> ≤ b<sub>k</sub> for all i, j, k ⇒ (x<sub>j</sub> + d) − (x<sub>i</sub> + d) ≤ b<sub>k</sub>. (lemma) ∎

<a id="b12"></a>

#### Example application

<a id="b13"></a>

x<sub>i</sub> are times when events are to occur.

<a id="b14"></a><a id="b15"></a>

- Suppose that event x<sub>j</sub> must occur after event x<sub>i</sub> occurs but no more than b<sub>k</sub> time units after event x<sub>i</sub> occurs. Get constraints x<sub>j</sub> − x<sub>i</sub> ≥ 0, which is equivalent to x<sub>i</sub> − x<sub>j</sub> ≤ 0, and x<sub>j</sub> − x<sub>i</sub> ≤ b<sub>k</sub>.

<a id="b16"></a>

- What if x<sub>j</sub> must occur at least b<sub>k</sub> time units after x<sub>i</sub>? Get x<sub>j</sub> − x<sub>i</sub> ≥ b<sub>k</sub>, which is equivalent to x<sub>i</sub> − x<sub>j</sub> ≤ −b<sub>k</sub>.

<a id="b17"></a>

### Constraint graph

<a id="b18"></a>

G = (V, E), weighted, directed.

<a id="b19"></a>

- V = {v<sub>0</sub>, v<sub>1</sub>, v<sub>2</sub>, …, v<sub>n</sub>}: one vertex per variable + v<sub>0</sub>

<a id="b20"></a>

- E = {(v<sub>i</sub>, v<sub>j</sub>): x<sub>j</sub> − x<sub>i</sub> ≤ b<sub>k</sub> is a constraint} ∪ {(v<sub>0</sub>, v<sub>1</sub>), (v<sub>0</sub>, v<sub>2</sub>), …, (v<sub>0</sub>, v<sub>n</sub>)}

<a id="b21"></a>

- w(v<sub>0</sub>, v<sub>j</sub>) = 0 for all j = 1, 2, …, n

<a id="b22"></a>

- w(v<sub>i</sub>, v<sub>j</sub>) = b<sub>k</sub> if x<sub>j</sub> − x<sub>i</sub> ≤ b<sub>k</sub>

<a id="b23"></a>

![Diagram from Difference constraints](../../assets/supfig/c108.svg)

<a id="b24"></a>

#### Theorem

<a id="b25"></a>

Given a system of difference constraints, let G = (V, E) be the corresponding constraint graph.

<a id="b26"></a>

1\. If G has no negative-weight cycles, then

<a id="b27"></a>

$$
x = (δ(v_{0},\allowbreak  v_{1}),\allowbreak  δ(v_{0},\allowbreak  v_{2}),\allowbreak  \ldots ,\allowbreak  δ(v_{0},\allowbreak  v_{n}))
$$

<a id="b28"></a>

is a feasible solution.

<a id="b29"></a>

2\. If G has a negative-weight cycle, then there is no feasible solution.

<a id="b30"></a>

#### Proof

<a id="b31"></a>

1\. Show no negative-weight cycles ⇒ x = (δ(v<sub>0</sub>, v<sub>1</sub>), δ(v<sub>0</sub>, v<sub>2</sub>), …, δ(v<sub>0</sub>, v<sub>n</sub>) is a feasible solution.

<a id="b32"></a>

Need to show that x<sub>j</sub> − x<sub>i</sub> ≤ b<sub>k</sub> for all constraints. Use

<a id="b33"></a>

$$
\begin{aligned}x_{j}&=\delta(v_{0},v_{j})\\x_{i}&=\delta(v_{0},v_{i})\\b_{k}&=w(v_{i},v_{j}).\end{aligned}
$$

<a id="b34"></a>

By the triangle inequality,

<a id="b35"></a>

$$
\begin{aligned}\delta(v_{0},v_{j})&\le\delta(v_{0},v_{i})+w(v_{i},v_{j})\\x_{j}&\le x_{i}+b_{k}\\x_{j}-x_{i}&\le b_{k}.\end{aligned}
$$

<a id="b36"></a>

Therefore, feasible.

<a id="b37"></a>

2\. Show negative-weight cycles ⇒ no feasible solution.

<a id="b38"></a>

Without loss of generality, let a negative-weight cycle be c = ⟨v<sub>1</sub>, v<sub>2</sub>, …, v<sub>k</sub>⟩, where v<sub>1</sub> = v<sub>k</sub>. (v<sub>0</sub> can’t be on c, since v<sub>0</sub> has no entering edges.) c corresponds to the constraints

<a id="b39"></a>

$$
\begin{aligned}x_{2}-x_{1}&\le w(v_{1},v_{2}),\\x_{3}-x_{2}&\le w(v_{2},v_{3}),\end{aligned}
$$

<a id="b40"></a>

$$
\vdots
$$

<a id="b41"></a>

$$
\begin{aligned}x_{k-1}-x_{k-2}&\le w(v_{k-2},v_{k-1}),\\x_{k}-x_{k-1}&\le w(v_{k-1},v_{k}).\end{aligned}
$$

<a id="b42"></a>

If x is a solution satisfying these inequalities, it must satisfy their sum.

<a id="b43"></a>

So add them up.

<a id="b44"></a>

Each x<sub>i</sub> is added once and subtracted once. (v<sub>1</sub> = v<sub>k</sub> ⇒ x<sub>1</sub> = x<sub>k</sub>.)

<a id="b45"></a>

We get 0 ≤ w(c).

<a id="b46"></a>

But w(c) &lt; 0, since c is a negative-weight cycle.

<a id="b47"></a>

Contradiction ⇒ no such feasible solution x exists. (theorem) ∎

<a id="b48"></a>

### How to find a feasible solution

<a id="b49"></a>

1\. Form constraint graph.

<a id="b50"></a>

- n + 1 vertices.

<a id="b51"></a>

- m + n edges.

<a id="b52"></a>

- Θ(m + n) time.

<a id="b53"></a>

2\. Run `BELLMAN-FORD` from v<sub>0</sub>.

<a id="b54"></a>

- O((n + 1)(m + n)) = O(n<sup>2</sup> + nm) time.

<a id="b55"></a>

3\. `BELLMAN-FORD` returns `FALSE` ⇒ no feasible solution.

<a id="b56"></a>

`BELLMAN-FORD` returns `TRUE` ⇒ set x<sub>i</sub> = δ(v<sub>0</sub>, v<sub>i</sub>) for all i = 1, 2, …, n.
