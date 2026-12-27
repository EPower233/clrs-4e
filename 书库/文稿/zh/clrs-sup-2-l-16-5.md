# 动态表

原版第 422–428 页 · [English](../en/clrs-sup-2-l-16-5.md) · [目录](../目录.md)

<a id="b0"></a>

摊还分析的一个很好的应用。

<a id="b1"></a>

### 情景

<a id="b2"></a>

- 现有一张表，可能是一张散列表。

<a id="b3"></a>

- 事先不知道要在其中存储多少个对象。

<a id="b4"></a>

- 表满时，必须重新分配一张更大的表，将所有对象复制到新表中。

<a id="b5"></a>

- 当表中的对象足够少时，可能希望重新分配一张更小的表。

<a id="b6"></a>

表的具体组织方式并不重要。

<a id="b7"></a>

### 目标

<a id="b8"></a>

1\. 每次操作的摊还时间为 O(1)。

<a id="b9"></a>

2\. 未使用的空间始终 ≤ 已分配空间的某个固定比例。

<a id="b10"></a>

装载因子 α = num/size，其中 num = 已存储的元素个数，size = 已分配的容量。

<a id="b11"></a>

若 size = 0，则 num = 0。此时规定 α = 1。

<a id="b12"></a>

绝不允许 α &gt; 1。

<a id="b13"></a>

保持 α &gt; 某个正常数 ⇒ 实现目标 (2)。

<a id="b14"></a>

### 表扩张

<a id="b15"></a>

只考虑插入操作。

<a id="b16"></a>

- 表满时，将其容量加倍，重新插入所有已有元素。

<a id="b17"></a>

- 这样可以保证 α ≥ 1/2。

<a id="b18"></a>

- 每向表中插入一个元素，就算一次基本插入。

<a id="b19"></a>

```
TABLE-INSERT(T, x)
  if T.size == 0
    allocate T.table with 1 slot
    T.size = 1
  if T.num == T.size  // 是否扩张？
    allocate new-table with 2 ⋅ T.size slots
    insert all items in T.table into new-table  // T.num 次基本插入
    free T.table
    T.table = new-table
    T.size = 2 ⋅ T.size
  insert x into T.table  // 1 次基本插入
  T.num = T.num + 1
```

<a id="b20"></a>

初始时，T.num = T.size = 0。

<a id="b21"></a>

#### 运行时间

<a id="b22"></a>

每次基本插入的代价计为 1。只统计基本插入，因为每次调用中其他所有代价合计为常数。

<a id="b23"></a>

c<sub>i</sub> = 第 i 次操作的实际代价

<a id="b24"></a>

- 如果表未满，则 c<sub>i</sub> = 1。

<a id="b25"></a>

- 如果表已满，则在第 i 次操作开始时，表中有 i − 1 个元素。必须先复制全部 i − 1 个已有元素，再插入第 i 个元素 ⇒ c<sub>i</sub> = i。

<a id="b26"></a>

执行 n 次操作 ⇒ c<sub>i</sub> = O(n) ⇒ O(n<sup>2</sup>) 是 n 次操作的时间上界。

<a id="b27"></a>

当然，并非每次操作都会触发扩张：

<a id="b28"></a>

$$
c_i=\begin{cases}i&\text{若 }i-1\text{ 恰为 }2\text{ 的幂},\\1&\text{其他情况}.\end{cases}
$$

<a id="b29"></a>

$$
\begin{aligned}\text{总代价}&=\sum_{i=1}^n c_i\\&\le n+\sum_{j=0}^{\lfloor\lg n\rfloor}2^j\\&=n+\frac{2^{\lfloor\lg n\rfloor+1}-1}{2-1}\\&<n+2n\end{aligned}
$$

<a id="b30"></a>

= 3n

<a id="b31"></a>

因此，聚合分析给出每次操作的摊还代价 = 3。

<a id="b32"></a>

### 记账法

<a id="b33"></a>

每插入一个元素 x，就收取 3 美元。

<a id="b34"></a>

