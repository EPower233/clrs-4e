# Substitution method

Source pages 71–74 · [中文](../zh/clrs-sup-2-l-4-3.md) · [目录](../目录.md)

[Textbook](clrs-4-3.md#b0)

<a id="b0"></a>

1\. Guess the solution.

<a id="b1"></a>

2\. Use induction to find the constants and show that the solution works.

<a id="b2"></a>

Usually use the substitution method to establish either an upper bound (O-bound) or a lower bound (Ω-bound).

<a id="b3"></a>

#### Example

<a id="b4"></a>

Determine an asymptotic upper bound on T(n) = 2T(⌊n/2⌋) + Θ(n). Similar to the merge-sort recurrence except for the floor function. (Ensures that T(n) is defined over integers.)

<a id="b5"></a>

Guess same asymptotic upper bound as merge-sort recurrence: T(n) = O(n lg n).

<a id="b6"></a>

<strong><em>Inductive hypothesis:</em></strong> T(n) ≤ cn lg n for all n ≥ n<sub>0</sub>. Will choose constants c, n<sub>0</sub> &gt; 0 later, once we know their constraints.

<a id="b7"></a>

<strong><em>Inductive step:</em></strong> Assume that T(n) ≤ cn lg n for all numbers ≥ n<sub>0</sub> and &lt; n. If n ≥ 2n<sub>0</sub>, holds for ⌊n/2⌋ ⇒ T(⌊n/2⌋) ≤ c ⌊n/2⌋ lg ⌊n/2⌋. Substitute into the recurrence:

<a id="b8"></a>

$$
\begin{aligned}T(n)&\le 2\left(c\left\lfloor\frac n2\right\rfloor\lg\!\left(\left\lfloor\frac n2\right\rfloor\right)\right)+\Theta(n)\\&\le 2\left(c\left(\frac n2\right)\lg\!\left(\frac n2\right)\right)+\Theta(n)\\&=cn\lg\!\left(\frac n2\right)+\Theta(n)\\&=cn\lg n-cn\lg 2+\Theta(n)\\&=cn\lg n-cn+\Theta(n)\\&\le cn\lg n.\end{aligned}
$$

<a id="b9"></a>

The last step holds if c, n<sub>0</sub> are sufficiently large that for n ≥ 2n<sub>0</sub>, cn dominates the Θ(n) term.

<a id="b10"></a>

<strong><em>Base cases:</em></strong> Need to show that T(n) ≤ cn lg n when n<sub>0</sub> ≤ n &lt; 2n<sub>0</sub>. Add new constraint: n<sub>0</sub> &gt; 1 ⇒ lg n &gt; 0 ⇒ n lg n &gt; 0. Pick n<sub>0</sub> = 2. Because no base case is given in the recurrence, it’s algorithmic ⇒ T(2), T(3) are constant. Choose

<a id="b11"></a>

c = max {T(2), T(3)} ⇒ T(2) ≤ c &lt; (2 lg 2)c and T(3) ≤ c &lt; (3 lg 3)c ⇒

<a id="b12"></a>

inductive hypothesis established for the base cases.

<a id="b13"></a>

<strong><em>Wrap up:</em></strong> Have T(n) ≤ cn lg n for all n ≥ 2 ⇒ T(n) = O(n lg n).

<a id="b14"></a>

<strong><em>In practice:</em></strong> Don’t usually write out substitution proofs this detailed, especially regarding base cases. For most algorithmic recurrences, the base cases are handled the same way.

<a id="b15"></a>

### Making a good guess

<a id="b16"></a>

No general way to make a good guess. Experience helps. Can also draw out a recursion tree.

<a id="b17"></a>

If the recurrence is similar to one you’ve seen before, try guessing a similar solution. <strong><em>Example:</em></strong> T(n) = 2T(n/2 + 17) + Θ(n). This looks a lot like the merge-sort recurrence T(n) = 2T(n/2) + Θ(n) except for the added 17. When n is large, the difference between n/2 and n/2+17 is small, since both cut n nearly in half. Guess that the solution to the merge-sort recurrence, T(n) = O(n lg n) works here. (It does.)

<a id="b18"></a>

### When the additive term uses asymptotic notation

<a id="b19"></a>

- Name the constant in the additive term.

<a id="b20"></a>

- Show the upper (O) and lower (Ω) bounds separately. Might need to use different constants for each.

<a id="b21"></a>

> \[In the book, we don’t show how to handle this situation until [Section 4.4](clrs-4-4.md).\]

<a id="b22"></a>

#### Example

<a id="b23"></a>

T(n) = 2T(n/2) + Θ(n). If we want to show an upper bound of T(n) = 2T(n/2) + O(n), we write T(n) ≤ 2T(n/2) + cn for some positive constant c.

<a id="b24"></a>

<strong><em>Important:</em></strong> We get to name the constant hidden in the asymptotic notation (c in this case), but we do <em>not</em> get to choose it, other than assume that it’s enough to handle the base case of the recursion.

<a id="b25"></a>

1\. <strong><em>Upper bound:</em></strong>

<a id="b26"></a>

<em>Guess:</em> T(n) ≤ dn lg n for some positive constant d. This is the inductive hypothesis.

<a id="b27"></a>

<strong><em>Important:</em></strong> We get to both name and choose the constant in the inductive hypothesis (d in this case). It OK for the constant in the inductive hypothesis (d) to depend on the constant hidden in the asymptotic notation (c).

<a id="b28"></a>

<em>Substitution:</em>

<a id="b29"></a>

$$
\begin{aligned}T(n)&\le 2T\left(\frac{n}{2}\right)+cn\\&=2\left(d\frac n2\lg\frac n2\right)+cn\\&=dn\lg\frac n2+cn\\&=dn\lg n-dn+cn\\&\le dn\lg n\qquad\text{if }-dn+cn\le 0,\end{aligned}
$$

<a id="b30"></a>

$$
d \ge  c
$$

<a id="b31"></a>

Therefore, T(n) = O(n lg n).

<a id="b32"></a>

2\. <strong><em>Lower bound:</em></strong> Write T(n) ≥ 2T(n/2) + cn for some positive constant c.

<a id="b33"></a>

<em>Guess:</em> T(n) ≥ dn lg n for some positive constant d.

<a id="b34"></a>

<em>Substitution:</em>

<a id="b35"></a>

$$
\begin{aligned}T(n)&\ge 2T\left(\frac{n}{2}\right)+cn\\&=2\left(d\frac n2\lg\frac n2\right)+cn\\&=dn\lg\frac n2+cn\\&=dn\lg n-dn+cn\\&\ge dn\lg n\qquad\text{if }-dn+cn\ge 0,\end{aligned}
$$

<a id="b36"></a>

$$
d \le  c
$$

<a id="b37"></a>

Therefore, T(n) = Ω(n lg n).

<a id="b38"></a>

Therefore, T(n) = Θ(n lg n). \[For this particular recurrence, we can use d = c for both the upper-bound and lower-bound proofs. That won’t always be the case.\] ∎

<a id="b39"></a>

### Subtracting a low-order term

<a id="b40"></a>

Might guess the right asymptotic bound, but the math doesn’t go through in the proof. Resolve by subtracting a lower-order term.

<a id="b41"></a>

#### Example

<a id="b42"></a>

T(n) = 2T(n/2) + Θ(1). Guess that T(n) = O(n), and try to show T(n) ≤ cn for n ≥ n<sub>0</sub>, where we choose c, n<sub>0</sub>:

<a id="b43"></a>

$$
\begin{aligned}T(n)&\le2\left(c\left(\frac{n}{2}\right)\right)+\Theta(1)\\&=cn+\Theta(1).\end{aligned}
$$

<a id="b44"></a>

But this doesn’t say that T(n) ≤ cn for <em>any</em> choice of c.

<a id="b45"></a>

Could try a larger guess, such as T(n) = O(n<sup>2</sup>), but not necessary. We’re off only by Θ(1), a lower-order term. Try subtracting a lower-order term in the guess: T(n) ≤ cn − d, where d ≥ 0 is a constant:

<a id="b46"></a>

$$
\begin{aligned}T(n)&\le 2\left(c\left(\frac{n}{2}\right)-d\right)+\Theta(1)\\&=cn-2d+\Theta(1)\\&\le cn-d-(d-\Theta(1))\\&\le cn-d\end{aligned}
$$

<a id="b47"></a>

as long as d is larger than the constant in Θ(1).

<a id="b48"></a>

<strong><em>Why subtract off a lower-order term, rather than add it?</em></strong> Notice that it’s subtracted twice. Adding a lower-order term twice would take us further away from the inductive hypothesis. Subtracting it twice gives us T(n) ≤ cn − d −(d − Θ(1)), and it’s easy to choose d to make that inequality hold.

<a id="b49"></a>

<strong><em>Important:</em></strong> Once again, we get to name and choose the constant c in the inductive hypothesis. And we also get to name and choose the constant d that we subtract off.

<a id="b50"></a>

### Be careful when using asymptotic notation

<a id="b51"></a>

A false proof for the recurrence T(n) = 2T(⌊n/2⌋) + Θ(n), that T(n) = O(n):

<a id="b52"></a>

$$
\begin{aligned}T(n)&\le2\cdot O\left(\left\lfloor \frac{n}{2}\right\rfloor\right)+\Theta(n)\\&=2\cdot O(n)+\Theta(n)\end{aligned}
$$

<a id="b53"></a>

$$
=O(n).
$$

⟸ wrong!

<a id="b54"></a>

This “proof” changes the constant in the Θ-notation. Can see this by using an explicit constant. Assume T(n) ≤ cn for all n ≥ n<sub>0</sub>:

<a id="b55"></a>

$$
\begin{aligned}T(n)&\le2\left(c\left\lfloor \frac{n}{2}\right\rfloor\right)+\Theta(n)\\&\le cn+\Theta(n),\end{aligned}
$$

<a id="b56"></a>

but cn + Θ(n) &gt; cn.
