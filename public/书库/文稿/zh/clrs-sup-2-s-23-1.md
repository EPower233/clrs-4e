# 思考题 23-1 解答

原版第 596–598 页 · [English](../en/clrs-sup-2-s-23-1.md) · [目录](../目录.md)

[原题](clrs-23-problems.md#b0)

<a id="b0"></a>

a. 设 T = (t<sub>ij</sub>) 是表示传递闭包的 |V | × |V | 矩阵。若存在从 i 到 j 的路径，则 t<sub>ij</sub> 为 1，否则为 0。

<a id="b1"></a>

当 G 中还没有边时，按如下方式初始化 T。

<a id="b2"></a>

$$
t_{ij}=\begin{cases}1&\text{若 }i=j,\\0&\text{其他情形}.\end{cases}
$$

<a id="b3"></a>

向 G 中添加边 (u, v) 时，按如下方式更新 T。

<a id="b4"></a>

```
TRANSITIVE-CLOSURE-UPDATE(T, u, v)
  let T be |V | × |V |
  for i = 1 to |V |
    for j = 1 to |V |
      if t_{iu} == 1 and t_{vj} == 1
        t_{ij} = 1
```

<a id="b5"></a>

- 采用这一过程，添加边 (u, v) 的效果是，对于每个原来能到达 u 的顶点和每个原来从 v 可达的顶点，建立一条从前者到后者且经过新边的路径。

<a id="b6"></a>

- 注意，由于 t<sub>uu</sub> 和 t<sub>vv</sub> 的初值都为 1，该过程会置 t<sub>uv</sub> = 1。

<a id="b7"></a>

- 由于有两层嵌套循环，该过程需要 Θ(V<sup>2</sup>) 时间。

<a id="b8"></a><a id="b9"></a>

b. 考虑把边 (v<sub>|V|</sub>, v<sub>1</sub>) 插入下面的链状图 $v_1\to v_2\to\cdots\to v_{|V|}$。

<a id="b10"></a>

插入这条边之前，T 中只有 |V |(|V | + 1)/2 个表项为 1，即主对角线及其上方的表项。插入这条边后，图成为一个环，每个顶点都能到达其他所有顶点，因此 T 中全部 |V |<sup>2</sup> 个表项都为 1。于是 T 中必须改变 |V |<sup>2</sup> −(|V |(|V | + 1)/2) = Θ(V<sup>2</sup>) 个表项，所以任何更新传递闭包的算法在这个图上都必须花费 Ω(V<sup>2</sup>) 时间。

<a id="b11"></a>

c. 用 (a) 中的算法插入所有可能的 Θ(V<sup>2</sup>) 条边需要 Θ(V<sup>4</sup>) 时间。因此，要使任意插入序列总共只需 O(V<sup>3</sup>) 时间，就需要效率更高的算法。

<a id="b12"></a>

为了改进算法，注意当 t<sub>iv</sub> = 1 时，关于 j 的循环没有意义。也就是说，若已经存在路径 i ⇝ v，添加边 (u, v) 就不可能让 i 到达任何原本不可达的顶点。对于存在路径 v ⇝ j 的各个 j，将 t<sub>ij</sub> 设为 1 的循环只是在给已经为 1 的表项重复赋值。可以按如下方式消除这种冗余处理。

<a id="b13"></a>

```
TRANSITIVE-CLOSURE-UPDATE(T, u, v)
  let T be |V | × |V |
  for i = 1 to |V |
    if t_{iu} == 1 and t_{iv} == 0
      for j = 1 to |V |
        if t_{vj} == 1
          t_{ij} = 1
```

<a id="b14"></a>

下面证明，对于由 m 次插入组成的任意序列，该过程更新传递闭包总共需要 O(V<sup>3</sup>) 时间。

<a id="b15"></a>

- G 中不可能有超过 |V |<sup>2</sup> 条边，因此 m ≤ |V |<sup>2</sup>。

<a id="b16"></a>

- 对 m 次插入求和，外层 <strong>for</strong> 循环头部和判断条件 t<sub>iu</sub> `==` 1 且 t<sub>iv</sub> `==` 0 所用的总时间为 O(mV) = O(V<sup>3</sup>)。

<a id="b17"></a>

- 最后三行需要 Θ(V) 时间，在 m 次插入中总共只执行 O(V<sup>2</sup>) 次。原因是只有当 t<sub>iv</sub> 等于 0 时才会执行最后三行，而此时最后一行会置 t<sub>iv</sub> = 1。因此，每次执行最后三行，T 中值为 0 的表项个数至少减少 1。由于 T 总共只有 |V |<sup>2</sup> 个表项，这些代码行至多运行 |V |<sup>2</sup> 次。

<a id="b18"></a>

- 因此，m 次插入的总运行时间为 O(V<sup>3</sup>)。
