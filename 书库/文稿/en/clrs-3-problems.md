# Problems

原版第 113–117 页 · [中文](../zh/clrs-3-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>3-1 Asymptotic behavior of polynomials</em></strong>

<a id="b1"></a>

Let

<a id="b2"></a>

$$
p(n)=\sum_{i=0}^d a_i n^i\,,
$$

<a id="b3"></a>

where <em>a</em><sub><em>d</em></sub> &gt; 0, be a degree-<em>d</em> polynomial in <em>n</em>, and let <em>k</em> be a constant. Use the definitions of the asymptotic notations to prove the following properties.

<a id="b4"></a>

<strong><em>a.</em></strong> If <em>k</em> ≥ <em>d</em>, then <em>p</em>(<em>n</em>) = <em>O</em>(<em>n</em><sup><em>k</em></sup>).

<a id="b5"></a>

<strong><em>b.</em></strong> If <em>k</em> ≤ <em>d</em>, then <em>p</em>(<em>n</em>) = Ω(<em>n</em><sup><em>k</em></sup>).

<a id="b6"></a>

<strong><em>c.</em></strong> If <em>k</em> = <em>d</em>, then <em>p</em>(<em>n</em>) = Θ(<em>n</em><sup><em>k</em></sup>).

<a id="b7"></a>

<strong><em>d.</em></strong> If <em>k</em> &gt; <em>d</em>, then <em>p</em>(<em>n</em>) = <em>o</em>(<em>n</em><sup><em>k</em></sup>).

<a id="b8"></a>

<strong><em>e.</em></strong> If <em>k</em> &lt; <em>d</em>, then <em>p</em>(<em>n</em>) = <em>ω</em>(<em>n</em><sup><em>k</em></sup>).

<a id="b9"></a>

<strong><em>3-2 Relative asymptotic growths</em></strong>

[答案](clrs-sup-3-s-3-2.md#b0) · [手册](clrs-sup-2-s-3-2.md#b0)

<a id="b10"></a>

Indicate, for each pair of expressions (<em>A</em>, <em>B</em>) in the table below whether <em>A</em> is <em>O</em>, <em>o</em>, Ω, <em>ω</em>, or Θ of <em>B</em>. Assume that <em>k</em> ≥ 1, <em>ϵ</em> &gt; 0, and <em>c</em> &gt; 1 are constants. Write your answer in the form of the table with “yes” or “no” written in each box.

<a id="b11"></a>

|   | A | B | O | o | Ω | ω | Θ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| a. | lg<sup>k</sup> n | n<sup>ϵ</sup> |   |   |   |   |   |
| b. | n<sup>k</sup> | c<sup>n</sup> |   |   |   |   |   |
| c. | √n | n<sup>sin n</sup> |   |   |   |   |   |
| d. | 2<sup>n</sup> | 2<sup>n/2</sup> |   |   |   |   |   |
| e. | n<sup>lg c</sup> | c<sup>lg n</sup> |   |   |   |   |   |
| f. | lg(n!) | lg(n<sup>n</sup>) |   |   |   |   |   |

<a id="b12"></a>

<strong><em>3-3 Ordering by asymptotic growth rates</em></strong>

[答案](clrs-sup-3-s-3-3.md#b0) · [手册](clrs-sup-2-s-3-3.md#b0)

<a id="b13"></a>

<strong><em>a.</em></strong> Rank the following functions by order of growth. That is, find an arrangement <em>g</em><sub>1</sub>, <em>g</em><sub>2</sub>, … , <em>g</em><sub>30</sub> of the functions satisfying <em>g</em><sub>1</sub> = Ω(<em>g</em><sub>2</sub>), <em>g</em><sub>2</sub> = Ω(<em>g</em><sub>3</sub>), … , <em>g</em><sub>29</sub> = Ω(<em>g</em><sub>30</sub>). Partition your list into equivalence classes such that functions <em>f</em> (<em>n</em>) and <em>g</em>(<em>n</em>) belong to the same class if and only if <em>f</em> (<em>n</em>) = Θ(<em>g</em>(<em>n</em>)).

<a id="b14"></a>

|   |   |   |   |   |   |
| --- | --- | --- | --- | --- | --- |
| lg(lg<sup>\*</sup> <em>n</em>) | 2<sup>lg\* <em>n</em></sup> | (√2)<sup>lg n</sup> | <em>n</em><sup>2</sup> | <em>n</em>! | (lg <em>n</em>)! |
| (3/2)<sup><em>n</em></sup> | <em>n</em><sup>3</sup> | lg<sup>2</sup> <em>n</em> | lg(<em>n</em>!) | 2<sup>2<sup>n</sup></sup> | <em>n</em><sup>1/lg <em>n</em></sup> |
| ln ln <em>n</em> | lg<sup>\*</sup> <em>n</em> | <em>n</em> · 2<sup><em>n</em></sup> | <em>n</em><sup>lg lg <em>n</em></sup> | ln <em>n</em> | 1 |
| 2<sup>lg <em>n</em></sup> | (lg <em>n</em>)<sup>lg <em>n</em></sup> | <em>e</em><sup><em>n</em></sup> | 4<sup>lg <em>n</em></sup> | (<em>n</em> + 1)! | √(lg n) |
| lg<sup>\*</sup>(lg <em>n</em>) | 2<sup>√(2 lg n)</sup> | <em>n</em> | 2<sup><em>n</em></sup> | <em>n</em> lg <em>n</em> | 2<sup>2<sup>n</sup>+1</sup> |

<a id="b15"></a>

<strong><em>b.</em></strong> Give an example of a single nonnegative function <em>f</em> (<em>n</em>) such that for all functions <em>g</em><sub><em>i</em></sub>(<em>n</em>) in part (a), <em>f</em> (<em>n</em>) is neither <em>O</em>(<em>g</em><sub><em>i</em></sub>(<em>n</em>)) nor Ω(<em>g</em><sub><em>i</em></sub>(<em>n</em>)).

<a id="b16"></a>

<strong><em>3-4 Asymptotic notation properties</em></strong>

[答案](clrs-sup-3-s-3-4.md#b0) · [手册](clrs-sup-2-s-3-4.md#b0)

<a id="b17"></a>

Let <em>f</em> (<em>n</em>) and <em>g</em>(<em>n</em>) be asymptotically positive functions. Prove or disprove each of the following conjectures.

<a id="b18"></a>

<strong><em>a.</em></strong> <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) implies <em>g</em>(<em>n</em>) = <em>O</em>(<em>f</em> (<em>n</em>)).

<a id="b19"></a>

<strong><em>b.</em></strong> <em>f</em> (<em>n</em>) + <em>g</em>(<em>n</em>) = Θ(min {<em>f</em> (<em>n</em>), <em>g</em>(<em>n</em>)}).

<a id="b20"></a>

<strong><em>c.</em></strong> <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) implies lg <em>f</em> (<em>n</em>) = <em>O</em>(lg <em>g</em>(<em>n</em>)), where lg <em>g</em>(<em>n</em>) ≥ 1 and <em>f</em> (<em>n</em>) ≥ 1 for all sufficiently large <em>n</em>.

<a id="b21"></a>

<strong><em>d.</em></strong> <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) implies 2<sup><em>f</em>(<em>n</em>)</sup> = <em>O</em> (2<sup><em>g</em>(<em>n</em>)</sup>).

<a id="b22"></a>

<strong><em>e.</em></strong> <em>f</em> (<em>n</em>) = <em>O</em> ((<em>f</em> (<em>n</em>))<sup>2</sup>).

<a id="b23"></a>

<strong><em>f.</em></strong> <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) implies <em>g</em>(<em>n</em>) = Ω(<em>f</em> (<em>n</em>)).

