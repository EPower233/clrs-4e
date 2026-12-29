# Solution to Problem 5-2

Source pages 124–126 · [中文](../zh/clrs-sup-2-s-5-2.md) · [目录](../目录.md)

[Question](clrs-5-problems.md#b7)

<a id="b0"></a>

<strong><em>a.</em></strong> Here is pseudocode for `RANDOM-SEARCH`:

<a id="b1"></a>

```
RANDOM-SEARCH(A, n, x)
  allocate an array checked[1 : n]
  for i = 1 to n
    checked[i] = FALSE
  count = 0  // number of TRUE entries in checked
  while count < n
    i = RANDOM(1, n)
    if A[i] == x
      return i
    elseif checked[i] == FALSE
      checked[i] = TRUE
      count = count + 1
  return NIL
```

<a id="b2"></a>

<strong><em>b.</em></strong> We can model this question with a geometric distribution, where success means finding x. The probability of success is 1/n, and so by equation (C.36), the expected number of indices into A that must be picked equals n.

<a id="b3"></a>

<strong><em>c.</em></strong> Using the same idea as in part (b), if k positions in A contain x, then the probability of success becomes k/n. Equation (C.36) says that the expected number of indices into A that must be picked equals n/k.

<a id="b4"></a>

<strong><em>d.</em></strong> We can model this question using by the answer to “How many balls must you toss until every bin contains at least one ball?” on page 143. Here, a ball landing in a particular bin corresponds to picking a particular array index. There are n “bins”, so that using the analysis on page 143, the expected number of indices into A that must be picked is n(ln n + O(1)).

<a id="b5"></a>

<strong><em>e.</em></strong> Intuitively, we know that the average-case running time of `DETERMINISTIC-SEARCH` is Θ(n) when x appears in the array exactly once, because on average x appears halfway into the array. Let’s prove it rigorously. Let X<sub>i</sub> = I {A\[i\] is examined} and $X=\sum^{n}_{i=1}X_{i}$ equal the number of indices of A that are examined. Suppose that A\[j\] = x. Then A\[i\] is examined if it occurs before A\[j\]. Taking positions i and j together, the probability that i ≠ j occurs before j for random i and j is 1/2, so that E \[X<sub>i</sub>\] = 1/2 if i ≠ j. Position j is always examined, so that E \[X<sub>j</sub>\] = 1. Thus,

<a id="b6"></a>

$$
\begin{aligned}\mathrm E[X]&=\mathrm E\left[\sum_{i=1}^n X_i\right]\\&=\mathrm E\left[\sum_{1\le i\le n,i\ne j}X_i+X_j\right]\\&=\sum_{1\le i\le n,i\ne j}\mathrm E[X_i]+\mathrm E[X_j]\quad\text{(by linearity of expectation)}\\&=(n-1)\cdot\frac12+1\\&=\frac{n+1}{2}.\end{aligned}
$$

<a id="b7"></a>

In the worst case, A\[n\] = x, and the running time is also Θ(n).

<a id="b8"></a>

<strong><em>f.</em></strong> As in part (e), let X<sub>i</sub> = I {A\[i\] is examined} and $X=\sum^{n}_{i=1}X_{i}$ equal the number of indices of A that are examined. Let S = {i: A\[i\] = x} and $\overline{S}=$ {i: A\[i\] ≠ x}, so that |S| = k and $|\overline{S}|=n-k$. A position i ∈ S is examined only if it’s the first position in S, which occurs with probability 1/k. A position i ∉ S is examined only if, out of position i and all k positions in S, i is the first position, which occurs with probability 1/(k + 1). Thus,

<a id="b9"></a>

$$
\begin{aligned}\mathrm E[X]&=\mathrm E\left[\sum_{i=1}^n X_i\right]\\&=\sum_{i\in S}\mathrm E[X_i]+\sum_{i\notin S}\mathrm E[X_i]\quad\text{(by linearity of expectation)}\\&=k\cdot\frac1k+(n-k)\cdot\frac1{k+1}\\&=1+\frac{n-k}{k+1}\\&=\frac{k+1}{k+1}+\frac{n-k}{k+1}\end{aligned}
$$

<a id="b10"></a>

$$
=\frac{n+1}{k+1}.
$$

<a id="b11"></a>

Observe that when k = 1, we get the same result as in part (e).

<a id="b12"></a>

In the worst case, the k positions of A containing x are the last k positions, so that the running time is Θ(n − k + 1).

<a id="b13"></a>

<strong><em>g.</em></strong> If x does not appear in A, then all positions of A are examined in all cases, so that the running time is Θ(n).

<a id="b14"></a>

<strong><em>h.</em></strong> `SCRAMBLE-SEARCH` runs in the time to randomly permute the array, plus the time for `DETERMINISTIC-SEARCH`. Assuming that randomly permuting the array takes Θ(n) time (for example, by calling `RANDOMLY-PERMUTE` on page 136), `SCRAMBLE-SEARCH` runs in Θ(n) time in all cases.

<a id="b15"></a>

<strong><em>i.</em></strong> Of the three searching algorithms, `DETERMINISTIC-SEARCH` has the best expected and worst-case running times.
