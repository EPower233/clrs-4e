# 思考题 15-2 解答

原版第 414–415 页 · [English](../en/clrs-sup-2-s-15-2.md) · [目录](../目录.md)

[原题](clrs-15-problems.md#b6)

<a id="b0"></a>

a. 要使平均完成时间最短，应按处理时间单调递增的顺序运行各任务。

<a id="b1"></a>

假设各任务按 a<sub>1</sub>, a<sub>2</sub>, …, a<sub>n</sub> 的顺序运行。那么任务 a<sub>1</sub> 的完成时间为 c<sub>1</sub> = p<sub>1</sub>，任务 a<sub>2</sub> 的完成时间为 c<sub>2</sub> = p<sub>1</sub> +p<sub>2</sub>，任务 a<sub>3</sub> 的完成时间为 c<sub>3</sub> = p<sub>1</sub> + p<sub>2</sub> + p<sub>3</sub>，依此类推，任务 a<sub>k</sub> 的完成时间为 $\sum^{k}_{i=1}p_{i}$。要使平均完成时间最短，只需将 $\sum^{n}_{i=1}c_{i}$ 最小化。注意到

<a id="b2"></a>

$$
\sum^{n}_{i=1}c_{i}=np_{1}+(n-1)p_{2}+(n-2)p_{3}+\cdots+p_{n},
$$

<a id="b3"></a>

可知，当 p<sub>1</sub>, p<sub>2</sub>, …, p<sub>n</sub> 按单调递增的顺序排列时，该和式取最小值。

<a id="b4"></a>

b. 要使平均完成时间最短，应在已发布但尚未完成的任务中，运行剩余处理时间最短的任务。每当有新任务发布时，若其处理时间短于当前运行任务的剩余时间，就让新任务抢占当前任务，并记录被抢占任务的剩余时间。可以用一个存放就绪任务的优先队列来确定接下来运行哪个任务。

<a id="b5"></a>

可以这样看待这一情形：若新任务发布时有任务正在运行，就将运行中的任务分成已经运行和尚未运行的两部分。这样就归结为 (a) 问的情形。

<a id="b6"></a>

稍微形式化一些，假设在时刻 t，任务 a<sub>1</sub> 的剩余时间为 r<sub>1</sub>，任务 a<sub>2</sub> 的剩余时间为 r<sub>2</sub>，且 r<sub>1</sub> &lt; r<sub>2</sub>。贪心选择是先运行 a<sub>1</sub>，再运行 a<sub>2</sub>。若先运行 a<sub>1</sub> 再运行 a<sub>2</sub>，则两个任务的平均完成时间为 ((t +r<sub>1</sub>) +(t +r<sub>1</sub> +r<sub>2</sub>))/2 = (2t +2r<sub>1</sub> +r<sub>2</sub>)/2。若先运行 a<sub>2</sub> 再运行 a<sub>1</sub>，则两个任务的平均完成时间为 ((t + r<sub>2</sub>) +(t + r<sub>2</sub> + r<sub>1</sub>))/2 = (2t + 2r<sub>2</sub> + r<sub>1</sub>)/2。由于 r<sub>1</sub> &lt; r<sub>2</sub>，第一种运行顺序的平均完成时间较短。
