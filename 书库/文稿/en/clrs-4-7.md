# ★ 4.7 Akra-Bazzi recurrences

Source pages 170–175 · [中文](../zh/clrs-4-7.md) · [目录](../目录.md)

<a id="b0"></a>

This section provides an overview of two advanced topics related to divide-and-conquer recurrences. The first deals with technicalities arising from the use of floors and ceilings, and the second discusses the Akra-Bazzi method, which involves a little calculus, for solving complicated divide-and-conquer recurrences.

<a id="b1"></a>

In particular, we’ll look at the class of algorithmic divide-and-conquer recurrences originally studied by M. Akra and L. Bazzi [\[13\]](clrs-bibliography.md#b12). These <strong><em>Akra-Bazzi</em></strong> recurrences take the form

<a id="b2"></a>

$$
T(n)=f(n)+\sum_{i=1}^k a_iT\left(\frac{n}{b_i}\right)\,,\tag{4.22}
$$

<a id="b3"></a>

where <em>k</em> is a positive integer; all the constants <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>k</em></sub> ∈ R are strictly positive; all the constants <em>b</em><sub>1</sub>, <em>b</em><sub>2</sub>, … , <em>b</em><sub><em>k</em></sub> ∈ R are strictly greater than 1; and the driving function <em>f</em> (<em>n</em>) is defined on sufficiently large nonnegative reals and is itself nonnegative.

<a id="b4"></a>

Akra-Bazzi recurrences generalize the class of recurrences addressed by the master theorem. Whereas master recurrences characterize the running times of divide-and-conquer algorithms that break a problem into equal-sized subproblems (modulo floors and ceilings), Akra-Bazzi recurrences can describe the running time of divide-and-conquer algorithms that break a problem into different-sized subproblems. The master theorem, however, allows you to ignore floors and ceilings, but the Akra-Bazzi method for solving Akra-Bazzi recurrences needs an additional requirement to deal with floors and ceilings.

<a id="b5"></a>

But before diving into the Akra-Bazzi method itself, let’s understand the limitations involved in ignoring floors and ceilings in Akra-Bazzi recurrences. As you’re aware, algorithms generally deal with integer-sized inputs. The mathematics for recurrences is often easier with real numbers, however, than with integers, where we must cope with floors and ceilings to ensure that terms are well defined. The difference may not seem to be much—especially because that’s often the truth with recurrences—but to be mathematically correct, we must be careful with our assumptions. Since our end goal is to understand algorithms and not the vagaries of mathematical corner cases, we’d like to be casual yet rigorous. How can we treat floors and ceilings casually while still ensuring rigor?

<a id="b6"></a>

From a mathematical point of view, the difficulty in dealing with floors and ceilings is that some driving functions can be really, really weird. So it’s not okay in general to ignore floors and ceilings in Akra-Bazzi recurrences. Fortunately, most of the driving functions we encounter in the study of algorithms behave nicely, and floors and ceilings don’t make a difference.

<a id="b7"></a>

### The polynomial-growth condition

<a id="b8"></a>

If the driving function <em>f</em> (<em>n</em>) in equation (4.22) is well behaved in the following sense, it’s okay to drop floors and ceilings.

<a id="b9"></a>

> A function <em>f</em> (<em>n</em>) defined on all sufficiently large positive reals satisfies the <strong><em>polynomial-growth condition</em></strong> if there exists a constant n̂ &gt; 0 such that the following holds: for every constant <em>ϕ</em> ≥ 1, there exists a constant <em>d</em> &gt; 1 (depending on <em>ϕ</em>) such that <em>f</em> (<em>n</em>)/<em>d</em> ≤ <em>f</em> (<em>ψ n</em>) ≤ <em>df</em> (<em>n</em>) for all 1 ≤ <em>ψ</em> ≤ <em>ϕ</em> and n ≥ n̂.

<a id="b10"></a>

This definition may be one of the hardest in this textbook to get your head around. To a first order, it says that <em>f</em> (<em>n</em>) satisfies the property that <em>f</em> (Θ(<em>n</em>)) = Θ(<em>f</em> (<em>n</em>)), although the polynomial-growth condition is actually somewhat stronger (see [Exercise 4.7-4](clrs-4-7.md#b34)). The definition also implies that <em>f</em> (<em>n</em>) is asymptotically positive (see [Exercise 4.7-3](clrs-4-7.md#b33)).

<a id="b11"></a>

Examples of functions that satisfy the polynomial-growth condition include any function of the form <em>f</em> (<em>n</em>) = Θ(<em>n</em><sup><em>α</em></sup> lg<sup><em>β</em></sup> <em>n</em> lg lg<sup><em>γ</em></sup><em>n</em>), where <em>α</em>, <em>β</em>, and <em>γ</em> are constants. Most of the polynomially bounded functions used in this book satisfy the condition. Exponentials and superexponentials do not (see [Exercise 4.7-2](clrs-4-7.md#b31), for example), and there also exist polynomially bounded functions that do not.

<a id="b12"></a>

### Floors and ceilings in “nice” recurrences

<a id="b13"></a>

When the driving function in an Akra-Bazzi recurrence satisfies the polynomial-growth condition, floors and ceilings don’t change the asymptotic behavior of the solution. The following theorem, which is presented without proof, formalizes this notion.

<a id="b14"></a>

> <strong><em>Theorem 4.5</em></strong>

<a id="b15"></a>

Let <em>T</em> (<em>n</em>) be a function defined on the nonnegative reals that satisfies recurrence (4.22), where <em>f</em> (<em>n</em>) satisfies the polynomial-growth condition. Let <em>T</em> <sup>′</sup>(<em>n</em>) be another function defined on the natural numbers also satisfying recurrence (4.22), except that each <em>T</em> (<em>n</em>/<em>b</em><sub><em>i</em></sub>) is replaced either with <em>T</em> (⌈<em>n</em>/<em>b</em><sub><em>i</em></sub>⌉) or with <em>T</em> (⌊<em>n</em>/<em>b</em><sub><em>i</em></sub>⌋). Then we have <em>T</em> <sup>′</sup>(<em>n</em>) = Θ(<em>T</em> (<em>n</em>)). ▪

<a id="b16"></a>

Floors and ceilings represent a minor perturbation to the arguments in the recursion. By inequality (3.2) on page 64, they perturb an argument by at most 1. But much larger perturbations are tolerable. As long as the driving function <em>f</em> (<em>n</em>) in recurrence (4.22) satisfies the polynomial-growth condition, it turns out that replacing any term <em>T</em> (<em>n</em>/<em>b</em><sub><em>i</em></sub>) with <em>T</em> (<em>n</em>/<em>b</em><sub><em>i</em></sub> + <em>h</em><sub><em>i</em></sub>(<em>n</em>)), where |<em>h</em><sub><em>i</em></sub>(<em>n</em>)| = <em>O</em>(<em>n</em>/lg<sup>1+<em>ϵ</em></sup> <em>n</em>) for some constant <em>ϵ</em> &gt; 0 and sufficiently large <em>n</em>, leaves the asymptotic solution unaffected. Thus, the divide step in a divide-and-conquer algorithm can be moderately coarse without affecting the solution to its running-time recurrence.

<a id="b17"></a>

### The Akra-Bazzi method

<a id="b18"></a>

The Akra-Bazzi method, not surprisingly, was developed to solve Akra-Bazzi recurrences (4.22), which by dint of [Theorem 4.5](clrs-4-7.md#b14), applies in the presence of floors and ceilings or even larger perturbations, as just discussed. The method involves first determining the unique real number <em>p</em> such that ∑<sub>i=1</sub><sup>k</sup> a<sub>i</sub>/b<sub>i</sub><sup>p</sup> = 1. Such a <em>p</em> always exists, because when <em>p</em> → –∞, the sum goes to ∞; it decreases as <em>p</em> increases; and when <em>p</em> → ∞, it goes to 0. The Akra-Bazzi method then gives the solution to the recurrence as

<a id="b19"></a>

$$
T(n)=\Theta\left(n^p\left(1+\int_1^n\frac{f(x)}{x^{p+1}}\,dx\right)\right)\,.\tag{4.23}
$$

<a id="b20"></a>

As an example, consider the recurrence

<a id="b21"></a>

$$
T(n) = T\left(\frac{n}{5}\right) + T\left(\frac{7n}{10}\right) + n.\tag{4.24}
$$

<a id="b22"></a>

We’ll see the similar recurrence (9.1) on page 240 when we study an algorithm for selecting the <em>i</em>th smallest element from a set of <em>n</em> numbers. This recurrence has the form of equation (4.22), where <em>a</em><sub>1</sub> = <em>a</em><sub>2</sub> = 1, <em>b</em><sub>1</sub> = 5, <em>b</em><sub>2</sub> = 10/7, and <em>f</em> (<em>n</em>) = <em>n</em>. To solve it, the Akra-Bazzi method says that we should determine the unique <em>p</em> satisfying

<a id="b23"></a>

$$
\left(\frac15\right)^p+\left(\frac7{10}\right)^p=1\,.
$$

<a id="b24"></a>

Solving for <em>p</em> is kind of messy—it turns out that <em>p</em> = 0.83978 …—but we can solve the recurrence without actually knowing the exact value for <em>p</em>. Observe that (1/5)<sup>0</sup> + (7/10)<sup>0</sup> = 2 and (1/5)<sup>1</sup> + (7/10)<sup>1</sup> = 9/10, and thus <em>p</em> lies in the range 0 &lt; <em>p</em> &lt; 1. That turns out to be sufficient for the Akra-Bazzi method to give us the solution. We’ll use the fact from calculus that if <em>k</em> ≠ –1, then ∫ <em>x</em><sup><em>k</em></sup><em>dx</em> = <em>x</em><sup><em>k</em> + 1</sup>/(<em>k</em> + 1), which we’ll apply with <em>k</em> = – <em>p</em> ≠ –1. The Akra-Bazzi solution (4.23) gives us

<a id="b25"></a>

$$
\begin{aligned}T(n)&=\Theta\left(n^p\left(1+\int_1^n\frac{f(x)}{x^{p+1}}\,dx\right)\right)\\&=\Theta\left(n^p\left(1+\int_1^n x^{-p}\,dx\right)\right)\\&=\Theta\left(n^p\left(1+\left[\frac{x^{1-p}}{1-p}\right]_1^n\right)\right)\\&=\Theta\left(n^p\left(1+\left(\frac{n^{1-p}}{1-p}-\frac1{1-p}\right)\right)\right)\\&=\Theta(n^p\cdot\Theta(n^{1-p}))&&\text{(because }1-p\text{ is a positive constant)}\\&=\Theta(n)&&\text{(by Problem 3-5(d))}\,.\end{aligned}
$$

<a id="b26"></a>

Although the Akra-Bazzi method is more general than the master theorem, it requires calculus and sometimes a bit more reasoning. You also must ensure that your driving function satisfies the polynomial-growth condition if you want to ignore floors and ceilings, although that’s rarely a problem. When it applies, the master method is much simpler to use, but only when subproblem sizes are more or less equal. They are both good tools for your algorithmic toolkit.

<a id="b27"></a>

### Exercises

<a id="b28"></a>

<strong>★ 4.7-1</strong> Consider an Akra-Bazzi recurrence <em>T</em> (<em>n</em>) on the reals as given in recurrence (4.22), and define <em>T</em> <sup>′</sup>(<em>n</em>) as

<a id="b29"></a>

$$
T'(n)=cf(n)+\sum_{i=1}^k a_i T'\left(\frac{n}{b_i}\right)\,,
$$

<a id="b30"></a>

where <em>c</em> &gt; 0 is constant. Prove that whatever the implicit initial conditions for <em>T</em> (<em>n</em>) might be, there exist initial conditions for <em>T</em> <sup>′</sup>(<em>n</em>) such that <em>T</em> <sup>′</sup>(<em>n</em>) = <em>cT</em> (<em>n</em>) for all <em>n</em> &gt; 0. Conclude that we can drop the asymptotics on a driving function in any Akra-Bazzi recurrence without affecting its asymptotic solution.

<a id="b31"></a>

<strong>4.7-2</strong>

<a id="b32"></a>

Show that <em>f</em> (<em>n</em>) = <em>n</em><sup>2</sup> satisfies the polynomial-growth condition but that <em>f</em>(<em>n</em>) = 2<sup><em>n</em></sup> does not.

<a id="b33"></a>

<strong>4.7-3</strong> Let <em>f</em> (<em>n</em>) be a function that satisfies the polynomial-growth condition. Prove that <em>f</em> (<em>n</em>) is asymptotically positive, that is, there exists a constant <em>n</em><sub>0</sub> ≥ 0 such that <em>f</em> (<em>n</em>) ≥ 0 for all <em>n</em> ≥ <em>n</em><sub>0</sub>.

<a id="b34"></a>

<strong>★ 4.7-4</strong> Give an example of a function <em>f</em> (<em>n</em>) that does not satisfy the polynomial-growth condition but for which <em>f</em> (Θ(<em>n</em>)) = Θ(<em>f</em> (<em>n</em>)).

<a id="b35"></a>

<strong>4.7-5</strong> Use the Akra-Bazzi method to solve the following recurrences.

<a id="b36"></a>

<strong><em>a.</em></strong> <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em>/2) + <em>T</em> (<em>n</em>/3) + <em>T</em> (<em>n</em>/6) + <em>n</em> lg <em>n</em>.

<a id="b37"></a>

<strong><em>b.</em></strong> <em>T</em> (<em>n</em>) = 3<em>T</em> (<em>n</em>/3) + 8<em>T</em> (<em>n</em>/4) + <em>n</em><sup>2</sup>/lg <em>n</em>.

<a id="b38"></a>

<strong><em>c.</em></strong> <em>T</em> (<em>n</em>) = (2/3)<em>T</em> (<em>n</em>/3) + (1/3)<em>T</em> (2<em>n</em>/3) + lg <em>n</em>.

<a id="b39"></a>

<strong><em>d.</em></strong> <em>T</em> (<em>n</em>) = (1/3)<em>T</em> (<em>n</em>/3) + 1/<em>n</em>.

<a id="b40"></a>

<strong><em>e.</em></strong> <em>T</em> (<em>n</em>) = 3<em>T</em> (<em>n</em>/3) + 3<em>T</em> (2<em>n</em>/3) + <em>n</em><sup>2</sup>.

<a id="b41"></a>

<strong>★ 4.7-6</strong> Use the Akra-Bazzi method to prove the continuous master theorem.
