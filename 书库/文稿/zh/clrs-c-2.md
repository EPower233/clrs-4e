# C.2 概率

原版第 1522–1529 页 · [English](../en/clrs-c-2.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · C.2 概率](../../references/clrs.pdf#page=710)

<a id="b0"></a>

概率是设计和分析概率算法与随机化算法必不可少的工具。本节回顾概率论的基础知识。

<a id="b1"></a>

我们借助样本空间 <em>S</em> 定义概率。样本空间是一个集合，其中的元素称为结果或基本事件。每个结果都可以看作一次试验可能产生的一种结果。在抛掷两枚可区分的硬币这一试验中，每枚硬币抛出后都可能正面朝上（H）或反面朝上（T），因此可将样本空间 <em>S</em> 看作由 {H, T} 上所有可能的 2 串组成的集合

<a id="b2"></a>

<em>S</em> = {HH, HT, TH, TT}.

<a id="b3"></a>

事件是样本空间 <em>S</em> 的一个子集<sup>1</sup>。例如，在抛掷两枚硬币的试验中，得到一正一反的事件是 {HT, TH}。事件 <em>S</em> 称为必然事件，事件 ∅ 称为不可能事件。若 <em>A</em> ∩ <em>B</em> = ∅，则称事件 <em>A</em> 和 <em>B</em> 互斥。一个结果 <em>s</em> 也定义了事件 {<em>s</em>}，有时简写为 <em>s</em>。根据定义，各个结果两两互斥。

<a id="b4"></a>

### 概率公理

<a id="b5"></a>

样本空间 <em>S</em> 上的概率分布 Pr {} 是从 <em>S</em> 上的事件到实数的映射，并满足下列概率公理。

<a id="b6"></a>

1\. 对任意事件 <em>A</em>，都有 Pr {<em>A</em>} ≥ 0。

<a id="b7"></a>

2\. Pr {<em>S</em>} = 1.

<a id="b8"></a>

3\. 对任意两个互斥事件 <em>A</em> 和 <em>B</em>，都有 Pr {<em>A</em> ∪ <em>B</em>} = Pr {<em>A</em>} + Pr {<em>B</em>}。更一般地，对任意两两互斥的事件序列 <em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>，…（有限或可数无限），有

<a id="b9"></a>

$$
\Pr\left\{\bigcup_i A_i\right\}=\sum_i\Pr\{A_i\}.
$$

<a id="b10"></a>

称 Pr {<em>A</em>} 为事件 <em>A</em> 的概率。公理 2 只是一个归一化要求。选取 1 作为必然事件的概率，除了自然、方便之外，并没有什么根本性的理由。

<a id="b11"></a>

由这些公理和基本集合论知识（见[第 B.1 节](clrs-b-1.md)），可以立即得到几个结果。不可能事件 ∅ 的概率为 Pr {∅} = 0。若 <em>A</em> ⊆ <em>B</em>，则 Pr {<em>A</em>} ≤ Pr {<em>B</em>}。用 <em>Ā</em> 表示事件 <em>S</em> − <em>A</em>（即 <em>A</em> 的补事件），则有 Pr {<em>Ā</em>} = 1 − Pr {<em>A</em>}。对任意两个事件 <em>A</em> 和 <em>B</em>，有

<a id="b12"></a>

Pr{A ∪ B} = Pr{A} + Pr{B} − Pr{A ∩ B}  (C.14)<br>≤ Pr{A} + Pr{B}.  (C.15)

<a id="b13"></a>

在抛硬币的例子中，假设四种结果的概率均为 1/4，则至少出现一次正面的概率为

<a id="b14"></a>

Pr {HH, HT, TH} = Pr {HH} + Pr {HT} + Pr {TH}<br>= 3/4.

<a id="b15"></a>

也可以用另一种方法得到同样的结果。注意到正面出现次数严格小于 1 的概率为 Pr {TT} = 1/4，因此至少出现一次正面的概率为 1 − 1/4 = 3/4。

<a id="b16"></a>

### 离散概率分布

<a id="b17"></a>

若概率分布定义在有限或可数无限的样本空间上，就称该分布为离散概率分布。设样本空间为 <em>S</em>。则对任意事件 <em>A</em>，有

<a id="b18"></a>

$$
\Pr\{A\}=\sum_{s\in A}\Pr\{s\},
$$

<a id="b19"></a>

因为各个结果互斥，特别是 <em>A</em> 中的各个结果互斥。若 <em>S</em> 有限，且每个结果 <em>s</em> ∈ <em>S</em> 的概率均为 Pr {<em>s</em>} = 1/|<em>S</em>|，就得到 <em>S</em> 上的均匀概率分布。这时，常把试验描述为“从 <em>S</em> 中随机选取一个元素”。

<a id="b20"></a>

例如，考虑抛掷一枚均匀硬币的过程。所谓均匀硬币，就是出现正面和反面的概率相同，均为 1/2。把这枚硬币抛 <em>n</em> 次，就得到定义在样本空间 <em>S</em> = {H, T}<sup><em>n</em></sup> 上的均匀概率分布，该集合的大小为 2<sup><em>n</em></sup>。可以把 <em>S</em> 中的每个结果表示成 {H, T} 上长度为 <em>n</em> 的一个串，每个串出现的概率为 1/2<sup><em>n</em></sup>。事件 <em>A</em> = {恰好出现 <em>k</em> 次正面和 <em>n</em> − <em>k</em> 次反面} 是 <em>S</em> 的一个大小为 $|A|=\tbinom nk$ 的子集，因为在 {H, T} 上长度为 <em>n</em> 的串中，恰有 $\tbinom nk$ 个串含有恰好 <em>k</em> 个 H。因此事件 <em>A</em> 的概率为 $\Pr\{A\}=\tbinom nk/2^n$。

<a id="b21"></a>

### 连续均匀分布

<a id="b22"></a>

连续均匀分布就是这样一种概率分布，在这种分布中，样本空间的子集并不全都视为事件。连续均匀分布定义在实数闭区间 \[<em>a</em>, <em>b</em>\] 上，其中 <em>a</em> &lt; <em>b</em>。直观地看，区间 \[<em>a</em>, <em>b</em>\] 中的每个点都应该“等可能”出现。然而，由于点的个数不可数，如果每个点都具有相同的有限正概率，就无法同时满足公理 2 和公理 3。因此，我们希望只给 <em>S</em> 的某些子集赋予概率，使这些事件满足各条公理。

<a id="b23"></a>

对任意闭区间 \[<em>c</em>, <em>d</em>\]，其中 <em>a</em> ≤ <em>c</em> ≤ <em>d</em> ≤ <em>b</em>，连续均匀概率分布将事件 \[<em>c</em>, <em>d</em>\] 的概率定义为

<a id="b24"></a>

$$
\Pr\{[c,d]\}=\frac{d-c}{b-a}.
$$

<a id="b25"></a>

令 <em>c</em> = <em>d</em>，得到单个点的概率为 0。从区间 \[<em>c</em>, <em>d</em>\] 中去掉端点 \[<em>c</em>, <em>c</em>\] 和 \[<em>d</em>, <em>d</em>\]，就得到开区间 (<em>c</em>, <em>d</em>)。由于 \[<em>c</em>, <em>d</em>\] = \[<em>c</em>, <em>c</em>\] ∪ (<em>c</em>, <em>d</em>) ∪ \[<em>d</em>, <em>d</em>\]，根据公理 3 有 Pr {\[<em>c</em>, <em>d</em>\]} = Pr {(<em>c</em>, <em>d</em>)}。一般来说，连续均匀概率分布的事件集合包含样本空间 \[<em>a</em>, <em>b</em>\] 中所有可以表示为有限个或可数个开区间和闭区间之并的子集，此外还包含某些更复杂的集合。

<a id="b26"></a>

### 条件概率与独立性

<a id="b27"></a>

有时，你会预先掌握有关试验结果的部分信息。例如，假设朋友抛了两枚均匀硬币，告诉你至少有一枚正面朝上。两枚都正面朝上的概率是多少？已有信息排除了两枚都反面朝上的可能。剩下三种结果等可能出现，因此可以推断每种结果出现的概率都是 1/3。其中只有一种结果是两枚都正面朝上，所以答案是 1/3。

<a id="b28"></a>

条件概率把预先掌握试验结果的部分信息这一概念形式化。已知事件 <em>B</em> 发生时，事件 <em>A</em> 发生的条件概率定义为

<a id="b29"></a>

$$
\Pr\{A\mid B\}=\frac{\Pr\{A\cap B\}}{\Pr\{B\}}\tag{C.16}
$$

<a id="b30"></a>

这里要求 Pr {<em>B</em>} ≠ 0。（“Pr {<em>A</em> | <em>B</em>}”读作“给定 <em>B</em> 时 <em>A</em> 的概率”。）式 (C.16) 背后的想法是，既然已知事件 <em>B</em> 发生，那么 <em>A</em> 也发生这一事件就是 <em>A</em> ∩ <em>B</em>。也就是说，<em>A</em> ∩ <em>B</em> 是 <em>A</em> 和 <em>B</em> 同时发生的所有结果组成的集合。因为试验结果是 <em>B</em> 中的某个基本事件，所以我们把 <em>B</em> 中所有基本事件的概率都除以 Pr {<em>B</em>} 来归一化，使它们的和为 1。因此，给定 <em>B</em> 时 <em>A</em> 的条件概率等于事件 <em>A</em> ∩ <em>B</em> 的概率与事件 <em>B</em> 的概率之比。在上面的例子中，<em>A</em> 是两枚硬币均为正面朝上的事件，<em>B</em> 是至少有一枚硬币正面朝上的事件。因此，Pr {<em>A</em> | <em>B</em>} = (1/4)/(3/4) = 1/3。

<a id="b31"></a>

若下式成立，就称两个事件相互独立

<a id="b32"></a>

Pr{A ∩ B} = Pr{A} Pr{B},  (C.17)

<a id="b33"></a>

若 Pr {<em>B</em>} ≠ 0，这就等价于以下条件

<a id="b34"></a>

Pr {<em>A</em> | <em>B</em>} = Pr {<em>A</em>}.

<a id="b35"></a>

例如，假设抛掷两枚均匀硬币，且两次结果相互独立。则两枚都正面朝上的概率为 (1/2)(1/2) = 1/4。现在假设一个事件是第一枚硬币正面朝上，另一个事件是两枚硬币朝上的面不同。这两个事件各自发生的概率都是 1/2，同时发生的概率为 1/4。因此，根据独立性的定义，这两个事件相互独立，尽管你可能觉得它们都依赖于第一枚硬币。最后，假设把两枚硬币焊在一起，使它们要么都正面朝上，要么都反面朝上，且两种可能性相同。那么每枚硬币正面朝上的概率为 1/2，但两枚都正面朝上的概率为 1/2 ≠ (1/2)(1/2)。因此，一枚硬币正面朝上这一事件与另一枚硬币正面朝上这一事件并不独立。

<a id="b36"></a>

对于一组事件 <em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>，…，<em>A</em><sub><em>n</em></sub>，若下式

<a id="b37"></a>

Pr {<em>A</em><sub><em>i</em></sub> ∩ <em>A</em><sub><em>j</em></sub> } = Pr {<em>A</em><sub><em>i</em></sub>} Pr {<em>A</em><sub><em>j</em></sub>}

<a id="b38"></a>

对所有 1 ≤ <em>i</em> &lt; <em>j</em> ≤ <em>n</em> 都成立，就称这些事件两两独立。如果对该事件族的每个 <em>k</em> 元子集 A<sub>i<sub>1</sub></sub>, A<sub>i<sub>2</sub></sub>, …, A<sub>i<sub>k</sub></sub>，其中 2 ≤ <em>k</em> ≤ <em>n</em> 且 1 ≤ <em>i</em><sub>1</sub> &lt; <em>i</em><sub>2</sub> &lt; ⋯ &lt; <em>i</em><sub><em>k</em></sub> ≤ <em>n</em>，都有下式成立，就称该事件族中的事件（相互）独立：

<a id="b39"></a>

Pr{A<sub>i<sub>1</sub></sub> ∩ A<sub>i<sub>2</sub></sub> ∩ ⋯ ∩ A<sub>i<sub>k</sub></sub>} = Pr{A<sub>i<sub>1</sub></sub>} Pr{A<sub>i<sub>2</sub></sub>} ⋯ Pr{A<sub>i<sub>k</sub></sub>}.

<a id="b40"></a>

例如，假设抛掷两枚均匀硬币。设 <em>A</em><sub>1</sub> 为第一枚硬币正面朝上的事件，<em>A</em><sub>2</sub> 为第二枚硬币正面朝上的事件，<em>A</em><sub>3</sub> 为两枚硬币朝上的面不同的事件。于是，

<a id="b41"></a>

Pr {<em>A</em><sub>1</sub>} = 1/2,<br>Pr {<em>A</em><sub>2</sub>} = 1/2,<br>Pr {<em>A</em><sub>3</sub>} = 1/2,<br>Pr {<em>A</em><sub>1</sub> ∩ <em>A</em><sub>2</sub>} = 1/4,<br>Pr {<em>A</em><sub>1</sub> ∩ <em>A</em><sub>3</sub>} = 1/4,<br>Pr {<em>A</em><sub>2</sub> ∩ <em>A</em><sub>3</sub>} = 1/4,<br>Pr {<em>A</em><sub>1</sub> ∩ <em>A</em><sub>2</sub> ∩ <em>A</em><sub>3</sub>} = 0.

<a id="b42"></a>

由于对 1 ≤ <em>i</em> &lt; <em>j</em> ≤ 3 都有 Pr {<em>A</em><sub><em>i</em></sub> ∩ <em>A</em><sub><em>j</em></sub> } = Pr {<em>A</em><sub><em>i</em></sub>} Pr {<em>A</em><sub><em>j</em></sub>} = 1/4，事件 <em>A</em><sub>1</sub>, <em>A</em><sub>2</sub> 和 <em>A</em><sub>3</sub> 两两独立。然而，这些事件并不相互独立，因为 Pr {<em>A</em><sub>1</sub> ∩ <em>A</em><sub>2</sub> ∩ <em>A</em><sub>3</sub>} = 0，而 Pr {<em>A</em><sub>1</sub>} Pr {<em>A</em><sub>2</sub>} Pr {<em>A</em><sub>3</sub>} = 1/8 ≠ 0。

<a id="b43"></a>

### 贝叶斯定理

<a id="b44"></a>

由条件概率的定义 (C.16) 和交换律 <em>A</em> ∩ <em>B</em> = <em>B</em> ∩ <em>A</em> 可知，对概率均非零的两个事件 <em>A</em> 和 <em>B</em>，有

<a id="b45"></a>

Pr{A ∩ B} = Pr{B} Pr{A | B}  (C.18)<br>= Pr{A} Pr{B | A}.

<a id="b46"></a>

从中解出 Pr {<em>A</em> | <em>B</em>}，得到

<a id="b47"></a>

$$
\Pr\{A\mid B\}=\frac{\Pr\{A\}\Pr\{B\mid A\}}{\Pr\{B\}},\tag{C.19}
$$

<a id="b48"></a>

这就是贝叶斯定理。分母 Pr {<em>B</em>} 是一个归一化常数，可以把它改写成下面的形式。由于 <em>B</em> = (<em>B</em> ∩ <em>A</em>) ∪ (<em>B</em> ∩ <em>Ā</em>)，且 <em>B</em> ∩ <em>A</em> 和 <em>B</em> ∩ <em>Ā</em> 是互斥事件，故有

<a id="b49"></a>

Pr {<em>B</em>} = Pr {<em>B</em> ∩ <em>A</em>} + Pr {<em>B</em> ∩ <em>Ā</em>}<br>= Pr {<em>A</em>} Pr {<em>B</em> | <em>A</em>} + Pr {<em>Ā</em>} Pr {<em>B</em> | <em>Ā</em>}.

<a id="b50"></a>

代入式 (C.19)，得到贝叶斯定理的一个等价形式

<a id="b51"></a>

$$
\Pr\{A\mid B\}=\frac{\Pr\{A\}\Pr\{B\mid A\}}{\Pr\{A\}\Pr\{B\mid A\}+\Pr\{\overline A\}\Pr\{B\mid\overline A\}}.\tag{C.20}
$$

<a id="b52"></a>

贝叶斯定理可以简化条件概率的计算。例如，假设你有一枚均匀硬币和一枚总是正面朝上的有偏硬币。做一次由三个独立事件组成的试验，先从两枚硬币中随机选一枚，抛一次，再抛一次。假设所选的硬币两次都是正面朝上，那么它是那枚有偏硬币的概率是多少？

<a id="b53"></a>

可以用贝叶斯定理解决这个问题。设 <em>A</em> 为选中有偏硬币的事件，<em>B</em> 为所选硬币两次都正面朝上的事件。已知 Pr {<em>A</em>} = 1/2，Pr {<em>B</em> | <em>A</em>} = 1，Pr {<em>Ā</em>} = 1/2 和 Pr {<em>B</em> | <em>Ā</em> = 1/4，要求 Pr {<em>A</em> | <em>B</em>}。于是有

> 校注　原页的最后一个条件概率漏了右花括号。选中公平硬币时，两次都出现正面的概率应写为 Pr {B | Ā} = 1/4。

<a id="b54"></a>

$$
\begin{aligned}\Pr\{A\mid B\}&=\frac{(1/2)\cdot1}{(1/2)\cdot1+(1/2)\cdot(1/4)}\\&=4/5.\end{aligned}
$$

<a id="b55"></a>

### 练习

<a id="b56"></a>

<strong>C.2-1</strong> 罗森克兰茨教授抛掷一枚均匀硬币两次，吉尔登斯特恩教授抛掷一枚均匀硬币一次。罗森克兰茨教授抛出的正面次数严格多于吉尔登斯特恩教授的概率是多少？

<a id="b57"></a>

<strong>C.2-2</strong> 证明布尔不等式，即对于任意有限或可数无限的事件序列 <em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>，…，

<a id="b58"></a>

Pr{A<sub>1</sub> ∪ A<sub>2</sub> ∪ ⋯} ≤ Pr{A<sub>1</sub>} + Pr{A<sub>2</sub>} + ⋯.  (C.21)

<a id="b59"></a>

<strong>C.2-3</strong> 有一副共 10 张的牌，每张牌上标有 1 到 10 之间的一个数，各不相同。你把牌充分洗匀，然后从中逐张取出三张牌。这三张牌恰好按递增顺序排列的概率是多少？

<a id="b60"></a>

<strong>C.2-4</strong> 证明

<a id="b61"></a>

Pr {<em>A</em> | <em>B</em>} + Pr {<em>Ā</em> | <em>B</em>} = 1.

<a id="b62"></a>

<strong>C.2-5</strong> 证明对任意一组事件 <em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>，…，<em>A</em><sub><em>n</em></sub>，均有

<a id="b63"></a>

$$
\begin{aligned}\Pr\{A_1\cap A_2\cap\cdots\cap A_n\}&=\Pr\{A_1\}\cdot\Pr\{A_2\mid A_1\}\cdot\Pr\{A_3\mid A_1\cap A_2\}\cdots\\&\quad\Pr\{A_n\mid A_1\cap A_2\cap\cdots\cap A_{n-1}\}.\end{aligned}\tag{C.22}
$$

<a id="b64"></a>

★ C.2-6 说明如何构造一个由 <em>n</em> 个事件组成的集合，使其中的事件两两独立，但任取 <em>k</em> &gt; 2 个事件都不相互独立。

<a id="b65"></a>

★ C.2-7 若下式成立，就称两个事件 <em>A</em> 和 <em>B</em> 在给定 <em>C</em> 的条件下独立

<a id="b66"></a>

Pr {<em>A</em> ∩ <em>B</em> | <em>C</em>} = Pr {<em>A</em> | <em>C</em>} · Pr {<em>B</em> | <em>C</em>}.

<a id="b67"></a>

举一个简单但非平凡的例子，其中两个事件并不独立，但在给定第三个事件的条件下独立。

<a id="b68"></a>

★ C.2-8 戈尔教授教一门关于节奏的音乐课，班上有三个学生杰夫、蒂姆和卡迈恩面临不及格的危险。戈尔教授告诉三人，他们中会有一人通过这门课，另外两人会不及格。卡迈恩私下问戈尔教授，杰夫和蒂姆谁会不及格。他的理由是，自己已经知道两人中至少有一人会不及格，所以教授不会泄露任何有关卡迈恩本人成绩的信息。戈尔教授违反了隐私法，告诉卡迈恩杰夫会不及格。卡迈恩稍稍松了口气，他想，通过的要么是自己，要么是蒂姆，因此现在自己通过的概率是 1/2。卡迈恩的想法正确吗？还是说他通过的概率仍为 1/3？请解释。
