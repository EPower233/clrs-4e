# Solution to Exercise 15.2-5

Source pages 224–225 · [中文](../zh/clrs-sup-3-s-15-2-5.md) · [目录](../目录.md)

[Question](clrs-15-2.md#b38)

<a id="b0"></a>

A simple greedy algorithm solves the problem. The following procedure takes as input a set P = {x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>} of points on the real line and returns a set S, which is the smallest set of unit-length closed intervals that contains all the points in P. Because P is a set, we assume that the x<sub>i</sub> values are unique.

<a id="b1"></a>

```
FIND-UNIT-INTERVALS(P)
  sort the set P so that x₁ < x₂ < ⋯ < x_{n}
  S = ∅
  i = 1
  while i ≤ n // consider the points in order
    create a unit interval z = [z′, z′′], where z′ = x_{i} and z′′ = x_{i} + 1
    S = S ∪ {z}
    i = i + 1
    while i ≤ n and x_{i} ≤ z′′ // see which other points z contains
      i = i + 1
  return S
```

<a id="b2"></a>

To prove that this algorithm returns an optimal set of unit intervals, we need to prove optimal substructure and the greedy-choice property.

<a id="b3"></a>

Optimal substructure follows from the usual cut-and-paste argument. Let’s characterize a subproblem as taking x<sub>i</sub>, x<sub>i +1</sub>, …, x<sub>j</sub>, where the points are consecutive after sorting, so that the original problem is x<sub>1</sub>, …, x<sub>n</sub>. Suppose that an optimal choice is an interval that covers the k points x<sub>r</sub>, x<sub>r +1</sub>, …, x<sub>r +k</sub>. That leaves the subproblems x<sub>i</sub>, …, x<sub>r −1</sub> and x<sub>r +k +1</sub>, …, x<sub>j</sub>. Optimal substructure says that an optimal solution to the x<sub>i</sub>, …, x<sub>j</sub> problem includes optimal solutions to these two subproblems. If an optimal solution to the x<sub>i</sub>, …, x<sub>j</sub> subproblem included a solution to the x<sub>i</sub>, …, x<sub>r −1</sub> subproblem with m unit-length intervals, and an <em>optimal</em> solution to the x<sub>i</sub>, …, x<sub>r −1</sub> subproblem had m′ &lt; m intervals, then we could substitute the solution with m′ intervals in the optimal solution for the x<sub>i</sub>, …, x<sub>j</sub> subproblem and get a solution with fewer intervals. A similar argument holds for the x<sub>r +k +1</sub>, …, x<sub>j</sub> subhproblem.

<a id="b4"></a>

To show the greedy-choice property, we are considering only subproblems for the points x<sub>i</sub>, …, x<sub>n</sub>. We want to show that the interval z = \[x<sub>i</sub>, x<sub>i</sub> + 1\] is included in some optimal solution. An optimal set S′ of intervals must contain x<sub>i</sub>, and so there must be an interval y = \[y′, y′′\] in S′ such that y′ ≤ x<sub>i</sub> ≤ y′′. If y′ = x<sub>i</sub>, then y = z, and we’re done. Otherwise, let S = S′ − {y} ∪ {z}. Set S contains the same number of intervals as S′, and any point of x<sub>i</sub>, …, x<sub>n</sub> contained in y is also contained in z, so that S contains all the points in x<sub>i</sub>, …, x<sub>n</sub>. Therefore, S is optimal.

<a id="b5"></a>

The running time is O(n lg n), dominated by the time to sort the points. The two nested <strong>while</strong> loops consider each point once.
