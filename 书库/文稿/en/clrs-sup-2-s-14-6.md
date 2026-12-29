# Solution to Problem 14-6

Source pages 370–372 · [中文](../zh/clrs-sup-2-s-14-6.md) · [目录](../目录.md)

[Question](clrs-14-problems.md#b34)

<a id="b0"></a>

We want to maximize the conviviality of the party, while not inviting an employee and their immediate supervisor to the party. Starting with any employee x, we can choose whether or not to include x in the party. Think of x as a node in the tree representing the company hierarchy and the children of x as the direct reports of node x, that is, the employees for whom x is their immediate supervisor. If we choose to not include x, then we can include the direct reports of node x and maximize the sum of the conviviality of each subtree rooted at the direct reports, possibly including the direct reports. If we include x, then we cannot include the direct reports of x, but we can maximize the sum of the subtrees rooted at their direct reports. In order to solve this problem, we work in a bottom-up fashion to get to the president, P, of the hierarchy and maximize the conviviality of the entire party.

<a id="b1"></a>

Therefore, we calculate two values for each employee x: the maximum conviviality of the subtree rooted at x if x is included and the maximum conviviality of the subtree rooted at x if x is not included. These values are calculated for every employee, and then the maximum overall conviviality can be determined by seeing whether the president of the corporation will be included.

<a id="b2"></a>

First, let us define some notation. Each employee is represented by a node x, with the set of all employees x directly supervises denoted as x.reports. Denote the conviviality at a node x as x.conviviality. The maximum conviviality of the subtree rooted at node x with x included is the attribute x.included, and the maximum conviviality of the subtree rooted at x with x excluded is x.excluded.

<a id="b3"></a>

Now, we can define the optimal substructure of the problem. At every node x, we

<a id="b4"></a>

$$
\begin{aligned}&\text{calculate two values:}\\&x.\mathit{included}=x.\mathit{conviviality}+\sum_{r\in x.\mathit{reports}}r.\mathit{excluded},\end{aligned}
$$

<a id="b5"></a>

$$
\displaystyle x.\mathit{excluded}=\sum_{r\in x.\mathit{reports}}\max\{r.\mathit{excluded},r.\mathit{included}\}.
$$

<a id="b6"></a>

The base case occurs when a node x has no direct reports, so that x.reports = ∅. In this instance, x.included = x.conviviality and x.excluded = 0.

<a id="b7"></a>

The root of the tree is P, the president node. `MAXIMIZE-CONVIVIALITY`(r) returns the maximum total conviviality possible in the subtree rooted at x, recursively computing x.included and x.excluded. The result of maximizing conviviality over the entire company hierarchy is the greater of the two values P.included and P.excluded returned by calling `MAXIMIZE-CONVIVIALITY`(P).

<a id="b8"></a>

```
MAXIMIZE-CONVIVIALITY(x)
  x.included = x.conviviality
  x.excluded = 0
  for each node r in x.reports
    (r.excluded, r.included) = MAXIMIZE-CONVIVIALITY(r)
    x.included = x.included + r.excluded
    x.excluded = x.excluded + max {r.excluded, r.included}
  return (x.excluded, x.included)
```

<a id="b9"></a>

To calculate the time complexity, note that `MAXIMIZE-CONVIVIALITY`(P) calls `MAXIMIZE-CONVIVIALITY` once for each node in the tree, and aside from the recursive calls, it runs in constant time. This procedure visits each node and edge once, so that if the company has n employees, it runs in Θ(n) time. The space complexity is also Θ(n), since the left-child, right-sibling representation takes Θ(n) space and each node has three non-structural attributes: <em>conviviality</em>, <em>included</em>, and <em>excluded</em>.

<a id="b10"></a>

In order to print the guest list, we need to recurse on the tree, using the values computed in `MAXIMIZE-CONVIVIALITY` to decide whether to invite each employee, which we indicate with the boolean parameter <em>invited</em>. Assume that each node x has an attribute x.name giving the employee’s name.

<a id="b11"></a>

```
OUTPUT-GUEST-LIST(P)
  (P.excluded, P.included) = MAXIMIZE-CONVIVIALITY(P)
  if P.excluded > P.included
    PRINT-GUESTS(P, TRUE)
  else PRINT-GUESTS(P, FALSE)
```

<a id="b12"></a>

```
PRINT-GUESTS(r, invited)
  if invited
    print x.name “is invited”
    for each node r in x.reports
      PRINT-GUESTS(a, FALSE)
  else for each node r in x.reports
      if r.included > r.excluded
        PRINT-GUESTS(r, TRUE)
      else PRINT-GUESTS(r, FALSE)
```

<a id="b13"></a>

The call `OUTPUT-GUEST-LIST`(P) has `PRINT-GUESTS` visit every node. Since the company structure is a tree, the time complexity of this procedure is Θ(n).
