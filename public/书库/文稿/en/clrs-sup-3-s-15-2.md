# Solution to Problem 15-2

Source pages 234–235 · [中文](../zh/clrs-sup-3-s-15-2.md) · [目录](../目录.md)

[Question](clrs-15-problems.md#b6)

<a id="b0"></a>

<strong><em>a.</em></strong> To minimize the average completion time, run the tasks in monotonically increasing order of their processing times.

<a id="b1"></a>

Suppose the tasks run in the order a<sub>1</sub>, a<sub>2</sub>, …, a<sub>n</sub>. Then task a<sub>1</sub> has completion time c<sub>1</sub> = p<sub>1</sub>, task a<sub>2</sub> has completion time c<sub>2</sub> = p<sub>1</sub> +p<sub>2</sub>, task a<sub>3</sub> has completion time c<sub>3</sub> = p<sub>1</sub> + p<sub>2</sub> + p<sub>3</sub>, and so on, so that task a<sub>k</sub> has completion time $\sum^{k}_{i=1}p_{i}$. The average completion time is minimized by minimizing $\sum^{n}_{i=1}c_{i}$. Noting that

<a id="b2"></a>

$$
\sum^{n}_{i=1}c_{i}=np_{1}+(n-1)p_{2}+(n-2)p_{3}+\cdots+p_{n},
$$

<a id="b3"></a>

we see that this sum is minimized when p<sub>1</sub>, p<sub>2</sub>, …, p<sub>n</sub> are in monotonically increasing order.

<a id="b4"></a>

<strong><em>b.</em></strong> To minimize the average completion time, run the task that has been released and not yet completed with the shortest time remaining. When a task is released, if its processing time is less than the time remaining for the running task, preempt the running task by the new task, keeping track of the time remaining in the preempted task. A priority queue of ready tasks can determine which task to run next.

<a id="b5"></a>

One way to think about this situation is that if a task is running while a new task is released, then break the running task into the portion already run and the portion yet to be run. This situation reduces to the situation in part (a).

<a id="b6"></a>

A little more formally, suppose that at time t, task a<sub>1</sub> has time remaining r<sub>1</sub> and task a<sub>2</sub> has time remaining r<sub>2</sub>, where r<sub>1</sub> &lt; r<sub>2</sub>. The greedy choice is to run a<sub>1</sub> before a<sub>2</sub>. If a<sub>1</sub> runs before a<sub>2</sub>, then the average completion time for the two tasks is ((t +r<sub>1</sub>) +(t +r<sub>1</sub> +r<sub>2</sub>))/2 = (2t +2r<sub>1</sub> +r<sub>2</sub>)/2. If a<sub>2</sub> runs before a<sub>1</sub>, then the average completion time for the two tasks is ((t + r<sub>2</sub>) +(t + r<sub>2</sub> + r<sub>1</sub>))/2 = (2t + 2r<sub>2</sub> + r<sub>1</sub>)/2. Since r<sub>1</sub> &lt; r<sub>2</sub>, the first way gives a lower average completion time.
