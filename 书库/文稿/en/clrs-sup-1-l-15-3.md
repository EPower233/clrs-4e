# Elements of the greedy strategy

Source pages 179–182 · [中文](../zh/clrs-sup-1-l-15-3.md) · [目录](../目录.md)

[Textbook](clrs-15-2.md#b0)

<a id="b0"></a>

The choice that seems best at the moment is the one we go with.

<a id="b1"></a>

What did we do for activity selection?

<a id="b2"></a>

1\. Determine the optimal substructure.

<a id="b3"></a>

2\. Develop a recursive solution.

<a id="b4"></a>

3\. Show that if you make the greedy choice, only one subproblem remains.

<a id="b5"></a>

4\. Prove that it’s always safe to make the greedy choice.

<a id="b6"></a>

5\. Develop a recursive greedy algorithm.

<a id="b7"></a>

6\. Convert it to an iterative algorithm.

<a id="b8"></a>

At first, it looked like dynamic programming. In the activity-selection problem, we started out by defining subproblems S<sub>ij</sub>, where both i and j varied. But then found that making the greedy choice allowed us to restrict the subproblems to be of the form S<sub>k</sub>.

<a id="b9"></a>

Could instead have gone straight for the greedy approach: in our first crack at defining subproblems, use the S<sub>k</sub> form. Could then have proven that the greedy choice a<sub>m</sub> (the first activity to finish), combined with optimal solution to the remaining compatible activities S<sub>m</sub>, gives an optimal solution to S<sub>k</sub>.

<a id="b10"></a>

Typically, we streamline these steps:

<a id="b11"></a>

1\. Cast the optimization problem as one in which we make a choice and are left with one subproblem to solve.

<a id="b12"></a>

2\. Prove that there’s always an optimal solution that makes the greedy choice, so that the greedy choice is always safe.

<a id="b13"></a>

3\. Demonstrate optimal substructure by showing that, having made the greedy choice, combining an optimal solution to the remaining subproblem with the greedy choice gives an optimal solution to the original problem.

<a id="b14"></a>

No general way to tell whether a greedy algorithm is optimal, but two key ingredients are

<a id="b15"></a>

1\. greedy-choice property and

<a id="b16"></a>

2\. optimal substructure.

<a id="b17"></a>

### Greedy-choice property

<a id="b18"></a>

Can assemble a globally optimal solution by making locally optimal (greedy) choices.

<a id="b19"></a>

#### Dynamic programming

<a id="b20"></a>

- Make a choice at each step.

<a id="b21"></a>

- Choice depends on knowing optimal solutions to subproblems. Solve subproblems <em>first</em>.

<a id="b22"></a>

- Solve <em>bottom-up</em> (unless memoizing).

<a id="b23"></a>

#### Greedy

<a id="b24"></a>

- Make a choice at each step.

<a id="b25"></a>

- Make the choice <em>before</em> solving the subproblems.

<a id="b26"></a>

- Solve <em>top-down</em>.

<a id="b27"></a>

Typically show the greedy-choice property by what we did for activity selection:

<a id="b28"></a>

- Look at an optimal solution.

<a id="b29"></a>

- If it includes the greedy choice, done.

<a id="b30"></a>

- Otherwise, modify the optimal solution to include the greedy choice, yielding another solution that’s just as good.

<a id="b31"></a>

Can get efficiency gains from greedy-choice property.

<a id="b32"></a>

- Preprocess input to put it into greedy order.

<a id="b33"></a>

- Or, if dynamic data, use a priority queue.

<a id="b34"></a>

### Optimal substructure

<a id="b35"></a>

Just show that optimal solution to subproblem and greedy choice ⇒ optimal solution to problem.

<a id="b36"></a>

### Greedy vs. dynamic programming

<a id="b37"></a>

The knapsack problem is a good example of the difference.

<a id="b38"></a>

#### 0-1 knapsack problem

<a id="b39"></a>

- n items.

<a id="b40"></a>

- Item i is worth $v<sub>i</sub>, weighs w<sub>i</sub> pounds.

<a id="b41"></a>

- Find a most valuable subset of items with total weight ≤ W.

<a id="b42"></a>

- Have to either take an item or not take it—can’t take part of it.

<a id="b43"></a>

#### Fractional knapsack problem

<a id="b44"></a>

Like the 0-1 knapsack problem, but can take fraction of an item.

<a id="b45"></a>

Both have optimal substructure.

<a id="b46"></a>

But the fractional knapsack problem has the greedy-choice property, and the 0-1 knapsack problem does not.

<a id="b47"></a>

To solve the fractional problem, rank items by value/weight: v<sub>i</sub>/w<sub>i</sub>. Let v<sub>i</sub>/w<sub>i</sub> ≥ v<sub>i +1</sub>/w<sub>i +1</sub> for all i. Take items in decreasing order of value/weight. Will take all of the items with the greatest value/weight, and possibly a fraction of the next item.

<a id="b48"></a>

```
FRACTIONAL-KNAPSACK(v, w, W)
  load = 0
  i = 1
  while load < W and i ≤ n
    if w_{i} ≤ W − load
      take all of item i
    else take (W − load)/w_{i} of item i
    add what was taken to load
    i = i + 1
```

<a id="b49"></a>

<strong><em>Time:</em></strong> O(n lg n) to sort, O(n) thereafter.

<a id="b50"></a>

Greedy doesn’t work for the 0-1 knapsack problem. Might get empty space, which lowers the average value per pound of the items taken.

<a id="b51"></a>

| i | 1 | 2 | 3 |
| --- | --- | --- | --- |
| v<sub>i</sub> | 60 | 100 | 120 |
| w<sub>i</sub> | 10 | 20 | 30 |
| v<sub>i</sub>/w<sub>i</sub> | 6 | 5 | 4 |

<a id="b52"></a>

$$
W = 50 .
$$

<a id="b53"></a>

Greedy solution:

<a id="b54"></a>

- Take items 1 and 2.

<a id="b55"></a>

- value = 160, weight = 30.

<a id="b56"></a>

Have 20 pounds of capacity left over.

<a id="b57"></a>

Optimal solution:

<a id="b58"></a>

- Take items 2 and 3.

<a id="b59"></a>

- value = 220, weight = 50.

<a id="b60"></a>

No leftover capacity.