<a id="b24"></a>

<strong><em>g.</em></strong> <em>f</em> (<em>n</em>) = Θ(<em>f</em> (<em>n</em>/2)).

<a id="b25"></a>

<strong><em>h.</em></strong> <em>f</em> (<em>n</em>) + <em>o</em>(<em>f</em> (<em>n</em>)) = Θ(<em>f</em> (<em>n</em>)).

<a id="b26"></a>

<strong><em>3-5 Manipulating asymptotic notation</em></strong>

<a id="b27"></a>

Let <em>f</em> (<em>n</em>) and <em>g</em>(<em>n</em>) be asymptotically positive functions. Prove the following identities:

<a id="b28"></a>

<strong><em>a.</em></strong> Θ(Θ(<em>f</em> (<em>n</em>))) = Θ(<em>f</em> (<em>n</em>)).

<a id="b29"></a>

<strong><em>b.</em></strong> Θ(<em>f</em> (<em>n</em>)) + <em>O</em>(<em>f</em> (<em>n</em>)) = Θ(<em>f</em> (<em>n</em>)).

<a id="b30"></a>

<strong><em>c.</em></strong> Θ(<em>f</em> (<em>n</em>)) + Θ(<em>g</em>(<em>n</em>)) = Θ(<em>f</em> (<em>n</em>) + <em>g</em>(<em>n</em>)).

