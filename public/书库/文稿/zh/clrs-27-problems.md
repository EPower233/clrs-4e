# 思考题

原版第 1055–1058 页 · [English](../en/clrs-27-problems.md) · [目录](../目录.md)

<a id="b0"></a>

27-1 牛径问题

<a id="b1"></a>

阿巴拉契亚步道（AT）是美国东部的一条有路标的徒步路线，从佐治亚州的斯普林格山延伸到缅因州的卡塔丁山，全长约 2,190 英里。你决定沿这条步道从佐治亚州徒步走到缅因州，再原路返回。你打算在途中多学些算法知识，于是把自己的《算法导论》放进了背包。[<sup>2</sup>](clrs-27-notes.md#b6) 出发前你已经读完了本章。由于沿途的美景让你分了心，你把读书这件事忘得一干二净，直到抵达缅因州，又在返回佐治亚州的路上走到半途时才想起来。这时，你觉得沿途的风景已经看过了，想从[第 28 章](clrs-28.md)开始继续读完这本书。可惜，你发现书已经不在背包里了。你一定是把它落在了沿途某处，却不知道具体在哪里。从佐治亚州到缅因州之间的任何地方都有可能。你想找回这本书，而现在你已经学了一些在线算法的知识，希望自己的找书算法能有一个好的竞争比。也就是说，无论书在哪里，如果它离你有 <em>x</em> 英里远，你都希望能保证为找到它而走的路不超过 <em>cx</em> 英里，其中 <em>c</em> 是某个常数。 你不知道 <em>x</em> 的值，但可以假设 <em>x</em> ≥ 1。[<sup>3</sup>](clrs-27-notes.md#b7)

<a id="b2"></a>

应当采用什么算法？你能证明对哪个常数 <em>c</em>，你必须走的总路程以 <em>cx</em> 为上界？你的算法应当适用于任意长度的步道，而不仅限于长 2,190 英里的阿巴拉契亚步道。

<a id="b3"></a>

27-2 使平均完成时间最短的在线调度

<a id="b4"></a>

[思考题 15-2](clrs-15-problems.md#b6) 讨论了在单台机器上进行调度以使平均完成时间最短的问题，分别考虑了无释放时间且不允许抢占以及有释放时间且允许抢占的情形。现在你将设计一个在线算法，对一组有释放时间的任务进行非抢占式调度。假设给定任务集合 <em>S</em> = {<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>n</em></sub>}，任务 <em>a</em><sub><em>i</em></sub> 的释放时间为 <em>r</em><sub><em>i</em></sub>，在此之前不能开始，一旦开始则需要 <em>p</em><sub><em>i</em></sub> 个单位的处理时间才能完成。你有一台计算机用来运行这些任务。任务不能被抢占，也就是说，一旦开始，任务就必须不间断地运行到完成为止。（有关这一问题的更详细描述，见第 446 页的[思考题 15-2](clrs-15-problems.md#b6)。）给定一个调度，设 <em>C</em><sub><em>i</em></sub> 为任务 <em>a</em><sub><em>i</em></sub> 的完成时间，即任务 <em>a</em><sub><em>i</em></sub> 处理完毕的时刻。目标是找出一个使平均完成时间最短的调度，即最小化 (1/n) ∑<sub>i=1</sub><sup>n</sup> C<sub>i</sub>。

<a id="b5"></a>

在这个问题的在线版本中，只有当任务 <em>i</em> 在其释放时刻 <em>r</em><sub><em>i</em></sub> 到达时，你才知道有这项任务，并在此时得知它的处理时间 <em>p</em><sub><em>i</em></sub>。这个问题的离线版本是 NP 难的（见[第 34 章](clrs-34.md)），不过你将设计一个 2-竞争的在线算法。

<a id="b6"></a>

a. 证明，在有释放时间的情况下，对任何常数 <em>d</em>，按最短处理时间调度（每当机器空闲时，从已释放但尚未运行的任务中选取处理时间最短的任务开始执行）都不是 <em>d</em>-竞争的。

<a id="b7"></a>

为了设计一个在线算法，考虑[思考题 15-2](clrs-15-problems.md#b6)(b) 中讨论的这一问题的抢占式版本。一种调度方法是按最短剩余处理时间（SRPT）的次序运行任务。也就是说，在任一时刻，机器运行的都是当前可执行的任务中剩余处理时间最短的那一个。

<a id="b8"></a>

b. 说明如何将 SRPT 作为在线算法运行。

<a id="b9"></a>

c. 假设运行 SRPT 得到的完成时间为 C<sub>1</sub><sup>P</sup>, …, C<sub>n</sub><sup>P</sup>。证明

<a id="b10"></a>

$$
\sum_{i=1}^n C_i^P\le\sum_{i=1}^n C_i^*,
$$

<a id="b11"></a>

其中各 C<sub>i</sub><sup>\*</sup> 是最优非抢占式调度中的完成时间。

<a id="b12"></a>

考虑（离线）算法 COMPLETION-TIME-SCHEDULE。

<a id="b13"></a>

```
COMPLETION-TIME-SCHEDULE(S)
1  compute an optimal schedule for the preemptive version of the problem
2  renumber the tasks so that the completion times in the optimal preemptive schedule are ordered by their completion times C₁^{P} < C₂^{P} < ⋯ < C_{n}^{P} in SRPT order
3  greedily schedule the tasks nonpreemptively in the renumbered order a₁, … , a_{n}
4  let C₁, … , C_{n} be the completion times of renumbered tasks a₁, … , a_{n} in this nonpreemptive schedule
5  return C₁, … , C_{n}
```

<a id="b14"></a>

d. 证明对 <em>i</em> = 1，…，<em>n</em>，均有 C<sub>i</sub><sup>P</sup> ≥ max {∑<sub>j=1</sub><sup>i</sup> p<sub>j</sub>, max {r<sub>j</sub> : j ≤ i}}。

<a id="b15"></a>

e. 证明对 <em>i</em> = 1，…，<em>n</em>，均有 C<sub>i</sub> ≤ max {r<sub>j</sub> : j ≤ i} + ∑<sub>j=1</sub><sup>i</sup> p<sub>j</sub>。

<a id="b16"></a>

f. 算法 COMPLETION-TIME-SCHEDULE 是一个离线算法。说明如何修改它，得到一个在线算法。

<a id="b17"></a>

g. 综合第 (c)～(f) 问的结果，证明 COMPLETION-TIME-SCHEDULE 的在线版本是 2-竞争的。
