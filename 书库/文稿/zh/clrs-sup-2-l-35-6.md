# 子集和问题

原版第 729–734 页 · [English](../en/clrs-sup-2-l-35-6.md) · [目录](../目录.md)

[教材](clrs-35-5.md#b0)

<a id="b0"></a>

<strong>输入：</strong> 一个数集与目标值组成的有序对 (S, t)，其中 S 是正整数集合 {x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>}，t 是正整数。

<a id="b1"></a>

<strong>输出：</strong> {x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>} 的一个子集，其元素之和不超过 t 且尽可能大。

<a id="b2"></a>

判定问题（见[第 34.5.5 节](clrs-34-5.md#b93)）问的是，是否存在 S 的一个子集，其元素之和恰好等于目标值 t。子集和问题是 NP 完全的。

<a id="b3"></a>

### 指数时间精确算法

<a id="b4"></a>

#### 思路：

<a id="b5"></a>

- 对 S 的每个子集 S′，计算 S′ 的元素之和。选择元素之和最接近 t 的子集 S′。

<a id="b6"></a>

- 能返回一个最优解，但需要指数时间。

<a id="b7"></a>

- 使用迭代过程实现。在第 i 次迭代中，计算 {x<sub>1</sub>, x<sub>2</sub>, …, x<sub>i</sub>} 的所有子集的元素和，计算的起点是以下集合的所有子集的元素和：

<a id="b8"></a>

$$
\{ x_{1},\allowbreak  x_{2},\allowbreak  \ldots ,\allowbreak  x_{i -1}\} .
$$

<a id="b9"></a>

- 若某个子集 S′ 的元素和超过 t，就不再保留它，因为 S′ 的任何超集都不可能是最优解。

<a id="b10"></a>

记号：若 L 是一个正整数表，x 是另一个正整数，则 L + x 表示由 L 得到的整数表，其中 L 的每个元素都增加了 x。

<a id="b11"></a>

例：L = ⟨1, 2, 3, 5, 9⟩ ⇒ L + 2 = ⟨3, 4, 5, 7, 11⟩。

<a id="b12"></a>

对集合也使用这一记号：S + x = {s + x: s ∈ S}。

<a id="b13"></a>

过程 `EXACT-SUBSET-SUM` 的工作方式如下：

<a id="b14"></a>

1\. 迭代地计算 L<sub>i</sub>，该表列出 {x<sub>1</sub>, …, x<sub>i</sub>} 的所有子集的元素和中不超过 t 的值。

<a id="b15"></a>

2\. 使用辅助过程 `MERGE-LISTS` (L, L′)。它将两个有序输入表 L 和 L′ 归并并去除重复值，返回所得的有序表。

<a id="b16"></a>

3\. 返回 L<sub>n</sub> 中的最大值。

<a id="b17"></a>

```
EXACT-SUBSET-SUM(S, n, t)
  L₀ = ⟨0⟩
  for i = 1 to n
    L_{i} = MERGE-LISTS(L_{i −1}, L_{i −1} + x_{i})
    remove from L_{i} every element that is greater than t
  return the largest element in L_{n}
```

<a id="b18"></a>

L<sub>i</sub> 的长度可能达到 2<sup>i</sup>，因此 `EXACT-SUBSET-SUM` 的运行时间为 O(2<sup>n</sup>)。在某些特殊情况下，它是一个多项式时间算法。

<a id="b19"></a>

### 完全多项式时间近似方案

<a id="b20"></a>

在每个表 L<sub>i</sub> 构造完成后对其进行“修剪”，就能得到一个完全多项式时间近似方案：

<a id="b21"></a>

- 如果表 L 中两个值彼此接近，就无须将它们都显式保留下来（因为只需要近似解）。

<a id="b22"></a>

- 使用修剪参数 δ，其中 0 &lt; δ &lt; 1。

<a id="b23"></a>

- 用 δ 修剪表 L，得到 L′：从 L 中尽可能多地删除元素，同时保证对从 L 中删除的每个元素 y，L′ 中都有一个近似表示它的元素 z，满足 y/(1 + δ) ≤ z ≤ y。

<a id="b24"></a>

- 元素 z 在 L′ 中“代表”y。

<a id="b25"></a>

- 修剪既能减少保留的元素个数，又能在表中为每个被删除的元素保留一个与它接近的代表值。

<a id="b26"></a>

例：用 δ = 0.1 修剪 L = ⟨10, 11, 12, 15, 20, 21, 22, 23, 24, 29⟩。

<a id="b27"></a>

结果为 L′ = ⟨10, 12, 15, 20, 23, 29⟩。

<a id="b28"></a>

- 被删除的值 11 由 10 代表。

<a id="b29"></a>

- 被删除的值 21 和 22 由 20 代表。

<a id="b30"></a>

- 被删除的值 24 由 23 代表。

<a id="b31"></a>

#### 修剪过程

<a id="b32"></a>

<strong>输入：</strong> 按单调递增顺序排列的表 L = ⟨y<sub>1</sub>, y<sub>2</sub>, …, y<sub>m</sub>⟩，以及参数 δ。

<a id="b33"></a>

<strong>输出：</strong> 经修剪的有序表 L′。

<a id="b34"></a>

按单调递增的顺序扫描 L 中的元素。只有当一个数是 L 的第一个元素，或不能由最近加入 L′ 的数代表时，才将它追加到返回表 L′ 的末尾。

<a id="b35"></a>

运行时间为 Θ(m)。

<a id="b36"></a>

```
TRIM(L, δ)
  let m be the length of L
  L′ = ⟨y₁⟩
  last = y₁
  for i = 2 to m
    if y_{i} > last ⋅ (1 + δ)  // 因为 L 已排序，所以 y_{i} ≥ last
      append y_{i} onto the end of L′
      last = y_{i}
  return L′
```

<a id="b37"></a>

### 子集和问题的近似方案

<a id="b38"></a>

利用 `TRIM` 构造一个近似方案。

<a id="b39"></a>

<strong>输入：</strong> 由 n 个整数（顺序任意）组成的集合 S = {x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>}，规模为 n = |S|，目标整数为 t，“近似参数”为 ϵ，其中 0 &lt; ϵ &lt; 1。

<a id="b40"></a>

<strong>输出：</strong> 一个与最优解值相差不超过 1 + ϵ 倍的值 z<sup>∗</sup>。

<a id="b41"></a>

过程概述：

<a id="b42"></a>

- 将表 L<sub>0</sub> 初始化为只含 0 的表。

<a id="b43"></a>

- 设 P<sub>i</sub> 为对 {x<sub>1</sub>, x<sub>2</sub>, …, x<sub>i</sub>} 的全部 2<sup>i</sup> 个子集分别求元素和所得的值组成的集合。

<a id="b44"></a>

- <strong>for</strong> 循环计算有序表 L<sub>i</sub>，表中存放的是对集合 P<sub>i</sub> 适当修剪并去掉所有大于 t 的元素后的结果。

<a id="b45"></a>

- 由于 L<sub>i</sub> 由 L<sub>i −1</sub> 构造而来，必须确保反复修剪不会导致过大的累积误差。因此，修剪参数 δ 取 ϵ/2n，不能直接取 ϵ。

<a id="b46"></a>

例如，若 S = {1, 4, 5}，则

<a id="b47"></a>

- P<sub>1</sub> = {0, 1}.

<a id="b48"></a>

- P<sub>2</sub> = {0, 1, 4, 5}.

<a id="b49"></a>

- P<sub>3</sub> = {0, 1, 4, 5, 6, 9, 10}.

<a id="b50"></a>

```
APPROX-SUBSET-SUM(S, n, t, ϵ)
  L₀ = ⟨0⟩
  for i = 1 to n
    L_{i} = MERGE-LISTS(L_{i −1}, L_{i −1} + x_{i})
    L_{i} = TRIM(L_{i}, ϵ/2n)
    remove from L_{i} every element that is greater than t
  let z^{∗} be the largest value in L_{n}
  return z^{∗}
```

<a id="b51"></a>

例：设 S = ⟨104, 102, 201, 101⟩，t = 308，且 ϵ = 0.40。

<a id="b52"></a>

修剪参数 δ 为 ϵ/8 = 0.05.

<a id="b53"></a>

`APPROX-SUBSET-SUM` 首先设置 L<sub>0</sub> = ⟨0⟩。

<a id="b54"></a>

随后，在 <strong>for</strong> 循环的每次迭代 i 中，循环体的三行代码依次产生如下结果。

<a id="b55"></a>

$$
i = 1 :
$$

<a id="b56"></a>

第 1 行：L<sub>1</sub> = ⟨0, 104⟩,

<a id="b57"></a>

第 2 行：L<sub>1</sub> = ⟨0, 104⟩,

<a id="b58"></a>

第 3 行：L<sub>1</sub> = ⟨0, 104⟩.

<a id="b59"></a>

$$
i = 2 :
$$

<a id="b60"></a>

第 1 行：L<sub>2</sub> = ⟨0, 102, 104, 206⟩,

<a id="b61"></a>

第 2 行：L<sub>2</sub> = ⟨0, 102, 206⟩,

<a id="b62"></a>

第 3 行：L<sub>2</sub> = ⟨0, 102, 206⟩.

<a id="b63"></a>

$$
i = 3 :
$$

<a id="b64"></a>

第 1 行：L<sub>3</sub> = ⟨0, 102, 201, 206, 303, 407⟩,

<a id="b65"></a>

第 2 行，L<sub>3</sub> = ⟨0, 102, 201, 303, 407⟩,

<a id="b66"></a>

第 3 行，L<sub>3</sub> = ⟨0, 102, 201, 303⟩.

<a id="b67"></a>

$$
i = 4 :
$$

<a id="b68"></a>

第 1 行，L<sub>4</sub> = ⟨0, 101, 102, 201, 203, 302, 303, 404⟩,

<a id="b69"></a>

第 2 行，L<sub>4</sub> = ⟨0, 101, 201, 302, 404⟩,

<a id="b70"></a>

第 3 行，L<sub>4</sub> = ⟨0, 101, 201, 302⟩.

<a id="b71"></a>

算法返回 z<sup>∗</sup> = 302 作为答案。它与最优答案 307 = 104 + 102 + 101 的相对误差远小于 ϵ = 40%。事实上，误差不超过 2%。

<a id="b72"></a>

#### 定理

<a id="b73"></a>

`APPROX-SUBSET-SUM` 是子集和问题的一个完全多项式时间近似方案。

<a id="b74"></a>

证明　对 L<sub>i</sub> 做修整以及从 L<sub>i</sub> 中删除所有大于 t 的元素，这两项操作都保持如下性质，即 L<sub>i</sub> 中的每个元素也都属于 P<sub>i</sub>。因此，返回值 z<sup>∗</sup> 的确是 S 的某个子集的元素之和。

<a id="b75"></a>

设 y<sup>∗</sup> ∈ P<sub>n</sub> 是子集和问题的一个最优解。由于该过程从 L<sub>i</sub> 中删除了所有大于 t 的元素，从而保证 z<sup>∗</sup> ≤ t，因此必有 z<sup>∗</sup> ≤ y<sup>∗</sup>。需要证明 y<sup>∗</sup>/z<sup>∗</sup> ≤ 1 + ϵ，还要证明这个算法的运行时间是 1/ϵ 和输入规模二者的多项式。

<a id="b76"></a>

- 根据[练习 35.5-2](clrs-35-5.md#b62)，对于 P<sub>i</sub> 中的每个不大于 t 的元素 y，都存在元素 z ∈ L<sub>i</sub> 使得

<a id="b77"></a>

$$
\frac{y}{\left(1+\frac{\epsilon}{2n}\right)^i}\le z\le y.
$$

<a id="b78"></a>

- 上面的不等式对 y<sup>∗</sup> ∈ P<sub>n</sub> 必定成立。⇒ 存在元素 z ∈ L<sub>n</sub> 使得

<a id="b79"></a>

$$
\frac{y^\ast}{\left(1+\frac{\epsilon}{2n}\right)^n}\le z\le y^\ast,
$$

<a id="b80"></a>

从而

<a id="b81"></a>

$$
\frac{y^\ast}{z}\le\left(1+\frac{\epsilon}{2n}\right)^n.
$$

<a id="b82"></a>

- 既然存在满足上述不等式的元素 z ∈ L<sub>n</sub>，那么该不等式对 L<sub>n</sub> 中的最大值 z<sup>∗</sup> 也必定成立，即

<a id="b83"></a>

$$
\frac{y^\ast}{z^\ast}\le\left(1+\frac{\epsilon}{2n}\right)^n.
$$

<a id="b84"></a>

- 现在通过证明 (1 + ϵ/2n)<sup>n</sup> ≤ 1 + ϵ 来证明 y<sup>∗</sup>/z<sup>∗</sup> ≤ 1 + ϵ。

<a id="b85"></a>

•

$$
0<\epsilon<1\Rightarrow\left(\frac{\epsilon}{2}\right)^2\le\frac{\epsilon}{2}.
$$

<a id="b86"></a>

- 由式 (3.16) 可知，lim<sub>n→∞</sub>(1 + ϵ/2n)<sup>n</sup> = e<sup>ϵ/2</sup>。根据[练习 35.5-3](clrs-35-5.md#b63)，

<a id="b87"></a>

$$
\frac{d}{dn}\left(1+\frac{\epsilon}{2n}\right)^n>0.
$$

<a id="b88"></a>

- 因此，函数 (1 + ϵ/2n)<sup>n</sup> 随 n 的增大而递增，趋近于极限 e<sup>ϵ/2</sup>，并且

<a id="b89"></a>

$$
\begin{aligned}\left(1+\frac{\epsilon}{2n}\right)^n&\le e^{\frac{\epsilon}{2}}\\&\le 1+\frac{\epsilon}{2}+\left(\frac{\epsilon}{2}\right)^2\end{aligned}
$$

<a id="b90"></a>

（由不等式 (3.15)，当 |x| &lt; 1 时，e<sup>x</sup> ≤ 1 + x + x<sup>2</sup>）

<a id="b91"></a>

$$
\le  1 + \epsilon .
$$

<a id="b92"></a>

- 结合上述不等式与 y<sup>∗</sup>/z<sup>∗</sup> ≤ (1 + ϵ/2n)<sup>n</sup>，就完成了对近似比的分析。

<a id="b93"></a>

为了证明 `APPROX-SUBSET-SUM` 是一个完全多项式时间近似方案，先推导 L<sub>i</sub> 的长度上界。

<a id="b94"></a>

- 修整后，对于 L<sub>i</sub> 中相邻的两个元素 z 和 z′，必有 z′/z &gt; 1 + ϵ/2n，因此后者至少是前者的 1 + ϵ/2n 倍。

<a id="b95"></a>

- 所以，每个表都含有值 0，还可能含有值 1，除此以外至多还有

<a id="b96"></a>

$$
\left\lfloor\log_{1+\frac{\epsilon}{2n}}t\right\rfloor
$$

<a id="b97"></a>

个值。

<a id="b98"></a>

- 每个表 L<sub>i</sub> 中的元素个数至多为

<a id="b99"></a>

$$
\begin{aligned}&\log_{1+\frac{\epsilon}{2n}}t+2\\&\qquad=\frac{\ln t}{\ln\left(1+\frac{\epsilon}{2n}\right)}+2\\&\qquad\le\frac{2n\left(1+\frac{\epsilon}{2n}\right)\ln t}{\epsilon}+2\end{aligned}
$$

<a id="b100"></a>

（由不等式 (3.23) 中的 x/(1 + x) ≤ ln(1 + x)，取 x = ϵ/2n）

<a id="b101"></a>

$$
<\frac{3n\ln t}{\epsilon}+2.
$$

<a id="b102"></a>

这个界是输入规模和 1/ϵ 二者的多项式。输入规模等于表示 t 所需的位数 lg t 加上表示集合 S 所需的位数，后者又是 n 的多项式。

<a id="b103"></a>

由于 `APPROX-SUBSET-SUM` 的运行时间是各个 L<sub>i</sub> 的长度的多项式，因此可以断定 `APPROX-SUBSET-SUM` 是一个完全多项式时间近似方案。∎