<a id="b31"></a>

<strong><em>d.</em></strong> Θ(<em>f</em> (<em>n</em>)) · Θ(<em>g</em>(<em>n</em>)) = Θ(<em>f</em> (<em>n</em>) · <em>g</em>(<em>n</em>)).

<a id="b32"></a>

<strong><em>e.</em></strong> Argue that for any real constants <em>a</em><sub>1</sub>, <em>b</em><sub>1</sub> &gt; 0 and integer constants <em>k</em><sub>1</sub>, <em>k</em><sub>2</sub>, the following asymptotic bound holds:

<a id="b33"></a>

(a<sub>1</sub>n)<sup>k<sub>1</sub></sup> lg<sup>k<sub>2</sub></sup>(a<sub>2</sub>n) = Θ(n<sup>k<sub>1</sub></sup> lg<sup>k<sub>2</sub></sup> n).

<a id="b34"></a>

★ <strong><em>f.</em></strong> Prove that for <em>S</em> ⊆ Z, we have

<a id="b35"></a>

$$
\sum_{k\in S}\Theta(f(k))=\Theta\left(\sum_{k\in S} f(k)\right)\,,
$$

<a id="b36"></a>

assuming that both sums converge.

<a id="b37"></a>

★ <strong><em>g.</em></strong> Show that for <em>S</em> ⊆ Z, the following asymptotic bound does not necessarily hold, even assuming that both products converge, by giving a counterexample:

<a id="b38"></a>

$$
\prod_{k\in S}\Theta(f(k))=\Theta\left(\prod_{k\in S} f(k)\right)\,.
$$

<a id="b39"></a>

<strong><em>3-6 Variations on O and</em></strong> <strong><em>Ω</em></strong>

<a id="b40"></a>

Some authors define Ω-notation in a slightly different way than this textbook does. We’ll use the nomenclature $\overset{\infty}{\Omega}$ (read “omega infinity”) for this alternative definition. We say that $f(n)=\overset{\infty}{\Omega}(g(n))$ if there exists a positive constant <em>c</em> such that <em>f</em> (<em>n</em>) ≥ <em>cg</em>(<em>n</em>) ≥ 0 for infinitely many integers <em>n</em>.

<a id="b41"></a>

<strong><em>a.</em></strong> Show that for any two asymptotically nonnegative functions <em>f</em> (<em>n</em>) and <em>g</em>(<em>n</em>), we have <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) or $f(n)=\overset{\infty}{\Omega}(g(n))$ (or both).

<a id="b42"></a>

