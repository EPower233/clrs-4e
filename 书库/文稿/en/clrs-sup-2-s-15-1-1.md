# Solution to Exercise 15.1-1

Source pages 397–398 · [中文](../zh/clrs-sup-2-s-15-1-1.md) · [目录](../目录.md)

[Question](clrs-15-1.md#b41)

<a id="b0"></a>

The tricky part is determining which activities are in the set S<sub>ij</sub>. If activity k is in S<sub>ij</sub>, then we must have i &lt; k &lt; j, which means that j − i ≥ 2, but we must also have that f<sub>i</sub> ≤ s<sub>k</sub> and f<sub>k</sub> ≤ s<sub>j</sub>. If we start k at j − 1 and decrement k, we can stop once k reaches i, but we can also stop once we find that f<sub>k</sub> ≤ f<sub>i</sub>, since then activities i + 1 through k cannot be compatible with activity i.

<a id="b1"></a>

We create two fictitious activities, a<sub>0</sub> with f<sub>0</sub> = 0 and a<sub>n+1</sub> with s<sub>n+1</sub> = ∞. We are interested in a maximum-size set A<sub>0, n+1</sub> of mutually compatible activities in S<sub>0, n+1</sub>. We’ll use tables c\[0: n + 1, 0: n + 1\], as in recurrence (15.2) (so that c\[i, j\] = |A<sub>ij</sub>|), and <em>activity</em>\[0: n + 1, 0: n + 1\], where <em>activity</em>\[i, j\] is the activity k that we choose to put into A<sub>ij</sub>.

<a id="b2"></a>

We fill the tables in according to increasing difference j − i, which we denote by l in the pseudocode. Since S<sub>ij</sub> = ∅ if j − i &lt; 2, we initialize c\[i, i\] = 0 for all i and c\[i, i + 1\] = 0 for 0 ≤ i ≤ n. As in `RECURSIVE-ACTIVITY-SELECTOR` and `GREEDY-ACTIVITY-SELECTOR`, the start and finish times are given as arrays s and f, where we assume that the arrays already include the two fictitious activities and that the activities are sorted by monotonically increasing finish time.

<a id="b3"></a>

```
DYNAMIC-ACTIVITY-SELECTOR(s, f, n)
  let c[0 : n + 1, 0 : n + 1] and activity[0 : n + 1, 0 : n + 1] be new tables
  for i = 0 to n
    c[i, i] = 0
    c[i, i + 1] = 0
  c[n + 1, n + 1] = 0
  for l = 2 to n + 1
    for i = 0 to n − l + 1
      j = i + l
      c[i, j] = 0
      k = j − 1
      while f [i] < f [k]
        if f [i] ≤ s[k] and f [k] ≤ s[j] and c[i, k] + c[k, j] + 1 > c[i, j]
          c[i, j] = c[i, k] + c[k, j] + 1
          activity[i, j] = k
        k = k − 1
  print “A maximum-size set of mutually compatible activities
      has size ” c[0, n + 1]
  print “The set contains ”
  PRINT-ACTIVITIES(c, activity, 0, n + 1)
```

<a id="b4"></a>

```
PRINT-ACTIVITIES(c, activity, i, j)
  if c[i, j] > 0
    k = activity[i, j]
    print k
    PRINT-ACTIVITIES(c, activity, i, k)
    PRINT-ACTIVITIES(c, activity, k, j)
```

<a id="b5"></a>

The `PRINT-ACTIVITIES` procedure recursively prints the set of activities placed into the optimal solution A<sub>ij</sub>. It first prints the activity k that achieved the maximum value of c\[i, j\], and then it recurses to print the activities in A<sub>ik</sub> and A<sub>kj</sub>. The recursion bottoms out when c\[i, j\] = 0, so that A<sub>ij</sub> = ∅.

<a id="b6"></a>

Whereas `GREEDY-ACTIVITY-SELECTOR` runs in Θ(n) time, the `DYNAMIC-ACTIVITY-SELECTOR` procedure runs in O(n<sup>3</sup>) time.