- 用 1 美元支付插入 x 的费用。

<a id="b35"></a>

- 用 1 美元支付将来移动 x 的费用。

<a id="b36"></a>

- 用 1 美元支付移动另一个元素的费用。

<a id="b37"></a>

假设表刚完成一次扩张，扩张前 size = num = m，扩张后 size = 2m 且 num = m。下一次扩张发生在 size = num = 2m 时。

<a id="b38"></a>

- 假设这次扩张用完了所有存款，因此扩张后没有余款。

<a id="b39"></a>

- 再插入 m 个元素后，表将再次扩张。

<a id="b40"></a>

- 每次插入时，都在刚扩张完时表中已有的 m 个元素之一上存入 1 美元，同时在新插入的元素上存入 1 美元。

<a id="b41"></a>

- 到下一次扩张时，已有 2m 美元的存款，此时需要移动 2m 个元素。正好够支付扩张的费用，一分不剩！

<a id="b42"></a>

例：表的 size = 8 且 num = 4，此时没有存款。

<a id="b43"></a>

<table><tbody><tr><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td colspan="8" aria-hidden="true" style="border:0;background:var(--page)"></td></tr><tr><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td colspan="8" aria-hidden="true" style="border:0;background:var(--page)"></td></tr><tr><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td colspan="8" aria-hidden="true" style="border:0;background:var(--page)"></td></tr><tr><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td colspan="8" aria-hidden="true" style="border:0;background:var(--page)"></td></tr><tr><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td colspan="8" aria-hidden="true" style="border:0;background:var(--page)"></td></tr><tr><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td></tr></tbody></table>

<a id="b44"></a>

> ［图中只有带粗线框的槽才存有元素。］

<a id="b45"></a>

每次插入花费 1 美元，在刚插入的元素上存入 1 美元，再在另一个元素上存入 1 美元。等到表满时（num = size = 8），每个元素上都存有 1 美元 ⇒ 足以支付将表的容量加倍后重新插入所有元素的费用。

<a id="b46"></a>

### 势能法

<a id="b47"></a>

可以设想，刚扩张完时，即 num = size/2 时，势能为 0。（正如记账法在刚扩张完时没有存款一样。）

<a id="b48"></a>

随着基本插入的进行，表需要积累足够的势能，以便在下次扩张时支付重新插入所有元素的费用。下次扩张发生在 num = size 时，也就是经过 size/2 次插入后。届时势能必须达到 size。⇒ 经过 size/2 次插入，势能需要从 0 增至 size。⇒ 每次插入时势能的增量为

<a id="b49"></a>

$$
\frac{\mathit{size}}{\mathit{size}/2}=2.
$$

<a id="b50"></a>

使用如下势函数：

<a id="b51"></a>

Φ(T) = 2(T.num − T.size/2).

<a id="b52"></a>

> ［由于势能定义在表 T 上，现在采用属性记号 T.num 和 T.size，代替之前简写的 num 和 size。］

<a id="b53"></a>

刚扩张完时，T.num = T.size/2，势能等于 0。表满时，T.num = T.size，势能等于 T.size。

<a id="b54"></a>

初始势能为 0，且势能始终非负 ⇒ 摊还代价之和给出了实际代价之和的上界。

<a id="b55"></a>

> ［教材以前的版本使用势函数 Φ(T) = 2 ⋅ T.num − T.size，与上式等价。考虑势能的积累过程时，着眼于 T.num 与 T.size/2 相差多少更方便，因此第 4 版采用了上面的写法。］

<a id="b56"></a>

Φ<sub>i</sub> = 第 i 次操作后的势能,

<a id="b57"></a>

ΔΦ<sub>i</sub> = 第 i 次操作引起的势能变化量,

<a id="b58"></a>

$$
\hat{c}_{i}=c_{i}+\Delta\Phi_{i}.
$$

<a id="b59"></a>

#### 第 i 次插入不触发扩张时

<a id="b60"></a>

