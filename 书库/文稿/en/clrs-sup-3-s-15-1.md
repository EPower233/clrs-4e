# Solution to Problem 15-1

Source pages 231–234 · [中文](../zh/clrs-sup-3-s-15-1.md) · [目录](../目录.md)

[Question](clrs-15-problems.md#b0)

<a id="b0"></a>

Before we go into the various parts of this problem, let us first prove once and for all that the coin-changing problem has optimal substructure.

<a id="b1"></a>

Suppose we have an optimal solution for a problem of making change for n cents, and we know that this optimal solution uses a coin whose value is c cents; let this optimal solution use k coins. We claim that this optimal solution for the problem of n cents must contain within it an optimal solution for the problem of n − c cents. We use the usual cut-and-paste argument. Clearly, there are k − 1 coins in the solution to the n − c cents problem used within our optimal solution to the n cents problem. If we had a solution to the n − c cents problem that used fewer than k − 1 coins, then we could use this solution to produce a solution to the n cents problem that uses fewer than k coins, which contradicts the optimality of our solution.

<a id="b2"></a>

<strong><em>a.</em></strong> A greedy algorithm to make change using quarters, dimes, nickels, and pennies works as follows:

<a id="b3"></a>

- Give q = ⌊n/25⌋ quarters. That leaves n<sub>q</sub> = n mod 25 cents to make change.

<a id="b4"></a>

- Then give d = ⌊n<sub>q</sub>/10⌋ dimes. That leaves n<sub>d</sub> = n<sub>q</sub> mod 10 cents to make change.

<a id="b5"></a>

- Then give k = ⌊n<sub>d</sub>/5⌋ nickels. That leaves n<sub>k</sub> = n<sub>d</sub> mod 5 cents to make change.

<a id="b6"></a>

- Finally, give p = n<sub>k</sub> pennies.

<a id="b7"></a>

An equivalent formulation is the following. The problem we wish to solve is making change for n cents. If n = 0, the optimal solution is to give no coins. If n &gt; 0, determine the largest coin whose value is less than or equal to n. Let this coin have value c. Give one such coin, and then recursively solve the subproblem of making change for n − c cents.

<a id="b8"></a>

To prove that this algorithm yields an optimal solution, we first need to show that the greedy-choice property holds, that is, that some optimal solution to making change for n cents includes one coin of value c, where c is the largest coin value such that c ≤ n. Consider some optimal solution. If this optimal solution includes a coin of value c, then we are done. Otherwise, this optimal solution does not include a coin of value c. We have four cases to consider:

<a id="b9"></a>

- If 1 ≤ n &lt; 5, then c = 1. A solution may consist only of pennies, and so it must contain the greedy choice.

<a id="b10"></a>

- If 5 ≤ n &lt; 10, then c = 5. By supposition, this optimal solution does not contain a nickel, and so it consists of only pennies. Replace five pennies by one nickel to give a solution with four fewer coins.

<a id="b11"></a>

- If 10 ≤ n &lt; 25, then c = 10. By supposition, this optimal solution does not contain a dime, and so it contains only nickels and pennies. Some subset of the nickels and pennies in this solution adds up to 10 cents, and so we can replace these nickels and pennies by a dime to give a solution with (between 1 and 9) fewer coins.

<a id="b12"></a>

- If 25 ≤ n, then c = 25. By supposition, this optimal solution does not contain a quarter, and so it contains only dimes, nickels, and pennies. If it contains three dimes, we can replace these three dimes by a quarter and a nickel, giving a solution with one fewer coin. If it contains at most two dimes, then some subset of the dimes, nickels, and pennies adds up to 25 cents, and so we can replace these coins by one quarter to give a solution with fewer coins.

<a id="b13"></a>

Thus, we have shown that there is always an optimal solution that includes the greedy choice, and that we can combine the greedy choice with an optimal solution to the remaining subproblem to produce an optimal solution to our original problem. Therefore, the greedy algorithm produces an optimal solution.

<a id="b14"></a>

For the algorithm that chooses one coin at a time and then recurses on subproblems, the running time is Θ(k), where k is the number of coins used in an optimal solution. Since k ≤ n, the running time is O(n). For our first description of the algorithm, we perform a constant number of calculations (since there are only 4 coin types), and the running time is O(1).

<a id="b15"></a>

<strong><em>b.</em></strong> When the coin denominations are c<sup>0</sup>, c<sup>1</sup>, …, c<sup>k</sup>, the greedy algorithm to make change for n cents works by finding the denomination c<sup>j</sup> such that j = max {0 ≤ i ≤ k: c<sup>i</sup> ≤ n}, giving one coin of denomination c<sup>j</sup>, and recursing on the subproblem of making change for n − c<sup>j</sup> cents. (An equivalent, but more efficient, algorithm is to give $\left\lfloor n/c^k\right\rfloor$ coins of denomination c<sup>k</sup> and ⌊(n mod c<sup>i +1</sup>)/c<sup>i</sup>⌋ coins of denomination c<sup>i</sup> for i = 0, 1, …, k − 1.)

<a id="b16"></a>

To show that the greedy algorithm produces an optimal solution, we start by proving the following lemma:

<a id="b17"></a>

#### Lemma

<a id="b18"></a>

For i = 0, 1, …, k, let a<sub>i</sub> be the number of coins of denomination c<sup>i</sup> used in an optimal solution to the problem of making change for n cents. Then for i = 0, 1, …, k − 1, we have a<sub>i</sub> &lt; c.

<a id="b19"></a>

<strong><em>Proof</em></strong> If a<sub>i</sub> ≥ c for some 0 ≤ i &lt; k, then we can improve the solution by using one more coin of denomination c<sup>i +1</sup> and c fewer coins of denomination c<sup>i</sup>. The amount for which we make change remains the same, but we use c − 1 &gt; 0 fewer coins. (lemma) ∎

<a id="b20"></a>

To show that the greedy solution is optimal, we show that any non-greedy solution is not optimal. As above, let j = max {0 ≤ i ≤ k: c<sup>i</sup> ≤ n}, so that the greedy solution uses at least one coin of denomination c<sup>j</sup>. Consider a non-greedy solution, which must use no coins of denomination c<sup>j</sup> or higher. Let the non-greedy solution use a<sub>i</sub> coins of denomination c<sup>i</sup>, for i = 0, 1, …, j − 1; thus we have $\sum^{j-1}_{i=0}a_{i}c^{i}=n$. Since n ≥ c<sup>j</sup>, we have that $\sum^{j-1}_{i=0}a_{i}c^{i}\ge c^{j}$. Now suppose that the non-greedy solution is optimal. By the above lemma, a<sub>i</sub> ≤ c − 1 for i = 0, 1, …, j − 1. Thus,

<a id="b21"></a>

$$
\sum^{j-1}_{i=0}a_{i}c^{i}\le\sum^{j-1}_{i=0}(c-1)c^{i}
$$

<a id="b22"></a>

$$
\begin{aligned}&=(c-1)\sum_{i=0}^{j-1}c^i\\&=(c-1)\frac{c^j-1}{c-1}\\&=c^j-1\\&<c^j,\end{aligned}
$$

<a id="b23"></a>

which contradicts our earlier assertion that $\sum^{j-1}_{i=0}a_{i}c^{i}\ge c^{j}$. We conclude that the non-greedy solution is not optimal.

<a id="b24"></a>

Since any algorithm that does not produce the greedy solution fails to be optimal, only the greedy algorithm produces the optimal solution.

<a id="b25"></a>

The problem did not ask for the running time, but for the more efficient greedy-algorithm formulation, it is easy to see that the running time is O(k), since we have to perform at most k each of the division, floor, and mod operations.

<a id="b26"></a>

<strong><em>c.</em></strong> With actual U.S. coins, we can use coins of denomination 1, 10, and 25. When n = 30 cents, the greedy solution gives one quarter and five pennies, for a total of six coins. The non-greedy solution of three dimes is better.

<a id="b27"></a>

The smallest integer numbers we can use are 1, 3, and 4. When n = 6 cents, the greedy solution gives one 4-cent coin and two 1-cent coins, for a total of three coins. The non-greedy solution of two 3-cent coins is better.

<a id="b28"></a>

<strong><em>d.</em></strong> Since we have optimal substructure, dynamic programming might apply. And indeed it does.

<a id="b29"></a>

Let us define c\[j\] to be the minimum number of coins we need to make change for j cents. Let the coin denominations be d<sub>1</sub>, d<sub>2</sub>, …, d<sub>k</sub>. Since one of the coins is a penny, there is a way to make change for any amount j ≥ 1.

<a id="b30"></a>

Because of the optimal substructure, if we knew that an optimal solution for the problem of making change for j cents used a coin of denomination d<sub>i</sub>, we would have c\[j\] = 1 + c\[j − d<sub>i</sub>\]. As base cases, we have that c\[j\] = 0 for all j ≤ 0.

<a id="b31"></a>

To develop a recursive formulation, we have to check all denominations, giving

<a id="b32"></a>

$$
c[j]=\begin{cases}0&\text{if }j\le0,\\1+\displaystyle\min_{1\le i\le k}\{c[j-d_i]\}&\text{if }j>1.\end{cases}
$$

> 校注　按下方的 COMPUTE-CHANGE，边界条件取 c\[0\] = 0，递推从 j = 1 开始，且只在 dᵢ ≤ j 的面额中取最小值。否则可能把超额支付误算成可行解。

<a id="b33"></a>

We can compute the c\[j\] values in order of increasing j by using a table. The following procedure does so, producing a table c\[1: n\]. It avoids examining c\[j\] for j &lt; 0 by ensuring that j ≥ d<sub>i</sub> before looking up c\[j − d<sub>i</sub>\]. The procedure also produces a table <em>denom</em>\[1: n\], where <em>denom</em>\[j\] is the denomination of a coin used in an optimal solution to the problem of making change for j cents.

<a id="b34"></a>

```
COMPUTE-CHANGE(n, d, k)
  let c[0 : n] and denom[1 : n] be new arrays
  c[0] = 0
  for j = 1 to n
    c[j] = ∞
    for i = 1 to k
      if j ≥ d_{i} and 1 + c[j − d_{i}] < c[j]
        c[j] = 1 + c[j − d_{i}]
        denom[j] = d_{i}
  return c and denom
```

<a id="b35"></a>

This procedure obviously runs in O(nk) time.

<a id="b36"></a>

We use the following procedure to output the coins used in the optimal solution computed by `COMPUTE-CHANGE`:

<a id="b37"></a>

```
GIVE-CHANGE(j, denom)
  if j > 0
    give one coin of denomination denom[j]
    GIVE-CHANGE(j − denom[j], denom)
```

<a id="b38"></a>

The initial call is `GIVE-CHANGE`(n, <em>denom</em>). Since the value of the first parameter decreases in each recursive call, this procedure runs in O(n) time.
