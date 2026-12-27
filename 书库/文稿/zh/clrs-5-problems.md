# 思考题

原版第 219–221 页 · [English](../en/clrs-5-problems.md) · [目录](../目录.md)

<a id="b0"></a>

5-1 概率计数

[答案](clrs-sup-3-s-5-1.md#b0) · [手册](clrs-sup-2-s-5-1.md#b0)

<a id="b1"></a>

用一个 <em>b</em> 位计数器，通常只能数到 2<sup><em>b</em></sup> – 1。采用 R. Morris 的概率计数法，我们可以牺牲一定的精度，换取大得多的计数范围。

<a id="b2"></a>

对 <em>i</em> = 0, 1，…，2<sup><em>b</em></sup> – 1，令计数器的值 <em>i</em> 表示计数值 <em>n</em><sub><em>i</em></sub>，其中各个 <em>n</em><sub><em>i</em></sub> 构成一个递增的非负数序列。假设计数器的初值为 0，表示计数值 <em>n</em><sub>0</sub> = 0。INCREMENT 操作按概率处理当前值为 <em>i</em> 的计数器。如果 <em>i</em> = 2<sup><em>b</em></sup> – 1，该操作就报告溢出错误。否则，INCREMENT 操作以概率 1/(<em>n</em><sub><em>i</em> + 1</sub> – <em>n</em><sub><em>i</em></sub>) 将计数器加 1，以概率 1 – 1/(<em>n</em><sub><em>i</em> + 1</sub> – <em>n</em><sub><em>i</em></sub>) 保持计数器不变。

<a id="b3"></a>

如果对所有 <em>i</em> ≥ 0 都选取 <em>n</em><sub><em>i</em></sub> = <em>i</em>，得到的就是普通计数器。若选择其他取值，例如对 <em>i</em> &gt; 0 取 <em>n</em><sub><em>i</em></sub> = 2<sup><em>i</em> – 1</sup>，或者取 <em>n</em><sub><em>i</em></sub> = <em>F</em><sub><em>i</em></sub>（第 <em>i</em> 个斐波那契数，见第 69 页式 (3.31)），就会出现更有趣的情形。

<a id="b4"></a>

本题假设 n<sub>2<sup>b</sup>−1</sub> 足够大，使发生溢出错误的概率可以忽略不计。

<a id="b5"></a>

a. 证明执行 <em>n</em> 次 INCREMENT 操作之后，计数器所表示的数值的期望恰好为 <em>n</em>。

<a id="b6"></a>

b. 对计数器所表示的计数值的方差的分析，取决于 <em>n</em><sub><em>i</em></sub> 构成的序列。考虑一种简单情形，即对所有 <em>i</em> ≥ 0 都有 <em>n</em><sub><em>i</em></sub> = 100<em>i</em>。估算执行 <em>n</em> 次 INCREMENT 操作后，寄存器所表示的数值的方差。

<a id="b7"></a>

5-2 在无序数组中查找

[答案](clrs-sup-3-s-5-2.md#b0) · [手册](clrs-sup-2-s-5-2.md#b0)

<a id="b8"></a>

本题考察三种查找算法，它们在由 <em>n</em> 个元素组成的无序数组 <em>A</em> 中查找值 <em>x</em>。

<a id="b9"></a>

考虑如下随机策略：从 <em>A</em> 中随机选取一个下标 <em>i</em>。若 <em>A</em>\[<em>i</em>\] = <em>x</em>，则终止，否则从 <em>A</em> 中重新随机选取下标，继续查找。不断从 <em>A</em> 中随机选取下标，直至找到一个满足 <em>A</em>\[<em>j</em>\] = <em>x</em> 的下标 <em>j</em>，或检查过 <em>A</em> 的每个元素为止。由于每次都从全部下标中选取，这种策略可能对同一个元素检查多次。

<a id="b10"></a>

a. 写出实现上述策略的过程 RANDOM-SEARCH 的伪代码。要确保当 <em>A</em> 的所有下标都已被选取过时，算法会终止。

<a id="b11"></a>

b. 假设恰有一个下标 <em>i</em> 满足 <em>A</em>\[<em>i</em>\] = <em>x</em>。直到找到 <em>x</em> 并使 RANDOM-SEARCH 终止为止，从 <em>A</em> 中选取下标的次数的期望是多少？

<a id="b12"></a>

c. 推广（b）的解法，假设有 <em>k</em> ≥ 1 个下标 <em>i</em> 满足 <em>A</em>\[<em>i</em>\] = <em>x</em>。直到找到 <em>x</em> 并使 RANDOM-SEARCH 终止为止，从 <em>A</em> 中选取下标的次数的期望是多少？答案应是 <em>n</em> 和 <em>k</em> 的函数。

<a id="b13"></a>

d. 假设没有下标 <em>i</em> 满足 <em>A</em>\[<em>i</em>\] = <em>x</em>。直到检查过 <em>A</em> 中的所有元素并使 RANDOM-SEARCH 终止为止，从 <em>A</em> 中选取下标的次数的期望是多少？

<a id="b14"></a>

现在考虑一种确定性线性查找算法，称为 DETERMINISTIC-SEARCH。它在 <em>A</em> 中按顺序查找 <em>x</em>，依次检查 <em>A</em>\[1\], <em>A</em>\[2\], <em>A</em>\[3\]，…，<em>A</em>\[<em>n</em>\]，直至发现 <em>A</em>\[<em>i</em>\] = <em>x</em> 或到达数组末尾。假设输入数组所有可能的排列出现的概率都相同。

<a id="b15"></a>

e. 假设恰有一个下标 <em>i</em> 满足 <em>A</em>\[<em>i</em>\] = <em>x</em>。DETERMINISTIC-SEARCH 的平均情况运行时间是多少？DETERMINISTIC-SEARCH 的最坏情况运行时间是多少？

<a id="b16"></a>

f. 推广（e）的解法，假设有 <em>k</em> ≥ 1 个下标 <em>i</em> 满足 <em>A</em>\[<em>i</em>\] = <em>x</em>。DETERMINISTIC-SEARCH 的平均情况运行时间是多少？DETERMINISTIC-SEARCH 的最坏情况运行时间是多少？答案应是 <em>n</em> 和 <em>k</em> 的函数。

<a id="b17"></a>

g. 假设没有下标 <em>i</em> 满足 <em>A</em>\[<em>i</em>\] = <em>x</em>。DETERMINISTIC-SEARCH 的平均情况运行时间是多少？DETERMINISTIC-SEARCH 的最坏情况运行时间是多少？

<a id="b18"></a>

最后，考虑一种随机算法 SCRAMBLE-SEARCH，它先随机排列输入数组，再对排列后的数组运行上述确定性线性查找算法。

<a id="b19"></a>

h. 设 <em>k</em> 为满足 <em>A</em>\[<em>i</em>\] = <em>x</em> 的下标 <em>i</em> 的个数。分别给出 <em>k</em> = 0 和 <em>k</em> = 1 两种情况下 SCRAMBLE-SEARCH 的最坏情况运行时间和期望运行时间。推广你的解法，使之适用于 <em>k</em> ≥ 1 的情形。

<a id="b20"></a>

i. 这三种查找算法中，你会采用哪一种？说明理由。
