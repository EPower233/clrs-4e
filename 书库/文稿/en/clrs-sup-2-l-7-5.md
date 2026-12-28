# Analysis of quicksort

Source pages 157–159 · [中文](../zh/clrs-sup-2-l-7-5.md) · [目录](../目录.md)

<a id="b0"></a>

We will analyze

<a id="b1"></a>

- the worst-case running time of `QUICKSORT` and `RANDOMIZED-QUICKSORT` (the same), and

<a id="b2"></a>

- the expected (average-case) running time of `RANDOMIZED-QUICKSORT`.

<a id="b3"></a>

### Worst-case analysis

<a id="b4"></a>

We will prove that a worst-case split at every level produces a worst-case running time of O(n<sup>2</sup>).

<a id="b5"></a>

- Recurrence for the worst-case running time of `QUICKSORT`:

<a id="b6"></a>

$$
T(n) = \max  \{ T(q) + T(n - q - 1): 0 \le  q \le  n - 1\}  + \Theta (n).
$$

<a id="b7"></a>

- Because `PARTITION` produces two subproblems, totaling size n − 1, q ranges from 0 to n − 1.

<a id="b8"></a>

- <strong><em>Guess:</em></strong> T(n) ≤ cn<sup>2</sup>, for some c.

<a id="b9"></a>

- Substituting our guess into the above recurrence:

<a id="b10"></a>

$$
\begin{aligned}T(n)&\le\max\left\{cq^2+c(n-q-1)^2:0\le q\le n-1\right\}+\Theta(n)\\&=c\cdot\max\left\{q^2+(n-q-1)^2:0\le q\le n-1\right\}+\Theta(n).\end{aligned}
$$

<a id="b11"></a>

- The maximum value of q<sup>2</sup> + (n − q − 1)<sup>2</sup> occurs when q is either 0 or n − 1. (Second derivative with respect to q is positive.) Therefore,

<a id="b12"></a>

$$
\begin{aligned}\max\left\{q^2+(n-q-1)^2:0\le q\le n-1\right\}&\le(n-1)^2\\&=n^2-2n+1.\end{aligned}
$$

<a id="b13"></a>

- And thus,

<a id="b14"></a>

$$
\begin{aligned}T(n)&\le cn^2-c(2n-1)+\Theta(n)\\&\le cn^2\qquad\text{if }c(2n-1)\ge\Theta(n).\end{aligned}
$$

<a id="b15"></a>

- Pick c so that c(2n − 1) dominates Θ(n).

<a id="b16"></a>

- Therefore, the worst-case running time of quicksort is O(n<sup>2</sup>).

<a id="b17"></a>

- Can also show that the recurrence’s solution is Ω(n<sup>2</sup>). Don’t really need to, since we saw that when partitioning is unbalanced, quicksort takes Θ(n<sup>2</sup>) time. Thus, the worst-case running time is Θ(n<sup>2</sup>).

<a id="b18"></a>

### Average-case analysis

<a id="b19"></a>

- Assume that all values being sorted are distinct. (No repeated values.)

<a id="b20"></a>

- The dominant cost of the algorithm is partitioning.

<a id="b21"></a>

- Assume that `RANDOMIZED-PARTITION` makes it so that the pivot selected by `PARTITION` is selected randomly from the subarray passed to these procedures.

<a id="b22"></a>

- `PARTITION` removes the pivot element from future consideration each time.

<a id="b23"></a>

- Thus, `PARTITION` is called at most n times.

<a id="b24"></a>

- `QUICKSORT` recurses on the partitions.

<a id="b25"></a>

- The amount of work that each call to `PARTITION` does is a constant plus the number of comparisons that are performed in its <strong>for</strong> loop.

<a id="b26"></a>

- Let X = the total number of comparisons performed in all calls to `PARTITION`.

<a id="b27"></a>

- Therefore, the total work done over the entire execution is O(n + X).

<a id="b28"></a>

Need to compute a bound on the overall number of comparisons.

<a id="b29"></a>

For ease of analysis:

<a id="b30"></a>

- Rename the elements of A as z<sub>1</sub>, z<sub>2</sub>, …, z<sub>n</sub>, with z<sub>i</sub> being the ith smallest element. (So that the output order is z<sub>1</sub>, z<sub>2</sub>, …, z<sub>n</sub>.)

<a id="b31"></a>

- Define the set Z<sub>ij</sub> = {z<sub>i</sub>, z<sub>i +1</sub>, …, z<sub>j</sub>} to be the set of elements between z<sub>i</sub> and z<sub>j</sub>, inclusive.

