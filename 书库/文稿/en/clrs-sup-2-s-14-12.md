# Solution to Problem 14-12

Source pages 380–382 · [中文](../zh/clrs-sup-2-s-14-12.md) · [目录](../目录.md)

[Question](clrs-14-problems.md#b59)

<a id="b0"></a>

Since the order of choosing players for the positions does not matter, we may assume that we make our decisions starting from position 1, moving toward position N. For each position, we decide to either sign one player or sign no players. Suppose we decide to sign player p, who plays position 1. Then, we are left with an amount of X − p.cost dollars to sign players at positions 2, …, N. This observation guides us in how to frame the subproblems.

<a id="b1"></a>

We define the cost and WAR of a <em>set</em> of players as the sum of costs and the sum of WARs of all players in that set. Let (i, x) denote the following subproblem: “Suppose we consider only positions i, i + 1, …, N and we can spend at most x dollars. What set of players—with at most one player for each position under consideration—yields the maximum WAR?” A <strong><em>valid</em></strong> set of players for (i, x) is one in which each player in the set plays one of the positions i, i + 1, …, N, each position has at most one player, and the cost of the players in the set is at most x dollars. An <strong><em>optimal</em></strong> set of players for (i, x) is a valid set with the maximum WAR. We now show that the problem exhibits optimal substructure.

<a id="b2"></a>

#### Theorem (Optimal substructure of the WAR maximization problem)

<a id="b3"></a>

Let L = {p<sub>1</sub>, p<sub>2</sub>, …, p<sub>k</sub>} be a set of players, possibly empty, with maximum WAR for the subproblem (i, x).

<a id="b4"></a>

1\. If i = N, then L has at most one player. If all players in position N have cost more than x, then L has no players. Otherwise, L = {p<sub>1</sub>}, where p<sub>1</sub> has the maximum WAR among players for position N with cost at most x.

<a id="b5"></a>

2\. If i &lt; N and L includes player p for position i, then L′ = L − {p} is an optimal set for the subproblem (i + 1, x − p.cost).

<a id="b6"></a>

3\. If i &lt; N and L does not include a player for position i, then L is an optimal set for the subproblem (i + 1, x).

<a id="b7"></a>

<strong><em>Proof</em></strong> Property (1) follows trivially from the problem statement.

<a id="b8"></a>

(2) Suppose that L′ is not an optimal set for the subproblem (i + 1, x − p.cost). Then, there exists another valid set L′′ for (i + 1, x − p.cost) that has WAR more than L′. Let L′′′ = L′′ ∪ {p}. The cost of L′′′ is at most x, since L′′ has a cost at most x − p.cost. Moreover, L′′′ has at most one player for each position i, i + 1, …, N. Thus, L′′′ is a valid set for (i, x). But L′′′ has WAR more than L, thus contradicting the assumption that L had the maximum WAR for (i, x).

<a id="b9"></a>

(3) Clearly, any valid set for (i + 1, x) is also a valid set for (i, x). If L were not an optimal set for (i + 1, x), then there exists another valid set L′ for (i + 1, x) with WAR more than L. The set L′ would also be a valid set for (i, x), which contradicts the assumption that L had the maximum WAR for (i, x). ∎

<a id="b10"></a>

The theorem suggests that when i &lt; N, we examine two subproblems and choose the better of the two. Let w\[i, x\] denote the maximum WAR for (i, x). Let S(i, x) be the set of players who play position i and cost at most x. In the following recurrence for w\[i, x\], we assume that the max function returns −∞ when invoked over an empty set:

<a id="b11"></a>

$$
w[i,x]=\begin{cases} \max\{p.\mathit{war}:p\in S(N,x)\}&\text{if }i=N,\\ \max\{w[i+1,x],&\\ \quad\max\{p.\mathit{war}+w[i+1,x-p.\mathit{cost}]:p\in S(i,x)\}\ \}&\text{if }i<N. \end{cases}
$$

<a id="b12"></a>

This recurrence lends itself to implementation in a straightforward way. Let p<sub>ij</sub> denote the j th player who plays position i.

<a id="b13"></a>

```
FREE-AGENT-WAR(p, N, P, X)
  let w[1 : N][0 : X] and who[1 : N][0 : X] be new tables
  for x = 0 to X
    w[N, x] = −∞
    who[N, x] = 0
    for k = 1 to P
      if p_{Nk}.cost ≤ x and p_{Nk}.war > w[N, x]
        w[N, x] = p_{Nk}.war
        who[N, x] = k
  for i = N − 1 downto 1
    for x = 0 to X
      w[i, x] = w[i + 1, x]
      who[i, x] = NIL
      for k = 1 to P
        if p_{ik}.cost ≤ x and w[i + 1, x − p_{ik}.cost] + p_{ik}.war > w[i, x]
          w[i, x] = w[i + 1, x − p_{ik}.cost] + p_{ik}.war
          who[i, x] = k
  print “The maximum value of WAR is ” w[1, X]
  spent = 0
  for i = 1 to N
    k = who[i, X − spent]
    if k ≠ NIL
      print “sign player ” p_{ik}
      spent = spent + p_{ik}.cost
  print “The total money spent is ” spent
```

<a id="b14"></a>

The input to `FREE-AGENT-WAR` is the list of players p and N, P, and X, as given in the problem. The table w\[i, x\] holds the maximum WAR for the subproblem (i, x). The table <em>who</em>\[i, x\] holds information necessary to reconstruct the actual solution. Specifically, <em>who</em>\[i, x\] holds the index of the player to sign for position i, or `NIL` if no player should be signed for position i. The first set of nested <strong>for</strong> loops initializes the base cases, in which i = N. For every amount x, the inner loop simply picks the player with the highest WAR who plays position N and whose cost is at most x.

<a id="b15"></a>

The next group of three nested <strong>for</strong> loops represents the main computation. The outermost <strong>for</strong> loop runs down from position N − 1 to 1. This order ensures that smaller subproblems are solved before larger ones. Initializing w\[i, x\] as w\[i + 1, x\] takes care of the case in which we decide not to sign any player who plays position i. The innermost <strong>for</strong> loop tries to sign each player (if enough money remains) in turn, and it keeps track of the maximum WAR possible.

<a id="b16"></a>

The maximum WAR for the entire problem ends up in w\[1, X\]. The final <strong>for</strong> loop uses the information in <em>who</em> table to print out which players to sign. The running time of `FREE-AGENT-WAR` is clearly Θ(NPX), and it uses Θ(NX) space.
