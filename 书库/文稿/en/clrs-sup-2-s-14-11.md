# Solution to Problem 14-11

Source pages 377–380 · [中文](../zh/clrs-sup-2-s-14-11.md) · [目录](../目录.md)

[Question](clrs-14-problems.md#b56)

<a id="b0"></a>

We state the subproblem (k, s) as “What is the cheapest way to satisfy all the demands of months k, …, n when starting with a surplus of s before the kth month?” A <strong><em>plan</em></strong> for the subproblem (k, s) would specify the number of machines to manufacture for each month k, …, n such that demands are satisfied.

<a id="b1"></a>

Consider some optimal plan P for subproblem (k, s), let P′ be the part of P for months k + 1, …, n, and let s′ be the surplus after the kth month (i.e., at the start of month k + 1). We claim that P′ is an optimal plan for the subproblem (k + 1, s′). Why? Suppose P′ were not an optimal plan and let P′′ be an optimal plan for (k + 1, s′). If we modify plan P by cutting out P′ and pasting in P′′ (i.e., by using plan P′′ for months k + 1, …, n), we obtain another plan for (k, s) with lower cost than plan P. Thus, we obtain a contradiction to the assumption that plan P was optimal.

<a id="b2"></a>

The lower and upper bounds for how many machines to manufacture in month k are as follows:

<a id="b3"></a>

- Lower bound: at least the number of machines so that, along with surplus s, there are enough machines to satisfy the demand for month k. Denoting this lower bound by L(k, s), we have

<a id="b4"></a>

$$
L(k,\allowbreak  s) = \max  \{ d_{k} - s,\allowbreak  0\} .
$$

<a id="b5"></a>

- Upper bound: at most the number of machines such that there are enough machines to satisfy the demands of all the following months. Denoting this upper bound by U(k, s), we have

<a id="b6"></a>

$$
U(k,s)=\left(\sum_{i=k}^n d_i\right)-s.
$$

<a id="b7"></a>

For the last month, the company needs to manufacture only the minimum required number of machines, given by L(n, s) = max {d<sub>n</sub> − s, 0}. We also know that entering month 1, the surplus is 0.

<a id="b8"></a>

Now, let’s see how to compute the costs incurred in month k when it starts with a surplus of s machines. Suppose the company manufactures q machines in month k. The cost of manufacturing q machines is c ⋅ max {q − m, 0}. We also have to consider the holding cost. The company starts with a surplus of s machines, manufactures q more, and sells d<sub>k</sub> machines, so that month k + 1 starts with a surplus of s + q − d<sub>k</sub> machines, thereby giving a holding cost of h(s + q − d<sub>k</sub>).

<a id="b9"></a>

We are now ready to write a recurrence for cost\[k, s\], the cost of an optimal plan for the subproblem (k, s). We already know that the company should manufacture L(n, s) = max {d<sub>n</sub> − s, 0} machines in month n. For any other month k, we try all possible values of q, ranging from L(k, s) to U(k, s), and incorporating the cost of the remaining subproblem, giving the recurrence

<a id="b10"></a>

$$
\mathit{cost}[k,s]=\begin{cases} c\cdot\max\{L(n,s)-m,0\}+h(s+L(n,s)-d_n)&\text{if }k=n,\\ \min\{\mathit{cost}[k+1,s+q-d_k]+c\cdot\max\{q-m,0\}&\\ \qquad{}+h(s+q-d_k):L(k,s)\le q\le U(k,s)\}&\text{if }1\le k<n. \end{cases}
$$

<a id="b11"></a>

The recurrence suggests how to build an optimal plan in a bottom-up fashion. We now present a procedure for constructing an optimal plan.

<a id="b12"></a>

```
INVENTORY-PLANNING(d, n, m, c, h)
  compute D=\sum^{n}_{i=1}d_{i}
  let cost[1 : n, 0 : D] and make[1 : n, 0 : D] be new tables
  // Compute cost[n, 0 : D] and make[n, 0 : D].
  for s = 0 to D
    q = max {d_{n} − s, 0}
    cost[n, s] = c ⋅ max {q − m, 0)} + h(s + q − d_{n})
    make[n, s] = q
  // Compute cost[1 : n − 1, 0 : D] and make[1 : n − 1, 0 : D].
  U = d_{n}
  for k = n − 1 downto 1
    U = U + d_{k}
    for s = 0 to D
      cost[k, s] = ∞
      for q = max {d_{k} − s, 0} to U − s
        val = cost[k + 1, s + q − d_{k}] + c ⋅ max {q − m, 0}
            + h(s + q − d_{k})
        if val < cost[k, s]
          cost[k, s] = val
          make[k, s] = q
  print cost[1, 0]
  PRINT-PLAN(make, d, n)
```

<a id="b13"></a>

```
PRINT-PLAN(make, d, n)
  s = 0
  for k = 1 to n
    print “For month ” k “ manufacture ” make[k, s] “ machines”
    s = s + make[k, s] − d_{k}
```

<a id="b14"></a>

The `INVENTORY-PLANNING` procedure builds the solution month by month, starting from month n and moving backward toward month 1. First, it solves the subproblems for the last month and for all surpluses. Then, for each month and for each surplus entering that month, it calculates the lowest-cost way to satisfy demand for that month based on the solved subproblems of the next month.

<a id="b15"></a>

- q is a possible number of machines that to manufacture in month k.

<a id="b16"></a>

- cost\[k, s\] holds the lowest-cost way to satisfy demands of months k, …, n, starting with a surplus of s machines at the beginning of month k.

<a id="b17"></a>

- <em>make</em>\[k, s\] holds the number of machines to manufacture in month k and the surplus s of an optimal plan. This table helps in reconstructing an optimal plan in the procedure `PRINT-PLAN`.

<a id="b18"></a>

After summing the monthly demands to determine the total demand D and allocating the <em>cost</em> and <em>make</em> tables, the procedure initializes the base cases, which are the cases for month n starting with surplus s, for s = 0, …, D. If d<sub>n</sub> &gt; s, it suffices to manufacture d<sub>n</sub> − s machines, since no surplus is needed after month n. If d<sub>n</sub> ≤ s, no machines need to be manufactured in month n.

<a id="b19"></a>

The procedure then calculates the total cost for month n as the sum of the cost c ⋅ max {q − m, 0} to hire extra labor and the inventory cost h(s + q − d<sub>n</sub>) for leftover surplus, which can be nonzero if the month started with a large surplus. As we saw, for month n, the production q is just max {d<sub>n</sub> − s, 0}.

<a id="b20"></a>

The outer <strong>for</strong> loop of the next block of code runs down from month n − 1 to 1, thus ensuring that upon considering month k, it has already solved the subproblems for month k + 1.

<a id="b21"></a>

The next inner <strong>for</strong> loop iterates through all possible values of q. For every choice of q for a given month k, the total cost of subproblem (k, s) is given by the cost of extra labor (if any) plus the cost of inventory (if there is a surplus) plus the cost of the subproblem (k + 1, s + q − d<sub>k</sub>). This value is checked and updated.

<a id="b22"></a>

Finally, the required answer is the answer to the subproblem (1, 0), which appears in cost\[1, 0\]. That is, it is the cheapest way to satisfy all the demands of months 1, …, n when starting with a surplus of 0.

<a id="b23"></a>

The procedure `PRINT-PLAN` uses the <em>make</em> table to print an optimal number of machines to manufacture in each month. It keeps a running notion of the surplus s so that it can consult the appropriate entry <em>make</em>\[k, s\] for each month k.

<a id="b24"></a>

The running time of `INVENTORY-PLANNING` is clearly O(nD<sup>2</sup>). (The innermost <strong>for</strong> loop runs at most D + 1 times, since U ≤ D.) The space requirement is O(nD).
