# Solution to Problem 14-9

Source pages 209–211 · [中文](../zh/clrs-sup-3-s-14-9.md) · [目录](../目录.md)

[Question](clrs-14-problems.md#b47)

<a id="b0"></a>

Our first step will be to identify the subproblems that satisfy the optimal-substructure property. Before we frame the subproblem, we make two simplifying modifications to the input:

<a id="b1"></a>

- We sort L so that the indices in L are in ascending order.

<a id="b2"></a>

- We prepend the index 0 to the beginning of L and append n to the end of L.

<a id="b3"></a>

Let L\[i: j\] denote a subarray of L that starts from index i and ends at index j. Denote by S\[1: n\] the n-character string to be broken. Define the subproblem denoted by (i, j) as “What is the cheapest sequence of breaks to break the substring S\[L\[i\] + 1: L\[j\]\]?” Note that the first and last elements of the subarray L\[i: j\] define the ends of the substring, and we have to worry about only the indices of the subarray L\[i + 1: j − 1\].

<a id="b4"></a>

For example, let L = ⟨20, 17, 14, 11, 25⟩ and n = 30. First, sort L. Then, prepend 0 and append n as explained to get L = ⟨0, 11, 14, 17, 20, 25, 30⟩. Now, what is the subproblem (2, 6)? We obtain a substring by breaking S after character L\[2\] = 11 and character L\[6\] = 25. We ask “What is the cheapest sequence of breaks to break the substring S\[12: 25\]?” We have to worry about only indices in the subarray L\[3: 5\] = ⟨14, 17, 20⟩, since the other indices are not present in the substring.

<a id="b5"></a>

At this point, the problem looks similar to matrix-chain multiplication (see [Section 14.2](clrs-14-2.md)). We can make the first break at any element of L\[i + 1: j − 1\].

<a id="b6"></a>

Suppose that an optimal sequence of breaks σ for subproblem (i, j) makes the first break at L\[k\], where i &lt; k &lt; j. This break gives rise to two subproblems:

<a id="b7"></a>

- The “prefix” subproblem (i, k), covering the subarray L\[i + 1: k − 1\],

<a id="b8"></a>

- The “suffix” subproblem (k, j), covering the subarray L\[k + 1: j − 1\].

<a id="b9"></a>

The overall cost can be expressed as the sum of the length of the substring, the prefix cost, and the suffix cost.

<a id="b10"></a>

We show optimal substructure by claiming that the sequence of breaks in σ for the prefix subproblem (i, k) must be an optimal one. Why? If there were a less costly way to break the substring S\[L\[i\] + 1: L\[k\]\] represented by the subproblem (i, k), then substituting that sequence of breaks in σ would produce another sequence of breaks whose cost is lower than that of σ, which would be a contradiction. A similar observation holds for the sequence of breaks for the suffix subproblem (k, j): it must be an optimal sequence of breaks.

<a id="b11"></a>

Let cost\[i, j\] denote the cost of the cheapest solution to subproblem (i, j), where 1 ≤ i ≤ j ≤ m. Since subproblems of the form (i, i) and (i, i + 1) have no possible locations at which to break within them, cost\[i, j\] = 0 for j ≤ i + 1. We write the recurrence relation for <em>cost</em> as

<a id="b12"></a>

$$
\mathit{cost}[i,j]=\begin{cases} 0&\text{if }j\le i+1,\\ \min\{\mathit{cost}[i,k]+\mathit{cost}[k,j]+(L[j]-L[i]):i<k<j\}&\\ &\text{if }j>i+1. \end{cases}
$$

<a id="b13"></a>

Thus, our approach to solving the subproblem (i, j) tries splitting the respective substring at all values of k strictly between i and j and then choosing a break that results in the minimum cost. We need to be careful to solve smaller subproblems before solving larger subproblems. In particular, we solve subproblems in increasing order of the length j − i.

<a id="b14"></a>

```
BREAK-STRING(L, m, n)
  prepend 0 to the start of L and append n to the end of L
  sort L into increasing order
  let cost[1 : m, 1 : m] and break[1 : m, 1 : m] be new tables
  for i = 1 to m − 1
    cost[i, i] = 0
    cost[i, i + 1] = 0
  cost[m, m] = 0
  for length = 3 to m
    for i = 1 to m − length + 1
      j = i + length − 1
      min-cost = ∞
      for k = i + 1 to j − 1
        if cost[i, k] + cost[k, j] < min-cost
          min-cost = cost[i, k] + cost[k, j]
          break[i, j] = k
      cost[i, j] = min-cost + L[j] − L[i]
  print “The minimum cost of breaking the string is ” cost[1, m]
  PRINT-BREAKS(L, break, 1, m)
```

<a id="b15"></a>

After sorting L, the code initializes the base cases, in which i = j or j = i + 1.

<a id="b16"></a>

The nested <strong>for</strong> loops represent the main computation. The outermost <strong>for</strong> loop runs for length = 3 to m, so that it considers subarrays of L with length at least 3, since the first and the last element define the substring, and we need at least one more element to specify a break. The increasing values of <em>length</em> also ensure that subproblems with smaller length are solved solving subproblems with greater length.

<a id="b17"></a>

The <strong>for</strong> loop on i runs from 1 to m − length + 1. The upper bound of m − length + 1 is the largest value that the index i can take such that i + length − 1 ≤ m.

<a id="b18"></a>

The innermost <strong>for</strong> loop tries each possible location k as the place to make the first break for subproblem (i, j). The first such place is L\[i + 1\], and not L\[i\], since L\[i\] represents the start of the substring (and thus not a valid place for a break). Similarly, the last valid place is L\[j − 1\], because L\[j\] represents the end of the substring. The <strong>if</strong> condition tests whether k is the best place for a break found so far, and it updates the best value in <em>min</em>-<em>cost</em> if so. We use <em>break</em>\[i, j\] to record that the best place for the first break is k. Specifically, if <em>break</em>\[i, j\] = k, then an optimal sequence of breaks for (i, j) makes the first break at L\[k\]. Having found the minimum-cost break, the code sets cost\[i, j\] to the cost of this break plus the length L\[j\] − L\[i\] of the substring, since regardless where the first break is, it costs a price equal to the length of the substring to make a break.

<a id="b19"></a>

The lowest cost for the original problem ends up in cost\[1, m\]. By our initialization, L\[1\] = 0 and L\[m\] = n. Thus, cost\[1, m\] will hold the optimum price of cutting the substring from L\[1\] + 1 = 1 to L\[m\] = n, which is the entire string.

<a id="b20"></a>

The running time is Θ(m<sup>3</sup>), and it is dictated by the three nested <strong>for</strong> loops. They fill in the entries above the main diagonal of the two tables, except for entries in which j = i + 1. That is, they fill in rows i = 1, 2, …, m − 2 and columns j = i + 2, i + 3, …, m. To fill in entry \[i, j\], the code checks values of k running from i + 1 to j − 1, or j − i − 1 entries. Thus, the total number of iterations of the innermost <strong>for</strong> loop is

<a id="b21"></a>

$$
\sum^{m-2}_{i=1}\sum^{m}_{j=i+2}(j-i-1)=\sum^{m-2}_{i=1}\sum^{m-i-1}_{d=1}d
$$

(reindexing: d = j − i − 1)

<a id="b22"></a>

$$
\begin{aligned}&=\sum_{i=1}^{m-2}\Theta((m-i)^2)&&\text{(equation (A.2))}\\&=\sum_{h=2}^{m-1}\Theta(h^2)&&\text{(reindexing: }h=m-i\text{)}\end{aligned}
$$

<a id="b23"></a>

$$
=\Theta(m^3)
$$

(equation (A.4)).

<a id="b24"></a>

Since each iteration of the innermost <strong>for</strong> loop takes constant time, the total running time is Θ(m<sup>3</sup>). The running time does not depend on the length n of the string.

<a id="b25"></a>

```
PRINT-BREAKS(L, break, i, j)
  if j > i + 1
    k = break[i, j]
    print “break at ” L[k]
    PRINT-BREAKS(L, break, i, k)
    PRINT-BREAKS(L, break, k, j)
```

<a id="b26"></a>

`PRINT-BREAKS` uses the information stored in <em>break</em> to print out the actual sequence of breaks.
