# 势能法

原版第 420–421 页 · [English](../en/clrs-sup-2-l-16-4.md) · [目录](../目录.md)

<a id="b0"></a>

与记账法类似，但将存款看作储存在整个数据结构中的势能。

<a id="b1"></a>

- 记账法把存款存放在特定对象上。

<a id="b2"></a>

- 势能法把势能储存在整个数据结构中。

<a id="b3"></a>

- 可以释放势能，支付后续操作的代价。

<a id="b4"></a>

- 这是摊还分析中最灵活的方法。

<a id="b5"></a>

令 D<sub>i</sub> = 第 i 次操作后的数据结构,

<a id="b6"></a>

D<sub>0</sub> = 初始数据结构,

<a id="b7"></a>

c<sub>i</sub> = 第 i 次操作的实际代价,

<a id="b8"></a>

ĉ<sub>i</sub> = 第 i 次操作的摊还代价 .

<a id="b9"></a>

#### 势函数 Φ: D<sub>i</sub> → ℝ

<a id="b10"></a>

Φ(D<sub>i</sub>) 是与数据结构 D<sub>i</sub> 相关联的势能。

<a id="b11"></a>

$$
\begin{aligned}\hat c_i&=c_i+\Phi(D_i)-\Phi(D_{i-1})\\&=c_i+\underbrace{\Delta\Phi(D_i)}.\\&\quad\text{第 }i\text{ 次操作引起的势能增量}\end{aligned}
$$

<a id="b12"></a>

$$
\begin{aligned}\text{总摊还代价}&=\sum_{i=1}^n\hat c_i\\&=\sum_{i=1}^n(c_i+\Phi(D_i)-\Phi(D_{i-1}))\end{aligned}
$$

<a id="b13"></a>

（裂项相消求和：除 D<sub>0</sub> 和 D<sub>n</sub> 对应的项外，每项都加一次、减一次）

<a id="b14"></a>

$$
=\sum^{n}_{i=1}c_{i}+\Phi(D_{n})-\Phi(D_{0}).
$$

<a id="b15"></a>

若要求对所有 i 都有 Φ(D<sub>i</sub>) ≥ Φ(D<sub>0</sub>)，则摊还总代价始终是实际总代价的上界。

<a id="b16"></a>

实践中，令 Φ(D<sub>0</sub>) = 0，且对所有 i 都有 Φ(D<sub>i</sub>) ≥ 0。

<a id="b17"></a>

### 栈

<a id="b18"></a>

Φ = 栈中对象的个数

<a id="b19"></a>

(= 记账法中 1 美元纸币的张数）

<a id="b20"></a>

D<sub>0</sub> = 空栈 ⇒ Φ(D<sub>0</sub>) = 0。

<a id="b21"></a>

由于栈中对象的个数始终 ≥ 0，因此对所有 i 都有 Φ(D<sub>i</sub>) ≥ 0 = Φ(D<sub>0</sub>)。

<a id="b22"></a>

| 操作 | 实际代价 | ΔΦ | 摊还代价 |
| --- | --- | --- | --- |
| `PUSH` | 1 | (s + 1) − s = 1 | 1 + 1 = 2 |
|   |   | 其中 s = 初始对象个数 |   |
| `POP` | 1 | (s − 1) − s = −1 | 1 − 1 = 0 |
| `MULTIPOP` | k′ = min(k, s) | (s − k′) − s = −k′ | k′ − k′ = 0 |

<a id="b23"></a>

所以，由 n 次操作组成的序列的摊还总代价 = O(n)。

<a id="b24"></a>

### 二进制计数器

<a id="b25"></a>

Φ = b<sub>i</sub> = 第 i 次执行 `INCREMENT` 后值为 1 的位数

<a id="b26"></a>

假设第 i 次操作将 t<sub>i</sub> 位清零。

<a id="b27"></a>

c<sub>i</sub> ≤ t<sub>i</sub> + 1（将 t<sub>i</sub> 位清零，置为 1 的位数 ≤ 1）

<a id="b28"></a>

- 若 b<sub>i</sub> = 0，则第 i 次操作将全部 k 位清零，没有将任何位置为 1，因此

<a id="b29"></a>

b<sub>i −1</sub> = t<sub>i</sub> = k ⇒ b<sub>i</sub> = b<sub>i −1</sub> − t<sub>i</sub>.

<a id="b30"></a>

- 若 b<sub>i</sub> &gt; 0，则第 i 次操作将 t<sub>i</sub> 位清零，将一位置为 1，因此

<a id="b31"></a>

b<sub>i</sub> = b<sub>i −1</sub> − t<sub>i</sub> + 1.

<a id="b32"></a>

- 无论哪种情况，都有 b<sub>i</sub> ≤ b<sub>i −1</sub> − t<sub>i</sub> + 1。

<a id="b33"></a>

- 因此，

<a id="b34"></a>

$$
\begin{array}{l}\begin{aligned}\Delta\Phi(D_i)&\le(b_{i-1}-t_i+1)-b_{i-1}\\&=1-t_i.\end{aligned}\\[2pt]\begin{aligned}\hat c_i&=c_i+\Delta\Phi(D_i)\\&\le(t_i+1)+(1-t_i)\end{aligned}\end{array}
$$

<a id="b35"></a>

= 2.

<a id="b36"></a>

如果计数器从 0 开始，则 Φ(D<sub>0</sub>) = 0。

<a id="b37"></a>

因此，n 次操作的摊还总代价 = O(n)。
