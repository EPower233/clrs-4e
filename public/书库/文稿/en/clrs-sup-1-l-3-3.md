# Asymptotic notation: formal definitions

Source pages 32–37 · [中文](../zh/clrs-sup-1-l-3-3.md) · [目录](../目录.md)

[Textbook](clrs-3-2.md#b0)

<a id="b0"></a>

### O-notation

<a id="b1"></a>

O(g(n)) = {f(n): there exist positive constants c and n<sub>0</sub> such that 0 ≤ f(n) ≤ cg(n) for all n ≥ n<sub>0</sub>}.

<a id="b2"></a>

![Diagram from Asymptotic notation: formal definitions](../../assets/supfig/c009.svg)

<a id="b3"></a>

g(n) is an <strong><em>asymptotic upper bound</em></strong> for f(n).

<a id="b4"></a>

If f(n) ∈ O(g(n)), we write f(n) = O(g(n)) (will precisely explain this soon).

<a id="b5"></a>

#### Example

<a id="b6"></a>

2n<sup>2</sup> = O(n<sup>3</sup>), with c = 1 and n<sub>0</sub> = 2.

<a id="b7"></a>

Examples of functions in O(n<sup>2</sup>):

<a id="b8"></a>

$$
n^{2}
$$

<a id="b9"></a>

$$
\begin{aligned}&n^{2}+n\\&n^{2}+1000n\\&1000n^{2}+1000n\end{aligned}
$$

<a id="b10"></a>

Also, n

<a id="b11"></a>

$$
\begin{aligned}&\frac{n}{1000}\\&n^{1.99999}\end{aligned}
$$

<a id="b12"></a>

$$
\frac{n^{2}}{\lg \lg \lg n}
$$

<a id="b13"></a>

### Ω-notation

<a id="b14"></a>

Ω(g(n)) = {f(n): there exist positive constants c and n<sub>0</sub> such that 0 ≤ cg(n) ≤ f(n) for all n ≥ n<sub>0</sub>}.

<a id="b15"></a>

![Diagram from Asymptotic notation: formal definitions](../../assets/supfig/c010.svg)

<a id="b16"></a>

g(n) is an <strong><em>asymptotic lower bound</em></strong> for f(n).

<a id="b17"></a>

#### Example

<a id="b18"></a>

$\sqrt{n}=\Omega(\lg n)$, with c = 1 and n<sub>0</sub> = 16.

<a id="b19"></a>

Examples of functions in Ω(n<sup>2</sup>):

<a id="b20"></a>

$$
n^{2}
$$

<a id="b21"></a>

$$
\begin{aligned}&n^{2}+n\\&n^{2}-n\\&1000n^{2}+1000n\\&1000n^{2}-1000n\end{aligned}
$$

<a id="b22"></a>

Also, n<sup>3</sup>

<a id="b23"></a>

$$
n^{2.00001}
$$

<a id="b24"></a>

$$
n^{2} \lg  \lg  \lg  n   2^{2^{n}}
$$

<a id="b25"></a>

### Θ-notation

<a id="b26"></a>

Θ(g(n)) = {f(n): there exist positive constants c<sub>1</sub>, c<sub>2</sub>, and n<sub>0</sub> such that 0 ≤ c<sub>1</sub>g(n) ≤ f(n) ≤ c<sub>2</sub>g(n) for all n ≥ n<sub>0</sub>}.

<a id="b27"></a>

![Diagram from Asymptotic notation: formal definitions](../../assets/supfig/c011.svg)

<a id="b28"></a>

g(n) is an <strong><em>asymptotically tight bound</em></strong> for f(n).

<a id="b29"></a>

#### Example

<a id="b30"></a>

n<sup>2</sup>/2 − 2n = Θ(n<sup>2</sup>), with c<sub>1</sub> = 1/4, c<sub>2</sub> = 1/2, and n<sub>0</sub> = 8.

<a id="b31"></a>

#### Theorem

<a id="b32"></a>

f(n) = Θ(g(n)) if and only if f = O(g(n)) and f = Ω(g(n)).

<a id="b33"></a>

Leading constants and low-order terms don’t matter.

<a id="b34"></a>

Can express a constant factor as O(1) or Θ(1), since it’s within a constant factor of 1.

<a id="b35"></a>

### Asymptotic notation and running times

<a id="b36"></a>

Need to be careful to use asymptotic notation correctly when characterizing a running time. Asymptotic notation describes functions, which in turn describe running times. Must be careful to specify <em>which</em> running time.

<a id="b37"></a>

For example, the worst-case running time for insertion sort is O(n<sup>2</sup>), Ω(n<sup>2</sup>), and Θ(n<sup>2</sup>); all are correct. Prefer to use Θ(n<sup>2</sup>) here, since it’s the most precise. The best-case running time for insertion sort is O(n), Ω(n), and Θ(n); prefer Θ(n).

<a id="b38"></a>

But <em>cannot</em> say that the running time for insertion sort is Θ(n<sup>2</sup>), with “worst-case” omitted. Omitting the case means making a blanket statement that covers <em>all</em> cases, and insertion sort does <em>not</em> run in Θ(n<sup>2</sup>) time in all cases.

<a id="b39"></a>

<em>Can</em> make the blanket statement that the running time for insertion sort is O(n<sup>2</sup>), or that it’s Ω(n), because these asymptotic running times are true for all cases.

<a id="b40"></a>

For merge sort, its running time is Θ(n lg n) in all cases, so it’s OK to omit which case.

<a id="b41"></a>

Common error: conflating O-notation with Θ-notation by using O-notation to indicate an asymptotically tight bound. O-notation gives only an asymptotic upper bound. Saying “an O(n lg n)-time algorithm runs faster than an O(n<sup>2</sup>)-time algorithm” is not necessarily true. An algorithm that runs in Θ(n) time also runs in O(n<sup>2</sup>) time. If you really mean an asymptotically tight bound, then use Θ-notation.

<a id="b42"></a>

Use the simplest and most precise asymptotic notation that applies. Suppose that an algorithm’s running time is 3n<sup>2</sup> + 20n. Best to say that it’s Θ(n<sup>2</sup>). Could say that it’s O(n<sup>3</sup>), but that’s less precise. Could say that it’s Θ(3n<sup>2</sup> + 20n), but that obscures the order of growth.

<a id="b43"></a>

### Asymptotic notation in equations

<a id="b44"></a>

#### When on right-hand side

<a id="b45"></a>

O(n<sup>2</sup>) stands for some anonymous function in the set O(n<sup>2</sup>).

<a id="b46"></a>

2n<sup>2</sup> + 3n + 1 = 2n<sup>2</sup> + Θ(n) means 2n<sup>2</sup> + 3n + 1 = 2n<sup>2</sup> + f(n) <em>for some</em> f(n) ∈ Θ(n). In particular, f(n) = 3n + 1.

<a id="b47"></a>

Interpret the number of anonymous functions as equaling the number of times the asymptotic notation appears:

<a id="b48"></a>

$$
\sum_{i=1}^n O(i)
$$

OK: 1 anonymous function

<a id="b49"></a>

$$
O(1)+O(2)+\cdots+O(n)
$$

not OK: n hidden constants ⇒ no clean interpretation

<a id="b50"></a>

#### When on left-hand side

<a id="b51"></a>

No matter how the anonymous functions are chosen on the left-hand side, there is a way to choose the anonymous functions on the right-hand side to make the equation valid.

<a id="b52"></a>

Interpret 2n<sup>2</sup> + Θ(n) = Θ(n<sup>2</sup>) as meaning <em>for all</em> functions f(n) ∈ Θ(n), there exists a function g(n) ∈ Θ(n<sup>2</sup>) such that 2n<sup>2</sup> + f(n) = g(n).

<a id="b53"></a>

Can chain together:

<a id="b54"></a>

$$
\begin{aligned}2n^{2}+3n+1&=2n^{2}+\Theta(n)\\&=\Theta(n^{2}).\end{aligned}
$$

<a id="b55"></a>

Interpretation:

<a id="b56"></a>

- First equation: There exists f(n) ∈ Θ(n) such that 2n<sup>2</sup> + 3n + 1 = 2n<sup>2</sup> + f(n).

<a id="b57"></a>

- Second equation: For all g(n) ∈ Θ(n) (such as the f(n) used to make the first equation hold), there exists h(n) ∈ Θ(n<sup>2</sup>) such that 2n<sup>2</sup> + g(n) = h(n).

<a id="b58"></a>

### Proper abuses of asymptotic notation

<a id="b59"></a>

It’s usually clear what variable in asymptotic notation is tending toward ∞: in O(g(n)), looking at the growth of g(n) as n grows.

<a id="b60"></a>

What about O(1)? There’s no variable appearing in the asymptotic notation. Use the context to disambiguate: in f(n) = O(1), the variable is n, even though it does not appear in the right-hand side of the equation.

<a id="b61"></a>

#### Subtle point: asymptotic notation in recurrences

<a id="b62"></a>

Often abuse asymptotic notation when writing recurrences: T(n) = O(1) for n &lt; 3. Strictly speaking, this statement is meaningless. Definition of O-notation says that T(n) is bounded above by a constant c &gt; 0 for n ≥ n<sub>0</sub>, for some n<sub>0</sub> &gt; 0. The value of T(n) for n &lt; n<sub>0</sub> might not be bounded. So when we say T(n) = O(1) for n &lt; 3, cannot determine any constraint on T(n) when n &lt; 3 because could have n<sub>0</sub> &gt; 3.

<a id="b63"></a>

What we really mean is that there exists a constant c &gt; 0 such that T(n) ≤ c for n &lt; 3. This convention allows us to avoid naming the bounding constant so that we can focus on the more important part of the recurrence.

<a id="b64"></a>

#### Asymptotic notation defined for only subsets

<a id="b65"></a>

Suppose that an algorithm assumes that its input size is a power of 2. Can still use asymptotic notation to describe the growth of its running time. In general, can use asymptotic notation for f(n) defined on only a subset of ℕ or ℝ.

<a id="b66"></a>

### o-notation

<a id="b67"></a>

o(g(n)) = {f(n): for all constants c &gt; 0, there exists a constant n<sub>0</sub> &gt; 0 such that 0 ≤ f(n) &lt; cg(n) for all n ≥ n<sub>0</sub>}.

<a id="b68"></a>

$$
\begin{aligned}&\text{Another view, probably easier to use: }\lim_{n\to\infty}\frac{f(n)}{g(n)}=0.\\&n^{1.9999}=o(n^2)\\&\frac{n^2}{\lg n}=o(n^2)\end{aligned}
$$

<a id="b69"></a>

$$
n^2\ne o(n^2)
$$

(just like $2\not<2$)

<a id="b70"></a>

$$
\frac{n^{2}}{1000} \ne o(n^{2})
$$

<a id="b71"></a>

### ω-notation

<a id="b72"></a>

ω(g(n)) = {f(n): for all constants c &gt; 0, there exists a constant n<sub>0</sub> &gt; 0 such that 0 ≤ cg(n) &lt; f(n) for all n ≥ n<sub>0</sub>}.

<a id="b73"></a>

Another view, again, probably easier to use: $\lim_{n\to\infty}\frac{f(n)}{g(n)}=\infty$.

<a id="b74"></a>

$$
\begin{aligned}&n^{2.0001}=\omega(n^{2})\\&n^{2}\lg n=\omega(n^{2})\\&n^{2}\ne\omega(n^{2})\end{aligned}
$$

<a id="b75"></a>

### Comparisons of functions

<a id="b76"></a>

Relational properties:

<a id="b77"></a>

### Transitivity:

<a id="b78"></a>

f(n) = Θ(g(n)) and g(n) = Θ(h(n)) ⇒ f(n) = Θ(h(n)).

<a id="b79"></a>

Same for O, Ω, o, and ω.

<a id="b80"></a>

### Reflexivity:

<a id="b81"></a>

$$
f(n) = \Theta (f(n)) .
$$

<a id="b82"></a>

Same for O and Ω.

<a id="b83"></a>

### Symmetry:

<a id="b84"></a>

f(n) = Θ(g(n)) if and only if g(n) = Θ(f(n)).

<a id="b85"></a>

### Transpose symmetry:

<a id="b86"></a>

f(n) = O(g(n)) if and only if g(n) = Ω(f(n)). f(n) = o(g(n)) if and only if g(n) = ω(f(n)).

<a id="b87"></a>

Comparisons:

<a id="b88"></a>

- f(n) is <strong><em>asymptotically smaller</em></strong> than g(n) if f(n) = o(g(n)).

<a id="b89"></a>

- f(n) is <strong><em>asymptotically larger</em></strong> than g(n) if f(n) = ω(g(n)).

<a id="b90"></a>

No trichotomy. Although intuitively, we can liken O to ≤, Ω to ≥, etc., unlike real numbers, where a &lt; b, a = b, or a &gt; b, we might not be able to compare functions.

<a id="b91"></a>

Example: n<sup>1+sin n</sup> and n, since 1 + sin n oscillates between 0 and 2.
