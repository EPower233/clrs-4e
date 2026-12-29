# 19.2 不相交集合的链表表示

原版第 687–692 页 · [English](../en/clrs-19-2.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-19-3.md#b0) · [手册](clrs-sup-2-l-19-3.md#b0)

参校 · 中文第 3 版 · 21.2 不相交集合的链表表示 · 第 340 页

<a id="b0"></a>

[图 19.2](clrs-19-2.md#b2)(a) 展示了实现不相交集合数据结构的一种简单方法，即用单独一个链表表示每个集合。每个集合对象都有属性 <em>head</em> 和 <em>tail</em>，分别指向链表中的第一个和最后一个对象。链表中的每个对象都包含一个集合成员、一个指向链表中下一个对象的指针，以及一个指回集合对象的指针。在每个链表内，对象可以按任意顺序排列。链表中第一个对象所含的集合成员就是代表。

<a id="b1"></a>

采用这种链表表示法，MAKE-SET 和 FIND-SET 都只需 <em>O</em>(1) 时间。要执行 MAKE-SET(<em>x</em>)，创建一个只含对象 <em>x</em> 的新链表即可。要执行 FIND-SET(<em>x</em>)，只需从 <em>x</em> 出发，沿指针回到它的集合对象，然后返回 <em>head</em> 所指对象中的成员。例如，在[图 19.2](clrs-19-2.md#b2)(a) 中，调用 FIND-SET(<em>g</em>) 返回 <em>f</em>。

<a id="b2"></a>

![Figure 19.2 (a) Linked-list representations of two sets. Set S1 contains members d, f, …](../../assets/credC2/fig-19-2.svg)

<a id="b3"></a>

[图 19.2](clrs-19-2.md#b2)　(a) 两个集合的链表表示。集合 <em>S</em><sub>1</sub> 包含成员 <em>d</em>, <em>f</em> 和 <em>g</em>，代表为 <em>f</em>。集合 <em>S</em><sub>2</sub> 包含成员 <em>b</em>, <em>c</em>, <em>e</em> 和 <em>h</em>，代表为 <em>c</em>。链表中的每个对象都包含一个集合成员、一个指向链表中下一个对象的指针，以及一个指回集合对象的指针。每个集合对象都有指针 <em>head</em> 和 <em>tail</em>，分别指向第一个和最后一个对象。(b) UNION(<em>g</em>, <em>e</em>) 的结果。该操作将包含 <em>e</em> 的链表追加到包含 <em>g</em> 的链表的末尾。所得集合的代表为 <em>f</em>。<em>e</em> 所在链表的集合对象 <em>S</em><sub>2</sub> 被销毁。

<a id="b4"></a>

### 合并操作的一种简单实现

<a id="b5"></a>

用链表表示集合时，UNION 操作最简单的实现所需的时间明显多于 MAKE-SET 或 FIND-SET。如[图 19.2](clrs-19-2.md#b2)(b) 所示，操作 UNION(<em>x</em>, <em>y</em>) 将 <em>y</em> 所在的链表追加到 <em>x</em> 所在链表的末尾。<em>x</em> 所在链表的代表成为所得集合的代表。利用 <em>x</em> 所在链表的 <em>tail</em> 指针，可以迅速找到追加 <em>y</em> 所在链表的位置。由于 <em>y</em> 所在链表的全部成员都加入了 <em>x</em> 所在的链表，UNION 操作会销毁 <em>y</em> 所在链表的集合对象。为了使 FIND-SET 只需常数时间，这种实现必须在 UNION 操作中付出代价。UNION 还必须更新原先在 <em>y</em> 所在链表上的每个对象中指向集合对象的指针，这所需的时间与 <em>y</em> 所在链表的长度成正比。例如，在[图 19.2](clrs-19-2.md#b2) 中，操作 UNION(<em>g</em>, <em>e</em>) 会更新 <em>b</em>, <em>c</em>, <em>e</em> 和 <em>h</em> 对应的对象中的指针。

<a id="b6"></a>

事实上，可以构造一个在 <em>n</em> 个对象上执行 <em>m</em> 次操作的序列，使其所需的时间为 Θ(<em>n</em><sup>2</sup>)。从对象 <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>，…，<em>x</em><sub><em>n</em></sub> 开始，执行[图 19.3](clrs-19-2.md#b7) 所示的操作序列，先执行 <em>n</em> 次 MAKE-SET 操作，再执行 <em>n</em> − 1 次 UNION 操作，因此 <em>m</em> = 2<em>n</em>−1。<em>n</em> 次 MAKE-SET 操作需要 Θ(<em>n</em>) 时间。由于第 <em>i</em> 次 UNION 操作更新 <em>i</em> 个对象，全部 <em>n</em>−1 次 UNION 操作更新的对象总数就构成一个等差级数

<a id="b7"></a>

| 操作 | 更新的对象数 |
| --- | --- |
| MAKE-SET(x<sub>1</sub>) | 1 |
| MAKE-SET(x<sub>2</sub>) | 1 |
| ⋮ | ⋮ |
| MAKE-SET(x<sub>n</sub>) | 1 |
| UNION(x<sub>2</sub>, x<sub>1</sub>) | 1 |
| UNION(x<sub>3</sub>, x<sub>2</sub>) | 2 |
| UNION(x<sub>4</sub>, x<sub>3</sub>) | 3 |
| ⋮ | ⋮ |
| UNION(x<sub>n</sub>, x<sub>n−1</sub>) | n − 1 |

<a id="b8"></a>

<strong>[图 19.3](clrs-19-2.md#b7)</strong> 在 <em>n</em> 个对象上执行的一个包含 2<em>n</em> − 1 次操作的序列。用链表表示集合并采用 UNION 的简单实现时，这个序列需要 Θ(<em>n</em><sup>2</sup>) 时间，平均每次操作需要 Θ(<em>n</em>) 时间。

<a id="b9"></a>

$$
\sum_{i=1}^{n-1}i=\Theta(n^2)\,.
$$

<a id="b10"></a>

操作总次数为 2<em>n</em>−1，因此每次操作平均需要 Θ(<em>n</em>) 时间。也就是说，一次操作的摊还时间为 Θ(<em>n</em>)。

<a id="b11"></a>

### 加权合并启发式策略

<a id="b12"></a>

在最坏情况下，按上述方法实现 UNION，平均每次调用需要 Θ(<em>n</em>) 时间，因为它可能将较长的链表追加到较短的链表之后，而此时必须更新较长链表中每个成员指向集合对象的指针。现在假设每个链表还记录其长度（只需常数开销即可方便地维护），且 UNION 过程总是将较短的链表追加到较长的链表之后，长度相同时则任意选择。采用这种简单的加权合并启发式策略时，如果两个集合各有 Ω(<em>n</em>) 个成员，单次 UNION 操作仍然可能需要 Ω(<em>n</em>) 时间。不过，下面的定理表明，由 <em>m</em> 次 MAKE-SET、UNION 和 FIND-SET 操作组成的序列，若其中有 <em>n</em> 次 MAKE-SET 操作，则只需 <em>O</em>(<em>m</em> + <em>n</em> lg <em>n</em>) 时间。

<a id="b13"></a>

> 定理 19.1

<a id="b14"></a>

采用不相交集合的链表表示和加权合并启发式策略时，由 <em>m</em> 次 MAKE-SET、UNION 和 FIND-SET 操作组成的序列，若其中有 <em>n</em> 次 MAKE-SET 操作，则需要 <em>O</em>(<em>m</em> + <em>n</em> lg <em>n</em>) 时间。

<a id="b15"></a>

证明　由于每次 UNION 操作都合并两个不相交的集合，总共至多执行 <em>n</em> − 1 次 UNION 操作。现在来确定这些 UNION 操作所需总时间的上界。首先，对于每个对象，确定其指回集合对象的指针被更新的次数上界。考虑某个特定的对象 <em>x</em>。每次更新 <em>x</em> 的指针时，<em>x</em> 在合并前必定位于较小的集合中。因此，第一次更新 <em>x</em> 的指针后，所得集合必定至少有 2 个成员。同样，下一次更新 <em>x</em> 的指针后，所得集合必定至少有 4 个成员。依此类推，对任意 <em>k</em> ≤ <em>n</em>，在 <em>x</em> 的指针更新 ⌈lg <em>k</em>⌉ 次后，所得集合必定至少有 <em>k</em> 个成员。由于最大的集合至多有 <em>n</em> 个成员，在全部 UNION 操作中，每个对象的指针至多被更新 ⌈lg <em>n</em>⌉ 次。因此，全部 UNION 操作用于更新对象指针的总时间为 <em>O</em>(<em>n</em> lg <em>n</em>)。还要计入更新 <em>tail</em> 指针和链表长度的时间，这在每次 UNION 操作中只需 Θ(1) 时间。因此，全部 UNION 操作所需的总时间为 <em>O</em>(<em>n</em> lg <em>n</em>)。

<a id="b16"></a>

由此可得整个 <em>m</em> 次操作序列所需的时间。每次 MAKE-SET 和 FIND-SET 操作都需要 <em>O</em>(1) 时间，这两类操作共有 <em>O</em>(<em>m</em>) 次。因此，整个序列的总时间为 <em>O</em>(<em>m</em> + <em>n</em> lg <em>n</em>)。▪

<a id="b17"></a>

### 练习

<a id="b18"></a>

<strong>19.2-1</strong> 采用链表表示和加权合并启发式策略，为 MAKE-SET、FIND-SET 和 UNION 编写伪代码。务必说明你假设集合对象和链表对象各有哪些属性。

[答案](clrs-sup-3-s-19-2-1.md#b0) · [手册](clrs-sup-2-s-19-2-1.md#b0)

<a id="b19"></a>

<strong>19.2-2</strong> 给出执行下列程序后得到的数据结构以及各次 FIND-SET 操作返回的结果。采用链表表示和加权合并启发式策略。假设当 <em>x</em><sub><em>i</em></sub> 和 <em>x</em><sub><em>j</em></sub> 所在的集合大小相同时，操作 UNION(<em>x</em><sub><em>i</em></sub>, <em>x</em><sub><em>j</em></sub>) 将 <em>x</em><sub><em>j</em></sub> 所在的链表接到 <em>x</em><sub><em>i</em></sub> 所在的链表末尾。

[答案](clrs-sup-3-s-19-2-2.md#b0) · [手册](clrs-sup-2-s-19-2-2.md#b0)

<a id="b20"></a>

```
 1  for i = 1 to 16
 2      MAKE-SET(x_{i})
 3  for i = 1 to 15 by 2
 4      UNION(x_{i}, x_{i+1})
 5  for i = 1 to 13 by 4
 6      UNION(x_{i}, x_{i+2})
 7  UNION(x₁, x₅)
 8  UNION(x₁₁, x₁₃)
 9  UNION(x₁, x₁₀)
10  FIND-SET(x₂)
11  FIND-SET(x₉)
```

<a id="b21"></a>

<strong>19.2-3</strong> 调整[定理 19.1](clrs-19-2.md#b13) 中采用聚合分析的证明，得出在采用链表表示和加权合并启发式策略时，MAKE-SET 和 FIND-SET 的摊还时间界为 <em>O</em>(1)，UNION 的摊还时间界为 <em>O</em>(lg <em>n</em>)。

[答案](clrs-sup-3-s-19-2-3.md#b0) · [手册](clrs-sup-2-s-19-2-3.md#b0)

<a id="b22"></a>

<strong>19.2-4</strong> 假设采用链表表示和加权合并启发式策略，给出[图 19.3](clrs-19-2.md#b7) 中操作序列的运行时间的渐近紧确界。

[答案](clrs-sup-3-s-19-2-4.md#b0) · [手册](clrs-sup-2-s-19-2-4.md#b0)

<a id="b23"></a>

<strong>19.2-5</strong> Gompers 教授猜想，或许可以让每个集合对象只保留一个指针，把原先的两个指针（<em>head</em> 和 <em>tail</em>）减少一个，同时保持每个链表元素中的指针数仍为两个。请说明如何用链表表示每个集合，使各操作的运行时间与本节所述的相应操作相同，从而证实教授的猜想。还要说明各操作如何执行。你的方案应能采用加权合并启发式策略，并取得本节所述的相同效果。（提示：以链表的尾元素作为相应集合的代表元。）

[答案](clrs-sup-3-s-19-2-5.md#b0) · [手册](clrs-sup-2-s-19-2-5.md#b0)

<a id="b24"></a>

<strong>19.2-6</strong> 对链表表示中的 UNION 过程提出一种简单的修改办法，使之无需保留指向每条链表最后一个对象的 <em>tail</em> 指针。无论是否采用加权合并启发式策略，这项修改都不应改变 UNION 过程的渐近运行时间。（提示：把两条链表拼接起来，不必把一条接到另一条的末尾。）

[答案](clrs-sup-3-s-19-2-6.md#b0) · [手册](clrs-sup-2-s-19-2-6.md#b0)