<a id="b32"></a>

Each pair of elements is compared at most once, because elements are compared only with the pivot element, and then the pivot element is never in any later call to `PARTITION`.

<a id="b33"></a>

Let X<sub>ij</sub> = I {z<sub>i</sub> is compared with z<sub>j</sub>}. (Considering whether z<sub>i</sub> is compared with z<sub>j</sub> at any time during the entire quicksort algorithm, not just during one call of `PARTITION`.)

<a id="b34"></a>

Since each pair is compared at most once, the total number of comparisons performed by the algorithm is

<a id="b35"></a>

$$
X=\sum^{n-1}_{i=1}\sum^{n}_{j=i+1}X_{ij}.
$$

<a id="b36"></a>

Take expectations of both sides, use [Lemma 5.1](clrs-5-2.md#b7) and linearity of expectation:

<a id="b37"></a>

$$
\begin{aligned}\mathrm{E}[X]&=\mathrm{E}\left[\sum_{i=1}^{n-1}\sum_{j=i+1}^n X_{ij}\right]\\&=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\mathrm{E}[X_{ij}]\\&=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\Pr\{z_i\text{ is compared with }z_j\}.\end{aligned}
$$

<a id="b38"></a>

Now all we have to do is find the probability that two elements are compared.

<a id="b39"></a>

- Think about when two elements are <em>not</em> compared.

<a id="b40"></a>

- For example, numbers in separate partitions will not be compared.

<a id="b41"></a>

- In the previous example, ⟨8, 1, 6, 4, 0, 3, 9, 5⟩ and the pivot is 5, so that none of the set {1, 4, 0, 3} will ever be compared with any of the set {8, 6, 9}.

<a id="b42"></a>

- Once a pivot x is chosen such that z<sub>i</sub> &lt; x &lt; z<sub>j</sub>, then z<sub>i</sub> and z<sub>j</sub> will never be compared at any later time.

<a id="b43"></a>

- If either z<sub>i</sub> or z<sub>j</sub> is chosen before any other element of Z<sub>ij</sub>, then it will be compared with all the elements of Z<sub>ij</sub>, except itself.

<a id="b44"></a>

- The probability that z<sub>i</sub> is compared with z<sub>j</sub> is the probability that either z<sub>i</sub> or z<sub>j</sub> is the first element chosen.

<a id="b45"></a>

- There are j − i +1 elements, and pivots are chosen randomly and independently. Thus, the probability that any particular one of them is the first one chosen is

<a id="b46"></a>

$$
\frac{1}{(j - i + 1)} .
$$

<a id="b47"></a>

Therefore,

<a id="b48"></a>

Pr {z<sub>i</sub> is compared with z<sub>j</sub>} = Pr {z<sub>i</sub> or z<sub>j</sub> is the first pivot chosen from Z<sub>ij</sub>}

<a id="b49"></a>

= Pr {z<sub>i</sub> is the first pivot chosen from Z<sub>ij</sub>}

<a id="b50"></a>

\+ Pr {z<sub>j</sub> is the first pivot chosen from Z<sub>ij</sub>}

<a id="b51"></a>

$$
\begin{aligned}&=\frac{1}{j-i+1}+\frac{1}{j-i+1}\\&=\frac{2}{j-i+1}.\end{aligned}
$$

<a id="b52"></a>

> \[The second line follows because the two events are mutually exclusive.\]

<a id="b53"></a>

Substituting into the equation for E \[X\]:

<a id="b54"></a>

$$
\mathrm E[X]=\sum_{i=1}^{n-1}\sum_{j=i+1}^{n}\frac{2}{j-i+1}.
$$

<a id="b55"></a>

Evaluate by using a change in variables (k = j − i) and the bound on the harmonic series in equation (A.9):

<a id="b56"></a>

$$
\begin{aligned}\mathrm{E}[X]&=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\frac{2}{j-i+1}\\&=\sum_{i=1}^{n-1}\sum_{k=1}^{n-i}\frac{2}{k+1}\\&<\sum_{i=1}^{n-1}\sum_{k=1}^n\frac{2}{k}\\&=\sum_{i=1}^{n-1}O(\lg n)\\&=O(n\lg n).\end{aligned}
$$

<a id="b57"></a>

So the expected running time of quicksort, using `RANDOMIZED-PARTITION`, is O(n lg n) if all values being sorted are distinct.
