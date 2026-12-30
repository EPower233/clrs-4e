# Set-covering problem

Source pages 724–726 · [中文](../zh/clrs-sup-2-l-35-4.md) · [目录](../目录.md)

[Textbook](clrs-35-3.md#b0)

<a id="b0"></a>

<strong>Input:</strong> X, a finite set, and 𝓕, a family of subsets of X such that every element of X belongs to at least one subset in 𝓕: $X=\bigcup_{S\in\mathcal{F}}S$.

<a id="b1"></a>

<strong>Output:</strong> 𝓒 ⊆ 𝓕, where 𝓒 covers X.

<a id="b2"></a>

(A subfamily 𝓒 ⊆ 𝓕 <strong><em>covers</em></strong> a set U if $U\subseteq\bigcup_{S\in\mathcal{C}}S$.)

<a id="b3"></a>

Want to minimize |𝓒|, the number of sets in 𝓒.

<a id="b4"></a>

Idea:

<a id="b5"></a>

- Corresponding decision problem generalizes the NP-complete vertex-cover problem, therefore NP-hard.

<a id="b6"></a>

- Approximation algorithm for vertex-cover problem doesn’t apply. Need another approach.

<a id="b7"></a>

- Our approach will have a logarithmic approximation ratio: the size of the approximate solution grows relative to the size of an optimal solution as the problem instance grows. Still useful.

<a id="b8"></a>

### A greedy approximation algorithm

<a id="b9"></a>

Description:

<a id="b10"></a>

- After the ith iteration, set U<sub>i</sub> contains the remaining uncovered elements. Initially, U<sub>0</sub> = X, all the elements. Set 𝓒 contains the cover being constructed.

<a id="b11"></a>

- Repeatedly choose a subset S that covers the most uncovered elements possible. Break ties arbitrarily. Keep going until all elements are covered.

<a id="b12"></a>

- After choosing S, create U<sub>i +1</sub> by removing remove elements of S from U<sub>i</sub>. Place S into 𝓒.

<a id="b13"></a>

- When the algorithm returns 𝓒, the set 𝓒 contains a subfamily of 𝓕 that covers X.

<a id="b14"></a>

```
GREEDY-SET-COVER(X, 𝓕)
  U₀ = X
  𝓒 = ∅
  i = 0
  while U_{i} ≠ ∅
    select S ∈ 𝓕 that maximizes |S ∩ U_{i}|
    U_{i +1} = U_{i} − S
    𝓒 = 𝓒 ∪ {S}
    i = i + 1
  return 𝓒
```

<a id="b15"></a>

The number of iterations of the <strong>while</strong> loop is bounded above by min {|X|, |𝓕 |} = O(|X| + |F |), and the loop body can be easily implemented to run in O(|X| ⋅ |𝓕 |) time, so a simple implementation has running time O(|X| ⋅ |𝓕 | ⋅ (|X| + |𝓕 |)).

<a id="b16"></a>

<strong><em>Example:</em></strong> The figure below shows an instance (X, 𝓕) of the set covering. X is the 12 black points and 𝓕 = {S<sub>1</sub>, S<sub>2</sub>, S<sub>3</sub>, S<sub>4</sub>, S<sub>5</sub>, S<sub>6</sub>}.

<a id="b17"></a>

![Diagram from Set-covering problem](../../assets/supfig/c137.svg)

<a id="b18"></a>

`GREEDY-SET-COVER` selects S<sub>1</sub>, then S<sub>4</sub>, then S<sub>5</sub>, then S<sub>3</sub> or S<sub>6</sub>.

<a id="b19"></a>

A minimum-size set cover is 𝓒 = {S<sub>3</sub>, S<sub>4</sub>, S<sub>5</sub>}.

<a id="b20"></a>

> \[The following theorem and its proof are new in the fourth edition.\]

<a id="b21"></a>

#### Theorem

<a id="b22"></a>

`GREEDY-SET-COVER` is a polynomial-time O(lg X)-approximation algorithm.

<a id="b23"></a>

<strong><em>Proof</em></strong> Have already shown that the algorithm runs in O(|X| ⋅ |𝓕 | ⋅ (|X| + |𝓕 |)) time, which is polynomial in the input size.

<a id="b24"></a>

Need to prove the approximation bound.

<a id="b25"></a>

- Let 𝓒<sup>∗</sup> be an optimal set cover for the instance (X, 𝓕), and k = |𝓒<sup>∗</sup>|.

<a id="b26"></a>

- 𝓒<sup>∗</sup> is also a set cover for each subset U<sub>i</sub> created during the algorithm. ⇒ Any U<sub>i</sub> can be covered by k sets. ⇒ An instance (U<sub>i</sub>, 𝓕) has an optimal set cover of size ≤ k.

<a id="b27"></a>

- If an optimal set cover for instance (U<sub>i</sub>, 𝓕) has size ≤ k, then at least one of the sets in 𝓒 covers at least |U<sub>i</sub>| /k new elements. ⇒ The set S chosen in each iteration must choose a set covering ≥ |U<sub>i</sub>| /k new elements.

<a id="b28"></a>

- These elements are removed when creating U<sub>i +1</sub>, so

<a id="b29"></a>

$$
\begin{aligned}|U_{i+1}|&\le |U_{i}|-\frac{|U_{i}|}{k}\\&=U_{i}\left(1-\frac{1}{k}\right).\end{aligned}
$$

<a id="b30"></a>

- Iterating this inequality gives

<a id="b31"></a>

$$
\begin{aligned}&|U_{0}|=X,\\&|U_{1}|\le |U_{0}|\left(1-\frac{1}{k}\right),\\&|U_{2}|\le |U_{1}|\left(1-\frac{1}{k}\right)\le |U_{0}|\left(1-\frac{1}{k}\right)^{2}.\end{aligned}
$$

<a id="b32"></a>

In general:

<a id="b33"></a>

$$
|U_{i}| \le |U_{0}|\left(1 - \frac{1}{k}\right)^{i} = |X|\left(1 - \frac{1}{k}\right)^{i}.
$$

<a id="b34"></a>

- The algorithm stops when |U<sub>i</sub>| = 0

<a id="b35"></a>

$$
⇒ |U_{i}| < 1
$$

<a id="b36"></a>

⇒ Upper bound on number of iterations is smallest i such that |U<sub>i</sub>| &lt; 1.

<a id="b37"></a>

- Using inequality (3.14), 1 + x ≤ e<sup>x</sup> for all real x. Let x = −1/k ⇒ 1 − 1/k ≤ e <sup>−1/k</sup> ⇒ (1 − 1/k)<sup>k</sup> ≤ (e <sup>−1/k</sup>)<sup>k</sup> = e <sup>−1</sup>.

<a id="b38"></a>

- Denote number i of iterations by ck for some c ≥ 0. Want c such that |X|(1 − 1/k)<sup>ck</sup> ≤ |X| e <sup>−c</sup> &lt; 1.

<a id="b39"></a>

- Multiply both sides by e<sup>c</sup> and take natural logarithm of both sides, giving c &gt; ln |X|. ⇒ Can choose for c any integer &gt; ln |X|.

<a id="b40"></a>

- Choose c = ⌈ln |X|⌉ + 1.

<a id="b41"></a>

- i = ck is an upper bound on number of iterations, which equals |𝓒|. k = |𝓒<sup>∗</sup>|. Thus, |𝓒| ≤ i = ck = c |𝓒<sup>∗</sup>| = |𝓒<sup>∗</sup>|(⌈ln |X|⌉ + 1).

<a id="b42"></a>

$$
⇒ |𝓒| = |𝓒^{∗}| O(\lg  X) .  \blacksquare
$$
