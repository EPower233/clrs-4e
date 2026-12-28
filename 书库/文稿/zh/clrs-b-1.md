# B.1 集合

原版第 1484–1490 页 · [English](../en/clrs-b-1.md) · [目录](../目录.md)

参校 · 中文第 3 版 · B.1 集合 · 第 693 页

<a id="b0"></a>

集合是一些可相互区分的对象组成的整体，这些对象称为集合的成员或元素。若对象 <em>x</em> 是集合 <em>S</em> 的成员，就写作 <em>x</em> ∈ <em>S</em>（读作“<em>x</em> 是 <em>S</em> 的成员”，或更简洁地读作“<em>x</em> 属于 <em>S</em>”）。若 <em>x</em> 不是 <em>S</em> 的成员，就写作 <em>x</em> ∉ <em>S</em>。要显式地描述集合，可以把它的成员列在一对花括号内。例如，要定义一个恰好包含数 1、2 和 3 的集合 <em>S</em>，就写作 <em>S</em> = {1, 2, 3}。由于 2 属于集合 <em>S</em>，可以写成 2 ∈ <em>S</em>，又由于 4 不是它的成员，可以写成 4 ∉ <em>S</em>。一个集合不能重复包含同一个对象，[<sup>1</sup>](clrs-b-notes.md#b2) 而且其中的元素没有先后次序。若两个集合 <em>A</em> 和 <em>B</em> 包含相同的元素，就称它们相等，记作 <em>A</em> = <em>B</em>。例如，{1, 2, 3, 1} = {1, 2, 3} = {3, 2, 1}。

<a id="b1"></a>

对于经常遇到的集合，我们采用专门的记号。

<a id="b2"></a>

- ∅ 表示空集，即不含任何元素的集合。

<a id="b3"></a>

- ℤ 表示整数集，即集合 {… −2, −1, 0, 1, 2, …}。

<a id="b4"></a>

- ℝ 表示实数集。

<a id="b5"></a>

- ℕ 表示自然数集，即集合 {0, 1, 2,…}。[<sup>2</sup>](clrs-b-notes.md#b3)

<a id="b6"></a>

如果集合 <em>A</em> 的所有元素都包含在集合 <em>B</em> 中，即若 <em>x</em> ∈ <em>A</em> 蕴含 <em>x</em> ∈ <em>B</em>，就记作 <em>A</em> ⊆ <em>B</em>，并称 <em>A</em> 是 <em>B</em> 的子集。如果 <em>A</em> ⊆ <em>B</em> 但 <em>A</em> ≠ <em>B</em>，就称集合 <em>A</em> 是集合 <em>B</em> 的真子集，记作 <em>A</em> ⊂ <em>B</em>。（有些作者用符号“⊂”表示一般的子集关系，而非真子集关系。）每个集合都是它自身的子集，即对任意集合 <em>A</em> 都有 <em>A</em> ⊆ <em>A</em>。对两个集合 <em>A</em> 和 <em>B</em>，<em>A</em> = <em>B</em> 当且仅当 <em>A</em> ⊆ <em>B</em> 且 <em>B</em> ⊆ <em>A</em>。子集关系具有传递性（见第 1159 页），即对任意 3 个集合 <em>A</em>, <em>B</em> 和 <em>C</em>，若 <em>A</em> ⊆ <em>B</em> 且 <em>B</em> ⊆ <em>C</em>，则 <em>A</em> ⊆ <em>C</em>。真子集关系也具有传递性。空集是所有集合的子集，即对任意集合 <em>A</em>，都有 ∅ ⊆ <em>A</em>。

<a id="b7"></a>

可以利用其他集合来指定集合。给定集合 <em>A</em>，可以通过说明区分出 <em>B</em> 中各元素的某一性质来定义集合 <em>B</em> ⊆ <em>A</em>。例如，偶数集的一种定义是 {<em>x</em> : <em>x</em> ∈ ℤ 且 <em>x</em>/2 是整数}。这一记法中的冒号读作“使得”。（有些作者用竖线代替冒号。）

<a id="b8"></a>

给定两个集合 <em>A</em> 和 <em>B</em>，可以通过集合运算定义新的集合。

<a id="b9"></a>

- 集合 <em>A</em> 与 <em>B</em> 的交集是集合

<a id="b10"></a>

$A\cap B=\{x:x\in A\ \text{且}\ x\in B\}\,.$

<a id="b11"></a>

- 集合 <em>A</em> 与 <em>B</em> 的并集是集合

<a id="b12"></a>

$A\cup B=\{x:x\in A\ \text{或}\ x\in B\}\,.$

<a id="b13"></a>

- 集合 <em>A</em> 与 <em>B</em> 的差集是集合

<a id="b14"></a>

$A-B=\{x:x\in A\ \text{且}\ x\notin B\}\,.$

<a id="b15"></a>

集合运算遵循以下法则：

<a id="b16"></a>

### 空集律

<a id="b17"></a>

<em>A</em> ∩ Ø = Ø,<br><em>A</em> ∪ Ø = <em>A.</em>

<a id="b18"></a>

### 幂等律

<a id="b19"></a>

<em>A</em> ∩ <em>A</em> = <em>A</em>,<br><em>A</em> ∪ <em>A</em> = <em>A.</em>

<a id="b20"></a>

### 交换律

<a id="b21"></a>

<em>A</em> ∩ <em>B</em> = <em>B</em> ∩ <em>A</em>,<br><em>A</em> ∪ <em>B</em> = <em>B</em> ∪ <em>A</em>.

<a id="b22"></a>

![Figure B.1 A Venn diagram illustrating the first of DeMorgan’s laws (B.2). Each of the …](../../assets/credC4/fig-B-1.svg)

<a id="b23"></a>

[图 B.1](clrs-b-1.md#b22) 用维恩图说明德摩根律 (B.2) 中的第一条。集合 <em>A</em>, <em>B</em> 和 <em>C</em> 各用一个圆表示。

<a id="b24"></a>

### 结合律

<a id="b25"></a>

<em>A</em> ∩ (<em>B</em> ∩ <em>C</em>) = (<em>A</em> ∩ <em>B</em>) ∩ <em>C</em>,<br><em>A</em> ∪ (<em>B</em> ∪ <em>C</em>) = (<em>A</em> ∪ <em>B</em>) ∪ <em>C.</em>

<a id="b26"></a>

### 分配律

<a id="b27"></a>

A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C),<br>A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C).  (B.1)

<a id="b28"></a>

### 吸收律

<a id="b29"></a>

<em>A</em> ∩ (<em>A</em> ∪ <em>B</em>) = <em>A</em>,<br><em>A</em> ∪ (<em>A</em> ∩ <em>B</em>) = <em>A.</em>

<a id="b30"></a>

### 德摩根律

<a id="b31"></a>

A − (B ∩ C) = (A − B) ∪ (A − C),<br>A − (B ∪ C) = (A − B) ∩ (A − C).  (B.2)

<a id="b32"></a>

[图 B.1](clrs-b-1.md#b22) 用维恩图说明了德摩根律中的第一条。维恩图是用平面上的区域表示集合的图示。

<a id="b33"></a>

通常，所考虑的所有集合都是某个更大的集合 <em>U</em> 的子集，这个较大的集合称为全集。例如，考察仅由整数组成的各种集合时，整数集 ℤ 就是一个合适的全集。给定全集 <em>U</em>，定义集合 <em>A</em> 的补集为 <em>Ā</em> = <em>U</em> − <em>A</em> = {<em>x</em> : <em>x</em> ∈ <em>U</em> 且 <em>x</em> ∉ <em>A</em>}。对任意集合 <em>A</em> ⊆ <em>U</em>，有以下法则：

<a id="b34"></a>

$\overline{\overline A}$ = <em>A</em>,<br><em>A</em> ∩ <em>Ā</em> = Ø,<br><em>A</em> ∪ <em>Ā</em> = <em>U</em>.

<a id="b35"></a>

利用集合的补集，可以等价地表述德摩根律 (B.2)。对任意两个集合 <em>B, C</em> ⊆ <em>U</em>，有

<a id="b36"></a>

<span style="text-decoration:overline"><em>B</em> ∩ <em>C</em></span> = <span style="text-decoration:overline"><em>B</em></span> ∪ <span style="text-decoration:overline"><em>C</em></span>,

<a id="b37"></a>

<span style="text-decoration:overline"><em>B</em> ∪ <em>C</em></span> = <span style="text-decoration:overline"><em>B</em></span> ∩ <span style="text-decoration:overline"><em>C</em></span>.

<a id="b38"></a>

若两个集合 <em>A</em> 和 <em>B</em> 没有公共元素，即 <em>A</em> ∩ <em>B</em> = Ø，就称它们不相交。有限个或无限个集合 <em>S</em><sub>1</sub>, <em>S</em><sub>2</sub>，… 组成的集合族是一个以集合为元素的集合，其中每个成员都是一个集合 <em>S</em><sub><em>i</em></sub>。若由非空集合组成的集合族 𝒮 = {<em>S</em><sub><em>i</em></sub>} 满足以下条件，就称它构成集合 <em>S</em> 的一个划分。

<a id="b39"></a>

- 各集合两两不相交，即由 <em>S</em><sub><em>i</em></sub>, <em>S</em><sub><em>j</em></sub> ∈ 𝒮 和 <em>i</em> ≠ <em>j</em> 可推出 <em>S</em><sub><em>i</em></sub> ∩ <em>S</em><sub><em>j</em></sub> = Ø，

<a id="b40"></a>

- 各集合的并为 <em>S</em>，即

<a id="b41"></a>

$$
S=\bigcup_{S_i\in\mathcal S}S_i.
$$

<a id="b42"></a>

换句话说，若 <em>S</em> 的每个元素都恰好出现在一个集合 <em>S</em><sub><em>i</em></sub> ∈ 𝒮 中，则 𝒮 构成 <em>S</em> 的一个划分。

<a id="b43"></a>

集合中元素的个数称为集合的基数（或大小），记作 |<em>S</em>|。若两个集合的元素之间能建立一一对应关系，则这两个集合的基数相同。空集的基数为 |Ø| = 0。如果一个集合的基数是自然数，就称它为有限集，否则称为无限集。若一个无限集与自然数集 ℕ 之间能建立一一对应关系，就称它为可数无限集，否则称为不可数集。例如，整数集 ℤ 是可数的，而实数集 ℝ 是不可数的。

<a id="b44"></a>

对任意两个有限集 <em>A</em> 和 <em>B</em>，有恒等式

<a id="b45"></a>

|A ∪ B| = |A| + |B| − |A ∩ B|,  (B.3)

<a id="b46"></a>

由此可得

<a id="b47"></a>

|<em>A</em> ∪ <em>B</em>| ≤ |<em>A</em>| + |<em>B</em>|.

<a id="b48"></a>

若 <em>A</em> 和 <em>B</em> 不相交，则 |<em>A</em> ∩ <em>B</em>| = 0，因而 |<em>A</em> ∪ <em>B</em>| = |<em>A</em>| + |<em>B</em>|。若 <em>A</em> ⊆ <em>B</em>，则 |<em>A</em>| ≤ |<em>B</em>|。

<a id="b49"></a>

含有 <em>n</em> 个元素的有限集有时称为 n 元集。1 元集称为单元素集。一个集合中含有 <em>k</em> 个元素的子集有时称为 k 元子集。

<a id="b50"></a>

由集合 <em>S</em> 的所有子集（包括空集和 <em>S</em> 本身）组成的集合记作 2<sup><em>S</em></sup>，称为 <em>S</em> 的幂集。例如，2<sup>{<em>a</em>,<em>b</em>}</sup> = {Ø, {<em>a</em>}, {<em>b</em>}, {<em>a, b</em>}}。有限集 <em>S</em> 的幂集的基数为 2<sup>|<em>S</em>|</sup>（见[练习 B.1-5](clrs-b-1.md#b74)）。

<a id="b51"></a>

有时我们关心的是类似集合但元素有序的结构。两个元素 <em>a</em> 和 <em>b</em> 组成的有序对记作 (<em>a</em>, <em>b</em>)，形式上将其定义为集合 (<em>a</em>, <em>b</em>) = {<em>a,</em> {<em>a, b</em>}}。因此，有序对 (<em>a</em>, <em>b</em>) 不同于有序对 (<em>b</em>, <em>a</em>)。

<a id="b52"></a>

两个集合 <em>A</em> 和 <em>B</em> 的笛卡儿积记作 <em>A</em> × <em>B</em>，它是所有满足如下条件的有序对构成的集合。有序对的第一个元素属于 <em>A</em>，第二个元素属于 <em>B</em>。更形式化地写为

<a id="b53"></a>

$A\times B=\{(a,b):a\in A\ \text{且}\ b\in B\}\,.$

<a id="b54"></a>

例如，{<em>a, b</em>}×{<em>a, b, c</em>} = {(<em>a</em>, <em>a</em>), (<em>a, b</em>), (<em>a, c</em>), (<em>b, a</em>), (<em>b, b</em>), (<em>b, c</em>)}。当 <em>A</em> 和 <em>B</em> 都是有限集时，它们的笛卡儿积的基数为

<a id="b55"></a>

|A × B| = |A| · |B|.  (B.4)

<a id="b56"></a>

<em>n</em> 个集合 <em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>，…，<em>A</em><sub><em>n</em></sub> 的笛卡儿积是由 n 元组组成的集合 <em>A</em><sub>1</sub> × <em>A</em><sub>2</sub> × … × <em>A</em><sub><em>n</em></sub> = {(<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>n</em></sub>) : <em>a</em><sub><em>i</em></sub> ∈ <em>A</em><sub><em>i</em></sub>，其中 <em>i</em> = 1, 2，…，<em>n</em>}，

<a id="b57"></a>

其基数为

<a id="b58"></a>

|<em>A</em><sub>1</sub> × <em>A</em><sub>2</sub> × … × <em>A</em><sub><em>n</em></sub>| = |<em>A</em><sub>1</sub>| · |<em>A</em><sub>2</sub>| · |<em>A</em><sub><em>n</em></sub>|

<a id="b59"></a>

这里假设所有集合 <em>A</em><sub><em>i</em></sub> 都是有限集。单个集合 <em>A</em> 的 <em>n</em> 重笛卡儿积记为

> 校注　英文原式右端从第二个因子直接跳到了第 n 个因子。按上文的 n 重笛卡儿积定义，这里应读作 |A₁| · |A₂| · … · |Aₙ|。

<a id="b60"></a>

$$
A^n=\underbrace{A\times A\times\cdots\times A}_{n\ \text{次}},
$$

<a id="b61"></a>

若 <em>A</em> 是有限集，则该集合的基数为 |<em>A</em><sup><em>n</em></sup>| = |<em>A</em>|<sup><em>n</em></sup>。也可以将一个 <em>n</em> 元组看作长度为 <em>n</em> 的有限序列（见第 1162 页）。

<a id="b62"></a>

区间是连续的实数集合，用圆括号、方括号或两者的组合来表示。给定实数 <em>a</em> 和 <em>b</em>，闭区间 \[<em>a, b</em>\] 是介于 <em>a</em> 和 <em>b</em> 之间的实数所组成的集合 {<em>x</em> ∈ ℝ : <em>a</em> ≤ <em>x</em> ≤ <em>b</em>}，包括 <em>a</em> 和 <em>b</em> 两个端点。（若 <em>a</em> &gt; <em>b</em>，则根据这一定义，\[<em>a, b</em>\] = Ø。）开区间 (<em>a</em>, <em>b</em>) = {<em>x</em> ∈ ℝ : <em>a</em> &lt; <em>x</em> &lt; <em>b</em>} 不含两个端点。还有两种半开区间 \[<em>a, b</em>) = {<em>x</em> ∈ ℝ : <em>a</em> ≤ <em>x</em> &lt; <em>b</em>} 和 (<em>a</em>, <em>b</em>\] = {<em>x</em> ∈ ℝ : <em>a</em> &lt; <em>x</em> ≤ <em>b</em>}，各自排除一个端点。

<a id="b63"></a>

把上述定义中的 ℝ 换成 ℤ，也可以在整数集上定义区间。区间是在实数集上还是在整数集上定义的，通常可以从上下文推断出来。

<a id="b64"></a>

### 练习

<a id="b65"></a>

<strong>B.1-1</strong> 画出维恩图，说明分配律 (B.1) 中的第一条。

<a id="b66"></a>

<strong>B.1-2</strong> 证明德摩根律可推广到任意有限集合族，即

<a id="b67"></a>

<span style="text-decoration:overline"><em>A</em><sub>1</sub> ∩ <em>A</em><sub>2</sub> ∩ … ∩ <em>A</em><sub><em>n</em></sub></span> = <span style="text-decoration:overline"><em>A</em><sub>1</sub></span> ∪ <span style="text-decoration:overline"><em>A</em><sub>2</sub></span> ∪ … ∪ <span style="text-decoration:overline"><em>A</em><sub><em>n</em></sub></span>,

<a id="b68"></a>

<span style="text-decoration:overline"><em>A</em><sub>1</sub> ∪ <em>A</em><sub>2</sub> ∪ … ∪ <em>A</em><sub><em>n</em></sub></span> = <span style="text-decoration:overline"><em>A</em><sub>1</sub></span> ∩ <span style="text-decoration:overline"><em>A</em><sub>2</sub></span> ∩ … ∩ <span style="text-decoration:overline"><em>A</em><sub><em>n</em></sub></span><em>.</em>

<a id="b69"></a>

★ B.1-3 证明式 (B.3) 的如下推广形式，即容斥原理。

<a id="b70"></a>

<em>A</em><sub>1</sub> ∪ <em>A</em><sub>2</sub> ∪ … ∪ <em>A</em><sub><em>n</em></sub>| = |<em>A</em><sub>1</sub>| + |<em>A</em><sub>2</sub>| + … + |<em>A</em><sub><em>n</em></sub>| − |<em>A</em><sub>1</sub> ∩ <em>A</em><sub>2</sub>| − |<em>A</em><sub>1</sub> ∩ <em>A</em><sub>3</sub>| − …（所有二元组合）+ |<em>A</em><sub>1</sub> ∩ <em>A</em><sub>2</sub> ∩ <em>A</em><sub>3</sub>| + …（所有三元组合）

<a id="b71"></a>

⋮

<a id="b72"></a>

\+ (−1)<sup><em>n</em>−1</sup> |<em>A</em><sub>1</sub> ∩ <em>A</em><sub>2</sub> ∩ … ∩ <em>A</em><sub><em>n</em></sub>|.

<a id="b73"></a>

<strong>B.1-4</strong> 证明所有奇自然数组成的集合是可数的。

<a id="b74"></a>

<strong>B.1-5</strong> 证明对任意有限集 <em>S</em>，幂集 2<sup><em>S</em></sup> 有 2<sup>|<em>S</em>|</sup> 个元素（即 <em>S</em> 有 2<sup>|<em>S</em>|</sup> 个不同的子集）。

<a id="b75"></a>

<strong>B.1-6</strong> 扩展有序对的集合论定义，给出 <em>n</em> 元组的归纳定义。
