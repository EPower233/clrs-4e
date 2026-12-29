# The subset-sum problem

Source pages 729–734 · [中文](../zh/clrs-sup-2-l-35-6.md) · [目录](../目录.md)

[Textbook](clrs-35-5.md#b0)

<a id="b0"></a>

<strong>Input:</strong> Pair (S, t), where S is a set {x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>} of positive integers and t is a positive integer.

<a id="b1"></a>

<strong>Output:</strong> A subset of {x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>} whose sum is as large as possible but not larger than t.

<a id="b2"></a>

Decision problem (seen in [Section 34.5.5](clrs-34-5.md#b93)) asks whether there exists a subset of S that adds up exactly to the target value t. The subset-sum problem is NP-complete.

<a id="b3"></a>

### An exponential-time exact algorithm

<a id="b4"></a>

#### Idea:

<a id="b5"></a>

- Compute, for each subset S′ of S, the sum of the elements in S′. Select the subset S′ with sum closest to t.

<a id="b6"></a>

- Returns an optimal solution, but takes exponential time.

<a id="b7"></a>

- Implement with an iterative procedure. In iteration i, compute the sums of all subsets of {x<sub>1</sub>, x<sub>2</sub>, …, x<sub>i</sub>}, using as a starting point the sums of all subsets of

<a id="b8"></a>

$$
\{ x_{1},\allowbreak  x_{2},\allowbreak  \ldots ,\allowbreak  x_{i -1}\} .
$$

<a id="b9"></a>

- If a subset S′ has a sum exceeding t, do not maintain it, since no superset of S′ could be an optimal solution.

<a id="b10"></a>

<strong><em>Notation:</em></strong> If L is a list of positive integers and x is another positive integer, then L + x denotes the list of integers derived from L by increasing each element of L by x.

<a id="b11"></a>

<strong><em>Example:</em></strong> L = ⟨1, 2, 3, 5, 9⟩ ⇒ L + 2 = ⟨3, 4, 5, 7, 11⟩.

<a id="b12"></a>

Also use this notation for sets: S + x = {s + x: s ∈ S}.

<a id="b13"></a>

The procedure `EXACT-SUBSET-SUM` works as follows:

<a id="b14"></a>

1\. Iteratively compute L<sub>i</sub>, the list of sums of all subsets of {x<sub>1</sub>, …, x<sub>i</sub>} that do not exceed t.

<a id="b15"></a>

2\. Use an auxiliary procedure `MERGE-LISTS`(L, L′), which returns the sorted list that is the merge of its two sorted input lists L and L′ with duplicate values removed.

<a id="b16"></a>

3\. Return the maximum value in L<sub>n</sub>.

<a id="b17"></a>

```
EXACT-SUBSET-SUM(S, n, t)
  L₀ = ⟨0⟩
  for i = 1 to n
    L_{i} = MERGE-LISTS(L_{i −1}, L_{i −1} + x_{i})
    remove from L_{i} every element that is greater than t
  return the largest element in L_{n}
```

<a id="b18"></a>

The length of L<sub>i</sub> can be as much as 2<sup>i</sup>, and so `EXACT-SUBSET-SUM` has running time O(2<sup>n</sup>). Some special cases exist where it is a polynomial-time algorithm.

<a id="b19"></a>

### A fully polynomial-time approximation scheme

<a id="b20"></a>

Fully polynomial-time approximation scheme comes from “trimming” each list L<sub>i</sub> after it is created:

<a id="b21"></a>

- If two values in list L are close to each other, do not need to maintain both explicitly (since need only an approximate solution).

<a id="b22"></a>

- Use trimming parameter δ, where 0 &lt; δ &lt; 1.

<a id="b23"></a>

- <strong><em>Trim</em></strong> a list L by δ to get result L′: Remove as many elements from L as possible so that L′ contains an element z that approximates every element y removed from L such that y/(1 + δ) ≤ z ≤ y.

<a id="b24"></a>

- The element z “represents” y in L′.

<a id="b25"></a>

- Trimming can decrease the number of elements kept while keeping a close representative value in the list for each deleted element.

<a id="b26"></a>

<strong><em>Example:</em></strong> Trim L = ⟨10, 11, 12, 15, 20, 21, 22, 23, 24, 29⟩ by δ = 0.1.

<a id="b27"></a>

Result: L′ = ⟨10, 12, 15, 20, 23, 29⟩.

<a id="b28"></a>

- Deleted value 11 is represented by 10.

<a id="b29"></a>

- Deleted values 21 and 22 are represented by 20.

<a id="b30"></a>

- Deleted value 24 is represented by 23.

<a id="b31"></a>

#### Trimming procedure

<a id="b32"></a>

<strong>Input:</strong> List L = ⟨y<sub>1</sub>, y<sub>2</sub>, …, y<sub>m</sub>⟩ sorted into monotonically increasing order; parameter δ.

<a id="b33"></a>

<strong>Output:</strong> A trimmed, sorted list L′.

<a id="b34"></a>

Scans the elements of L in monotonically increasing order. A number is appended onto the returned list L′ only if it is the first element of L or if it cannot be represented by the most recent number placed into L′.

<a id="b35"></a>

Runs in Θ(m) time.

<a id="b36"></a>

```
TRIM(L, δ)
  let m be the length of L
  L′ = ⟨y₁⟩
  last = y₁
  for i = 2 to m
    if y_{i} > last ⋅ (1 + δ)  // y_{i} ≥ last because L is sorted
      append y_{i} onto the end of L′
      last = y_{i}
  return L′
```

<a id="b37"></a>

### Approximation scheme for subset-sum

<a id="b38"></a>

Given `TRIM`, construct an approximation scheme.

<a id="b39"></a>

<strong>Input:</strong> Set S = {x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>} of n integers (in arbitrary order), size n = |S|, target integer t, “approximation parameter” ϵ where 0 &lt; ϵ &lt; 1.

<a id="b40"></a>

<strong>Output:</strong> Value z<sup>∗</sup>, within a 1 + ϵ factor of the optimal solution.

<a id="b41"></a>

Procedure overview:

<a id="b42"></a>

- Initialize list L<sub>0</sub> to be the list containing 0.

<a id="b43"></a>

- Let P<sub>i</sub> be the set of values obtained by summing all 2<sup>i</sup> subsets of {x<sub>1</sub>, x<sub>2</sub>, …, x<sub>i</sub>}.

<a id="b44"></a>

- The <strong>for</strong> loop computes L<sub>i</sub> as a sorted list containing a suitably trimmed version of the set P<sub>i</sub>, with all elements larger than t removed.

<a id="b45"></a>

- Since L<sub>i</sub> is created from L<sub>i −1</sub>, must ensure that the repeated trimming doesn’t introduce too much compounded inaccuracy. Therefore use ϵ/2n for the trimming parameter δ, rather than ϵ.

<a id="b46"></a>

<strong><em>Example:</em></strong> If S = {1, 4, 5}, then

<a id="b47"></a>

- P<sub>1</sub> = {0, 1}.

<a id="b48"></a>

- P<sub>2</sub> = {0, 1, 4, 5}.

<a id="b49"></a>

- P<sub>3</sub> = {0, 1, 4, 5, 6, 9, 10}.

<a id="b50"></a>

```
APPROX-SUBSET-SUM(S, n, t, ϵ)
  L₀ = ⟨0⟩
  for i = 1 to n
    L_{i} = MERGE-LISTS(L_{i −1}, L_{i −1} + x_{i})
    L_{i} = TRIM(L_{i}, ϵ/2n)
    remove from L_{i} every element that is greater than t
  let z^{∗} be the largest value in L_{n}
  return z^{∗}
```

<a id="b51"></a>

<strong><em>Example:</em></strong> Suppose S = ⟨104, 102, 201, 101⟩ with t = 308 and ϵ = 0.40.

<a id="b52"></a>

The trimming parameter δ is ϵ/8 = 0.05.

<a id="b53"></a>

`APPROX-SUBSET-SUM` initially sets L<sub>0</sub> = ⟨0⟩.

<a id="b54"></a>

Then, the procedure proceeds as follows for each iteration i in the three lines in the body of the <strong>for</strong> loop.

<a id="b55"></a>

$$
i = 1 :
$$

<a id="b56"></a>

line 1: L<sub>1</sub> = ⟨0, 104⟩,

<a id="b57"></a>

line 2: L<sub>1</sub> = ⟨0, 104⟩,

<a id="b58"></a>

line 3: L<sub>1</sub> = ⟨0, 104⟩.

<a id="b59"></a>

$$
i = 2 :
$$

<a id="b60"></a>

line 1: L<sub>2</sub> = ⟨0, 102, 104, 206⟩,

<a id="b61"></a>

line 2: L<sub>2</sub> = ⟨0, 102, 206⟩,

<a id="b62"></a>

line 3: L<sub>2</sub> = ⟨0, 102, 206⟩.

<a id="b63"></a>

$$
i = 3 :
$$

<a id="b64"></a>

line 1: L<sub>3</sub> = ⟨0, 102, 201, 206, 303, 407⟩,

<a id="b65"></a>

line 2: L<sub>3</sub> = ⟨0, 102, 201, 303, 407⟩,

<a id="b66"></a>

line 3: L<sub>3</sub> = ⟨0, 102, 201, 303⟩.

<a id="b67"></a>

$$
i = 4 :
$$

<a id="b68"></a>

line 1: L<sub>4</sub> = ⟨0, 101, 102, 201, 203, 302, 303, 404⟩,

<a id="b69"></a>

line 2: L<sub>4</sub> = ⟨0, 101, 201, 302, 404⟩,

<a id="b70"></a>

line 3: L<sub>4</sub> = ⟨0, 101, 201, 302⟩.

<a id="b71"></a>

The algorithm returns z<sup>∗</sup> = 302 as its answer. This is well within ϵ = 40% of the optimal answer 307 = 104 + 102 + 101. In fact, it is within 2%.

<a id="b72"></a>

#### Theorem

<a id="b73"></a>

`APPROX-SUBSET-SUM` is a fully polynomial-time approximation scheme for the subset-sum problem.

<a id="b74"></a>

<strong><em>Proof</em></strong> The operations of trimming L<sub>i</sub> and removing from L<sub>i</sub> every element that is greater than t maintain the property that every element of L<sub>i</sub> is also a member of P<sub>i</sub>. Therefore, the value z<sup>∗</sup> returned is indeed the sum of some subset of S.

<a id="b75"></a>

Let y<sup>∗</sup> ∈ P<sub>n</sub> denote an optimal solution to the subset-sum problem. Because the procedure ensures that z<sup>∗</sup> ≤ t by removing from L<sub>i</sub> every element that is greater than t, must have z<sup>∗</sup> ≤ y<sup>∗</sup>. Need to show that y<sup>∗</sup>/z<sup>∗</sup> ≤ 1 + ϵ. Must also show that the running time of this algorithm is polynomial in both 1/ϵ and the size of the input.

<a id="b76"></a>

- By [Exercise 35.5-2](clrs-35-5.md#b62), for every element y in P<sub>i</sub> that is at most t, there exists an element z ∈ L<sub>i</sub> such that

<a id="b77"></a>

$$
\frac{y}{\left(1+\frac{\epsilon}{2n}\right)^i}\le z\le y.
$$

<a id="b78"></a>

- The above inequality must hold for y<sup>∗</sup> ∈ P<sub>n</sub>. ⇒ there exists an element z ∈ L<sub>n</sub> such that

<a id="b79"></a>

$$
\frac{y^\ast}{\left(1+\frac{\epsilon}{2n}\right)^n}\le z\le y^\ast,
$$

<a id="b80"></a>

and thus

<a id="b81"></a>

$$
\frac{y^\ast}{z}\le\left(1+\frac{\epsilon}{2n}\right)^n.
$$

<a id="b82"></a>

- Since there exists an element z ∈ L<sub>n</sub> fulfilling the above inequality, the inequality must hold for z<sup>∗</sup>, which is the largest value in L<sub>n</sub>; that is,

<a id="b83"></a>

$$
\frac{y^\ast}{z^\ast}\le\left(1+\frac{\epsilon}{2n}\right)^n.
$$

<a id="b84"></a>

- Now, show that y<sup>∗</sup>/z<sup>∗</sup> ≤ 1 + ϵ by showing that (1 + ϵ/2n)<sup>n</sup> ≤ 1 + ϵ.

<a id="b85"></a>

•

$$
0<\epsilon<1\Rightarrow\left(\frac{\epsilon}{2}\right)^2\le\frac{\epsilon}{2}.
$$

<a id="b86"></a>

- By equation (3.16), lim<sub>n→∞</sub>(1 + ϵ/2n)<sup>n</sup> = e<sup>ϵ/2</sup>. By [Exercise 35.5-3](clrs-35-5.md#b63),

<a id="b87"></a>

$$
\frac{d}{dn}\left(1+\frac{\epsilon}{2n}\right)^n>0.
$$

<a id="b88"></a>

- Therefore, the function (1 + ϵ/2n)<sup>n</sup> increases with n as it approaches its limit of e<sup>ϵ/2</sup>, and

<a id="b89"></a>

$$
\begin{aligned}\left(1+\frac{\epsilon}{2n}\right)^n&\le e^{\frac{\epsilon}{2}}\\&\le 1+\frac{\epsilon}{2}+\left(\frac{\epsilon}{2}\right)^2\end{aligned}
$$

<a id="b90"></a>

(inequality (3.15), e<sup>x</sup> ≤ 1 + x + x<sup>2</sup> when |x| &lt; 1)

<a id="b91"></a>

$$
\le  1 + \epsilon .
$$

<a id="b92"></a>

- Combining the above inequality and y<sup>∗</sup>/z<sup>∗</sup> ≤ (1 + ϵ/2n)<sup>n</sup> completes the analysis of the approximation ratio.

<a id="b93"></a>

To show that `APPROX-SUBSET-SUM` is a fully polynomial-time approximation scheme, derive a bound on the length of L<sub>i</sub>.

<a id="b94"></a>

- After trimming, must have z′/z &gt; 1 + ϵ/2n for successive elements z and z′ of L<sub>i</sub>, so that they differ by a factor of at least 1 + ϵ/2n.

<a id="b95"></a>

- Each list, therefore, contains the value 0, possibly the value 1, and up to

<a id="b96"></a>

$$
\left\lfloor\log_{1+\frac{\epsilon}{2n}}t\right\rfloor
$$

<a id="b97"></a>

additional values.

<a id="b98"></a>

- The number of elements in each list L<sub>i</sub> is at most

<a id="b99"></a>

$$
\begin{aligned}&\log_{1+\frac{\epsilon}{2n}}t+2\\&\qquad=\frac{\ln t}{\ln\left(1+\frac{\epsilon}{2n}\right)}+2\\&\qquad\le\frac{2n\left(1+\frac{\epsilon}{2n}\right)\ln t}{\epsilon}+2\end{aligned}
$$

<a id="b100"></a>

(by inequality (3.23), x/(1 + x) ≤ ln(1 + x) with x = ϵ/2n)

<a id="b101"></a>

$$
<\frac{3n\ln t}{\epsilon}+2.
$$

<a id="b102"></a>

This bound is polynomial in the size of the input—which is the number of bits lg t needed to represent t plus the number of bits needed to represent the set S, which is in turn polynomial in n—and in 1/ϵ.

<a id="b103"></a>

Since the running time of `APPROX-SUBSET-SUM` is polynomial in the lengths of the L<sub>i</sub>, conclude that `APPROX-SUBSET-SUM` is a fully polynomial-time approximation scheme. ∎