<math style="font-family:Cambria Math,math;font-size:1em"><msub><mi>c</mi><mi>i</mi></msub><mo>=</mo><mn>1</mn></math><math style="font-family:Cambria Math,math;font-size:1em"><mspace width=".22em"></mspace><mtext>且</mtext><mspace width=".15em"></mspace><mi mathvariant="normal">Δ</mi><msub><mi mathvariant="normal">Φ</mi><mi>i</mi></msub><mo>=</mo><mn>2</mn></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">⇒</mo><msub><mover accent="true"><mi>c</mi><mo>^</mo></mover><mi>i</mi></msub><mo>=</mo><msub><mi>c</mi><mi>i</mi></msub><mo>+</mo><mi mathvariant="normal">Δ</mi><msub><mi mathvariant="normal">Φ</mi><mi>i</mi></msub></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><mn>1</mn><mo>+</mo><mn>2</mn><mo>=</mo><mn>3</mn><mo>.</mo></math>

<a id="b61"></a>

#### 第 i 次插入触发扩张时

<a id="b62"></a>

num<sub>i</sub> = 第 i 次操作后表中的元素个数,

<a id="b63"></a>

size<sub>i</sub> = 第 i 次操作后表的容量.

<a id="b64"></a>

插入前：size<sub>i −1</sub> = num<sub>i −1</sub> = i − 1 ⇒

<a id="b65"></a>

Φ<sub>i −1</sub> = 2(size<sub>i −1</sub> − size<sub>i −1</sub>/2)

<a id="b66"></a>

= size<sub>i −1</sub>

<a id="b67"></a>

= i − 1.

<a id="b68"></a>

扩张后，Φ = 0。插入新元素后，Φ = 2。

<a id="b69"></a>

⇒ ΔΦ<sub>i</sub> = 2 − (i − 1) = 3 − i.

<a id="b70"></a>

实际代价 c<sub>i</sub> = i（i − 1 次重新插入 + 1 次插入新元素）⇒ 摊还代价为

<a id="b71"></a>

$$
\begin{aligned}\hat{c}_{i}&=c_{i}+\Delta\Phi_{i}\\&=i+(3-i)\end{aligned}
$$

<a id="b72"></a>

= 3,

<a id="b73"></a>

因而一次插入的摊还代价为 O(1)。

<a id="b74"></a>

