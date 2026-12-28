# Problems

Source pages 1055–1058 · [中文](../zh/clrs-27-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>27-1 Cow-path problem</em></strong>

<a id="b1"></a>

The Appalachian Trail (AT) is a marked hiking trail in the eastern United States extending between Springer Mountain in Georgia and Mount Katahdin in Maine. The trail is about 2,190 miles long. You decide that you are going to hike the AT from Georgia to Maine and back. You plan to learn more about algorithms while on the trail, and so you bring along your copy of <em>Introduction to Algorithms</em> in your backpack.[<sup>2</sup>](clrs-27-notes.md#b6) You have already read through this chapter before starting out. Because the beauty of the trail distracts you, you forget about reading this book until you have reached Maine and hiked halfway back to Georgia. At that point, you decide that you have already seen the trail and want to continue reading the rest of the book, starting with [Chapter 28](clrs-28.md). Unfortunately, you find that the book is no longer in your pack. You must have left it somewhere along the trail, but you don’t know where. It could be anywhere between Georgia and Maine. You want to find the book, but now that you have learned something about online algorithms, you want your algorithm for finding it to have a good competitive ratio. That is, no matter where the book is, if its distance from you is <em>x</em> miles away, you would like to be sure that you do not walk more than <em>cx</em> miles to find it, for some constant <em>c</em>. You do not know <em>x</em>, though you may assume that <em>x</em> ≥ 1.[<sup>3</sup>](clrs-27-notes.md#b7)

<a id="b2"></a>

What algorithm should you use, and what constant <em>c</em> can you prove bounds the total distance <em>cx</em> that you would have to walk? Your algorithm should work for a trail of any length, not just the 2,190-mile-long AT.

<a id="b3"></a>

<strong><em>27-2 Online scheduling to minimize average completion time</em></strong>

<a id="b4"></a>

[Problem 15-2](clrs-15-problems.md#b6) discusses scheduling to minimize average completion time on one machine, without release times and preemption and with release times and preemption. Now you will develop an online algorithm for nonpreemptively scheduling a set of tasks with release times. Suppose you are given a set <em>S</em> = {<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>n</em></sub>} of tasks, where task <em>a</em><sub><em>i</em></sub> has <strong><em>release time</em></strong> <em>r</em><sub><em>i</em></sub>, before which it cannot start, and requires <em>p</em><sub><em>i</em></sub> units of processing time to complete once it has started. You have one computer on which to run the tasks. Tasks cannot be <strong><em>preempted</em></strong>, which is to say that once started, a task must run to completion without interruption. (See [Problem 15-2](clrs-15-problems.md#b6) on page 446 for a more detailed description of this problem.) Given a schedule, let <em>C</em><sub><em>i</em></sub> be the <strong><em>completion time</em></strong> of task <em>a</em><sub><em>i</em></sub>, that is, the time at which task <em>a</em><sub><em>i</em></sub> completes processing. Your goal is to find a schedule that minimizes the average completion time, that is, to minimize (1/n) ∑<sub>i=1</sub><sup>n</sup> C<sub>i</sub>.

<a id="b5"></a>

In the online version of this problem, you learn about task <em>i</em> only when it arrives at its release time <em>r</em><sub><em>i</em></sub>, and at that point, you know its processing time <em>p</em><sub><em>i</em></sub>. The offline version of this problem is NP-hard (see [Chapter 34](clrs-34.md)), but you will develop a 2-competitive online algorithm.

<a id="b6"></a>

<strong><em>a.</em></strong> Show that, if there are release times, scheduling by shortest processing time (when the machine becomes idle, start the already released task with the smallest processing time that has not yet run) is not <em>d</em>-competitive for any constant <em>d</em>.

<a id="b7"></a>

In order to develop an online algorithm, consider the preemptive version of this problem, which is discussed in [Problem 15-2](clrs-15-problems.md#b6)(b). One way to schedule is to run the tasks according to the shortest remaining processing time (SRPT) order. That is, at any point, the machine is running the available task with the smallest amount of remaining processing time.

<a id="b8"></a>

<strong><em>b.</em></strong> Explain how to run SRPT as an online algorithm.

<a id="b9"></a>

<strong><em>c.</em></strong> Suppose that you run SRPT and obtain completion times C<sub>1</sub><sup>P</sup>, …, C<sub>n</sub><sup>P</sup>. Show that

<a id="b10"></a>

$$
\sum_{i=1}^n C_i^P\le\sum_{i=1}^n C_i^*,
$$

<a id="b11"></a>

where the C<sub>i</sub><sup>\*</sup> are the completion times in an optimal nonpreemptive schedule.

<a id="b12"></a>

Consider the (offline) algorithm COMPLETION-TIME-SCHEDULE.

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

<strong><em>d.</em></strong> Prove that C<sub>i</sub><sup>P</sup> ≥ max {∑<sub>j=1</sub><sup>i</sup> p<sub>j</sub>, max {r<sub>j</sub> : j ≤ i}} for <em>i</em> = 1, … , <em>n</em>.

<a id="b15"></a>

<strong><em>e.</em></strong> Prove that C<sub>i</sub> ≤ max {r<sub>j</sub> : j ≤ i} + ∑<sub>j=1</sub><sup>i</sup> p<sub>j</sub> for <em>i</em> = 1, … , <em>n</em>.

<a id="b16"></a>

<strong><em>f.</em></strong> Algorithm COMPLETION-TIME-SCHEDULE is an offline algorithm. Explain how to modify it to produce an online algorithm.

<a id="b17"></a>

<strong><em>g.</em></strong> Combine parts (c)–(f) to show that the online version of COMPLETION-TIME-SCHEDULE is 2-competitive.