<strong><em>b.</em></strong> Show that there exist two asymptotically nonnegative functions <em>f</em> (<em>n</em>) and <em>g</em>(<em>n</em>) for which neither <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) nor <em>f</em> (<em>n</em>) = Ω(<em>g</em>(<em>n</em>)) holds.

<a id="b43"></a>

<strong><em>c.</em></strong> Describe the potential advantages and disadvantages of using $\overset{\infty}{\Omega}$-notation instead of Ω-notation to characterize the running times of programs.

<a id="b44"></a>

Some authors also define <em>O</em> in a slightly different manner. We’ll use <em>O</em><sup>′</sup> for the alternative definition: <em>f</em> (<em>n</em>) = <em>O</em><sup>′</sup>(<em>g</em>(<em>n</em>)) if and only if |<em>f</em> (<em>n</em>)| = <em>O</em>(<em>g</em>(<em>n</em>)).

<a id="b45"></a>

<strong><em>d.</em></strong> What happens to each direction of the “if and only if” in [Theorem 3.1](clrs-3-2.md#b24) on page 56 if we substitute <em>O</em><sup>′</sup> for <em>O</em> but still use Ω?

<a id="b46"></a>

Some authors define Õ (read “soft-oh”) to mean <em>O</em> with logarithmic factors ignored:

<a id="b47"></a>

Õ(g(n)) = {f(n) : there exist positive constants <em>c</em>, <em>k</em>, and <em>n</em><sub>0</sub> such that 0 ≤ <em>f</em> (<em>n</em>) ≤ <em>cg</em>(<em>n</em>) lg<sup><em>k</em></sup>(<em>n</em>) for all <em>n</em> ≥ <em>n</em><sub>0</sub>}.

<a id="b48"></a>

<strong><em>e.</em></strong> Define Ω̃ and Θ̃ in a similar manner. Prove the corresponding analog to [Theorem 3.1](clrs-3-2.md#b24).

<a id="b49"></a>

<strong><em>3-7 Iterated functions</em></strong>

[答案](clrs-sup-3-s-3-7.md#b0) · [手册](clrs-sup-2-s-3-7.md#b0)

<a id="b50"></a>

We can apply the iteration operator <sup>\*</sup> used in the lg<sup>\*</sup> function to any monotonically increasing function <em>f</em> (<em>n</em>) over the reals. For a given constant <em>c</em> ∈ R, we define the iterated function f<sub>c</sub><sup>\*</sup> by

<a id="b51"></a>

$$
f_c^*(n)=\min\{i\ge0:f^{(i)}(n)\le c\}\,,
$$

<a id="b52"></a>

which need not be well defined in all cases. In other words, the quantity f<sub>c</sub><sup>\*</sup>(n) is the minimum number of iterated applications of the function <em>f</em> required to reduce its argument down to <em>c</em> or less.

<a id="b53"></a>

For each of the functions <em>f</em> (<em>n</em>) and constants <em>c</em> in the table below, give as tight a bound as possible on f<sub>c</sub><sup>\*</sup>(n). If there is no <em>i</em> such that <em>f</em><sup>(<em>i</em>)</sup>(<em>n</em>) ≤ <em>c</em>, write “undefined” as your answer.

<a id="b54"></a>

|   | <em>f</em> (<em>n</em>) | <em>c</em> | f<sub>c</sub><sup>\*</sup>(n) |
| --- | --- | --- | --- |
| <strong><em>a.</em></strong> | <em>n</em> – 1 | 0 |   |
| <strong><em>b.</em></strong> | lg <em>n</em> | 1 |   |
| <strong><em>c.</em></strong> | <em>n</em>/2 | 1 |   |
| <strong><em>d.</em></strong> | <em>n</em>/2 | 2 |   |
| <strong><em>e.</em></strong> | √n | 2 |   |
| <strong><em>f.</em></strong> | √n | 1 |   |
| <strong><em>g.</em></strong> | <em>n</em><sup>1/3</sup> | 2 |   |
