# Solution to Exercise 15.1-5

Source pages 221–222 · [中文](../zh/clrs-sup-3-s-15-1-5.md) · [目录](../目录.md)

[Question](clrs-15-1.md#b46)

<a id="b0"></a>

We can no longer use the greedy algorithm to solve this problem. However, as we show, the problem still has an optimal substructure which allows us to formulate a dynamic programming solution. The analysis here follows closely the analysis of [Section 15.1](clrs-15-1.md) in the book. We define the value of a set of compatible events as the sum of values of events in that set. Let S<sub>ij</sub> be defined as in [Section 15.1](clrs-15-1.md). An <em>optimal solution</em> to S<sub>ij</sub> is a subset of mutually compatible events of S<sub>ij</sub> that has maximum value. Let A<sub>ij</sub> be an optimal solution to S<sub>ij</sub>. Suppose A<sub>ij</sub> includes an event a<sub>k</sub>. Let A<sub>ik</sub> and A<sub>kj</sub> be defined as in [Section 15.1](clrs-15-1.md). Thus, we have A<sub>ij</sub> = A<sub>ik</sub> ∪ {a<sub>k</sub>} ∪ A<sub>kj</sub>, and so the value of maximum-value set A<sub>ij</sub> is equal to the value of A<sub>ik</sub> plus the value of A<sub>kj</sub> plus v<sub>k</sub>.

<a id="b1"></a>

The usual cut-and-paste argument shows that the optimal solution A<sub>ij</sub> must also include optimal solutions to the two subproblems for S<sub>ik</sub> and S<sub>kj</sub>. If we could find a set A′<sub>kj</sub> of mutually compatible activities in S<sub>kj</sub> where the value of A′<sub>kj</sub> is greater than the value of A<sub>kj</sub>, then we could use A′<sub>kj</sub>, rather than A<sub>kj</sub>, in a solution to the subproblem for S<sub>ij</sub>. We would have constructed a set of mutually compatible activities with greater value than that of A<sub>ij</sub>, which contradicts the assumption that A<sub>ij</sub> is an optimal solution. A symmetric argument applies to the activities in S<sub>ik</sub>.

<a id="b2"></a>

Let us denote the value of an optimal solution for the set S<sub>ij</sub> by <em>value</em>\[i, j\]. Then, we would have the recurrence

<a id="b3"></a>

<em>value</em>\[i, j\] = <em>value</em>\[i, k\] + <em>value</em>\[k, j\] + v<sub>k</sub>.

<a id="b4"></a>

Of course, since we do not know that an optimal solution for the set S<sub>ij</sub> includes activity a<sub>k</sub>, we would have to examine all activities in S<sub>ij</sub> to find which one to choose, so that

<a id="b5"></a>

$$
\mathit{value}[i,j]=\begin{cases}0&\text{if }S_{ij}=\varnothing,\\\max\{\mathit{value}[i,k]+\mathit{value}[k,j]+v_k:a_k\in S_{ij}\}&\text{if }S_{ij}\ne\varnothing.\end{cases}
$$

<a id="b6"></a>

While implementing the recurrence, the tricky part is determining which activities are in the set S<sub>ij</sub>. If activity k is in S<sub>ij</sub>, then we must have i &lt; k &lt; j, which means that j − i ≥ 2, but we must also have that f<sub>i</sub> ≤ s<sub>k</sub> and f<sub>k</sub> ≤ s<sub>j</sub>. If we start k at j − 1 and decrement k, we can stop once k reaches i, but we can also stop once we find that f<sub>k</sub> ≤ f<sub>i</sub>, since then activities i + 1 through k cannot be compatible with activity i.

<a id="b7"></a>

We create two fictitious activities, a<sub>0</sub> with f<sub>0</sub> = 0 and a<sub>n+1</sub> with s<sub>n+1</sub> = ∞. We are interested in a maximum-size set A<sub>0, n+1</sub> of mutually compatible activities in S<sub>0, n+1</sub>. We’ll use tables <em>value</em>\[0: n + 1, 0: n + 1\], as in the recurrence, and <em>activity</em>\[0: n + 1, 0: n + 1\], where <em>activity</em>\[i, j\] is the activity k that we choose to put into A<sub>ij</sub>.

<a id="b8"></a>

We fill the tables in according to increasing difference j − i, which we denote by l in the pseudocode. Since S<sub>ij</sub> = ∅ if j − i &lt; 2, we initialize <em>value</em>\[i, i\] = 0 for all i and <em>value</em>\[i, i + 1\] = 0 for 0 ≤ i ≤ n. As in `RECURSIVE-ACTIVITY-SELECTOR` and `GREEDY-ACTIVITY-SELECTOR`, the start and finish times are given as arrays s and f, where we assume that the arrays already include the two fictitious activities and that the activities are sorted by monotonically increasing finish time. The array v specifies the value of each activity.

<a id="b9"></a>

```
MAX-VALUE-ACTIVITY-SELECTOR(s, f, v, n)
  let value[0 : n + 1, 0 : n + 1] and activity[0 : n + 1, 0 : n + 1] be new tables
  for i = 0 to n
    value[i, i] = 0
    value[i, i + 1] = 0
  value[n + 1, n + 1] = 0
  for l = 2 to n + 1
    for i = 0 to n − l + 1
      j = i + l
      value[i, j] = 0
      k = j − 1
      while f [i] < f [k]
        if f [i] ≤ s[k] and f [k] ≤ s[j] and
            value[i, k] + value[k, j] + v_{k} > value[i, j]
          value[i, j] = value[i, k] + value[k, j] + v_{k}
          activity[i, j] = k
        k = k − 1
  print “A maximum-value set of mutually compatible activities has value ”
      value[0, n + 1]
  print “The set contains ”
  PRINT-ACTIVITIES(value, activity, 0, n + 1)
```

<a id="b10"></a>

```
PRINT-ACTIVITIES(value, activity, i, j)
  if value[i, j] > 0
    k = activity[i, j]
    print k
    PRINT-ACTIVITIES(value, activity, i, k)
    PRINT-ACTIVITIES(value, activity, k, j)
```

<a id="b11"></a>

The `PRINT-ACTIVITIES` procedure recursively prints the set of activities placed into the optimal solution A<sub>ij</sub>. It first prints the activity k that achieved the maximum value of <em>value</em>\[i, j\], and then it recurses to print the activities in A<sub>ik</sub> and A<sub>kj</sub>. The recursion bottoms out when <em>value</em>\[i, j\] = 0, so that A<sub>ij</sub> = ∅.

<a id="b12"></a>

Whereas `GREEDY-ACTIVITY-SELECTOR` runs in Θ(n) time, the `MAX-VALUE-ACTIVITY-SELECTOR` procedure runs in O(n<sup>3</sup>) time.