> ［图中画出了 size<sub>i</sub>（虚线）、num<sub>i</sub>（细实线）和 Φ<sub>i</sub>（较粗的实线）。也可以直接投影展示[图 16.4](clrs-16-4.md#b31)。麻省理工学院出版社的本书网页提供了这幅图以及教材中的所有其他插图。］

<a id="b75"></a>

![Diagram from Dynamic tables](../../assets/supfig/c074.svg)

<a id="b76"></a>

### 表的扩张与收缩

<a id="b77"></a>

现在让表同时支持插入和删除。

<a id="b78"></a>

希望限制表中浪费的空间 ⇒ 当装载因子过小时收缩表。分配一张更小的新表，将元素复制过去。

<a id="b79"></a>

#### 要求：

<a id="b80"></a>

- 使装载因子的上界为 1，下界为某个正常数（这里取 1/4）。

<a id="b81"></a>

- 将插入和删除的摊还代价都限制在常数以内。

<a id="b82"></a>

一次操作的实际代价就是基本插入或基本删除的次数。

<a id="b83"></a>

一种不好的做法：既然表满时将容量加倍，不妨尝试在装载因子降到 1/2 以下时将容量减半。这种策略可能导致很高的摊还代价：

<a id="b84"></a>

- 对一张容量为 n/2 的表执行 n 次操作，其中 n 是 2 的幂。

<a id="b85"></a>

- 前 n/2 次都是插入操作。总代价为 Θ(n)。此时 num = size = n/2。

<a id="b86"></a>

- 后 n/2 次操作依次为

<a id="b87"></a>

插入、删除、删除、插入、插入、删除、删除、插入、插入，……

<a id="b88"></a>

- 序列中的第一次插入触发扩张，第二次删除触发收缩。此后，每连续两次插入就触发一次扩张，每连续两次删除就触发一次收缩。

<a id="b89"></a>

- 每次扩张或收缩的代价为 Θ(n)，共有 Θ(n) 次 ⇒ 总代价为 Θ(n<sup>2</sup>) ⇒ 每次操作的摊还代价为 Θ(n)，并非常数。

<a id="b90"></a>

- 这种策略的问题是，扩张之后，到收缩之前所做的删除操作不够多，不足以支付收缩的代价。同样，收缩之后所做的插入操作也不足以支付扩张的代价。

<a id="b91"></a>

解决方法是允许装载因子降到 1/2 以下，最低降到 1/4。当删除使装载因子降到 1/4 以下时，才将表的容量减半（原来是在低于 1/2 时就减半）⇒ 装载因子的下界为 1/4。

<a id="b92"></a>

基本思路是让一次扩张或收缩耗尽所有积累起来的势能，使得刚完成扩张或收缩时，装载因子为 1/2，势能为 0。

<a id="b93"></a>

| $T.\mathit{num}$ | 区间长度 | $\alpha$ | $\Phi$ | 每次操作的 $\Delta\Phi$ |
| --- | --- | --- | --- | --- |
| $T.\mathit{size}$ |   | 1 | $T.\mathit{size}$ |   |
|   | $\updownarrow\ T.\mathit{size}/2$ |   |   | ↑ 每次插入 +2<br>↓ 每次删除 −2 |
| $T.\mathit{size}/2$ |   | 1/2 | 0 |   |
|   | $\updownarrow\ T.\mathit{size}/4$ |   |   | ↑ 每次插入 −1<br>↓ 每次删除 +1 |
| $T.\mathit{size}/4$ |   | 1/4 | $T.\mathit{size}/4$ |   |
|   | ╳ |   |   |   |
| 0 |   |   |   |   |

<a id="b94"></a>

当装载因子逐渐偏离 1/2 时，势能逐渐积累，用于支付复制所有元素的代价 ⇒ 到装载因子达到 1 或 1/4 时，势能需要增长到 num。

<a id="b95"></a>

#### 如何设计势函数

<a id="b96"></a>

装载因子 ≥ 1/2 时，使用与只有插入操作时相同的势函数 Φ(T) = 2(T.num − T.size/2)。每次插入使势能增加 2，每次删除使势能减少 2。

<a id="b97"></a>

装载因子 &lt; 1/2（但始终 ≥ 1/4）时，要使装载因子从 1/2 降至 1/4，需要执行 size/4 次删除。为了支付 size/4 次重新插入的代价，势能需要达到 size/4 ⇒ 每次删除应当增加的势能（仅当装载因子 &lt; 1/2 时）为

<a id="b98"></a>

$$
\frac{\mathit{size}/4}{\mathit{size}/4}=1.
$$

<a id="b99"></a>

而当装载因子 &lt; 1/2 时，每次插入都应使势能减少 1。对于 1/4 ≤ α &lt; 1/2，使用如下势函数。

<a id="b100"></a>

Φ(T) = T.size/2 − T.num.

<a id="b101"></a>

每次删除使势能增加 1，每次插入使势能减少 1。

<a id="b102"></a>

#### 完整的势函数：

<a id="b103"></a>

$$
\Phi(T)=\begin{cases}2(T.\mathit{num}-T.\mathit{size}/2)&\text{若 }\alpha(T)\ge 1/2,\\T.\mathit{size}/2-T.\mathit{num}&\text{若 }\alpha(T)<1/2.\end{cases}
$$

<a id="b104"></a>

初始时，num<sub>0</sub> = 0，size<sub>0</sub> = 0，Φ<sub>0</sub> = 0。

<a id="b105"></a>

#### 既不扩张也不收缩，且装载因子未越过 1/2 时

<a id="b106"></a>

实际代价为 c<sub>i</sub> = 1。摊还代价为 ĉ<sub>i</sub> = c<sub>i</sub> + ΔΦ<sub>i</sub>。

<a id="b107"></a>

- 在 α<sub>i −1</sub> ≥ 1/2 时插入，有 ΔΦ<sub>i</sub> = 2 ⇒ĉ<sub>i</sub> = 1 + 2 = 3。

<a id="b108"></a>

- 在 α<sub>i</sub> ≥ 1/2 时删除，有 ΔΦ = −2 ⇒ĉ<sub>i</sub> = 1 − 2 = −1。

<a id="b109"></a>

- 在 α<sub>i</sub> &lt; 1/2 时插入，有 ΔΦ = −1 ⇒ĉ<sub>i</sub> = 1 − 1 = 0。

<a id="b110"></a>

- 在 α<sub>i −1</sub> &lt; 1/2 时删除，有 ΔΦ = 1 ⇒ĉ<sub>i</sub> = 1 + 1 = 2。

<a id="b111"></a>

#### 发生扩张或收缩时

<a id="b112"></a>

触发扩张的插入与只有插入操作时的情形相同，有 ĉ<sub>i</sub> = 3。

<a id="b113"></a>

对于触发收缩的删除操作，删除前有 num<sub>i −1</sub> = size<sub>i −1</sub>/4 ⇒

<a id="b114"></a>

Φ<sub>i −1</sub> = size<sub>i −1</sub>/2 − num<sub>i −1</sub>

<a id="b115"></a>

= size<sub>i −1</sub>/2 − size<sub>i −1</sub>/4

<a id="b116"></a>

= size<sub>i −1</sub>/4.

<a id="b117"></a>

随后删除该元素，于是 num<sub>i</sub> = size/2 − 1 ⇒ α<sub>i</sub> &lt; 1/2 ⇒

<a id="b118"></a>

Φ<sub>i</sub> = size<sub>i</sub>/2 − num<sub>i</sub>

<a id="b119"></a>

= 1

<a id="b120"></a>

⇒ ΔΦ<sub>i</sub> = 1 − size<sub>i −1</sub>/4。实际代价为 c<sub>i</sub> = size<sub>i −1</sub>/4，其中包括删除 1 个元素和复制 size<sub>i −1</sub>/4 − 1 个元素的代价 ⇒

<a id="b121"></a>

$$
\hat{c}_{i}=c_{i}+\Delta\Phi_{i}
$$

<a id="b122"></a>

= size<sub>i −1</sub>/4 + (1 − size<sub>i −1</sub>/4)

<a id="b123"></a>

= 1.

<a id="b124"></a>

#### 装载因子越过 1/2 时

<a id="b125"></a>

删除　删除前有 num<sub>i −1</sub> = size<sub>i −1</sub>/2，α<sub>i −1</sub> = 1/2。删除后有 num<sub>i</sub> = size<sub>i</sub>/2 − 1，α<sub>i</sub> &lt; 1/2。

<a id="b126"></a>

α<sub>i −1</sub> = 1/2 ⇒ Φ<sub>i −1</sub> = 0.

<a id="b127"></a>

α<sub>i</sub> &lt; 1/2 ⇒ Φ<sub>i</sub> = size<sub>i</sub>/2 − num<sub>i</sub> = 1。因此，ΔΦ<sub>i</sub> = 1 − 0 = 1。没有发生收缩 ⇒ c<sub>i</sub> = 1

<a id="b128"></a>

$$
\Rightarrow\hat{c}_{i}=1+1=2.
$$

<a id="b129"></a>

插入　当装载因子从低于 1/2 升至 1/2 时，ΔΦ<sub>i</sub> 与删除时的势能变化量互为相反数 ⇒ ΔΦ = −1。实际代价为 c<sub>i</sub> = 1

<a id="b130"></a>

$$
\Rightarrow\hat{c}_{i}=1-1=0.
$$

<a id="b131"></a>

#### 小结

<a id="b132"></a>

在每种情况下，插入或删除的摊还代价都有一个常数上界 ⇒ 任意由 n 次操作组成的序列所需的实际时间为 O(n)。
