# 35.3 The set-covering problem

Source pages 1438–1442 · [中文](../zh/clrs-35-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-35-4.md#b0) · [Manual](clrs-sup-2-l-35-4.md#b0)

参校 · 中文第 3 版 · 35.3 集合覆盖问题 · 第 672 页

<a id="b0"></a>

The set-covering problem is an optimization problem that models many problems that require resources to be allocated. Its corresponding decision problem generalizes the NP-complete vertex-cover problem and is therefore also NP-hard. The approximation algorithm developed to handle the vertex-cover problem doesn’t apply here, however. Instead, this section investigates a simple greedy heuristic with a logarithmic approximation ratio. That is, as the size of the instance gets larger, the size of the approximate solution may grow, relative to the size of an optimal solution. Because the logarithm function grows rather slowly, however, this approximation algorithm may nonetheless give useful results.

<a id="b1"></a>

An instance (<em>X</em>, <em>ℱ</em>) of the <strong><em>set-covering problem</em></strong> consists of a finite set <em>X</em> and a family <em>ℱ</em> of subsets of <em>X</em>, such that every element of <em>X</em> belongs to at least one subset in <em>ℱ</em>:

<a id="b2"></a>

$$
X=\bigcup_{S\in\mathcal F}S.
$$

<a id="b3"></a>

We say that a subfamily 𝒞 ⊆ <em>ℱ</em> <strong><em>covers</em></strong> a set of elements <em>U</em> if

<a id="b4"></a>

$$
U\subseteq\bigcup_{S\in\mathcal C}S.
$$

<a id="b5"></a>

The problem is to find a minimum-size subfamily 𝒞 ⊆ <em>ℱ</em> whose members cover all of <em>X</em>:

<a id="b6"></a>

$$
X=\bigcup_{S\in\mathcal C}S.
$$

<a id="b7"></a>

[Figure 35.3](clrs-35-3.md#b11) illustrates the set-covering problem. The size of 𝒞 is the number of sets it contains, rather than the number of individual elements in these sets, since every subfamily 𝒞 that covers <em>X</em> must contain all |<em>X</em>| individual elements. In [Figure 35.3](clrs-35-3.md#b11), the minimum set cover has size 3.

<a id="b8"></a>

The set-covering problem abstracts many commonly arising combinatorial problems. As a simple example, suppose that <em>X</em> represents a set of skills that are needed to solve a problem and that you have a given set of people available to work on the problem. You wish to form a committee, containing as few people as possible, such that for every requisite skill in <em>X</em>, at least one member of the committee has that skill. The decision version of the set-covering problem asks whether a covering exists with size at most <em>k</em>, where <em>k</em> is an additional parameter specified in the problem instance. The decision version of the problem is NP-complete, as [Exercise 35.3-2](clrs-35-3.md#b33) asks you to show.

<a id="b9"></a>

### A greedy approximation algorithm

<a id="b10"></a>

The greedy method in the procedure [GREEDY-SET-COVER](clrs-35-3.md#b13) works by picking, at each stage, the set <em>S</em> that covers the greatest number of remaining elements that are uncovered. In the example of [Figure 35.3](clrs-35-3.md#b11), GREEDY-SET-COVER adds to 𝒞, in order, the sets <em>S</em><sub>1</sub>, <em>S</em><sub>4</sub>, and <em>S</em><sub>5</sub>, followed by either <em>S</em><sub>3</sub> or <em>S</em><sub>6</sub>.

<a id="b11"></a>

![Figure 35.3  Set covering](../../assets/art4/i20361-en.svg)

<a id="b12"></a>

<strong>[Figure 35.3](clrs-35-3.md#b11)</strong> An instance (<em>X</em>, <em>ℱ</em>) of the set-covering problem, where <em>X</em> consists of the 12 tan points and <em>ℱ</em> = {<em>S</em><sub>1</sub>, <em>S</em><sub>2</sub>, <em>S</em><sub>3</sub>, <em>S</em><sub>4</sub>, <em>S</em><sub>5</sub>, <em>S</em><sub>6</sub>}. Each set <em>S</em><sub><em>i</em></sub> ∈ <em>ℱ</em> is outlined in blue. A minimum-size set cover 𝒞 = {<em>S</em><sub>3</sub>, <em>S</em><sub>4</sub>, <em>S</em><sub>5</sub>}, with size 3. The greedy algorithm produces a cover of size 4 by selecting either the sets <em>S</em><sub>1</sub>, <em>S</em><sub>4</sub>, <em>S</em><sub>5</sub>, and <em>S</em><sub>3</sub> or the sets <em>S</em><sub>1</sub>, <em>S</em><sub>4</sub>, <em>S</em><sub>5</sub>, and <em>S</em><sub>6</sub>, in order.

> 校注　图 35.3 的原图注在 S₆ 之后又列了一遍 S₄ 和 S₅。图中共有六个集合，这里按图只列 S₁ 至 S₆ 各一次。

<a id="b13"></a>

```
GREEDY-SET-COVER (X, ℱ)
1  U₀ = X
2  𝒞 = Ø
3  i = 0
4  while U_{i} ≠ Ø
5      select S ∈ ℱ that maximizes |S ∩ U_{i}|
6      U_{i+1} = U_{i} − S
7      𝒞 = 𝒞 ∪ {S}
8      i = i + 1
9  return 𝒞
```

<a id="b14"></a>

The greedy algorithm works as follows. At the start of each iteration, <em>U</em><sub><em>i</em></sub> is a subset of <em>X</em> containing the remaining uncovered elements, with the initial subset <em>U</em><sub>0</sub> containing all the elements in <em>X</em>. The set 𝒞 contains the subfamily being constructed. Line 5 is the greedy decision-making step, choosing a subset <em>S</em> that covers as many uncovered elements as possible (breaking ties arbitrarily). After <em>S</em> is selected, line 6 updates the set of remaining uncovered elements, denoting it by <em>U</em><sub><em>i</em>+1</sub>, and line 7 places <em>S</em> into 𝒞. When the algorithm terminates, 𝒞 is a subfamily of <em>ℱ</em> that covers <em>X</em>.

<a id="b15"></a>

### Analysis

<a id="b16"></a>

We now show that the greedy algorithm returns a set cover that is not too much larger than an optimal set cover.

<a id="b17"></a>

> <strong><em>Theorem 35.4</em></strong>

<a id="b18"></a>

The procedure GREEDY-SET-COVER run on a set <em>X</em> and family of subsets <em>ℱ</em> is a polynomial-time <em>O</em>(lg <em>X</em>)-approximation algorithm.

<a id="b19"></a>

<strong><em>Proof</em></strong> Let’s first show that the algorithm runs in time that is polynomial in |<em>X</em>| and |<em>ℱ</em>|. The number of iterations of the loop in lines 4–7 is bounded above by min {|<em>X</em>|, |<em>ℱ</em>|} = <em>O</em>(|<em>X</em>| + |<em>ℱ</em>|). The loop body can be implemented to run in <em>O</em>(|<em>X</em>|·|<em>ℱ</em>|) time. Thus the algorithm runs in <em>O</em>(|<em>X</em>|·|<em>ℱ</em>|·(|<em>X</em>|+|<em>ℱ</em>|)) time, which is polynomial in the input size. ([Exercise 35.3-3](clrs-35-3.md#b34) asks for a linear-time algorithm.)

<a id="b20"></a>

To prove the approximation bound, let 𝒞<sup>\*</sup> be an optimal set cover for the original instance (<em>X</em>, <em>ℱ</em>), and let <em>k</em> = |𝒞<sup>\*</sup>|. Since 𝒞<sup>\*</sup> is also a set cover of each subset <em>U</em><sub><em>i</em></sub> of <em>X</em> constructed by the algorithm, we know that any subset <em>U</em><sub><em>i</em></sub> constructed by the algorithm can be covered by <em>k</em> sets. Therefore, if (<em>U</em><sub><em>i</em></sub>, <em>ℱ</em>) is an instance of the set-covering problem, its optimal set cover has size at most <em>k</em>.

<a id="b21"></a>

If an optimal set cover for an instance (<em>U</em><sub><em>i</em></sub>, <em>ℱ</em>) has size at most <em>k</em>, at least one of the sets in 𝒞 covers at least |<em>U</em><sub><em>i</em></sub>|/<em>k</em> new elements. Thus, line 5 of GREEDY-SET-COVER, which chooses a set with the maximum number of uncovered elements, must choose a set in which the number of newly covered elements is at least |<em>U</em><sub><em>i</em></sub>|/<em>k</em>. These elements are removed when constructing <em>U</em><sub><em>i</em>+1</sub>, giving

<a id="b22"></a>

$$
|U_{i+1}| \le |U_{i}| - \frac{|U_{i}|}{k}
$$



$$
= |U_{i}| \left(1 - \frac{1}{k}\right).\tag{35.8}
$$

<a id="b23"></a>

Iterating inequality (35.8) gives

<a id="b24"></a>

$$
\begin{aligned}|U_{0}| &= |X|,\allowbreak\\|U_{1}| &\le |U_{0}| \left(1 - \frac{1}{k}\right),\\|U_{2}| &\le |U_{1}| \left(1 - \frac{1}{k}\right) = |U| \left(1 - \frac{1}{k}\right)^{2},\end{aligned}
$$

<a id="b25"></a>

and in general

<a id="b26"></a>

$$
|U_{i}| \le |U_{0}| \left(1 - \frac{1}{k}\right)^{i} = |X| \left(1 - \frac{1}{k}\right)^{i}.\tag{35.9}
$$

<a id="b27"></a>

The algorithm stops when <em>U</em><sub><em>i</em></sub> = Ø, which means that |<em>U</em><sub><em>i</em></sub>| &lt; 1. Thus an upper bound on the number of iterations of the algorithm is the smallest value of <em>i</em> for which |<em>U</em><sub><em>i</em></sub>| &lt; 1.

<a id="b28"></a>

Since 1 + <em>x</em> ≤ <em>e</em><sup><em>x</em></sup> for all real <em>x</em> (see inequality (3.14) on page 66), by letting <em>x</em> = −1/<em>k</em>, we have 1 − 1/<em>k</em> ≤ <em>e</em><sup>−1/<em>k</em></sup>, so that (1 − 1/<em>k</em>)<sup><em>k</em></sup> ≤ (<em>e</em><sup>−1/<em>k</em></sup>)<sup><em>k</em></sup> = 1/<em>e</em>. Denoting the number <em>i</em> of iterations by <em>ck</em> for some nonnegative integer <em>c</em>, we want <em>c</em> such that

<a id="b29"></a>

$$
|X| \left(1 - \frac{1}{k}\right)^{ck} \le |X| e^{-c} < 1.\tag{35.10}
$$

<a id="b30"></a>

Multiplying both sides by <em>e</em><sup><em>c</em></sup> and then taking the natural logarithm of both sides gives <em>c</em> ≥ ln |<em>X</em>|, so we can choose for <em>c</em> any integer that is at least ln |<em>X</em>|. We choose <em>c</em> = ⌈ln |<em>X</em>|⌉. Since <em>i</em> = <em>ck</em> is an upper bound on the number of iterations, which equals the size of 𝒞, and <em>k</em> = |𝒞<sup>\*</sup>|, we have |𝒞| ≤ <em>i</em> = <em>ck</em> = <em>c</em> |𝒞<sup>\*</sup>| = |𝒞<sup>\*</sup>| ⌈ln |<em>X</em>|⌉, and the theorem follows. ▪

<a id="b31"></a>

### Exercises

<a id="b32"></a>

<strong>35.3-1</strong> Consider each of the following words as a set of letters: {`arid`, `dash`, `drain`, `heard`, `lost`, `nose`, `shun`, `slate`, `snare`, `thread`}. Show which set cover GREEDY-SET-COVER produces when you break ties in favor of the word that appears first in the dictionary.

[Solution](clrs-sup-3-s-35-3-1.md#b0) · [Manual](clrs-sup-2-s-35-3-1.md#b0)

<a id="b33"></a>

<strong>35.3-2</strong> Show that the decision version of the set-covering problem is NP-complete by reducing the vertex-cover problem to it.

[Solution](clrs-sup-3-s-35-3-2.md#b0) · [Manual](clrs-sup-2-s-35-3-2.md#b0)

<a id="b34"></a>

<strong>35.3-3</strong> Show how to implement GREEDY-SET-COVER to run in <em>O</em>(Σ<sub><em>S</em>∈<em>ℱ</em></sub> |<em>S</em>|) time.

<a id="b35"></a>

<strong>35.3-4</strong> The proof of [Theorem 35.4](clrs-35-3.md#b17) says that when GREEDY-SET-COVER, run on the instance (<em>X</em>, <em>ℱ</em>), returns the subfamily 𝒞, then |𝒞| ≤ |𝒞<sup>\*</sup>| ⌈ln <em>X</em>⌉. Show that the following weaker bound is trivially true:

[Solution](clrs-sup-3-s-35-3-4.md#b0) · [Manual](clrs-sup-2-s-35-3-4.md#b0)

<a id="b36"></a>

$$
|\mathcal C|\le|\mathcal C^*|\max\{|S|:S\in\mathcal F\}\,.
$$

<a id="b37"></a>

<strong>35.3-5</strong> GREEDY-SET-COVER can return a number of different solutions, depending on how it breaks ties in line 5. Give a procedure BAD-SET-COVER-INSTANCE (<em>n</em>) that returns an <em>n</em>-element instance of the set-covering problem for which, depending on how line 5 breaks ties, GREEDY-SET-COVER can return a number of different solutions that is exponential in <em>n</em>.
