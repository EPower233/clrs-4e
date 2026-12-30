# Problems

Source pages 590–591 · [中文](../zh/clrs-15-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>15-1 Coin changing</em></strong>

[Solution](clrs-sup-3-s-15-1.md#b0) · [Manual](clrs-sup-2-s-15-1.md#b0)

<a id="b1"></a>

Consider the problem of making change for <em>n</em> cents using the smallest number of coins. Assume that each coin’s value is an integer.

<a id="b2"></a>

<strong><em>a.</em></strong> Describe a greedy algorithm to make change consisting of quarters, dimes, nickels, and pennies. Prove that your algorithm yields an optimal solution.

<a id="b3"></a>

<strong><em>b.</em></strong> Suppose that the available coins are in denominations that are powers of <em>c</em>: the denominations are <em>c</em><sup>0</sup>, <em>c</em><sup>1</sup>, … , <em>c</em><sup><em>k</em></sup> for some integers <em>c &gt;</em> 1 and <em>k</em> ≥ 1. Show that the greedy algorithm always yields an optimal solution.

<a id="b4"></a>

<strong><em>c.</em></strong> Give a set of coin denominations for which the greedy algorithm does not yield an optimal solution. Your set should include a penny so that there is a solution for every value of <em>n</em>.

<a id="b5"></a>

<strong><em>d.</em></strong> Give an <em>O</em>(<em>nk</em>)-time algorithm that makes change for any set of <em>k</em> different coin denominations using the smallest number of coins, assuming that one of the coins is a penny.

<a id="b6"></a>

<strong><em>15-2 Scheduling to minimize average completion time</em></strong>

[Solution](clrs-sup-3-s-15-2.md#b0) · [Manual](clrs-sup-2-s-15-2.md#b0)

<a id="b7"></a>

You are given a set <em>S</em> = {<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>n</em></sub>} of tasks, where task <em>a</em><sub><em>i</em></sub> requires <em>p</em><sub><em>i</em></sub> units of processing time to complete. Let <em>C</em><sub><em>i</em></sub> be the <strong><em>completion time</em></strong> of task <em>a</em><sub><em>i</em></sub>, that is, the time at which task <em>a</em><sub><em>i</em></sub> completes processing. Your goal is to minimize the average completion time, that is, to minimize (1/n) ∑<sub>i=1</sub><sup>n</sup> C<sub>i</sub>. For example, suppose that there are two tasks <em>a</em><sub>1</sub> and <em>a</em><sub>2</sub> with <em>p</em><sub>1</sub> = 3 and <em>p</em><sub>2</sub> = 5, and consider the schedule in which <em>a</em><sub>2</sub> runs first, followed by <em>a</em><sub>1</sub>. Then we have <em>C</em><sub>2</sub> = 5, <em>C</em><sub>1</sub> = 8, and the average completion time is (5 + 8)/2 = 6.5. If task <em>a</em><sub>1</sub> runs first, however, then we have <em>C</em><sub>1</sub> = 3, <em>C</em><sub>2</sub> = 8, and the average completion time is (3 + 8)/2 = 5.5.

<a id="b8"></a>

<strong><em>a.</em></strong> Give an algorithm that schedules the tasks so as to minimize the average completion time. Each task must run nonpreemptively, that is, once task <em>a</em><sub><em>i</em></sub> starts, it must run continuously for <em>p</em><sub><em>i</em></sub> units of time until it is done. Prove that your algorithm minimizes the average completion time, and analyze the running time of your algorithm.

<a id="b9"></a>

<strong><em>b.</em></strong> Suppose now that the tasks are not all available at once. That is, each task cannot start until its <strong><em>release time</em></strong> <em>b</em><sub><em>i</em></sub>. Suppose also that tasks may be <strong><em>preempted</em></strong>, so that a task can be suspended and restarted at a later time. For example, a task <em>a</em><sub><em>i</em></sub> with processing time <em>p</em><sub><em>i</em></sub> = 6 and release time <em>b</em><sub><em>i</em></sub> = 1 might start running at time 1 and be preempted at time 4. It might then resume at time 10 but be preempted at time 11, and it might finally resume at time 13 and complete at time 15. Task <em>a</em><sub><em>i</em></sub> has run for a total of 6 time units, but its running time has been divided into three pieces. Give an algorithm that schedules the tasks so as to minimize the average completion time in this new scenario. Prove that your algorithm minimizes the average completion time, and analyze the running time of your algorithm.
