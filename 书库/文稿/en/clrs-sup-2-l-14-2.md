# Rod cutting

Source pages 322–327 · [中文](../zh/clrs-sup-2-l-14-2.md) · [目录](../目录.md)

<a id="b0"></a>

How to cut steel rods into pieces in order to maximize the revenue you can get? Each cut is free. Rod lengths are always an integer number of inches.

<a id="b1"></a>

<strong>Input:</strong> A length n and table of prices p<sub>i</sub>, for i = 1, 2, …, n.

<a id="b2"></a>

<strong>Output:</strong> The maximum revenue obtainable for rods whose lengths sum to n, computed as the sum of the prices for the individual rods.

<a id="b3"></a>

If p<sub>n</sub> is large enough, an optimal solution might require no cuts, i.e., just leave the rod as n inches long.

<a id="b4"></a>

<strong><em>Example:</em></strong> \[Using the first 8 values from the example in the textbook.\]

<a id="b5"></a>

| length i | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| price p<sub>i</sub> | 1 | 5 | 8 | 9 | 10 | 17 | 17 | 20 |

<a id="b6"></a>

Can cut up a rod in 2<sup>n−1</sup> different ways, because can choose to cut or not cut after each of the first n − 1 inches.

<a id="b7"></a>

Here are all 8 ways to cut a rod of length 4, with the costs from the example:

<a id="b8"></a>

![Diagram from Rod cutting](../../assets/supfig/c054.svg)

<a id="b9"></a>

The best way is to cut it into two 2-inch pieces, getting a revenue of p<sub>2</sub> + p<sub>2</sub> =

<a id="b10"></a>

$$
5 + 5 = 10 .
$$

<a id="b11"></a>

Let r<sub>i</sub> be the maximum revenue for a rod of length i. Can express a solution as a sum of individual rod lengths.

<a id="b12"></a>

Can determine optimal revenues r<sub>i</sub> for the example, by inspection:

<a id="b13"></a>

| i | r<sub>i</sub> | optimal solution |
| --- | --- | --- |
| 1 | 1 | 1 (no cuts) |
| 2 | 5 | 2 (no cuts) |
| 3 | 8 | 3 (no cuts) |
| 4 | 10 | 2 + 2 |
| 5 | 13 | 2 + 3 |
| 6 | 17 | 6 (no cuts) |
| 7 | 18 | 1 + 6 or 2 + 2 + 3 |
| 8 | 22 | 2 + 6 |

<a id="b14"></a>

Can determine optimal revenue r<sub>n</sub> by taking the maximum of

<a id="b15"></a>

- p<sub>n</sub>: the revenue from not making a cut,

<a id="b16"></a>

- r<sub>1</sub> + r<sub>n−1</sub>: the maximum revenue from a rod of 1 inch and a rod of n − 1 inches,

<a id="b17"></a>

- r<sub>2</sub> + r<sub>n−2</sub>: the maximum revenue from a rod of 2 inches and a rod of n − 2 inches, ...

<a id="b18"></a>

- r<sub>n−1</sub> + r<sub>1</sub>.

<a id="b19"></a>

That is,

<a id="b20"></a>

$$
r_{n} = \max  \{ p_{n},\allowbreak  r_{1} + r_{n-1},\allowbreak  r_{2} + r_{n-2},\allowbreak  \ldots ,\allowbreak  r_{n-1} + r_{1}\} .
$$

<a id="b21"></a>

<strong><em>Optimal substructure:</em></strong> To solve the original problem of size n, solve subproblems on smaller sizes. After making a cut, two subproblems remain. The optimal solution to the original problem incorporates optimal solutions to the subproblems. May solve the subproblems independently.

<a id="b22"></a>

<em>Example:</em> For n = 7, one of the optimal solutions makes a cut at 3 inches, giving two subproblems, of lengths 3 and 4. Need to solve both of them optimally. The optimal solution for the problem of length 4, cutting into 2 pieces, each of length 2, is used in the optimal solution to the original problem with length 7.

<a id="b23"></a>

<strong><em>A simpler way to decompose the problem:</em></strong> Every optimal solution has a leftmost cut. In other words, there’s some cut that gives a first piece of length i cut off the left end, and a remaining piece of length n − i on the right.

<a id="b24"></a>

- Need to divide only the remainder, not the first piece.

