# Selection in expected linear time

Source pages 196–199 · [中文](../zh/clrs-sup-2-l-9-3.md) · [目录](../目录.md)

[Textbook](clrs-9-2.md#b0)

<a id="b0"></a>

Selection of the ith smallest element of the array A can be done in Θ(n) time.

<a id="b1"></a>

The function `RANDOMIZED-SELECT` uses `RANDOMIZED-PARTITION` from the quicksort algorithm in [Chapter 7](clrs-7.md). `RANDOMIZED-SELECT` differs from quicksort because it recurses on one side of the partition only.

<a id="b2"></a>

```
RANDOMIZED-SELECT(A, p, r, i)
  if p == r
    return A[p]  // 1 ≤ i ≤ r − p + 1 when p == r means that i = 1
  q = RANDOMIZED-PARTITION(A, p, r)
  k = q − p + 1
  if i == k
    return A[q]  // the pivot value is the answer
  elseif i < k
    return RANDOMIZED-SELECT(A, p, q − 1, i)
  else return RANDOMIZED-SELECT(A, q + 1, r, i − k)
```

<a id="b3"></a>

After the call to `RANDOMIZED-PARTITION`, the array is partitioned into two subarrays A\[p: q − 1\] and A\[q + 1: r\], along with a <strong><em>pivot</em></strong> element A\[q\].

<a id="b4"></a>

- The elements of subarray A\[p: q − 1\] are all ≤ A\[q\].

<a id="b5"></a>

- The elements of subarray A\[q + 1: r\] are all &gt; A\[q\].

<a id="b6"></a><a id="b7"></a>

- The pivot element is the kth element of the subarray A\[p: r\], where $k=q-p+1$.

<a id="b8"></a>

- If the pivot element is the ith smallest element (i.e., i = k), return A\[q\].

<a id="b9"></a>

- Otherwise, recurse on the subarray containing the ith smallest element.

<a id="b10"></a>

- If i &lt; k, this subarray is A\[p: q − 1\], and we want the ith smallest element.

<a id="b11"></a>

- If i &gt; k, this subarray is A\[q + 1: r\] and, since there are k elements in A\[p: r\] that precede A\[q + 1: r\], we want the (i − k)th smallest element of this subarray.

<a id="b12"></a>

### Analysis

<a id="b13"></a>

#### Worst-case running time

<a id="b14"></a>

Θ(n<sup>2</sup>), because we could be extremely unlucky and always recurse on a subarray that is only one element smaller than the previous subarray.

<a id="b15"></a>

#### Expected running time

<a id="b16"></a>

`RANDOMIZED-SELECT` works well on average. Because it is randomized, no particular input brings out the worst-case behavior consistently.

<a id="b17"></a>

Analysis assumes that the recursion goes as deep as possible: until only one element remains.

<a id="b18"></a>

<strong><em>Intuition:</em></strong> Suppose that each pivot is in the second or third quartiles if the elements were sorted—in the “middle half.” Then at least 1/4 of the remaining elements are ignored in all future recursive calls ⇒ at most 3/4 of the elements are still <strong><em>in play</em></strong>: somewhere within A\[p: r\]. `RANDOMIZE-PARTITION` takes Θ(n) time to partition n elements ⇒ recurrence would be T(n) = T(3n/4) + Θ(n) = Θ(n) by case 3 of the master method.

<a id="b19"></a>

What if the pivot is not always in the middle half? Probability that it is in the middle half is 1/2. View selecting a pivot in the middle half as a Bernoulli trial with probability of success 1/2. Then the number of trials before a success is a geometric distribution with expected value 2. So that half the time, 1/4 of the elements go out of play, and the other half of the time, as few as one element (the pivot) goes out of play. But that just doubles the running time, so still expect Θ(n).

<a id="b20"></a>

#### Rigorous analysis:

<a id="b21"></a>

- Define A<sup>(j)</sup> as the set of elements still in play (within A\[p: r\]) after j recursive calls (i.e., after j th partitioning). A<sup>(0)</sup> is all the elements in A.

<a id="b22"></a>

- |A<sup>(j)</sup>| is a random variable that depends on A and order statistic i, but not on the order of elements in A.

<a id="b23"></a>

- Each partitioning removes at least one element (the pivot) ⇒ sizes of A<sup>(j)</sup> strictly decrease.

<a id="b24"></a>

- j th partitioning takes set A<sup>(j −1)</sup> and produces A<sup>(j)</sup>.

<a id="b25"></a>

- Assume a 0th “dummy” partitioning that produces A<sup>(0)</sup>.

<a id="b26"></a>

- j th partitioning is <strong><em>helpful</em></strong> if |A<sup>(j)</sup>| ≤ (3/4)|A<sup>(j −1)</sup>|. Not all partitionings are necessarily helpful. Think of a helpful partitioning as a successful Bernoulli trial.

<a id="b27"></a>

#### Lemma

<a id="b28"></a>

A partitioning is helpful with probability ≥ 1/2.

<a id="b29"></a>

#### Proof

<a id="b30"></a>

- Whether or not a partitioning is helpful depends on the randomly chosen pivot.

<a id="b31"></a>

- Define “middle half” of an n-element subarray as all but the smallest ⌈n/4⌉ − 1 and greatest ⌈n/4⌉ − 1 elements. That is, all but the first and last ⌈n/4⌉ − 1 if the subarray were sorted.

<a id="b32"></a>

- Will show that if the pivot is in the middle half, then that pivot leads to a helpful partitioning and that the probability that the pivot is in the middle half is ≥ 1/2.

<a id="b33"></a>

- No matter where the pivot lies, either all elements &gt; pivot or all elements &lt; pivot, and the pivot itself, are not in play after partitioning ⇒ if the pivot is in the middle half, at least the smallest ⌈n/4⌉ − 1 or greatest ⌈n/4⌉ − 1 elements, plus the pivot, will not be in play after partitioning ⇒ ≥ ⌈n/4⌉ elements not in play.

<a id="b34"></a>

- Then, at most n − ⌈n/4⌉ = ⌊3n/4⌋ &lt; 3n/4 elements in play ⇒ partitioning is helpful. (n − ⌈n/4⌉ = ⌊3n/4⌋ is from [Exercise 3.3-2](clrs-3-3.md#b106).)

> 校注　末尾的严格不等号应读作 ≤。当 n 是 4 的倍数时，⌊3n/4⌋ 恰好等于 3n/4。

<a id="b35"></a>

- To find a lower bound on the probability that a randomly chosen pivot is in the middle half, find an upper bound on the probability that it is not:

<a id="b36"></a>

$$
\begin{aligned}\frac{2\left(\left\lceil \frac{n}{4}\right\rceil-1\right)}{n}&\le \frac{2\left(\left(\frac{n}{4}+1\right)-1\right)}{n}\quad\text{(inequailty (3.2))}\\&=\frac{\frac{n}{2}}{n}\\&=\frac{1}{2}.\end{aligned}
$$

<a id="b37"></a>

- Since the pivot has probability ≥ 1/2 of falling into the middle half, a partitioning is helpful with probability ≥ 1/2. (lemma) ∎

<a id="b38"></a>

#### Theorem

<a id="b39"></a>

The expected running time of `RANDOMIZED-SELECT` is Θ(n).

<a id="b40"></a>

#### Proof

<a id="b41"></a>

- Let the sequence of helpful partitionings be ⟨h<sub>0</sub>, h<sub>1</sub>, …, h<sub>m</sub>⟩. Consider the 0th partitioning as helpful ⇒ h<sub>0</sub> = 0. Can bound m, since after at most $\left\lceil\log_{4/3}n\right\rceil$ helpful partitionings, only one element remains in play.

<a id="b42"></a>

- Define $n_{k}=|A^{(h_{k})}|$ and n<sub>0</sub> = |A<sup>(0)</sup>|, the original problem size. $n_{k}=|A^{(h_{k})}|\le$

<a id="b43"></a>

$$
\frac34\left|A^{(h_k-1)}\right|=\frac34n_{k-1},\qquad k=1,2,\ldots,m.
$$

<a id="b44"></a>

- Iterating gives n<sub>k</sub> ≤ (3/4)<sup>k</sup>n<sub>0</sub>.

<a id="b45"></a>

- Break up sets into m “generations.” The sets in generation k are $A^{(h_{k})},A^{(h_{k}+1)},$ $\ldots,A^{(h_{k+1}-1)}$, where $A^{(h_{k})}$ is the result of a helpful partitioning and $A^{(h_{k+1}-1)}$ is the last set before the next helpful partitioning.

<a id="b46"></a>

![Diagram from Selection in expected linear time](../../assets/supfig/c023.svg)

<a id="b47"></a>

> \[Height of each line indicates the set of the set (number of elements in play). Heavy lines are sets $A^{(h_{k})}$, resulting from helpful partitionings and are first within their generation. Other lines are not first within their generation. A generation may contain just one set.\]

<a id="b48"></a>

- If A<sup>(j)</sup> is in the kth generation, then $|A^{(j)}|\le |A^{(h_{k})}|=n_{k}\le(3/4)^{k}n_{0}$.

<a id="b49"></a>

- Define random variable X<sub>k</sub> = h<sub>k +1</sub> − h<sub>k</sub> as the number of sets in the kth generation ⇒ kth generation includes sets $A^{(h_{k})},\allowbreak A^{(h_{k}+1)},\allowbreak\ldots,A^{(h_{k}+X_{k}-1)}$.

<a id="b50"></a>

- By previous lemma, a partitioning is helpful with probability ≥ 1/2. The probability is even higher, since a partitioning is helpful even if the pivot doesn’t fall into middle half, but the ith smallest element lies in the smaller side. Just use the 1/2 lower bound ⇒ E \[X<sub>k</sub>\] ≤ 2 for k = 0, 1, …, m − 1 (by equation (C.36), expectation of a geometric distribution).

<a id="b51"></a>

- The total running time is dominated by the comparisons during partitioning. The j th partitioning takes A<sup>(j −1)</sup> and compares the pivot with all the other |A<sup>(j −1)</sup>| − 1 elements ⇒ j th partitioning makes &lt; |A<sup>(j −1)</sup>| comparisons.

<a id="b52"></a>

- The total number of comparisons is less than

<a id="b53"></a>

$$
\begin{aligned}\sum_{k=0}^{m-1}\sum_{j=h_k}^{h_k+X_k-1}\lvert A^{(j)}\rvert&\le\sum_{k=0}^{m-1}\sum_{j=h_k}^{h_k+X_k-1}\lvert A^{(h_k)}\rvert\\&=\sum_{k=0}^{m-1}X_k\lvert A^{(h_k)}\rvert\\&\le\sum_{k=0}^{m-1}X_k\left(\frac{3}{4}\right)^k n_0.\end{aligned}
$$

<a id="b54"></a>

- Since $\mathrm{E}[X_k]\le 2$, the expected total number of comparisons is less than

$$
\begin{aligned}\mathrm{E}\!\left[\sum_{k=0}^{m-1}X_k\left(\frac{3}{4}\right)^k n_0\right]&=\sum_{k=0}^{m-1}\mathrm{E}\!\left[X_k\left(\frac{3}{4}\right)^k n_0\right]\\&\quad \text{(linearity of expectation)}\end{aligned}
$$

<a id="b55"></a>

$$
\begin{aligned}&=n_0\sum_{k=0}^{m-1}\left(\frac34\right)^k\mathrm E[X_k]\\&\le 2n_0\sum_{k=0}^{m-1}\left(\frac34\right)^k\\&<2n_0\sum_{k=0}^{\infty}\left(\frac34\right)^k\end{aligned}
$$

<a id="b56"></a>

$$
\begin{aligned}&=8n_0\quad \text{(infinite geometric series)}.\end{aligned}
$$

<a id="b57"></a>

- n<sub>0</sub> is the size of the original array A ⇒ an O(n) upper bound on the expected running time. For the lower bound, the first call of `RANDOMIZED-PARTITION` examines all n elements ⇒ Θ(n). (theorem) ∎

<a id="b58"></a>

Therefore, we can determine any order statistic in linear time on average, assuming that all elements are distinct.
