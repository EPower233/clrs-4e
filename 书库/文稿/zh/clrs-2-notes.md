# 本章注记

原版第 81–84 页 · [English](../en/clrs-2-notes.md) · [目录](../目录.md)

<a id="b0"></a>

1968 年，Knuth 出版了总题为《计算机程序设计艺术》的三卷本著作 \[259, 260, 261\] 的第 1 卷。第 1 卷以运行时间分析为重点，开创了现代计算机算法研究的先河。对于本书介绍的许多主题，这套著作至今仍是引人入胜、值得参考的读物。据 Knuth 介绍，英文单词“algorithm”（算法）源于 9 世纪波斯数学家“al-Khowârizmî”的名字。

<a id="b1"></a>

Aho、Hopcroft 和 Ullman [\[5\]](clrs-bibliography.md#b4) 提倡用算法的渐近分析来比较算法的相对性能，其所用记号包括[第 3 章](clrs-3.md)将要介绍的 Θ 记号等。他们还推广了用递归关系描述递归算法运行时间的做法。

<a id="b2"></a>

Knuth [\[261\]](clrs-bibliography-251.md#b10) 对众多排序算法作了百科全书式的论述。他对排序算法的比较（第 381 页）包括精确计算执行步数的分析，就像我们在本章中对插入排序所做的分析一样。Knuth 在讨论插入排序时介绍了这一算法的几种变体。其中最重要的是 D. L. Shell 提出的希尔排序，它对输入中按固定间隔取出的子数组进行插入排序，从而得到了一种更快的排序算法。

<a id="b3"></a>

Knuth 也介绍了归并排序。他提到，早在 1938 年，人们就发明了一种机械式卡片整理机，只需扫描一遍就能将两叠穿孔卡片归并为一叠。计算机科学的先驱之一 J. von Neumann 似乎早在 1945 年就为 EDVAC 计算机编写了归并排序程序。

<a id="b4"></a>

Gries [\[200\]](clrs-bibliography-151.md#b49) 叙述了程序正确性证明的早期历史。他认为 P. Naur 撰写了这一领域的第一篇文章，并将循环不变式的提出归功于 R. W. Floyd。在如何证明程序正确性方面，Mitchell 的教材 [\[329\]](clrs-bibliography-301.md#b28) 是一本很好的参考书。

<a id="b5"></a>

> [<sup>1</sup>](../../original/0.pdf#page=45) 如果你只熟悉 Python，可以把数组看作类似于 Python 列表的结构。

<a id="b6"></a>

> [<sup>2</sup>](../../original/0.pdf#page=48) 对于 <strong>for</strong> 循环，第一次迭代前检查循环不变式的时刻，恰好在给循环计数变量赋初值之后、首次检测循环头中的条件之前。对于 INSERTION-SORT，这一时刻在给变量 <em>i</em> 赋值 2 之后、首次检测是否满足 <em>i</em> ≤ <em>n</em> 之前。

<a id="b7"></a>

> [<sup>3</sup>](../../original/0.pdf#page=49) 在 <strong>if-else</strong> 语句中，<strong>else</strong> 与其配对的 <strong>if</strong> 缩进相同。<strong>else</strong> 子句的第一条可执行语句与关键字 <strong>else</strong> 写在同一行。对于多路条件判断，我们从第 2 个判断起使用 <strong>elseif</strong>。如果 <strong>else</strong> 子句的第一条语句是 <strong>if</strong> 语句，就将它写在 <strong>else</strong> 的下一行，以免误读为 <strong>elseif</strong>。

<a id="b8"></a>

> [<sup>4</sup>](../../original/0.pdf#page=49) 本书的每个伪代码过程都完整地排在一页上，免得你需要在分列于不同页面的伪代码中辨别缩进层次。

<a id="b9"></a>

> [<sup>5</sup>](../../original/0.pdf#page=49) 大多数分块结构的语言都有等价的结构，尽管具体语法可能有所不同。Python 没有 <strong>repeat-until</strong> 循环，它的 <strong>for</strong> 循环与本书中的 <strong>for</strong> 循环的工作方式也不同。可以把伪代码行“<strong>for</strong> <em>i</em> = 1 <strong>to</strong> <em>n</em>”看作相当于 Python 中的“for i in range(1, n+1)”。

<a id="b10"></a>

> [<sup>6</sup>](../../original/0.pdf#page=50) 在 Python 中，循环计数器在退出循环后会保留其值，但它保留的是 <strong>for</strong> 循环最后一次迭代时的值，并非超出循环界限的值。这是因为 Python 的 <strong>for</strong> 循环遍历的是一个列表，其中可能含有非数值的元素。

<a id="b11"></a>

> [<sup>7</sup>](../../original/0.pdf#page=50) 如果你习惯用 Python 编程，请记住，在本书中，子数组 <em>A</em>\[<em>i</em> : <em>j</em>\] 包括元素 <em>A</em>\[<em>j</em>\]。而在 Python 中，<em>A</em>\[<em>i</em> : <em>j</em>\] 的最后一个元素是 <em>A</em>\[<em>j</em> – 1\]。Python 允许使用负下标，从列表末尾开始计数。本书不使用负数组下标。

<a id="b12"></a>

> [<sup>8</sup>](../../original/0.pdf#page=52) 借助 Python 的元组记法，<strong>return</strong> 语句可以返回多个值，无须创建由程序员自定义的类的对象。

<a id="b13"></a>

> [<sup>9</sup>](../../original/0.pdf#page=54) 我们假设同一数组中的每个元素占用相同的字节数，而且这些元素存储在连续的内存位置上。例如，如果数组 <em>A</em>\[1 : <em>n</em>\] 的起始内存地址为 1000，每个元素占 4 个字节，那么元素 <em>A</em>\[<em>i</em>\] 的地址就是 1000 + 4(<em>i</em> – 1)。一般而言，计算某个特定数组元素的内存地址至多需要一次减法（下标从 0 开始的数组无须减法）、一次乘法（如果元素的大小恰为 2 的整数次幂，通常用移位操作实现）和一次加法。此外，对于按顺序遍历数组元素的代码，优化编译器只需生成一次加法操作，就能算出每个元素的地址，即把元素的大小加到前一个元素的地址上。

<a id="b14"></a>

> [<sup>10</sup>](../../original/0.pdf#page=58) 这里有一些细节需要注意。我们用自然语言描述的计算步骤，往往是某种耗时超过常量时间的过程的变体。例如，在第 213 页的 RADIX-SORT 过程中，有一行写着“用稳定的排序算法按第 <em>i</em> 位对数组 <em>A</em> 排序”，我们将会看到，这一步所花的时间超过了常量时间。另外，尽管调用子程序的语句只花费常量时间，但子程序一经调用，其执行本身可能花费更长的时间。也就是说，我们将调用子程序的过程（向它传递参数等）与执行子程序的过程分开考虑。

<a id="b15"></a>

> [<sup>11</sup>](../../original/0.pdf#page=58) 对于内存等资源，这一特性未必成立。一条访问 <em>m</em> 个存储字的语句执行 <em>n</em> 次，并不一定会访问 <em>mn</em> 个不同的存储字。

<a id="b16"></a>

> [<sup>12</sup>](../../original/0.pdf#page=66) 这个过程很少见，它同时使用了从 1 开始的下标（用于数组 <em>A</em>）和从 0 开始的下标（用于数组 <em>L</em> 和 <em>R</em>）。让 <em>L</em> 和 <em>R</em> 的下标从 0 开始，可以使[练习 2.3-3](clrs-2-3.md#b55) 中的循环不变式更简单。

<a id="b17"></a>

> [<sup>13</sup>](../../original/0.pdf#page=69) 如果你不明白“+1”从何而来，不妨设想 <em>r</em> = <em>p</em> + 1。此时子数组 <em>A</em>\[<em>p</em> : <em>r</em>\] 含有两个元素，并且 <em>r</em> – <em>p</em> + 1 = 2。

<a id="b18"></a>

> [<sup>14</sup>](../../original/0.pdf#page=69) [第 3 章](clrs-3.md)将说明如何从形式上解释含有 Θ 记号的等式。

<a id="b19"></a>

> [<sup>15</sup>](../../original/0.pdf#page=70) 表达式 ⌈<em>x</em>⌉ 表示大于或等于 <em>x</em> 的最小整数，⌊<em>x</em>⌋ 表示小于或等于 <em>x</em> 的最大整数。[第 3.3 节](clrs-3-3.md)给出了这些记号的定义。要验证把 <em>q</em> 设为 ⌊(<em>p</em> + <em>r</em>)/2⌋ 后，得到的子数组 <em>A</em>\[<em>p</em> : <em>q</em>\] 和 <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] 的规模分别为 ⌈<em>n</em>/2⌉ 和 ⌊<em>n</em>/2⌋，最简单的办法就是根据 <em>p</em> 和 <em>r</em> 各自的奇偶性，分别考察由此产生的 4 种情况。

<a id="b20"></a>

> [<sup>16</sup>](../../original/0.pdf#page=71) 如果你想知道 Θ(1) 是怎么来的，可以这样想。我们说 <em>n</em><sup>2</sup>/100 是 Θ(<em>n</em><sup>2</sup>) 时，忽略了因子 <em>n</em><sup>2</sup> 的系数 1/100。同理，我们说常数 <em>c</em> 是 Θ(1) 时，也忽略了因子 1（也可以看作 <em>n</em><sup>0</sup>）的系数 <em>c</em>。

<a id="b21"></a>

> [<sup>17</sup>](../../original/0.pdf#page=73) 记号 lg <em>n</em> 代表 log<sub>2</sub> <em>n</em>。虽然这里对数的底数无关紧要，但作为计算机科学家，我们偏爱以 2 为底的对数。[第 3.3 节](clrs-3-3.md)还讨论了其他标准记号。

<a id="b22"></a>

> [<sup>18</sup>](../../original/0.pdf#page=74) 求解规模为 1 的问题所需的时间不大可能恰好是 <em>c</em><sub>1</sub>，分解与合并步骤所需的时间也不大可能恰好是 <em>c</em><sub>2</sub><em>n</em>。[第 4 章](clrs-4.md)将更深入地考察如何给出递归式的界，届时我们会更严谨地处理这类细节。