<a id="b25"></a>

- Leaves only one subproblem to solve, rather than two subproblems.

<a id="b26"></a>

- Say that the solution with no cuts has first piece size i = n with revenue p<sub>n</sub>, and remainder size 0 with revenue r<sub>0</sub> = 0.

<a id="b27"></a>

- Gives a simpler version of the equation for r<sub>n</sub>:

<a id="b28"></a>

$$
r_{n} = \max  \{ p_{i} + r_{n-i}: 1 \le  i \le  n\} .
$$

<a id="b29"></a>

### Recursive top-down solution

<a id="b30"></a>

Direct implementation of the simpler equation for r<sub>n</sub>. The call `CUT-ROD`(p, n) returns the optimal revenue r<sub>n</sub>:

<a id="b31"></a>

```
CUT-ROD(p, n)
  if n == 0
    return 0
  q = −∞
  for i = 1 to n
    q = max {q, p[i] + CUT-ROD(p, n − i)}
  return q
```

<a id="b32"></a>

This procedure works, but it is terribly <em>inefficient</em>. If you code it up and run it, it could take more than an hour for n = 40. Running time approximately doubles each time n increases by 1.

<a id="b33"></a>

<strong><em>Why so inefficient?:</em></strong> `CUT-ROD` calls itself repeatedly, even on subproblems it has already solved. Here’s a tree of recursive calls for n = 4. Inside each node is the value of n for the call represented by the node:

<a id="b34"></a>

![Diagram from Rod cutting](../../assets/supfig/c055.svg)

<a id="b35"></a>

Lots of repeated subproblems. Solves the subproblem for size 2 twice, for size 1 four times, and for size 0 eight times.

<a id="b36"></a>

<em>Exponential growth:</em> Let T(n) equal the number of calls to `CUT-ROD` with second parameter equal to n. Then

<a id="b37"></a>

$$
T(n)=\begin{cases}1&\text{if }n=0,\\\displaystyle 1+\sum_{j=0}^{n-1}T(j)&\text{if }n\ge1.\end{cases}
$$

<a id="b38"></a>

Summation counts calls where second parameter is j = n − i. Solution to recurrence is T(n) = 2<sup>n</sup>.

<a id="b39"></a>

### Dynamic-programming solution

<a id="b40"></a>

Instead of solving the same subproblems repeatedly, arrange to solve each subproblem just once. Save the solution to a subproblem in a table, and refer back to the table whenever we revisit the subproblem. “Store, don’t recompute” ⇒ time-memory trade-off. Can turn an exponential-time solution into a polynomial-time solution.

<a id="b41"></a>

Two basic approaches: top-down with memoization, and bottom-up.

<a id="b42"></a>

#### Top-down with memoization

<a id="b43"></a>

Solve recursively, but store each result in a table. To find the solution to a subproblem, first look in the table. If the answer is there, use it. Otherwise, compute the solution to the subproblem and then store the solution in the table for future use.

<a id="b44"></a>

<strong><em>Memoizing</em></strong> is remembering what has been computed previously. \[“Memoizing,” not “memo<strong>r</strong>izing.”\]

<a id="b45"></a>

Memoized version of the recursive solution, storing the solution to the subproblem of length i in array entry r\[i\]:

<a id="b46"></a>

```
MEMOIZED-CUT-ROD(p, n)
  let r[0 : n] be a new array  // will remember solution values in r
  for i = 0 to n
    r[i] = −∞
  return MEMOIZED-CUT-ROD-AUX(p, n, r)
```

<a id="b47"></a>

```
MEMOIZED-CUT-ROD-AUX(p, n, r)
  if r[n] ≥ 0  // already have a solution for length n?
    return r[n]
  if n == 0
    q = 0
  else q = −∞
    for i = 1 to n  // i is the position of the first cut
      q = max {q, p[i] + MEMOIZED-CUT-ROD-AUX(p, n − i, r)}
  r[n] = q  // remember the solution value for length n
  return q
```

<a id="b48"></a>

#### Bottom-up

<a id="b49"></a>

Sort the subproblems by size and solve the smaller ones first. That way, when solving a subproblem, have already solved the smaller subproblems needed.

<a id="b50"></a>

