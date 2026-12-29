# 5.3 随机化算法

原版第 194–202 页 · [English](../en/clrs-5-3.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-5-3.md#b0) · [手册](clrs-sup-2-l-5-3.md#b0)

参校 · 中文第 3 版 · 5.3 随机算法 · 第 83 页

<a id="b0"></a>

上一节说明了知道输入的分布如何有助于分析算法在平均情况下的行为。如果不知道分布呢？这时就无法进行平均情况分析。不过，正如[第 5.1 节](clrs-5-1.md)所说，你或许可以使用随机化算法。

<a id="b1"></a>

对于雇用问题这类问题，假设输入的所有排列等可能出现有助于分析，而概率分析又可以指导我们设计随机化算法。我们可以主动赋予输入某种分布，从而无须对输入的分布作假设。具体来说，在运行算法之前，先将应聘者随机排列，以保证每种排列出现的可能性都相同。虽然修改了算法，雇用新办公助理的期望次数仍然约为 ln <em>n</em>。不过，现在我们期望这一结果对任何输入都成立，不再限于从特定分布抽取的输入。

<a id="b2"></a>

让我们进一步探讨概率分析与随机化算法的区别。在[第 5.2 节](clrs-5-2.md)中，我们指出，假设应聘者以随机次序到来，你雇用新办公助理的期望次数约为 ln <em>n</em>。这个算法是确定性的，即对于任何一个特定的输入，雇用新办公助理的次数总是相同的。此外，输入不同，雇用新办公助理的次数也会有所不同，它取决于各位应聘者的排名。由于这个次数仅取决于应聘者的排名，只要按次序列出应聘者的排名 〈<em>rank</em>(1), <em>rank</em>(2), … , <em>rank</em>(<em>n</em>)〉，就能表示一个特定输入。给定排名序列 <em>A</em><sub>1</sub> = 〈1, 2, 3, 4, 5, 6, 7, 8, 9, 10〉，总会雇用新办公助理 10 次，因为每一位后来的应聘者都比前一位优秀，每次迭代都会执行 HIRE-ASSISTANT 的第 5～6 行。给定排名序列 <em>A</em><sub>2</sub> = 〈10, 9, 8, 7, 6, 5, 4, 3, 2, 1〉，只在第一次迭代时雇用一次新办公助理。给定排名序列 <em>A</em><sub>3</sub> = 〈5, 2, 1, 8, 4, 7, 10, 9, 3, 6〉，则会雇用 3 次新办公助理，分别是在面试排名为 5、8 和 10 的应聘者时。 回想一下，算法的代价取决于你雇用新办公助理的次数。由此可见，有些输入代价高，例如 <em>A</em><sub>1</sub>，有些输入代价低，例如 <em>A</em><sub>2</sub>，还有一些输入代价适中，例如 <em>A</em><sub>3</sub>。

<a id="b3"></a>

另一方面，考虑先将应聘者名单随机排列、再确定最佳人选的随机化算法。这里，我们在算法中引入随机性，输入分布则无须具有随机性。给定一个特定输入，例如上面的 <em>A</em><sub>3</sub>，我们无法断言最大值会更新多少次，因为每次运行算法时这个次数都可能不同。第一次对 <em>A</em><sub>3</sub> 运行算法时，可能产生排列 <em>A</em><sub>1</sub>，执行 10 次更新。但第二次运行时，算法可能产生排列 <em>A</em><sub>2</sub>，只执行 1 次更新。第三次运行时，更新次数可能又有所不同。每次运行算法，执行过程都取决于所作的随机选择，很可能与上一次的执行过程不同。对于这个算法以及许多其他随机化算法，没有哪个特定的输入必然会引发最坏情况。即使是你最大的仇敌也无法构造出一个糟糕的输入数组，因为随机排列使输入的次序变得无关紧要。只有当随机数生成器产生了一个“不走运”的排列时，随机化算法才会表现不佳。

<a id="b4"></a>

对于雇用问题，代码中唯一需要作的改动就是把数组随机重排，正如 RANDOMIZED-HIRE-ASSISTANT 过程所做的那样。这个简单的改动就产生了一个随机化算法，其性能与假设候选人按随机顺序到来时得到的性能相同。

<a id="b5"></a>

```
RANDOMIZED-HIRE-ASSISTANT(n)
1  randomly permute the list of candidates
2  HIRE-ASSISTANT(n)
```

<a id="b6"></a>

> 引理 5.3

<a id="b7"></a>

过程 RANDOMIZED-HIRE-ASSISTANT 的期望雇用代价为 <em>O</em>(<em>c</em><sub><em>h</em></sub> ln <em>n</em>)。

<a id="b8"></a>

证明　将输入数组随机重排后，得到的情形与[第 5.2 节](clrs-5-2.md)对 HIRE-ASSISTANT 进行概率分析时的情形完全相同。▪

<a id="b9"></a>

仔细比较[引理 5.2](clrs-5-2.md#b35) 和[引理 5.3](clrs-5-3.md#b6)，就能看出概率分析和随机化算法之间的区别。[引理 5.2](clrs-5-2.md#b35) 对输入作了一个假设。[引理 5.3](clrs-5-3.md#b6) 没有作这样的假设，不过将输入随机化需要一些额外的时间。为与前面采用的术语保持一致，表述[引理 5.2](clrs-5-2.md#b35) 时我们用的是平均情况雇用代价，表述[引理 5.3](clrs-5-3.md#b6) 时用的则是期望雇用代价。本节余下的部分将讨论随机重排输入时涉及的一些问题。

<a id="b10"></a>

### 随机重排数组

<a id="b11"></a>

许多随机化算法通过重排给定的输入数组来将输入随机化。本书其他地方还会介绍将算法随机化的其他方法，现在先来看看如何随机重排一个包含 <em>n</em> 个元素的数组。我们的目标是生成一个均匀随机排列，即每个排列产生的可能性都与其他排列相同。由于一共有 <em>n</em>! 个可能的排列，我们希望产生任意一个特定排列的概率都为 1/<em>n</em>!。

<a id="b12"></a>

你也许认为，要证明一个排列是均匀随机排列，只需证明对于每个元素 <em>A</em>\[<em>i</em>\]，它最终落在位置 <em>j</em> 的概率都是 1/<em>n</em> 就够了。[练习 5.3-4](clrs-5-3.md#b36) 将说明，这个较弱的条件其实并不充分。

<a id="b13"></a>

我们生成随机排列的方法是在原址重排数组，也就是说，任何时刻存放在数组以外的输入数组元素至多只有常数个。过程 RANDOMLY-PERMUTE 能在 Θ(<em>n</em>) 时间内原址重排数组 <em>A</em>\[1 : <em>n</em>\]。在第 <em>i</em> 次迭代中，它从元素 <em>A</em>\[<em>i</em>\] 到 <em>A</em>\[<em>n</em>\] 中随机选取一个元素作为 <em>A</em>\[<em>i</em>\]。第 <em>i</em> 次迭代结束后，<em>A</em>\[<em>i</em>\] 就不再改变。

<a id="b14"></a>

```
RANDOMLY-PERMUTE(A, n)
1  for i = 1 to n
2      swap A[i] with A[RANDOM(i, n)]
```

<a id="b15"></a>

我们用循环不变式来证明过程 RANDOMLY-PERMUTE 生成的是均匀随机排列。一个含 <em>n</em> 个元素的集合的 k 排列，是从这 <em>n</em> 个元素中不重复地取出 <em>k</em> 个元素组成的序列。（见[附录 C](clrs-c.md) 第 1180 页。）这样的 <em>k</em> 排列共有 <em>n</em>!/(<em>n</em> – <em>k</em>)! 个。

<a id="b16"></a>

> 引理 5.4

<a id="b17"></a>

过程 RANDOMLY-PERMUTE 计算出一个均匀随机排列。

<a id="b18"></a>

证明　我们采用以下循环不变式：

<a id="b19"></a>

> 在第 1–2 行的 <strong>for</strong> 循环第 <em>i</em> 次迭代即将开始时，对于这 <em>n</em> 个元素的每个可能的 (<em>i</em> – 1) 排列，子数组 <em>A</em>\[1 : <em>i</em> – 1\] 包含这个 (<em>i</em> – 1) 排列的概率为 (<em>n</em> – <em>i</em> + 1)!/<em>n</em>!。

<a id="b20"></a>

我们需要证明，这个不变式在循环第一次迭代之前成立，循环的每次迭代都保持这个不变式，循环一定会终止，并且在循环终止时，这个不变式能提供一个有助于证明正确性的性质。

<a id="b21"></a>

<strong>初始化：</strong> 考虑循环第一次迭代即将开始时的情形，此时 <em>i</em> = 1。循环不变式断言，对于每个可能的 0 排列，子数组 <em>A</em>\[1 : 0\] 包含这个 0 排列的概率为 (<em>n</em> – <em>i</em> + 1)!/<em>n</em>! = <em>n</em>!/<em>n</em>! = 1。子数组 <em>A</em>\[1 : 0\] 是空子数组，而 0 排列不含任何元素。因此，<em>A</em>\[1 : 0\] 以概率 1 包含任意一个 0 排列，循环不变式在第一次迭代前成立。

<a id="b22"></a>

<strong>保持：</strong> 根据循环不变式，我们假设在第 <em>i</em> 次迭代即将开始时，每个可能的 (<em>i</em> – 1) 排列出现在子数组 <em>A</em>\[1 : <em>i</em> – 1\] 中的概率均为 (<em>n</em> – <em>i</em> + 1)!/<em>n</em>!。我们将证明，在第 <em>i</em> 次迭代结束后，每个可能的 <em>i</em> 排列出现在子数组 <em>A</em>\[1 : <em>i</em>\] 中的概率均为 (<em>n</em> – <em>i</em>)!/<em>n</em>!。于是，将 <em>i</em> 加 1 以进入下一次迭代时，就保持了循环不变式。

<a id="b23"></a>

下面考察第 <em>i</em> 次迭代。考虑一个特定的 <em>i</em> 排列，将其中的元素记为 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>i</em></sub>〉。这个排列由一个 (<em>i</em> – 1) 排列 〈<em>x</em><sub>1</sub>, … , <em>x</em><sub><em>i</em>–1</sub>〉 以及紧随其后的值 <em>x</em><sub><em>i</em></sub> 组成，后者由算法放入 <em>A</em>\[<em>i</em>\]。用 <em>E</em><sub>1</sub> 表示前 <em>i</em> – 1 次迭代在 <em>A</em>\[1 : <em>i</em> – 1\] 中生成了这个特定的 (<em>i</em> – 1) 排列 〈<em>x</em><sub>1</sub>, … , <em>x</em><sub><em>i</em>–1</sub>〉 这一事件。由循环不变式可知，Pr {<em>E</em><sub>1</sub>} = (<em>n</em> – <em>i</em> + 1)!/<em>n</em>!。用 <em>E</em><sub>2</sub> 表示第 <em>i</em> 次迭代将 <em>x</em><sub><em>i</em></sub> 放入位置 <em>A</em>\[<em>i</em>\] 这一事件。<em>i</em> 排列 〈<em>x</em><sub>1</sub>, … , <em>x</em><sub><em>i</em></sub>〉 出现在 <em>A</em>\[1 : <em>i</em>\] 中，当且仅当 <em>E</em><sub>1</sub> 和 <em>E</em><sub>2</sub> 同时发生，因此我们要求的是 Pr {<em>E</em><sub>2</sub> ∩ <em>E</em><sub>1</sub>}。利用第 1187 页的式 (C.16)，得到

<a id="b24"></a>

$$
\Pr  \{ E_{2} ∩ E_{1}\}  = \Pr  \{ E_{2} | E_{1}\}  \Pr  \{ E_{1}\} .
$$

<a id="b25"></a>

概率 Pr {<em>E</em><sub>2</sub> | <em>E</em><sub>1</sub>} 等于 1/(<em>n</em> – <em>i</em> + 1)，因为在第 2 行，算法从位置 <em>A</em>\[<em>i</em> : <em>n</em>\] 中的 <em>n</em> – <em>i</em> + 1 个值里随机选出 <em>x</em><sub><em>i</em></sub>。因此有

<a id="b26"></a>

$$
\begin{aligned}\Pr\{E_2\cap E_1\}&=\Pr\{E_2\mid E_1\}\Pr\{E_1\}\\&=\frac1{n-i+1}\cdot\frac{(n-i+1)!}{n!}\\&=\frac{(n-i)!}{n!}\,.\end{aligned}
$$

<a id="b27"></a>

<strong>终止：</strong> 循环一定会终止，因为这是一个迭代 <em>n</em> 次的 <strong>for</strong> 循环。终止时，<em>i</em> = <em>n</em> + 1，并且子数组 <em>A</em>\[1 : <em>n</em>\] 为任意一个给定的 <em>n</em> 排列的概率是 (<em>n</em> – (<em>n</em> + 1) + 1)!/<em>n</em>! = 0!/<em>n</em>! = 1/<em>n</em>!。

<a id="b28"></a>

因此，RANDOMLY-PERMUTE 生成的是均匀随机排列。▪

<a id="b29"></a>

随机化算法往往是解决问题最简单、最高效的办法。

<a id="b30"></a>

### 练习

<a id="b31"></a>

<strong>5.3-1</strong> Marceau 教授对[引理 5.4](clrs-5-3.md#b16) 的证明中所用的循环不变式提出异议。他质疑该不变式在第一次迭代之前是否成立。他的理由是，我们同样可以断言空子数组不包含任何 0 排列。因此，空子数组包含一个 0 排列的概率应为 0，这就使得循环不变式在第一次迭代之前不成立。改写过程 RANDOMLY-PERMUTE，使相应的循环不变式在第一次迭代之前就适用于一个非空子数组，并针对你的过程修改[引理 5.4](clrs-5-3.md#b16) 的证明。

[答案](clrs-sup-3-s-5-3-1.md#b0) · [手册](clrs-sup-2-s-5-3-1.md#b0)

<a id="b32"></a>

<strong>5.3-2</strong> Kelp 教授决定编写一个过程，随机产生除恒等排列以外的任意排列。在恒等排列中，每个元素最终都处于原来的位置。他提出了过程 PERMUTE-WITHOUT-IDENTITY。这个过程能实现 Kelp 教授的意图吗？

[答案](clrs-sup-3-s-5-3-2.md#b0) · [手册](clrs-sup-2-s-5-3-2.md#b0)

<a id="b33"></a>

```
PERMUTE-WITHOUT-IDENTITY(A, n)
1  for i = 1 to n – 1
2      swap A[i] with A[RANDOM(i + 1, n)]
```

<a id="b34"></a>

<strong>5.3-3</strong> 考虑 [PERMUTE-WITH-ALL](clrs-5-3.md#b35) 过程。它将元素 <em>A</em>\[<em>i</em>\] 与整个数组中随机选出的一个元素交换，而非只从子数组 <em>A</em>\[<em>i</em> : <em>n</em>\] 中随机选取交换对象。PERMUTE-WITH-ALL 能生成均匀随机排列吗？为什么？

[答案](clrs-sup-3-s-5-3-3.md#b0) · [手册](clrs-sup-2-s-5-3-3.md#b0)

<a id="b35"></a>

```
PERMUTE-WITH-ALL(A, n)
1  for i = 1 to n
2      swap A[i] with A[RANDOM(1, n)]
```

<a id="b36"></a>

<strong>5.3-4</strong> Knievel 教授建议用过程 PERMUTE-BY-CYCLE 生成均匀随机排列。证明每个元素 <em>A</em>\[<em>i</em>\] 最终落在 <em>B</em> 中任意一个特定位置的概率都是 1/<em>n</em>。然后证明所得到的排列并不是均匀随机的，从而说明 Knievel 教授错了。

[答案](clrs-sup-3-s-5-3-4.md#b0) · [手册](clrs-sup-2-s-5-3-4.md#b0)

<a id="b37"></a>

```
PERMUTE-BY-CYCLE(A, n)
1  let B[1 : n] be a new array
2  offset = RANDOM(1, n)
3  for i = 1 to n
4      dest = i + offset
5      if dest > n
6          dest = dest – n
7      B[dest] = A[i]
8  return B
```

<a id="b38"></a>

<strong>5.3-5</strong> Gallup 教授想从集合 {1, 2, 3, … , <em>n</em>} 中抽取一个随机样本，即一个含 <em>m</em> 个元素的子集 <em>S</em>，其中 0 ≤ <em>m</em> ≤ <em>n</em>，且每个 <em>m</em> 元子集被抽到的可能性相同。一种做法是，对于 <em>i</em> = 1, 2, 3，…，<em>n</em>，令 <em>A</em>\[<em>i</em>\] = <em>i</em>，调用 RANDOMLY-PERMUTE (<em>A</em>)，然后只取数组的前 <em>m</em> 个元素。这个方法需要调用 RANDOM 过程 <em>n</em> 次。在 Gallup 教授的应用中，<em>n</em> 远大于 <em>m</em>，因此教授希望用较少的 RANDOM 调用就能抽取一个随机样本。

[答案](clrs-sup-3-s-5-3-5.md#b0) · [手册](clrs-sup-2-s-5-3-5.md#b0)

<a id="b39"></a>

```
RANDOM-SAMPLE(m, n)
1  S = ∅
2  for k = n – m + 1 to n   // 迭代 m 次
3      i = RANDOM(1, k)
4      if i ∈ S
5          S = S ⋃ {k}
6      else S = S ⋃ {i}
7  return S
```

<a id="b40"></a>

证明 [RANDOM-SAMPLE](clrs-5-3.md#b39) 过程返回的是 {1, 2, 3, … , <em>n</em>} 的一个随机 <em>m</em> 元子集 <em>S</em>，每个 <em>m</em> 元子集被返回的可能性都相同，而它只需调用 RANDOM 共 <em>m</em> 次。
