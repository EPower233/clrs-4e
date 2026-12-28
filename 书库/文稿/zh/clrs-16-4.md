# 16.4 动态表

原版第 608–622 页 · [English](../en/clrs-16-4.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 17.4 动态表 · 第 278 页

<a id="b0"></a>

在设计使用表的应用程序时，你并不总能事先知道表中将容纳多少项。你可能为表分配了空间，后来却发现空间不够。这时，程序必须重新分配一张更大的表，并将原表中存储的所有项复制到更大的新表中。同样，如果从表中删除了许多项，也许值得重新分配一张较小的表。本节研究表的动态扩张与收缩问题。摊还分析将表明，尽管一次操作触发表的扩张或收缩时实际代价很大，但插入和删除的摊还代价都只有 <em>O</em>(1)。此外，你还将看到如何保证动态表中未使用的空间始终不超过总空间的某个固定比例。

<a id="b1"></a>

假设动态表支持 TABLE-INSERT 和 TABLE-DELETE 操作。TABLE-INSERT 向表中插入一个占用单个槽的项，一个槽就是容纳一项的空间。类似地，TABLE-DELETE 从表中移除一项，从而腾出一个槽。至于具体用什么数据结构组织表，并不重要。它可以是栈（[第 10.1.3 节](clrs-10-1.md#b16)）、堆（[第 6 章](clrs-6.md)）、散列表（[第 11 章](clrs-11.md)）或其他数据结构。

<a id="b2"></a>

这里用到[第 11.2 节](clrs-11-2.md)分析散列时引入的一个概念会很方便。非空表 <em>T</em> 的装载因子 <em>α</em>(<em>T</em>) 定义为表中存储的项数除以表的大小（槽数）。空表（没有槽的表）的大小为 0，规定其装载因子为 1。若动态表的装载因子有一个正常数下界，则表中未使用的空间占总空间的比例始终不会超过某个小于 1 的常数。

<a id="b3"></a>

我们先分析只允许插入的动态表，再讨论更一般的同时支持插入和删除的情形。

<a id="b4"></a>

### 16.4.1 表扩张

<a id="b5"></a>

假设分配给表的存储空间是一个由槽组成的数组。当所有槽均已用完，或者等价地说，当装载因子为 1 时，表就满了。[<sup>1</sup>](clrs-16-notes.md#b2) 在有些软件环境中，若试图向已满的表中插入一项，唯一的选择就是报错并中止运行。不过，本节假设软件环境与许多现代软件环境一样，提供了能够按需分配和释放存储块的内存管理系统。因此，当向已满的表中插入一项时，系统可以分配一张比旧表槽数更多的新表，借此扩张表。由于表必须始终存放在连续的内存空间中，系统必须为较大的表分配一个新数组，然后将旧表中的项复制到新表中。

<a id="b6"></a>

一种常用的启发式策略是分配一张槽数为旧表两倍的新表。若表操作只有插入，则表的装载因子始终至少为 1/2，因此浪费的空间绝不会超过表的总空间的一半。

<a id="b7"></a>

[TABLE-INSERT](clrs-16-4.md#b10) 过程假设 <em>T</em> 是表示表的对象。属性 <em>T</em>.table 存放指向该表所对应存储块的指针，<em>T</em>.num 存放表中的项数，<em>T</em>.<em>size</em> 给出表中的槽总数。初始时表为空，即 <em>T</em>.num = <em>T</em>.<em>size</em> = 0。

<a id="b8"></a>

这里有两种插入，一种是 TABLE-INSERT 过程本身，另一种是第 6 行和第 10 行中向表内插入元素的基本操作。

<a id="b9"></a>

令每次基本插入的代价为 1，就可以根据基本插入的次数来分析 TABLE-INSERT 的运行时间。在大多数计算环境中，第 2 行分配初始表的开销为常数，而第 5 行和第 7 行分配和释放存储空间的开销与第 6 行转移各项的代价相比是次要的。因此，TABLE-INSERT 的实际运行时间与基本插入的次数成线性关系。执行第 5～9 行时，表发生扩张。

<a id="b10"></a>

```
TABLE-INSERT(T, x)
 1  if T.size == 0
 2      allocate T.table with 1 slot
 3      T.size = 1
 4  if T.num == T.size
 5      allocate new-table with 2 · T.size slots
 6      insert all items in T.table into new-table
 7      free T.table
 8      T.table = new-table
 9      T.size = 2 · T.size
10  insert x into T.table
11  T.num = T.num + 1
```

<a id="b11"></a>

下面用三种摊还分析技术分别分析对一张初始为空的表依次执行 <em>n</em> 次 TABLE-INSERT 操作的情形。首先需要确定第 <em>i</em> 次操作的实际代价 <em>c</em><sub><em>i</em></sub>。若当前表中有空间容纳新项（或者这是第一次操作），则 <em>c</em><sub><em>i</em></sub> = 1，因为只在第 10 行执行一次基本插入。然而，若当前表已满并发生扩张，则 <em>c</em><sub><em>i</em></sub> = <em>i</em>，其中第 10 行的基本插入代价为 1，第 6 行将各项从旧表复制到新表的代价为 <em>i</em> − 1。对于 <em>n</em> 次操作，单次操作的最坏情况代价为 <em>O</em>(<em>n</em>)，由此得到 <em>n</em> 次操作总运行时间的一个上界 <em>O</em>(<em>n</em><sup>2</sup>)。

<a id="b12"></a>

这个界并不紧，因为在 <em>n</em> 次 TABLE-INSERT 操作中，表很少扩张。具体来说，只有当 <em>i</em> − 1 恰为 2 的整数次幂时，第 <em>i</em> 次操作才会引发表的扩张。聚合分析表明，单次操作的摊还代价实际上为 <em>O</em>(1)。第 <em>i</em> 次操作的代价为

<a id="b13"></a>

$$
c_i=\begin{cases}i&\text{若 }i-1\text{ 恰为 }2\text{ 的幂}\,,\\1&\text{其他情况}\,.\end{cases}
$$

<a id="b14"></a>

因此，<em>n</em> 次 TABLE-INSERT 操作的总代价为

<a id="b15"></a>

$$
\begin{aligned}\sum_{i=1}^n c_i&\le n+\sum_{j=0}^{\lfloor\lg n\rfloor}2^j\\&<n+2n&&\text{（由第 1142 页的式（A.6））}\\&=3n\,,\end{aligned}
$$

<a id="b16"></a>

这是因为至多有 <em>n</em> 次操作的代价各为 1，其余操作的代价构成一个几何级数。由于 <em>n</em> 次 TABLE-INSERT 操作的总代价以 3<em>n</em> 为上界，单次操作的摊还代价至多为 3。

<a id="b17"></a>

<table><tbody><tr><th scope="row">(a)</th><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td colspan="8"></td></tr><tr><td colspan="17"></td></tr><tr><th scope="row">(b)</th><td>$1</td><td></td><td></td><td></td><td>$1</td><td></td><td></td><td></td><td colspan="8"></td></tr><tr><td colspan="17"></td></tr><tr><th scope="row">(c)</th><td>$1</td><td>$1</td><td></td><td></td><td>$1</td><td>$1</td><td></td><td></td><td colspan="8"></td></tr><tr><td colspan="17"></td></tr><tr><th scope="row">(d)</th><td>$1</td><td>$1</td><td>$1</td><td></td><td>$1</td><td>$1</td><td>$1</td><td></td><td colspan="8"></td></tr><tr><td colspan="17"></td></tr><tr><th scope="row">(e)</th><td>$1</td><td>$1</td><td>$1</td><td>$1</td><td>$1</td><td>$1</td><td>$1</td><td>$1</td><td colspan="8"></td></tr><tr><td colspan="17"></td></tr><tr><th scope="row">(f)</th><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr></tbody></table>

<a id="b18"></a>

<strong>[图 16.3](clrs-16-4.md#b17)</strong> 用记账法分析表扩张。每次调用 TABLE-INSERT 收费 3 美元，其中 1 美元支付基本插入的费用，1 美元记在新插入的项上，预付日后重新插入该项的费用，还有 1 美元记在表中已有的一项上，也用来预付重新插入的费用。(a) 刚扩张完的表，有 8 个槽、4 项（棕色槽），没有存款。(b)～(e) 连续调用 TABLE-INSERT 4 次，每次调用后表中都多出一项，并在新项上存入 1 美元，在刚扩张完时已有的 4 项之一上也存入 1 美元。存放这些新项的槽用蓝色表示。(f) 下一次调用 TABLE-INSERT 时，表已满，因此再次扩张。此前每一项都已有 1 美元来支付重新插入的费用。现在的表与图 (a) 中的情形类似，没有存款，但有 16 个槽、8 项。

<a id="b19"></a>

借助记账法，可以直观地理解为什么一次 TABLE-INSERT 操作的摊还代价应当是 3。可以设想，每一项都为三次基本插入付费，即把自己插入当前表，在下一次表扩张时移动自己，以及在下一次表扩张时移动表中已有的另一项。例如，假设刚扩张完的表大小为 <em>m</em>，[图 16.3](clrs-16-4.md#b17) 展示了 <em>m</em> = 8 的情形。此时表中有 <em>m</em>/2 项，没有任何存款。每次调用 TABLE-INSERT 收费 3 美元。立即执行的基本插入花掉 1 美元。另有 1 美元作为存款记在新插入的项上。第 3 个 1 美元作为存款记在表中已有的 <em>m</em>/2 项中的某一项上。还要再插入 <em>m</em>/2 − 1 项，表才会重新填满。因此，当表中有 <em>m</em> 项而被填满时，每项上都已有 1 美元，可用于支付扩张时重新插入该项的费用。

<a id="b20"></a>

现在来看如何使用势能法。在[第 16.4.2 节](clrs-16-4.md#b33)中，我们还将用它来设计摊还代价同样为 <em>O</em>(1) 的 TABLE-DELETE 操作。记账法中，表刚扩张完时，即 <em>T</em>.num = <em>T</em>.<em>size</em>/2 时，没有任何存款。类似地，我们规定当 <em>T</em>.num = <em>T</em>.<em>size</em>/2 时势能为 0。随着基本插入操作的执行，势能必须增长到足以支付表下次扩张时重新插入所有项的费用。再调用 <em>T</em>.<em>size</em>/2 次 TABLE-INSERT 后表就满了，此时 <em>T</em>.num = <em>T</em>.<em>size</em>。在这 <em>T</em>.<em>size</em>/2 次调用之后再调用一次 TABLE-INSERT 就会引发扩张，重新插入所有项的代价为 <em>T</em>.<em>size</em>。因此，在调用 <em>T</em>.<em>size</em>/2 次 TABLE-INSERT 的过程中，势能必须从 0 增至 <em>T</em>.<em>size</em>。为了实现这一增长，我们来设计势能，使每次调用 TABLE-INSERT 都让势能增加

<a id="b21"></a>

$$
\frac{T.\mathit{size}}{T.\mathit{size}/2}=2\,,
$$

<a id="b22"></a>

直到表扩张为止。可以看出，势函数

<a id="b23"></a>

Φ(T) = 2(T.num − T.size/2)  (16.4)

<a id="b24"></a>

在表刚扩张完时等于 0，此时 <em>T</em>.num = <em>T</em>.<em>size</em>/2。以后每插入一项，势能就增加 2，直到表满为止。表一满，即 <em>T</em>.num = <em>T</em>.<em>size</em> 时，势能 Φ(<em>T</em>) 就等于 <em>T</em>.<em>size</em>。势能的初值为 0，而且由于表始终至少是半满的，故 <em>T</em>.num ≥ <em>T</em>.<em>size</em>/2，这意味着 Φ(<em>T</em>) 始终非负。因此，<em>n</em> 次 TABLE-INSERT 操作的摊还代价之和给出了实际代价之和的一个上界。

<a id="b25"></a>

分析表操作的摊还代价时，从每次操作引起的势能变化入手会很方便。用 Φ<sub><em>i</em></sub> 表示第 <em>i</em> 次操作后的势能，可将式 (16.2) 改写为

<a id="b26"></a>

<em>ĉ</em><sub><em>i</em></sub> = <em>c</em><sub><em>i</em></sub> + Φ<sub><em>i</em></sub> − Φ<sub><em>i</em>−1</sub> = <em>c</em><sub><em>i</em></sub> + ΔΦ<sub><em>i</em></sub>，其中 ΔΦ<sub><em>i</em></sub> 是第 <em>i</em> 次操作引起的势能变化。先考虑第 <em>i</em> 次插入没有引发表扩张的情形。此时，ΔΦ<sub><em>i</em></sub> 为 2。由于实际代价 <em>c</em><sub><em>i</em></sub> 为 1，摊还代价为

<a id="b27"></a>

<em>ĉ</em><sub><em>i</em></sub> = <em>c</em><sub><em>i</em></sub> + ΔΦ<sub><em>i</em></sub><br>= 1 + 2<br>= 3.

<a id="b28"></a>

现在考虑另一种情形下的势能变化，即第 <em>i</em> 次插入之前表已满，因而该次插入引发表扩张。用 num<sub><em>i</em></sub> 表示第 <em>i</em> 次操作后表中存储的项数，用 <em>size</em><sub><em>i</em></sub> 表示第 <em>i</em> 次操作后表的总大小，于是有 <em>size</em><sub><em>i</em>−1</sub> = num<sub><em>i</em>−1</sub> = <em>i</em> − 1，因而 Φ<sub><em>i</em>−1</sub> = 2(<em>size</em><sub><em>i</em>−1</sub> − <em>size</em><sub><em>i</em>−1</sub>/2) = <em>size</em><sub><em>i</em>−1</sub> = <em>i</em> − 1。扩张刚完成时，势能降为 0，随即插入新项，使势能增至 Φ<sub><em>i</em></sub> = 2。因此，当第 <em>i</em> 次插入引发扩张时，ΔΦ<sub><em>i</em></sub> = 2 − (<em>i</em> − 1) = 3 − <em>i</em>。若在第 <em>i</em> 次 TABLE-INSERT 操作中发生表扩张，则实际代价 <em>c</em><sub><em>i</em></sub> 等于 <em>i</em>（重新插入 <em>i</em> − 1 项，再插入第 <em>i</em> 项），从而得到摊还代价

<a id="b29"></a>

<em>ĉ</em><sub><em>i</em></sub> = <em>c</em><sub><em>i</em></sub> + ΔΦ<sub><em>i</em></sub><br>= <em>i</em> + (3 − <em>i</em>)<br>= 3.

<a id="b30"></a>

[图 16.4](clrs-16-4.md#b31) 画出了 num<sub><em>i</em></sub>, <em>size</em><sub><em>i</em></sub> 和 Φ<sub><em>i</em></sub> 的值随 <em>i</em> 变化的曲线。请注意势能如何逐步积累，以支付表扩张的代价。

<a id="b31"></a>

![Figure 16.4 The effect of a sequence of n TABLE-INSERT operations on the number numi of](../../assets/clrs/i9309.jpg)

<a id="b32"></a>

<strong>[图 16.4](clrs-16-4.md#b31)</strong> 连续执行 <em>n</em> 次 TABLE-INSERT 操作对表中项数 num<sub><em>i</em></sub>（棕线）、表中槽数 <em>size</em><sub><em>i</em></sub>（蓝线）以及势能 Φ<sub><em>i</em></sub> = 2 (num<sub><em>i</em></sub> − <em>size</em><sub><em>i</em></sub>/2)（红线）的影响，各值均在第 <em>i</em> 次操作后测量。就在扩张之前，势能已积累到与表中项数相等，因而足以支付将所有项移到新表的代价。随后，势能降到 0，但当引发扩张的那一项插入时，势能立即增加 2。

<a id="b33"></a>

### 16.4.2 表的扩张与收缩

<a id="b34"></a>

要实现 TABLE-DELETE 操作，从表中移除指定的项很简单。不过，为了限制浪费的空间，当装载因子变得太小时，不妨收缩表。表收缩与表扩张类似，当表中项数降得太低时，分配一张较小的新表，再把各项从旧表复制到新表中。随后就可以释放旧表的存储空间，将它归还给内存管理系统。为了既不浪费空间，又能保持较低的摊还代价，插入和删除过程应当维持以下两条性质：

<a id="b35"></a>

- 动态表的装载因子以一个正常数为下界，以 1 为上界；

<a id="b36"></a>

- 表操作的摊还代价以一个常数为上界。

<a id="b37"></a>

每次操作的实际代价等于基本插入或基本删除的次数。

<a id="b38"></a>

你也许会想，既然向满表中插入一项时要将表的大小加倍，那么当删除一项会使表中剩余的项不足一半时，就应将表的大小减半。这一策略确实能保证表的装载因子始终不低于 1/2。遗憾的是，它也可能使一次操作的摊还代价相当大。考虑以下情形。对大小为 <em>n</em>/2 的表 <em>T</em> 执行 <em>n</em> 次操作，其中 <em>n</em> 恰为 2 的整数次幂。前 <em>n</em>/2 次操作都是插入，由前面的分析可知，它们的总代价为 Θ(<em>n</em>)。这一系列插入结束时，有 <em>T</em>.num = <em>T</em>.<em>size</em> = <em>n</em>/2。接下来的 <em>n</em>/2 次操作按以下次序进行：

<a id="b39"></a>

> 插入、删除、删除、插入、插入、删除、删除、插入、插入、……。

<a id="b40"></a>

第一次插入使表扩张至大小 <em>n</em>。接下来的两次删除使表收缩回大小 <em>n</em>/2。再插入两次又使表扩张，如此往复。每次扩张或收缩的代价都是 Θ(<em>n</em>)，而这样的操作共有 Θ(<em>n</em>) 次。因此，这 <em>n</em> 个操作的总代价为 Θ(<em>n</em><sup>2</sup>)，每个操作的摊还代价为 Θ(<em>n</em>)。

<a id="b41"></a>

这种策略的问题在于，表扩张之后，发生的删除操作不够多，无法支付一次收缩的代价。同样，表收缩之后，发生的插入操作也不够多，无法支付一次扩张的代价。

<a id="b42"></a>

如何解决这个问题？可以允许表的装载因子小于 1/2。具体地说，向满表插入元素时仍将表的大小加倍，但在删除一个元素后，只有当装载因子小于 1/4 时才将表的大小减半，将原先采用的阈值 1/2 改为 1/4。这样，表的装载因子就以常数 1/4 为下界，刚收缩完时的装载因子为 1/2。

<a id="b43"></a>

一次扩张或收缩应耗尽所有积累的势能，使表在刚扩张或收缩完、装载因子为 1/2 时的势能为 0。[图 16.5](clrs-16-4.md#b44) 展示了这一思想。随着装载因子偏离 1/2，势能逐渐增加，到需要扩张或收缩时，表已积累了足够的势能，可以支付将所有元素复制到新分配的表中的代价。因此，当装载因子上升至 1 或下降至 1/4 时，势函数的值应增至 <em>T</em>.num。表刚扩张或收缩完时，装载因子回到 1/2，表的势能也降回 0。

<a id="b44"></a>

<table><thead><tr><th scope="col"><i>T.num</i></th><th scope="col"></th><th scope="col">α</th><th scope="col">Φ</th><th scope="col">每次操作的 ΔΦ</th></tr></thead><tbody><tr><th scope="row"><i>T.size</i></th><td></td><td>1</td><td><i>T.size</i></td><td></td></tr><tr><td></td><td>↑<br><i>T.size</i>/2<br>↓</td><td colspan="2"></td><td>↑ 每插入一次 +2<br>↓ 每删除一次 −2</td></tr><tr><th scope="row"><i>T.size</i>/2</th><td></td><td>1/2</td><td>0</td><td></td></tr><tr><td></td><td>↕ <i>T.size</i>/4</td><td colspan="2"></td><td>↑ 每插入一次 −1<br>↓ 每删除一次 +1</td></tr><tr><th scope="row"><i>T.size</i>/4</th><td rowspan="2"></td><td>1/4</td><td><i>T.size</i>/4</td><td></td></tr><tr><th scope="row">0</th><td colspan="3"></td></tr></tbody></table>

<a id="b45"></a>

<strong>[图 16.5](clrs-16-4.md#b44)</strong> 如何构思表的插入和删除操作的势函数 Φ。装载因子 <em>α</em> 为 1/2 时，势能为 0。为了在表满时积累足够的势能来支付重新插入全部 <em>T</em>.<em>size</em> 个元素的代价，当 <em>α</em> ≥ 1/2 时，每次插入都需要使势能增加 2。相应地，每次删除后若仍有 <em>α</em> ≥ 1/2，势能就减少 2。为了在表收缩时积累足够的势能来支付重新插入全部 <em>T</em>.<em>size</em>/4 个元素的代价，当 <em>α</em> &lt; 1/2 时，每次删除都需要使势能增加 1，相应地，每次插入后若仍有 <em>α</em> &lt; 1/2，势能就减少 1。红色区域表示装载因子小于 1/4，这是不允许的。

<a id="b46"></a>

由于 TABLE-DELETE 的代码与 TABLE-INSERT 类似，这里将其略去。我们假设，如果在执行 TABLE-DELETE 期间发生收缩，收缩是在从表中删除元素之后进行的。分析时假设，每当表中的元素个数减至 0，表就不占用任何存储空间。也就是说，若 <em>T</em>.num = 0，则 <em>T</em>.<em>size</em> = 0。

<a id="b47"></a>

如何设计一个势函数，使插入和删除的摊还时间都为常量？当装载因子至少为 1/2 时，原来分析插入时用的势函数 Φ(<em>T</em>) = 2(<em>T</em>.num − <em>T</em>.<em>size</em>/2) 仍然适用。当表至少半满时，每次插入若不使表扩张，就会使势能增加 2；每次删除后若装载因子仍不小于 1/2，势能就会减少 2。

<a id="b48"></a>

那么，装载因子小于 1/2，即 1/4 ≤ <em>α</em>(<em>T</em>) &lt; 1/2 时，又如何呢？与前面一样，当 <em>α</em>(<em>T</em>) = 1/2 时，有 <em>T</em>.num = <em>T</em>.<em>size</em>/2，此时势能 Φ(<em>T</em>) 应为 0。要让装载因子从 1/2 降到 1/4, <em>T</em>.<em>size</em>/4 次删除必不可少，此时 <em>T</em>.num = <em>T</em>.<em>size</em>/4。为了支付重新插入全部元素的代价，势能必须在这 <em>T</em>.<em>size</em>/4 次删除中从 0 增至 <em>T</em>.<em>size</em>/4。因此，直至表收缩为止，每次调用 TABLE-DELETE，势能都应增加

<a id="b49"></a>

$$
\frac{T.\mathit{size}/4}{T.\mathit{size}/4}=1\,.
$$

<a id="b50"></a>

同样，当 <em>α</em> &lt; 1/2 时，每次调用 TABLE-INSERT 都应使势能减少 1。当 1/4 ≤ <em>α</em>(<em>T</em>) &lt; 1/2 时，势函数

<a id="b51"></a>

Φ(<em>T</em>) = <em>T</em>.<em>size</em>/2 − <em>T</em>.num

<a id="b52"></a>

就具有上述所需的特性。

<a id="b53"></a>

将两种情况合在一起，就得到势函数

<a id="b54"></a>

$$
\Phi(T)=\begin{cases}2(T.\mathit{num}-T.\mathit{size}/2)&\text{若 }\alpha(T)\ge 1/2\,,\\T.\mathit{size}/2-T.\mathit{num}&\text{若 }\alpha(T)<1/2\,.\end{cases}\tag{16.5}
$$

<a id="b55"></a>

空表的势能为 0，且势能从不为负。因此，相对于 Φ，一个操作序列的总摊还代价给出了该序列实际代价的一个上界。[图 16.6](clrs-16-4.md#b61) 展示了势函数随一系列插入和删除操作的变化。

<a id="b56"></a>

现在来确定每项操作的摊还代价。与前面一样，记第 <em>i</em> 次操作后表中存储的元素个数为 num<sub><em>i</em></sub>，第 <em>i</em> 次操作后表的总大小为 <em>size</em><sub><em>i</em></sub>，第 <em>i</em> 次操作后的装载因子为 <em>α</em><sub><em>i</em></sub> = num<sub><em>i</em></sub>/<em>size</em><sub><em>i</em></sub>，第 <em>i</em> 次操作后的势能为 Φ<sub><em>i</em></sub>，第 <em>i</em> 次操作引起的势能变化为 ΔΦ<sub><em>i</em></sub>。初始时，num<sub>0</sub> = 0, <em>size</em><sub>0</sub> = 0，且 Φ<sub>0</sub> = 0。

<a id="b57"></a>

表既不扩张也不收缩且装载因子不跨过 <em>α</em> = 1/2 的情形很简单。如前所述，若 <em>α</em><sub><em>i</em>−1</sub> ≥ 1/2 且第 <em>i</em> 次操作是一次未引起表扩张的插入，则 ΔΦ<sub><em>i</em></sub> = 2。同样，若第 <em>i</em> 次操作是删除且 <em>α</em><sub><em>i</em></sub> ≥ 1/2，则 ΔΦ<sub><em>i</em></sub> = −2。此外，若 <em>α</em><sub><em>i</em>−1</sub> &lt; 1/2 且第 <em>i</em> 次操作是一次未引起收缩的删除，则 ΔΦ<sub><em>i</em></sub> = 1；若第 <em>i</em> 次操作是插入且 <em>α</em><sub><em>i</em></sub> &lt; 1/2，则 ΔΦ<sub><em>i</em></sub> = −1。换言之，若不发生扩张或收缩，且装载因子不跨过 <em>α</em> = 1/2，则有以下两种情况。

<a id="b58"></a>

- 若装载因子始终大于或等于 1/2，则每次插入使势能增加 2，每次删除使势能减少 2；

<a id="b59"></a>

- 若装载因子始终小于 1/2，则每次删除使势能增加 1，每次插入使势能减少 1。

<a id="b60"></a>

在上述每种情况下，第 <em>i</em> 次操作的实际代价 <em>c</em><sub><em>i</em></sub> 都只有 1，因此

<a id="b61"></a>

![Figure 16.6 The effect of a sequence of n TABLE-INSERT and TABLE-DELETE operations](../../assets/clrs/i9325.jpg)

<a id="b62"></a>

<strong>[图 16.6](clrs-16-4.md#b61)</strong> 由 <em>n</em> 次 TABLE-INSERT 和 TABLE-DELETE 操作组成的序列对表中元素个数 num<sub><em>i</em></sub>（棕线）、表中槽数 <em>size</em><sub><em>i</em></sub>（蓝线）以及势能（红线）的影响

<a id="b63"></a>

$$
\Phi_i=\begin{cases}2(\mathit{num}_i-\mathit{size}_i/2)&\text{若 }\alpha_i\ge1/2\,,\\\mathit{size}_i/2-\mathit{num}_i&\text{若 }\alpha_i<1/2\,,\end{cases}
$$

<a id="b64"></a>

其中 <em>α</em><sub><em>i</em></sub> = num<sub><em>i</em></sub>/<em>size</em><sub><em>i</em></sub>，各个量均在第 <em>i</em> 次操作完成后测得。每次即将扩张或收缩时，积累的势能已等于表中元素的个数，因而足以支付将全部元素移入新表的代价。

<a id="b65"></a>

- 若第 <em>i</em> 次操作是插入，其摊还代价 <em>ĉ</em><sub><em>i</em></sub> 为 <em>c</em><sub><em>i</em></sub> + ΔΦ<sub><em>i</em></sub>，当装载因子始终大于或等于 1/2 时，这一代价为 1 + 2 = 3，当装载因子始终小于 1/2 时，这一代价为 1 + (−1) = 0；

<a id="b66"></a>

- 若第 <em>i</em> 次操作是删除，其摊还代价 <em>ĉ</em><sub><em>i</em></sub> 为 <em>c</em><sub><em>i</em></sub> + ΔΦ<sub><em>i</em></sub>，当装载因子始终大于或等于 1/2 时，这一代价为 1 + (−2) = −1，当装载因子始终小于 1/2 时，这一代价为 1 + 1 = 2。

<a id="b67"></a>

还剩下 4 种情况：一次插入使装载因子从小于 1/2 上升到 1/2，一次删除使原本等于 1/2 的装载因子变得小于 1/2，一次删除使表收缩，以及一次插入使表扩张。最后一种情况已在[第 16.4.1 节](clrs-16-4.md#b4)末尾分析过，其摊还代价为 3。

<a id="b68"></a>

若第 <em>i</em> 次操作是一次引起表收缩的删除，则在收缩之前有 num<sub><em>i</em>−1</sub> = <em>size</em><sub><em>i</em>−1</sub>/4，随后删除元素，最后在收缩之后有 num<sub><em>i</em></sub> = <em>size</em><sub><em>i</em></sub>/2 − 1。因此，由式 (16.5) 得

<a id="b69"></a>

Φ<sub><em>i</em>−1</sub> = <em>size</em><sub><em>i</em>−1</sub>/2 − num<sub><em>i</em>−1</sub> <br> = <em>size</em><sub><em>i</em>−1</sub>/2 − <em>size</em><sub><em>i</em>−1</sub>/4 <br> = <em>size</em><sub><em>i</em>−1</sub>/4，

<a id="b70"></a>

这也等于删除一个元素并将 <em>size</em><sub><em>i</em>−1</sub>/4 − 1 个元素复制到较小的新表中的实际代价 <em>c</em><sub><em>i</em></sub>。由于操作完成后 num<sub><em>i</em></sub> = <em>size</em><sub><em>i</em></sub>/2 − 1，故 <em>α</em><sub><em>i</em></sub> &lt; 1/2，从而

<a id="b71"></a>

Φ<sub><em>i</em></sub> = <em>size</em><sub><em>i</em></sub>/2 − num<sub><em>i</em></sub> <br> = 1，

<a id="b72"></a>

得到 ΔΦ<sub><em>i</em></sub> = 1 − <em>size</em><sub><em>i</em>−1</sub>/4。因此，若第 <em>i</em> 次操作是引起收缩的删除，其摊还代价为

<a id="b73"></a>

<em>ĉ</em><sub><em>i</em></sub> = <em>c</em><sub><em>i</em></sub> + ΔΦ<sub><em>i</em></sub><br>= <em>size</em><sub><em>i</em>−1</sub>/4 + (1 − <em>size</em><sub><em>i</em>−1</sub>/4)<br>= 1.

<a id="b74"></a>

最后，处理操作前后装载因子分别落在式 (16.5) 的两种不同情形中的情况。先考虑删除。删除前 num<sub><em>i</em>−1</sub> = <em>size</em><sub><em>i</em>−1</sub>/2，故 <em>α</em><sub><em>i</em>−1</sub> = 1/2；删除后 num<sub><em>i</em></sub> = <em>size</em><sub><em>i</em></sub>/2−1，故 <em>α</em><sub><em>i</em></sub> &lt; 1/2。由于 <em>α</em><sub><em>i</em>−1</sub> = 1/2，可得 Φ<sub><em>i</em>−1</sub> = 0，又因为 <em>α</em><sub><em>i</em></sub> &lt; 1/2，可得 Φ<sub><em>i</em></sub> = <em>size</em><sub><em>i</em></sub>/2 − num<sub><em>i</em></sub> = 1。因此 ΔΦ<sub><em>i</em></sub> = 1 − 0 = 1。由于第 <em>i</em> 次操作是一次未引起收缩的删除，其实际代价 <em>c</em><sub><em>i</em></sub> 等于 1，摊还代价 <em>ĉ</em><sub><em>i</em></sub> 为 <em>c</em><sub><em>i</em></sub> + ΔΦ<sub><em>i</em></sub> = 1 + 1 = 2。

<a id="b75"></a>

反过来，如果第 <em>i</em> 次操作是一次使装载因子从小于 1/2 上升到正好等于 1/2 的插入，那么势能变化量 ΔΦ<sub><em>i</em></sub> 等于 −1。实际代价 <em>c</em><sub><em>i</em></sub> 仍为 1，此时摊还代价 <em>ĉ</em><sub><em>i</em></sub> 为 <em>c</em><sub><em>i</em></sub> + ΔΦ<sub><em>i</em></sub> = 1 + (−1) = 0。

<a id="b76"></a>

综上所述，由于每项操作的摊还代价都有一个常数上界，在动态表上执行任意一个由 <em>n</em> 次操作组成的序列所需的实际时间为 <em>O</em>(<em>n</em>)。

<a id="b77"></a>

### 练习

<a id="b78"></a>

<strong>16.4-1</strong> 用势能法分析第一次向表中插入元素的摊还代价。

[答案](clrs-sup-3-s-16-4-1.md#b0) · [手册](clrs-sup-2-s-16-4-1.md#b0)

<a id="b79"></a>

<strong>16.4-2</strong> 你想实现一个采用开放寻址法的动态散列表。为什么可以考虑在装载因子达到某个严格小于 1 的值 <em>α</em> 时就认为表已满？简述如何在采用开放寻址法的动态散列表中执行插入，使每次插入的摊还代价的期望值为 <em>O</em>(1)。为什么不能保证对所有插入操作，每次插入的实际代价的期望值都是 <em>O</em>(1)？

[答案](clrs-sup-3-s-16-4-2.md#b0) · [手册](clrs-sup-2-s-16-4-2.md#b0)

<a id="b80"></a>

<strong>16.4-3</strong> 假设表的装载因子超过 1 时，表的大小加倍，装载因子小于 1/4 时，表的大小减半。讨论如何用记账法分析插入和删除这两种操作。

[答案](clrs-sup-3-s-16-4-3.md#b0) · [手册](clrs-sup-2-s-16-4-3.md#b0)

<a id="b81"></a>

<strong>16.4-4</strong> 假设将表的收缩策略从装载因子小于 1/4 时把表的大小减半，改为装载因子小于 1/3 时将表的大小乘以 2/3。利用势函数

[答案](clrs-sup-3-s-16-4-4.md#b0) · [手册](clrs-sup-2-s-16-4-4.md#b0)

<a id="b82"></a>

Φ(<em>T</em>) = |2(<em>T</em>.num − <em>T</em>.<em>size</em>/2)|，

<a id="b83"></a>

证明采用这种策略的 TABLE-DELETE 操作的摊还代价有一个常数上界。