```
BOTTOM-UP-CUT-ROD(p, n)
  let r[0 : n] be a new array  // will remember solution values in r
  r[0] = 0
  for j = 1 to n  // for increasing rod length j
    q = −∞
    for i = 1 to j  // i is the position of the first cut
      q = max {q, p[i] + r[j − i]}
    r[j] = q  // remember the solution value for length j
  return r[n]
```

<a id="b51"></a>

#### Running time

<a id="b52"></a>

Both the top-down and bottom-up versions run in Θ(n<sup>2</sup>) time.

<a id="b53"></a>

- Bottom-up: Doubly nested loops. Number of iterations of inner <strong>for</strong> loop forms an arithmetic series.

<a id="b54"></a>

- Top-down: `MEMOIZED-CUT-ROD` solves each subproblem just once, and it solves subproblems for sizes 0, 1, …, n. To solve a subproblem of size n, the <strong>for</strong> loop iterates n times ⇒ over all recursive calls, total number of iterations forms an arithmetic series. \[Actually using aggregate analysis, which [Chapter 16](clrs-16.md) covers.\]

<a id="b55"></a>

### Subproblem graphs

<a id="b56"></a>

How to understand the subproblems involved and how they depend on each other.

<a id="b57"></a>

Directed graph:

<a id="b58"></a>

- One vertex for each distinct subproblem.

<a id="b59"></a>

- Has a directed edge (x, y) if computing an optimal solution to subproblem x <em>directly</em> requires knowing an optimal solution to subproblem y.

<a id="b60"></a>

<strong><em>Example:</em></strong> For rod-cutting problem with n = 4:

<a id="b61"></a>

![Diagram from Rod cutting](../../assets/supfig/c056.svg)

<a id="b62"></a>

Can think of the subproblem graph as a collapsed version of the tree of recursive calls, where all nodes for the same subproblem are collapsed into a single vertex, and all edges go from parent to child.

<a id="b63"></a>

Subproblem graph can help determine running time. Because each subproblem is solved just once, running time is sum of times needed to solve each subproblem.

<a id="b64"></a>

- Time to compute solution to a subproblem is typically linear in the out-degree (number of outgoing edges) of its vertex.

<a id="b65"></a>

- Number of subproblems equals number of vertices.

<a id="b66"></a>

When these conditions hold, running time is linear in number of vertices and edges.

<a id="b67"></a>

### Reconstructing a solution

<a id="b68"></a>

So far, have focused on computing the <em>value</em> of an optimal solution, rather than the <em>choices</em> that produced an optimal solution.

<a id="b69"></a>

Extend the bottom-up approach to record not just optimal values, but optimal choices. Save the optimal choices in a separate table. Then use a separate procedure to print the optimal choices.

<a id="b70"></a>

```
EXTENDED-BOTTOM-UP-CUT-ROD(p, n)
  let r[0 : n] and s[1 : n] be new arrays
  r[0] = 0
  for j = 1 to n  // for increasing rod length j
    q = −∞
    for i = 1 to j  // i is the position of the first cut
      if q < p[i] + r[j − i]
        q = p[i] + r[j − i]
        s[j] = i  // best cut location so far for length j
    r[j] = q  // remember the solution value for length j
  return r and s
```

<a id="b71"></a>

Saves the first cut made in an optimal solution for a problem of size i in s\[i\].

<a id="b72"></a>

To print out the cuts made in an optimal solution:

<a id="b73"></a>

```
PRINT-CUT-ROD-SOLUTION(p, n)
  (r, s) = EXTENDED-BOTTOM-UP-CUT-ROD(p, n)
  while n > 0
    print s[n]  // cut location for length n
    n = n − s[n]  // length of the remainder of the rod
```

<a id="b74"></a>

<strong><em>Example:</em></strong> For the example, `EXTENDED-BOTTOM-UP-CUT-ROD` returns

<a id="b75"></a>

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| r\[i\] | 0 | 1 | 5 | 8 | 10 | 13 | 17 | 18 | 22 |
| s\[i\] |   | 1 | 2 | 3 | 2 | 2 | 6 | 1 | 2 |

<a id="b76"></a>

A call to `PRINT-CUT-ROD-SOLUTION`(p, 8) calls `EXTENDED-BOTTOM-UP-CUT-ROD` to compute the above r and s tables. Then it prints 2, sets n to 6, prints 6, and finishes (because n becomes 0).
