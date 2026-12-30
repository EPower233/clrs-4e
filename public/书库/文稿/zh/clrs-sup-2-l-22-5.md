# 差分约束

原版第 555–558 页 · [English](../en/clrs-sup-2-l-22-5.md) · [目录](../目录.md)

[教材](clrs-22-4.md#b0)

<a id="b0"></a>

线性规划的一种特殊情形。

<a id="b1"></a>

给定一组形如 x<sub>j</sub> − x<sub>i</sub> ≤ b<sub>k</sub> 的不等式。

<a id="b2"></a>

- 各 x 为变量，1 ≤ i, j ≤ n，

<a id="b3"></a>

- 各 b 为常数，1 ≤ k ≤ m。

<a id="b4"></a>

希望为各 x 找到一组同时满足全部 m 个不等式的值，或确定不存在这样的一组值。称这样的一组值为可行解。

<a id="b5"></a>

#### 例

<a id="b6"></a>

$$
\begin{aligned}x_1-x_2&\le 5\\x_1-x_3&\le 6\\x_2-x_4&\le -1\\x_3-x_4&\le -2\\x_4-x_1&\le -3\end{aligned}
$$

<a id="b7"></a>

解：x = (0, −4, −5, −3)

<a id="b8"></a>

另一个解：x = (5, 1, 0, 2) =［上面的解］+ 5

<a id="b9"></a>

#### 引理

<a id="b10"></a>

若 x 为可行解，则对任意常数 d，x + d 也是可行解。

<a id="b11"></a>

证明　x 是可行解 ⇒ x<sub>j</sub> − x<sub>i</sub> ≤ b<sub>k</sub> 对所有下列下标均成立：i, j, k ⇒ (x<sub>j</sub> + d) − (x<sub>i</sub> + d) ≤ b<sub>k</sub>。（引理）∎

<a id="b12"></a>

#### 应用示例

<a id="b13"></a>

x<sub>i</sub> 表示各事件预定发生的时刻。

<a id="b14"></a><a id="b15"></a>

- 假设事件 x<sub>j</sub> 必须在事件 x<sub>i</sub> 发生之后发生，但至多比事件 x<sub>i</sub> 晚 b<sub>k</sub> 个时间单位。得到约束 x<sub>j</sub> − x<sub>i</sub> ≥ 0，等价于 x<sub>i</sub> − x<sub>j</sub> ≤ 0 且 x<sub>j</sub> − x<sub>i</sub> ≤ b<sub>k</sub>。

<a id="b16"></a>

- 如果 x<sub>j</sub> 必须比 x<sub>i</sub> 至少晚 b<sub>k</sub> 个时间单位发生呢？得到 x<sub>j</sub> − x<sub>i</sub> ≥ b<sub>k</sub>，等价于 x<sub>i</sub> − x<sub>j</sub> ≤ −b<sub>k</sub>。

<a id="b17"></a>

### 约束图

<a id="b18"></a>

G = (V, E) 是加权有向图。

<a id="b19"></a>

- V = {v<sub>0</sub>, v<sub>1</sub>, v<sub>2</sub>, …, v<sub>n</sub>}：每个变量对应一个顶点 + v<sub>0</sub>

<a id="b20"></a>

- E = {(v<sub>i</sub>, v<sub>j</sub>): x<sub>j</sub> − x<sub>i</sub> ≤ b<sub>k</sub> 是一个约束} ∪ {(v<sub>0</sub>, v<sub>1</sub>), (v<sub>0</sub>, v<sub>2</sub>), …, (v<sub>0</sub>, v<sub>n</sub>)}

<a id="b21"></a>

- 对所有 j = 1, 2, …, n，有 w(v<sub>0</sub>, v<sub>j</sub>) = 0

<a id="b22"></a>

- 若 x<sub>j</sub> − x<sub>i</sub> ≤ b<sub>k</sub>，则 w(v<sub>i</sub>, v<sub>j</sub>) = b<sub>k</sub>

<a id="b23"></a>

![Diagram from Difference constraints](../../assets/supfig/c108.svg)

<a id="b24"></a>

#### 定理

<a id="b25"></a>

给定一个差分约束系统，设 G = (V, E) 为对应的约束图。

<a id="b26"></a>

1\. 若 G 不含负权环，则

<a id="b27"></a>

$$
x = (δ(v_{0},\allowbreak  v_{1}),\allowbreak  δ(v_{0},\allowbreak  v_{2}),\allowbreak  \ldots ,\allowbreak  δ(v_{0},\allowbreak  v_{n}))
$$

<a id="b28"></a>

是一个可行解。

<a id="b29"></a>

2\. 若 G 含有负权环，则不存在可行解。

<a id="b30"></a>

#### 证明

<a id="b31"></a>

1\. 证明不含负权环 ⇒ x = (δ(v<sub>0</sub>, v<sub>1</sub>), δ(v<sub>0</sub>, v<sub>2</sub>), …, δ(v<sub>0</sub>, v<sub>n</sub>) 是一个可行解。

<a id="b32"></a>

需要证明对所有约束都有 x<sub>j</sub> − x<sub>i</sub> ≤ b<sub>k</sub>。利用

<a id="b33"></a>

$$
\begin{aligned}x_{j}&=\delta(v_{0},v_{j})\\x_{i}&=\delta(v_{0},v_{i})\\b_{k}&=w(v_{i},v_{j}).\end{aligned}
$$

<a id="b34"></a>

由三角不等式，

<a id="b35"></a>

$$
\begin{aligned}\delta(v_{0},v_{j})&\le\delta(v_{0},v_{i})+w(v_{i},v_{j})\\x_{j}&\le x_{i}+b_{k}\\x_{j}-x_{i}&\le b_{k}.\end{aligned}
$$

<a id="b36"></a>

因此，该解可行。

<a id="b37"></a>

2\. 证明存在负权环 ⇒ 不存在可行解。

<a id="b38"></a>

不失一般性，设有一个负权环 c = ⟨v<sub>1</sub>, v<sub>2</sub>, …, v<sub>k</sub>⟩，其中 v<sub>1</sub> = v<sub>k</sub>。（v<sub>0</sub> 不可能在 c 上，因为 v<sub>0</sub> 没有入边。）c 对应于以下约束：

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

若 x 是满足这些不等式的解，就必定也满足将它们相加所得的不等式。

<a id="b43"></a>

因此，将它们相加。

<a id="b44"></a>

每个 x<sub>i</sub> 都加一次、减一次。（v<sub>1</sub> = v<sub>k</sub> ⇒ x<sub>1</sub> = x<sub>k</sub>。）

<a id="b45"></a>

得到 0 ≤ w(c)。

<a id="b46"></a>

但由于 c 是负权环，w(c) &lt; 0。

<a id="b47"></a>

矛盾 ⇒ 不存在这样的可行解 x。（定理）∎

<a id="b48"></a>

### 如何找到一个可行解

<a id="b49"></a>

1\. 构造约束图。

<a id="b50"></a>

- n + 1 个顶点。

<a id="b51"></a>

- m + n 条边。

<a id="b52"></a>

- 耗时 Θ(m + n)。

<a id="b53"></a>

2\. 从 v<sub>0</sub> 出发运行 `BELLMAN-FORD`。

<a id="b54"></a>

- 耗时 O((n + 1)(m + n)) = O(n<sup>2</sup> + nm)。

<a id="b55"></a>

3\. `BELLMAN-FORD` 返回 `FALSE` ⇒ 无可行解。

<a id="b56"></a>

`BELLMAN-FORD` 返回 `TRUE` ⇒ 对所有 i = 1, 2, …, n，令 x<sub>i</sub> = δ(v<sub>0</sub>, v<sub>i</sub>)。
