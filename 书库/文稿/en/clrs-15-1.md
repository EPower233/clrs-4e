# 15.1 An activity-selection problem

Source pages 553–563 · [中文](../zh/clrs-15-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-15-2.md#b0) · [Manual](clrs-sup-2-l-15-2.md#b0)

参校 · 中文第 3 版 · 16.1 活动选择问题 · 第 251 页

<a id="b0"></a>

Our first example is the problem of scheduling several competing activities that require exclusive use of a common resource, with a goal of selecting a maximum-size set of mutually compatible activities. Imagine that you are in charge of scheduling a conference room. You are presented with a set <em>S</em> = {<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>n</em></sub>} of <em>n</em> proposed <strong><em>activities</em></strong> that wish to reserve the conference room, and the room can serve only one activity at a time. Each activity <em>a</em><sub><em>i</em></sub> has a <strong><em>start time</em></strong> <em>s</em><sub><em>i</em></sub> and a <strong><em>finish time</em></strong> <em>f</em><sub><em>i</em></sub>, where 0 ≤ <em>s</em><sub><em>i</em></sub> &lt; <em>f</em><sub><em>i</em></sub> &lt; ∞. If selected, activity <em>a</em><sub><em>i</em></sub> takes place during the half-open time interval \[<em>s</em><sub><em>i</em></sub>, <em>f</em><sub><em>i</em></sub>). Activities <em>a</em><sub><em>i</em></sub> and <em>a</em><sub><em>j</em></sub> are <strong><em>compatible</em></strong> if the intervals \[<em>s</em><sub><em>i</em></sub>, <em>f</em><sub><em>i</em></sub>) and \[<em>s</em><sub><em>j</em></sub>, <em>f</em><sub><em>j</em></sub>) do not overlap. That is, <em>a</em><sub><em>i</em></sub> and <em>a</em><sub><em>j</em></sub> are compatible if <em>s</em><sub><em>i</em></sub> ≥ <em>f</em><sub><em>j</em></sub> or <em>s</em><sub><em>j</em></sub> ≥ <em>f</em><sub><em>i</em></sub>. (Assume that if your staff needs time to change over the room from one activity to the next, the changeover time is built into the intervals.) In the <strong><em>activity-selection problem</em></strong>, your goal is to select a maximum-size subset of mutually compatible activities. Assume that the activities are sorted in monotonically increasing order of finish time:

<a id="b1"></a>

$$
f_{1} \le  f_{2} \le  f_{3} \le  \cdots  \le  f_{n-1} \le  f_{n}.\tag{15.1}
$$

<a id="b2"></a>

(We’ll see later the advantage that this assumption provides.) For example, consider the set of activities in [Figure 15.1](clrs-15-1.md#b4). The subset {<em>a</em><sub>3</sub>, <em>a</em><sub>9</sub>, <em>a</em><sub>11</sub>} consists of mutually compatible activities. It is not a maximum subset, however, since the subset {<em>a</em><sub>1</sub>, <em>a</em><sub>4</sub>, <em>a</em><sub>8</sub>, <em>a</em><sub>11</sub>} is larger. In fact, {<em>a</em><sub>1</sub>, <em>a</em><sub>4</sub>, <em>a</em><sub>8</sub>, <em>a</em><sub>11</sub>} is a largest subset of mutually compatible activities, and another largest subset is {<em>a</em><sub>2</sub>, <em>a</em><sub>4</sub>, <em>a</em><sub>9</sub>, <em>a</em><sub>11</sub>}.

<a id="b3"></a>

We’ll see how to solve this problem, proceeding in several steps. First we’ll explore a dynamic-programming solution, in which you consider several choices when determining which subproblems to use in an optimal solution. We’ll then observe that you need to consider only one choice—the greedy choice—and that when you make the greedy choice, only one subproblem remains. Based on these observations, we’ll develop a recursive greedy algorithm to solve the activity-selection problem. Finally, we’ll complete the process of developing a greedy solution by converting the recursive algorithm to an iterative one. Although the steps we go through in this section are slightly more involved than is typical when developing a greedy algorithm, they illustrate the relationship between greedy algorithms and dynamic programming.

<a id="b4"></a>

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| s<sub>i</sub> | 1 | 3 | 0 | 5 | 3 | 5 | 6 | 7 | 8 | 2 | 12 |
| f<sub>i</sub> | 4 | 5 | 6 | 7 | 9 | 9 | 10 | 11 | 12 | 14 | 16 |

<a id="b5"></a>

<strong>[Figure 15.1](clrs-15-1.md#b4)</strong> A set {<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub>11</sub>} of activities. Activity <em>a</em><sub><em>i</em></sub> has start time <em>s</em><sub><em>i</em></sub> and finish time <em>f</em><sub><em>i</em></sub>.

<a id="b6"></a>

### The optimal substructure of the activity-selection problem

<a id="b7"></a>

Let’s verify that the activity-selection problem exhibits optimal substructure. Denote by <em>S</em><sub><em>ij</em></sub> the set of activities that start after activity <em>a</em><sub><em>i</em></sub> finishes and that finish before activity <em>a</em><sub><em>j</em></sub> starts. Suppose that you want to find a maximum set of mutually compatible activities in <em>S</em><sub><em>ij</em></sub>, and suppose further that such a maximum set is <em>A</em><sub><em>ij</em></sub>, which includes some activity <em>a</em><sub><em>k</em></sub>. By including <em>a</em><sub><em>k</em></sub> in an optimal solution, you are left with two subproblems: finding mutually compatible activities in the set <em>S</em><sub><em>ik</em></sub> (activities that start after activity <em>a</em><sub><em>i</em></sub> finishes and that finish before activity <em>a</em><sub><em>k</em></sub> starts) and finding mutually compatible activities in the set <em>S</em><sub><em>kj</em></sub> (activities that start after activity <em>a</em><sub><em>k</em></sub> finishes and that finish before activity <em>a</em><sub><em>j</em></sub> starts). Let <em>A</em><sub><em>ik</em></sub> = <em>A</em><sub><em>ij</em></sub> ∩ <em>S</em><sub><em>ik</em></sub> and <em>A</em><sub><em>kj</em></sub> = <em>A</em><sub><em>ij</em></sub> ∩ <em>S</em><sub><em>kj</em></sub>, so that <em>A</em><sub><em>ik</em></sub> contains the activities in <em>A</em><sub><em>ij</em></sub> that finish before <em>a</em><sub><em>k</em></sub> starts and <em>A</em><sub><em>kj</em></sub> contains the activities in <em>A</em><sub><em>ij</em></sub> that start after <em>a</em><sub><em>k</em></sub> finishes. Thus, we have <em>A</em><sub><em>ij</em></sub> = <em>A</em><sub><em>ik</em></sub> ∪ {<em>a</em><sub><em>k</em></sub>} ∪ <em>A</em><sub><em>kj</em></sub>, and so the maximum-size set <em>A</em><sub><em>ij</em></sub> of mutually compatible activities in <em>S</em><sub><em>ij</em></sub> consists of |<em>A</em><sub><em>ij</em></sub> | = |<em>A</em><sub><em>ik</em></sub>| + |<em>A</em><sub><em>kj</em></sub> | + 1 activities.

<a id="b8"></a>

The usual cut-and-paste argument shows that an optimal solution <em>A</em><sub><em>ij</em></sub> must also include optimal solutions to the two subproblems for <em>S</em><sub><em>ik</em></sub> and <em>S</em><sub><em>kj</em></sub>. If you could find a set A′<sub>kj</sub> of mutually compatible activities in <em>S</em><sub><em>kj</em></sub> where |A′<sub>kj</sub>| &gt; |A<sub>kj</sub>|, then you could use A′<sub>kj</sub>, rather than <em>A</em><sub><em>kj</em></sub>, in a solution to the subproblem for <em>S</em><sub><em>ij</em></sub>. You would have constructed a set of |A<sub>ik</sub>| + |A′<sub>kj</sub>| + 1 &gt; |A<sub>ik</sub>| + |A<sub>kj</sub>| + 1 = |A<sub>ij</sub>| mutually compatible activities, which contradicts the assumption that <em>A</em><sub><em>ij</em></sub> is an optimal solution. A symmetric argument applies to the activities in <em>S</em><sub><em>ik</em></sub>.

<a id="b9"></a>

This way of characterizing optimal substructure suggests that you can solve the activity-selection problem by dynamic programming. Let’s denote the size of an optimal solution for the set <em>S</em><sub><em>ij</em></sub> by <em>c</em>\[<em>i</em>, <em>j</em>\]. Then, the dynamic-programming approach gives the recurrence

<a id="b10"></a>

$$
c[i,\allowbreak  j] = c[i,\allowbreak  k] + c[k,\allowbreak  j] + 1.
$$

<a id="b11"></a>

Of course, if you do not know that an optimal solution for the set <em>S</em><sub><em>ij</em></sub> includes activity <em>a</em><sub><em>k</em></sub>, you must examine all activities in <em>S</em><sub><em>ij</em></sub> to find which one to choose, so that

<a id="b12"></a>

$$
c[i,j]=\begin{cases}0&\text{if }S_{ij}=\emptyset\,,\\\max\{c[i,k]+c[k,j]+1:a_k\in S_{ij}\}&\text{if }S_{ij}\ne\emptyset\,.\end{cases}\tag{15.2}
$$

<a id="b13"></a>

You can then develop a recursive algorithm and memoize it, or you can work bottom-up and fill in table entries as you go along. But you would be overlooking another important characteristic of the activity-selection problem that you can use to great advantage.

<a id="b14"></a>

### Making the greedy choice

<a id="b15"></a>

What if you could choose an activity to add to an optimal solution without having to first solve all the subproblems? That could save you from having to consider all the choices inherent in recurrence (15.2). In fact, for the activity-selection problem, you need to consider only one choice: the greedy choice.

<a id="b16"></a>

What is the greedy choice for the activity-selection problem? Intuition suggests that you should choose an activity that leaves the resource available for as many other activities as possible. Of the activities you end up choosing, one of them must be the first one to finish. Intuition says, therefore, choose the activity in <em>S</em> with the earliest finish time, since that leaves the resource available for as many of the activities that follow it as possible. (If more than one activity in <em>S</em> has the earliest finish time, then choose any such activity.) In other words, since the activities are sorted in monotonically increasing order by finish time, the greedy choice is activity <em>a</em><sub>1</sub>. Choosing the first activity to finish is not the only way to think of making a greedy choice for this problem. [Exercise 15.1-3](clrs-15-1.md#b43) asks you to explore other possibilities.

<a id="b17"></a>

Once you make the greedy choice, you have only one remaining subproblem to solve: finding activities that start after <em>a</em><sub>1</sub> finishes. Why don’t you have to consider activities that finish before <em>a</em><sub>1</sub> starts? Because <em>s</em><sub>1</sub> &lt; <em>f</em><sub>1</sub>, and because <em>f</em><sub>1</sub> is the earliest finish time of any activity, no activity can have a finish time less than or equal to <em>s</em><sub>1</sub>. Thus, all activities that are compatible with activity <em>a</em><sub>1</sub> must start after <em>a</em><sub>1</sub> finishes.

<a id="b18"></a>

Furthermore, we have already established that the activity-selection problem exhibits optimal substructure. Let <em>S</em><sub><em>k</em></sub> = {<em>a</em><sub><em>i</em></sub> ∈ <em>S</em> : <em>s</em><sub><em>i</em></sub> ≥ <em>f</em><sub><em>k</em></sub>} be the set of activities that start after activity <em>a</em><sub><em>k</em></sub> finishes. If you make the greedy choice of activity <em>a</em><sub>1</sub>, then <em>S</em><sub>1</sub> remains as the only subproblem to solve.[<sup>1</sup>](clrs-15-notes.md#b4) Optimal substructure says that if <em>a</em><sub>1</sub> belongs to an optimal solution, then an optimal solution to the original problem consists of activity <em>a</em><sub>1</sub> and all the activities in an optimal solution to the subproblem <em>S</em><sub>1</sub>.

<a id="b19"></a>

One big question remains: Is this intuition correct? Is the greedy choice—in which you choose the first activity to finish—always part of some optimal solution? The following theorem shows that it is.

<a id="b20"></a>

> <strong><em>Theorem 15.1</em></strong>

<a id="b21"></a>

Consider any nonempty subproblem <em>S</em><sub><em>k</em></sub>, and let <em>a</em><sub><em>m</em></sub> be an activity in <em>S</em><sub><em>k</em></sub> with the earliest finish time. Then <em>a</em><sub><em>m</em></sub> is included in some maximum-size subset of mutually compatible activities of <em>S</em><sub><em>k</em></sub>.

<a id="b22"></a>

<strong><em>Proof</em></strong> Let <em>A</em><sub><em>k</em></sub> be a maximum-size subset of mutually compatible activities in <em>S</em><sub><em>k</em></sub>, and let <em>a</em><sub><em>j</em></sub> be the activity in <em>A</em><sub><em>k</em></sub> with the earliest finish time. If <em>a</em><sub><em>j</em></sub> = <em>a</em><sub><em>m</em></sub>, we are done, since we have shown that <em>a</em><sub><em>m</em></sub> belongs to some maximum-size subset of mutually compatible activities of <em>S</em><sub><em>k</em></sub>. If <em>a</em><sub><em>j</em></sub> ≠ <em>a</em><sub><em>m</em></sub>, let the set A′<sub>k</sub> = (A<sub>k</sub> − {a<sub>j</sub>}) ∪ {a<sub>m</sub>} be <em>A</em><sub><em>k</em></sub> but substituting <em>a</em><sub><em>m</em></sub> for <em>a</em><sub><em>j</em></sub>. The activities in A′<sub>k</sub> are compatible, which follows because the activities in <em>A</em><sub><em>k</em></sub> are compatible, <em>a</em><sub><em>j</em></sub> is the first activity in <em>A</em><sub><em>k</em></sub> to finish, and <em>f</em><sub><em>m</em></sub> ≤ <em>f</em><sub><em>j</em></sub>. Since |A′<sub>k</sub>| = |A<sub>k</sub>|, we conclude that A′<sub>k</sub> is a maximum-size subset of mutually compatible activities of <em>S</em><sub><em>k</em></sub>, and it includes <em>a</em><sub><em>m</em></sub>. ▪

<a id="b23"></a>

Although you might be able to solve the activity-selection problem with dynamic programming, [Theorem 15.1](clrs-15-1.md#b20) says that you don’t need to. Instead, you can repeatedly choose the activity that finishes first, keep only the activities compatible with this activity, and repeat until no activities remain. Moreover, because you always choose the activity with the earliest finish time, the finish times of the activities that you choose must strictly increase. You can consider each activity just once overall, in monotonically increasing order of finish times.

<a id="b24"></a>

An algorithm to solve the activity-selection problem does not need to work bottom-up, like a table-based dynamic-programming algorithm. Instead, it can work top-down, choosing an activity to put into the optimal solution that it constructs and then solving the subproblem of choosing activities from those that are compatible with those already chosen. Greedy algorithms typically have this top-down design: make a choice and then solve a subproblem, rather than the bottom-up technique of solving subproblems before making a choice.

<a id="b25"></a>

### A recursive greedy algorithm

<a id="b26"></a>

Now that you know you can bypass the dynamic-programming approach and instead use a top-down, greedy algorithm, let’s see a straightforward, recursive procedure to solve the activity-selection problem. The procedure [RECURSIVE-ACTIVITY-SELECTOR](clrs-15-1.md#b27) takes the start and finish times of the activities, represented as arrays <em>s</em> and <em>f</em>,[<sup>2</sup>](clrs-15-notes.md#b5) the index <em>k</em> that defines the subproblem <em>S</em><sub><em>k</em></sub> it is to solve, and the size <em>n</em> of the original problem. It returns a maximum-size set of mutually compatible activities in <em>S</em><sub><em>k</em></sub>. The procedure assumes that the <em>n</em> input activities are already ordered by monotonically increasing finish time, according to equation (15.1). If not, you can first sort them into this order in <em>O</em>(<em>n</em> lg <em>n</em>) time, breaking ties arbitrarily. In order to start, add the fictitious activity <em>a</em><sub>0</sub> with <em>f</em><sub>0</sub> = 0, so that subproblem <em>S</em><sub>0</sub> is the entire set of activities <em>S</em>. The initial call, which solves the entire problem, is RECURSIVE-ACTIVITY-SELECTOR (<em>s</em>, <em>f</em>, 0, <em>n</em>).

<a id="b27"></a>

```
RECURSIVE-ACTIVITY-SELECTOR (s, f, k, n)
1  m = k + 1
2  while m ≤ n and s[m] < f [k]   // find the first activity in S_{k} to finish
3      m = m + 1
4  if m ≤ n
5      return {a_{m}} ∪ RECURSIVE-ACTIVITY-SELECTOR (s, f, m, n)
6  else return ∅
```

<a id="b28"></a>

[Figure 15.2](clrs-15-1.md#b32) shows how the algorithm operates on the activities in [Figure 15.1](clrs-15-1.md#b4). In a given recursive call RECURSIVE-ACTIVITY-SELECTOR (<em>s</em>, <em>f</em>, <em>k</em>, <em>n</em>), the <strong>while</strong> loop of lines 2–3 looks for the first activity in <em>S</em><sub><em>k</em></sub> to finish. The loop examines <em>a</em><sub><em>k</em>+1</sub>, <em>a</em><sub><em>k</em>+2</sub>, … , <em>a</em><sub><em>n</em></sub>, until it finds the first activity <em>a</em><sub><em>m</em></sub> that is compatible with <em>a</em><sub><em>k</em></sub>, which means that <em>s</em><sub><em>m</em></sub> ≥ <em>f</em><sub><em>k</em></sub>. If the loop terminates because it finds such an activity, line 5 returns the union of {<em>a</em><sub><em>m</em></sub>} and the maximum-size subset of <em>S</em><sub><em>m</em></sub> returned by the recursive call RECURSIVE-ACTIVITY-SELECTOR (<em>s</em>, <em>f</em>, <em>m</em>, <em>n</em>). Alternatively, the loop may terminate because <em>m</em> &gt; <em>n</em>, in which case the procedure has examined all activities in <em>S</em><sub><em>k</em></sub> without finding one that is compatible with <em>a</em><sub><em>k</em></sub>. In this case, <em>S</em><sub><em>k</em></sub> = ∅, and so line 6 returns ∅.

<a id="b29"></a>

Assuming that the activities have already been sorted by finish times, the running time of the call RECURSIVE-ACTIVITY-SELECTOR (<em>s</em>, <em>f</em>, 0, <em>n</em>) is Θ(<em>n</em>). To see why, observe that over all recursive calls, each activity is examined exactly once in the <strong>while</strong> loop test of line 2. In particular, activity <em>a</em><sub><em>i</em></sub> is examined in the last call made in which <em>k</em> &lt; <em>i</em>.

<a id="b30"></a>

### An iterative greedy algorithm

<a id="b31"></a>

The recursive procedure can be converted to an iterative one because the procedure RECURSIVE-ACTIVITY-SELECTOR is almost “tail recursive” (see [Problem 7-5](clrs-7-problems.md#b38)): it ends with a recursive call to itself followed by a union operation. It is usually a straightforward task to transform a tail-recursive procedure to an iterative form. In fact, some compilers for certain programming languages perform this task automatically.

<a id="b32"></a>

![Figure 15.2 The operation of RECURSIVE-ACTIVITY-SELECTOR on the 11 activities from](../../assets/credB1/fig-15-2-en.svg)

<a id="b33"></a>

<strong>[Figure 15.2](clrs-15-1.md#b32)</strong> The operation of RECURSIVE-ACTIVITY-SELECTOR on the 11 activities from [Figure 15.1](clrs-15-1.md#b4). Activities considered in each recursive call appear between horizontal lines. The fictitious activity <em>a</em><sub>0</sub> finishes at time 0, and the initial call RECURSIVE-ACTIVITY-SELECTOR (<em>s</em>, <em>f</em>, 0, 11), selects activity <em>a</em><sub>1</sub>. In each recursive call, the activities that have already been selected are blue, and the activity shown in tan is being considered. If the starting time of an activity occurs before the finish time of the most recently added activity (the arrow between them points left), it is rejected. Otherwise (the arrow points directly up or to the right), it is selected. The last recursive call, RECURSIVE-ACTIVITY-SELECTOR (<em>s</em>, <em>f</em>, 11, 11), returns ∅. The resulting set of selected activities is {<em>a</em><sub>1</sub>, <em>a</em><sub>4</sub>, <em>a</em><sub>8</sub>, <em>a</em><sub>11</sub>}.

<a id="b34"></a>

The procedure GREEDY-ACTIVITY-SELECTOR is an iterative version of the procedure RECURSIVE-ACTIVITY-SELECTOR. It, too, assumes that the input activities are ordered by monotonically increasing finish time. It collects selected activities into a set <em>A</em> and returns this set when it is done.

<a id="b35"></a>

```
GREEDY-ACTIVITY-SELECTOR (s, f, n)
1  A = {a₁}
2  k = 1
3  for m = 2 to n
4      if s[m] ≥ f [k]   // is a_{m} in S_{k}?
5          A = A ∪ {a_{m}}   // yes, so choose it
6          k = m   // and continue from there
7  return A
```

<a id="b36"></a>

The procedure works as follows. The variable <em>k</em> indexes the most recent addition to <em>A</em>, corresponding to the activity <em>a</em><sub><em>k</em></sub> in the recursive version. Since the procedure considers the activities in order of monotonically increasing finish time, <em>f</em><sub><em>k</em></sub> is always the maximum finish time of any activity in <em>A</em>. That is,

<a id="b37"></a>

$$
f_{k} = \max  \{ f_{i} : a_{i} \in  A\} .\tag{15.3}
$$

<a id="b38"></a>

Lines 1–2 select activity <em>a</em><sub>1</sub>, initialize <em>A</em> to contain just this activity, and initialize <em>k</em> to index this activity. The <strong>for</strong> loop of lines 3–6 finds the earliest activity in <em>S</em><sub><em>k</em></sub> to finish. The loop considers each activity <em>a</em><sub><em>m</em></sub> in turn and adds <em>a</em><sub><em>m</em></sub> to <em>A</em> if it is compatible with all previously selected activities. Such an activity is the earliest in <em>S</em><sub><em>k</em></sub> to finish. To see whether activity <em>a</em><sub><em>m</em></sub> is compatible with every activity currently in <em>A</em>, it suffices by equation (15.3) to check (in line 4) that its start time <em>s</em><sub><em>m</em></sub> is not earlier than the finish time <em>f</em><sub><em>k</em></sub> of the activity most recently added to <em>A</em>. If activity <em>a</em><sub><em>m</em></sub> is compatible, then lines 5–6 add activity <em>a</em><sub><em>m</em></sub> to <em>A</em> and set <em>k</em> to <em>m</em>. The set <em>A</em> returned by the call GREEDY-ACTIVITY-SELECTOR (<em>s</em>, <em>f</em>) is precisely the set returned by the initial call RECURSIVE-ACTIVITY-SELECTOR (<em>s</em>, <em>f</em>, 0, <em>n</em>).

<a id="b39"></a>

Like the recursive version, GREEDY-ACTIVITY-SELECTOR schedules a set of <em>n</em> activities in Θ(<em>n</em>) time, assuming that the activities were already sorted initially by their finish times.

<a id="b40"></a>

### Exercises

<a id="b41"></a>

<strong>15.1-1</strong> Give a dynamic-programming algorithm for the activity-selection problem, based on recurrence (15.2). Have your algorithm compute the sizes <em>c</em>\[<em>i</em>, <em>j</em>\] as defined above and also produce the maximum-size subset of mutually compatible activities. Assume that the inputs have been sorted as in equation (15.1). Compare the running time of your solution to the running time of GREEDY-ACTIVITY-SELECTOR.

[Solution](clrs-sup-3-s-15-1-1.md#b0) · [Manual](clrs-sup-2-s-15-1-1.md#b0)

<a id="b42"></a>

<strong>15.1-2</strong> Suppose that instead of always selecting the first activity to finish, you instead select the last activity to start that is compatible with all previously selected activities. Describe how this approach is a greedy algorithm, and prove that it yields an optimal solution.

[Solution](clrs-sup-3-s-15-1-2.md#b0) · [Manual](clrs-sup-2-s-15-1-2.md#b0)

<a id="b43"></a>

<strong>15.1-3</strong> Not just any greedy approach to the activity-selection problem produces a maximum-size set of mutually compatible activities. Give an example to show that the approach of selecting the activity of least duration from among those that are compatible with previously selected activities does not work. Do the same for the approaches of always selecting the compatible activity that overlaps the fewest other remaining activities and always selecting the compatible remaining activity with the earliest start time.

[Solution](clrs-sup-3-s-15-1-3.md#b0) · [Manual](clrs-sup-2-s-15-1-3.md#b0)

<a id="b44"></a>

<strong>15.1-4</strong> You are given a set of activities to schedule among a large number of lecture halls, where any activity can take place in any lecture hall. You wish to schedule all the activities using as few lecture halls as possible. Give an efficient greedy algorithm to determine which activity should use which lecture hall.

[Solution](clrs-sup-3-s-15-1-4.md#b0) · [Manual](clrs-sup-2-s-15-1-4.md#b0)

<a id="b45"></a>

(This problem is also known as the <strong><em>interval-graph coloring problem</em></strong>. It is modeled by an interval graph whose vertices are the given activities and whose edges connect incompatible activities. The smallest number of colors required to color every vertex so that no two adjacent vertices have the same color corresponds to finding the fewest lecture halls needed to schedule all of the given activities.)

<a id="b46"></a>

<strong>15.1-5</strong> Consider a modification to the activity-selection problem in which each activity <em>a</em><sub><em>i</em></sub> has, in addition to a start and finish time, a value <em>v</em><sub><em>i</em></sub>. The objective is no longer to maximize the number of activities scheduled, but instead to maximize the total value of the activities scheduled. That is, the goal is to choose a set <em>A</em> of compatible activities such that ∑<sub>a<sub>k</sub>∈A</sub> v<sub>k</sub> is maximized. Give a polynomial-time algorithm for this problem.

[Solution](clrs-sup-3-s-15-1-5.md#b0) · [Manual](clrs-sup-2-s-15-1-5.md#b0)
