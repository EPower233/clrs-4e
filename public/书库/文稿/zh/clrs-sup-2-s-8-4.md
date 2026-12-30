# 思考题 8-4 解答

原版第 190–192 页 · [English](../en/clrs-sup-2-s-8-4.md) · [目录](../目录.md)

[原题](clrs-8-problems.md#b22)

<a id="b0"></a>

a. 将每个红水壶与每个蓝水壶比较。由于有 n 个红水壶和 n 个蓝水壶，最坏情况下需要比较 Θ(n<sup>2</sup>) 次。

<a id="b1"></a>

b. 为解决这个问题，算法必须进行一系列比较，直到获得足以确定匹配关系的信息。可以用决策树来描述算法的计算过程。每个内部结点都标有要比较的两个水壶（一红一蓝），并且有三条出边（红水壶的容积小于、等于或大于蓝水壶的容积）。每个叶结点都标有一种确定的水壶匹配方案。

<a id="b2"></a>

决策树的高度等于算法在最坏情况下为确定匹配关系所需的比较次数。为给出这一高度的界，先计算 n 个红水壶和 n 个蓝水壶的可能匹配方案数。

<a id="b3"></a>

如果在开始比较前将红水壶从 1 到 n 编号，同样将蓝水壶从 1 到 n 编号，那么算法的每种输出结果都可以表示为一个集合

<a id="b4"></a>

{(i, π(i)): 1 ≤ i ≤ n 且 π 是定义在以下集合上的一个排列：{1, 2, …, n}},

<a id="b5"></a>

其中包含配对成功的红水壶（第一分量）和蓝水壶（第二分量）组成的有序对。由于每个排列 π 对应一种不同的结果，因此恰有 n! 种不同的结果。

<a id="b6"></a>

现在可以给出决策树高度 h 的界。分支因子为 3 的树（每个内部结点至多有三个孩子）至多有 3<sup>h</sup> 个叶结点。由于决策树必须至少有 n! 个叶结点，所以

<a id="b7"></a>

$$
3^{h} \ge n! \ge \left(\frac{n}{e}\right)^{n} ⇒ h \ge n \log _{3} n - n \log _{3} e = \Omega (n \lg n).
$$

<a id="b8"></a>

因此，解决这个问题的任何算法都必须进行 Ω(n lg n) 次比较。

<a id="b9"></a>

c. 假设用数字 1, 2, …, n 给红水壶编号，蓝水壶也如此。编号任意，与水壶的容积无关，仅用于在算法描述中指代各个水壶。此外，算法的输出由 n 个互不相同的有序对 (i, j) 组成，其中红水壶 i 和蓝水壶 j 的容积相同。

<a id="b10"></a>

过程 `MATCH-JUGS` 接受两个表示待匹配水壶的集合作为输入：R ⊆ {1, 2, …, n} 表示红水壶，B ⊆ {1, 2, …, n} 表示蓝水壶。我们只对能匹配的输入调用该过程，其中一个必要条件是 |R| = |B|。

<a id="b11"></a>

```
MATCH-JUGS(R, B)
  if |R| == 0  // 两个集合都为空
    return
  if |R| == 1  // 两个集合中各只有一个水壶
    let R = {r} and B = {b}
    output (r, b)
    return
  else r = a randomly chosen jug in R
    compare r to every jug of B
    B_{<} = the set of jugs in B that are smaller than r
    B_{>} = the set of jugs in B that are larger than r
    b = the one jug in B with the same size as r
    compare b to every jug of R − {r}
    R_{<} = the set of jugs in R that are smaller than b
    R_{>} = the set of jugs in R that are larger than b
    output (r, b)
    MATCH-JUGS(R_{<}, B_{<})
    MATCH-JUGS(R_{>}, B_{>})
```

<a id="b12"></a>

正确性可由以下分析看出（记住，每次调用都有 |R| = |B|）。从 R 中随机选取 r 后，容积小于 r 的两组水壶（分别属于集合 R<sub>&lt;</sub> 和 B<sub>&lt;</sub>）之间存在匹配，容积大于 r 的两组水壶（分别属于 R<sub>&gt;</sub> 和 B<sub>&gt;</sub>）之间也同样存在匹配。也很容易看出递归必定终止：由于每个递归步骤中都有 |R<sub>&lt;</sub> | + |R<sub>&gt;</sub> | &lt; |R|，每次递归调用时第一个参数的规模都会减小，最终必定达到 0 或 1，此时递归终止。

<a id="b13"></a>

运行时间如何呢？期望比较次数的分析与[第 7.4.2 节](clrs-7-4.md#b13)对快速排序的分析类似。将水壶依次排列为 r<sub>1</sub>, r<sub>2</sub>, …, r<sub>n</sub> 和 b<sub>1</sub>, b<sub>2</sub>, …, b<sub>n</sub>，其中对 i = 1, 2, …, n，有 r<sub>i</sub> &lt; r<sub>i +1</sub> 且 b<sub>i</sub> &lt; b<sub>i +1</sub>，并且 r<sub>i</sub> = b<sub>i</sub>。分析中使用如下指示器随机变量：

<a id="b14"></a>

X<sub>ij</sub> = I { 红水壶 r<sub>i</sub> 与之比较的对象为蓝水壶 b<sub>j</sub>}.

<a id="b15"></a>

与快速排序一样，任意给定的一对水壶 r<sub>i</sub> 和 b<sub>j</sub> 至多比较一次。将 r<sub>i</sub> 与 B 中的每个水壶比较时，水壶 r<sub>i</sub> 既不会放入 R<sub>&lt;</sub>，也不会放入 R<sub>&gt;</sub>。将 b<sub>i</sub> 与 R − {r<sub>i</sub>} 中的每个水壶比较时，水壶 b<sub>i</sub> 既不会放入 B<sub>&lt;</sub>，也不会放入 B<sub>&gt;</sub>。比较总次数 X 为

<a id="b16"></a>

$$
X=\sum^{n-1}_{i=1}\sum^{n}_{j=i+1}X_{ij}.
$$

<a id="b17"></a>

为计算 X 的期望值，沿用快速排序的分析方法，得到

<a id="b18"></a>

$$
\mathrm{E}[X]=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\Pr\{r_i\text{ 与 }b_j\text{ 进行比较}\}.
$$

<a id="b19"></a>

与快速排序的分析一样，一旦选中满足 r<sub>i</sub> &lt; r<sub>k</sub> &lt; b<sub>j</sub> 的水壶 r<sub>k</sub>，就会将 r<sub>i</sub> 放入 R<sub>&lt;</sub>，将 b<sub>j</sub> 放入 R<sub>&gt;</sub>，因此 r<sub>i</sub> 与 b<sub>j</sub> 此后永远不会相互比较。记 R<sub>ij</sub> = {r<sub>i</sub>, …, r<sub>j</sub>}。那么，水壶 r<sub>i</sub> 和 b<sub>j</sub> 会被比较，当且仅当 R<sub>ij</sub> 中最先选中的水壶是 r<sub>i</sub> 或 r<sub>j</sub>。

> 校注　原页将蓝壶 bⱼ 归到红壶集合 R&gt; 中。按本页 MATCH-JUGS 的定义，当 rᵢ &lt; rₖ &lt; bⱼ 时，rᵢ 进入 R&lt;，bⱼ 进入 B&gt;。

<a id="b20"></a>

继续沿用快速排序的分析方法。在选中 R<sub>ij</sub> 中的某个水壶之前，集合 R<sub>ij</sub> 中所有水壶始终在一起。R<sub>ij</sub> 中每个水壶最先被选中的可能性都相同。由于 |R<sub>ij</sub>| = j − i + 1，任意给定的水壶在 R<sub>ij</sub> 中最先被选中的概率为 1/(j − i + 1)。其余分析与快速排序相同，最终得到期望比较次数为 O(n lg n)。

<a id="b21"></a>

和快速排序一样，最坏情况下，我们总是选中最大（或最小）的水壶来划分集合，使集合的大小每次只减小 1。此时运行时间满足递归式 T(n) = T(n − 1) + Θ(n)，最坏情况下的比较次数为 T(n) = Θ(n<sup>2</sup>)。
