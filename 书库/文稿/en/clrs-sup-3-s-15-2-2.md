# Solution to Exercise 15.2-2

Source pages 223–224 · [中文](../zh/clrs-sup-3-s-15-2-2.md) · [目录](../目录.md)

[Question](clrs-15-2.md#b34)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

The solution is based on the optimal-substructure observation in the text: Let i be the highest-numbered item in an optimal solution S for W pounds and items 1, …, n. Then S′ = S − {i} must be an optimal solution for W − w<sub>i</sub> pounds and items 1, …, i − 1, and the value of the solution S is v<sub>i</sub> plus the value of the subproblem solution S′.

<a id="b2"></a>

We can express this relationship in the following formula: Define c\[i, w\] to be the value of the solution for items 1, …, i and maximum weight w. Then

<a id="b3"></a>

$$
c[i,w]=\begin{cases} 0&\text{if }i=0\text{ or }w=0,\\ c[i-1,w]&\text{if }w_i>w,\\ \max\{v_i+c[i-1,w-w_i],c[i-1,w]\}&\text{if }i>0\text{ and }w\ge w_i. \end{cases}
$$

<a id="b4"></a>

The last case says that the value of a solution for i items either includes item i, in which case it is v<sub>i</sub> plus a subproblem solution for i − 1 items and the weight excluding w<sub>i</sub>, or doesn’t include item i, in which case it is a subproblem solution for i − 1 items and the same weight. That is, if the thief picks item i, then v<sub>i</sub> value is added, and the thief can choose from items 1, …, i − 1 up to the weight limit w − w<sub>i</sub>, gaining c\[i − 1, w − w<sub>i</sub>\] additional value. On the other hand, if the thief decides not to take item i, then choices remain from items 1, …, i − 1 up to the weight limit w, giving c\[i − 1, w\] value. The better of these two choices should be made.

<a id="b5"></a>

The algorithm takes as inputs the maximum weight W, the number n of items, and the two sequences v = ⟨v<sub>1</sub>, v<sub>2</sub>, …, v<sub>n</sub>⟩ and w = ⟨w<sub>1</sub>, w<sub>2</sub>, …, w<sub>n</sub>⟩. It stores the c\[i, j\] values in a table c\[0: n, 0: W\] whose entries are computed in row-major order. (That is, the first row of c is filled in from left to right, then the second row, and so on.) At the end of the computation, c\[n, W\] contains the maximum value the thief can take.

<a id="b6"></a>

```
DYNAMIC-0-1-KNAPSACK(v, w, n, W)
  let c[0 : n, 0 : W] be a new array
  for w = 0 to W
    c[0, w] = 0
  for i = 1 to n
    c[i, 0] = 0
    for w = 1 to W
      if w_{i} ≤ w and v_{i} + c[i − 1, w − w_{i}] > c[i − 1, w]
        c[i, w] = v_{i} + c[i − 1, w − w_{i}]
      else c[i, w] = c[i − 1, w]
```

<a id="b7"></a>

We can use the c table to deduce the set of items to take by starting at c\[n, W\] and tracing where the optimal values came from. If c\[i, w\] = c\[i − 1, w\], then item i is not part of the solution, and we continue tracing with c\[i − 1, w\]. Otherwise item i is part of the solution, and we continue tracing with c\[i − 1, w − w<sub>i</sub>\].

<a id="b8"></a>

The above algorithm takes Θ(nW) time total:

<a id="b9"></a>

- Θ(nW) to fill in the c table: (n + 1) ⋅(W + 1) entries, each requiring Θ(1) time to compute.

<a id="b10"></a>

- O(n) time to trace the solution (since it starts in row n of the table and moves up one row at each step).
