# 4.3 The substitution method for solving recurrences

Source pages 138–144 · [中文](../zh/clrs-4-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-4-3.md#b0) · [Manual](clrs-sup-2-l-4-3.md#b0)

参校 · 中文第 3 版 · 4.3 用代入法求解递归式 · 第 61 页

<a id="b0"></a>

Now that you have seen how recurrences characterize the running times of divide-and-conquer algorithms, let’s learn how to solve them. We start in this section with the <strong><em>substitution method</em></strong>, which is the most general of the four methods in this chapter. The substitution method comprises two steps:

<a id="b1"></a>

1\. Guess the form of the solution using symbolic constants.

<a id="b2"></a>

2\. Use mathematical induction to show that the solution works, and find the constants.

<a id="b3"></a>

To apply the inductive hypothesis, you substitute the guessed solution for the function on smaller values—hence the name “substitution method.” This method is powerful, but you must guess the form of the answer. Although generating a good guess might seem difficult, a little practice can quickly improve your intuition.

<a id="b4"></a>

You can use the substitution method to establish either an upper or a lower bound on a recurrence. It’s usually best not to try to do both at the same time. That is, rather than trying to prove a Θ-bound directly, first prove an <em>O</em>-bound, and then prove an Ω-bound. Together, they give you a Θ-bound ([Theorem 3.1](clrs-3-2.md#b24) on page 56).

<a id="b5"></a>

As an example of the substitution method, let’s determine an asymptotic upper bound on the recurrence:

<a id="b6"></a>

$$
T(n) = 2T\!\left(\left\lfloor\frac{n}{2}\right\rfloor\right)+\Theta(n).\tag{4.11}
$$

<a id="b7"></a>

This recurrence is similar to recurrence [(2.3)](clrs-2-3.md#b41) on page 41 for merge sort, except for the floor function, which ensures that <em>T</em> (<em>n</em>) is defined over the integers. Let’s guess that the asymptotic upper bound is the same—<em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em> lg <em>n</em>)—and use the substitution method to prove it.

<a id="b8"></a>

We’ll adopt the inductive hypothesis that <em>T</em> (<em>n</em>) ≤ <em>c n</em> lg <em>n</em> for all <em>n</em> ≥ <em>n</em><sub>0</sub>, where we’ll choose the specific constants <em>c</em> &gt; 0 and <em>n</em><sub>0</sub> &gt; 0 later, after we see what constraints they need to obey. If we can establish this inductive hypothesis, we can conclude that <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em> lg <em>n</em>). It would be dangerous to use <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em> lg <em>n</em>) as the inductive hypothesis because the constants matter, as we’ll see in a moment in our discussion of pitfalls.

<a id="b9"></a>

Assume by induction that this bound holds for all numbers at least as big as <em>n</em><sub>0</sub> and less than <em>n</em>. In particular, therefore, if <em>n</em> ≥ 2<em>n</em><sub>0</sub>, it holds for ⌊<em>n</em>/2⌋, yielding <em>T</em> (⌊<em>n</em>/2 ⌋) ≤ <em>c</em> ⌊<em>n</em>/2⌋ lg(⌊<em>n</em>/2⌋). Substituting into recurrence [(4.11)](clrs-4-3.md#b6)—hence the name “substitution” method—yields

<a id="b10"></a>

$$
\begin{aligned}T(n)&\le 2\left(c\left\lfloor\frac n2\right\rfloor\lg\!\left(\left\lfloor\frac n2\right\rfloor\right)\right)+\Theta(n)\\&\le 2\left(c\left(\frac n2\right)\lg\!\left(\frac n2\right)\right)+\Theta(n)\\&=cn\lg\!\left(\frac n2\right)+\Theta(n)\\&=cn\lg n-cn\lg 2+\Theta(n)\\&=cn\lg n-cn+\Theta(n)\\&\le cn\lg n,\end{aligned}
$$

<a id="b11"></a>

where the last step holds if we constrain the constants <em>n</em><sub>0</sub> and <em>c</em> to be sufficiently large that for <em>n</em> ≥ 2<em>n</em><sub>0</sub>, the quantity <em>cn</em> dominates the anonymous function hidden by the Θ(<em>n</em>) term.

<a id="b12"></a>

We’ve shown that the inductive hypothesis holds for the inductive case, but we also need to prove that the inductive hypothesis holds for the base cases of the induction, that is, that <em>T</em> (<em>n</em>) ≤ <em>cn</em> lg <em>n</em> when <em>n</em><sub>0</sub> ≤ <em>n</em> &lt; 2<em>n</em><sub>0</sub>. As long as <em>n</em><sub>0</sub> &gt; 1 (a new constraint on <em>n</em><sub>0</sub>), we have lg <em>n</em> &gt; 0, which implies that <em>n</em> lg <em>n</em> &gt; 0. So let’s pick <em>n</em><sub>0</sub> = 2. Since the base case of recurrence [(4.11)](clrs-4-3.md#b6) is not stated explicitly, by our convention, <em>T</em> (<em>n</em>) is algorithmic, which means that <em>T</em> (2) and <em>T</em> (3) are constant (as they should be if they describe the worst-case running time of any real program on inputs of size 2 or 3). Picking <em>c</em> = max {<em>T</em> (2), <em>T</em> (3)} yields <em>T</em> (2) ≤ <em>c</em> &lt; (2 lg 2)<em>c</em> and <em>T</em> (3) ≤ <em>c</em> &lt; (3 lg 3)<em>c</em>, establishing the inductive hypothesis for the base cases.

<a id="b13"></a>

Thus, we have <em>T</em> (<em>n</em>) ≤ <em>cn</em> lg <em>n</em> for all <em>n</em> ≥ 2, which implies that the solution to recurrence [(4.11)](clrs-4-3.md#b6) is <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em> lg <em>n</em>).

<a id="b14"></a>

In the algorithms literature, people rarely carry out their substitution proofs to this level of detail, especially in their treatment of base cases. The reason is that for most algorithmic divide-and-conquer recurrences, the base cases are all handled in pretty much the same way. You ground the induction on a range of values from a convenient positive constant <em>n</em><sub>0</sub> up to some constant n′<sub>0</sub> &gt; n<sub>0</sub> such that for n ≥ n′<sub>0</sub>, the recurrence always bottoms out in a constant-sized base case between <em>n</em><sub>0</sub> and n′<sub>0</sub>. (This example used n′<sub>0</sub> = 2n<sub>0</sub>.) Then, it’s usually apparent, without spelling out the details, that with a suitably large choice of the leading constant (such as <em>c</em> for this example), the inductive hypothesis can be made to hold for all the values in the range from <em>n</em><sub>0</sub> to n′<sub>0</sub>.

<a id="b15"></a>

### Making a good guess

<a id="b16"></a>

Unfortunately, there is no general way to correctly guess the tightest asymptotic solution to an arbitrary recurrence. Making a good guess takes experience and, occasionally, creativity. Fortunately, learning some recurrence-solving heuristics, as well as playing around with recurrences to gain experience, can help you become a good guesser. You can also use recursion trees, which we’ll see in [Section 4.4](clrs-4-4.md), to help generate good guesses.

<a id="b17"></a>

If a recurrence is similar to one you’ve seen before, then guessing a similar solution is reasonable. As an example, consider the recurrence

<a id="b18"></a>

$$
T(n)=2T\!\left(\frac n2+17\right)+\Theta(n),
$$

<a id="b19"></a>

defined on the reals. This recurrence looks somewhat like the merge-sort recurrence [(2.3)](clrs-2-3.md#b41), but it’s more complicated because of the added “17” in the argument to <em>T</em> on the right-hand side. Intuitively, however, this additional term shouldn’t substantially affect the solution to the recurrence. When <em>n</em> is large, the relative difference between <em>n</em>/2 and <em>n</em>/2 + 17 is not that large: both cut <em>n</em> nearly in half. Consequently, it makes sense to guess that <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em> lg <em>n</em>), which you can verify is correct using the substitution method (see [Exercise 4.3-1](clrs-4-3.md#b44)).

<a id="b20"></a>

Another way to make a good guess is to determine loose upper and lower bounds on the recurrence and then reduce your range of uncertainty. For example, you might start with a lower bound of <em>T</em> (<em>n</em>) = Ω(<em>n</em>) for recurrence [(4.11)](clrs-4-3.md#b6), since the recurrence includes the term Θ(<em>n</em>), and you can prove an initial upper bound of <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em><sup>2</sup>). Then split your time between trying to lower the upper bound and trying to raise the lower bound until you converge on the correct, asymptotically tight solution, which in this case is <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>).

<a id="b21"></a>

### A trick of the trade: subtracting a low-order term

<a id="b22"></a>

Sometimes, you might correctly guess a tight asymptotic bound on the solution of a recurrence, but somehow the math fails to work out in the induction proof. The problem frequently turns out to be that the inductive assumption is not strong enough. The trick to resolving this problem is to revise your guess by <em>subtracting</em> a lower-order term when you hit such a snag. The math then often goes through.

<a id="b23"></a>

Consider the recurrence

<a id="b24"></a>

$$
T(n)=2T\!\left(\frac n2\right)+\Theta(1)\tag{4.12}
$$

<a id="b25"></a>

defined on the reals. Let’s guess that the solution is <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em>) and try to show that <em>T</em> (<em>n</em>) ≤ <em>cn</em> for <em>n</em> ≥ <em>n</em><sub>0</sub>, where we choose the constants <em>c</em>, <em>n</em><sub>0</sub> &gt; 0 suitably. Substituting our guess into the recurrence, we obtain

<a id="b26"></a>

$$
\begin{aligned}T(n)&\le 2\left(c\left(\frac n2\right)\right)+\Theta(1)\\&=cn+\Theta(1),\end{aligned}
$$

<a id="b27"></a>

which, unfortunately, does not imply that <em>T</em> (<em>n</em>) ≤ <em>cn</em> for <em>any</em> choice of <em>c</em>. We might be tempted to try a larger guess, say <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em><sup>2</sup>). Although this larger guess works, it provides only a loose upper bound. It turns out that our original guess of <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em>) is correct and tight. In order to show that it is correct, however, we must strengthen our inductive hypothesis.

<a id="b28"></a>

Intuitively, our guess is nearly right: we are off only by Θ(1), a lower-order term. Nevertheless, mathematical induction requires us to prove the <em>exact</em> form of the inductive hypothesis. Let’s try our trick of subtracting a lower-order term from our previous guess: <em>T</em> (<em>n</em>) ≤ <em>cn</em> – <em>d</em>, where <em>d</em> ≥ 0 is a constant. We now have

<a id="b29"></a>

$$
\begin{aligned}T(n)&\le 2\left(c\left(\frac n2\right)-d\right)+\Theta(1)\\&=cn-2d+\Theta(1)\\&\le cn-d-(d-\Theta(1))\\&\le cn-d\end{aligned}
$$

<a id="b30"></a>

as long as we choose <em>d</em> to be larger than the anonymous upper-bound constant hidden by the Θ-notation. Subtracting a lower-order term works! Of course, we must not forget to handle the base case, which is to choose the constant <em>c</em> large enough that <em>cn</em> – <em>d</em> dominates the implicit base cases.

<a id="b31"></a>

You might find the idea of subtracting a lower-order term to be counterintuitive. After all, if the math doesn’t work out, shouldn’t you increase your guess? Not necessarily! When the recurrence contains more than one recursive invocation (recurrence [(4.12)](clrs-4-3.md#b24) contains two), if you add a lower-order term to the guess, then you end up adding it once for each of the recursive invocations. Doing so takes you even further away from the inductive hypothesis. On the other hand, if you subtract a lower-order term from the guess, then you get to subtract it once for each of the recursive invocations. In the above example, we subtracted the constant <em>d</em> twice because the coefficient of <em>T</em> (<em>n</em>/2) is 2. We ended up with the inequality <em>T</em> (<em>n</em>) ≤ <em>cn</em> – <em>d</em> – (<em>d</em> – Θ(1)), and we readily found a suitable value for <em>d</em>.

<a id="b32"></a>

### Avoiding pitfalls

<a id="b33"></a>

Avoid using asymptotic notation in the inductive hypothesis for the substitution method because it’s error prone. For example, for recurrence [(4.11)](clrs-4-3.md#b6), we can falsely “prove” that <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em>) if we unwisely adopt <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em>) as our inductive hypothesis:

<a id="b34"></a>

$$
\begin{aligned}T(n)&\le 2\cdot O\!\left(\left\lfloor\frac n2\right\rfloor\right)+\Theta(n)\\&=2\cdot O(n)+\Theta(n)\\&=O(n).\quad\Longleftarrow\ \text{wrong!}\end{aligned}
$$

<a id="b35"></a>

The problem with this reasoning is that the constant hidden by the <em>O</em>-notation changes. We can expose the fallacy by repeating the “proof” using an explicit constant.

<a id="b36"></a>

For the inductive hypothesis, assume that <em>T</em>(<em>n</em>) ≤ <em>cn</em> for all <em>n</em> ≥ <em>n</em><sub>0</sub>, where <em>c</em>, <em>n</em><sub>0</sub> &gt; 0 are constants. Repeating the first two steps in the inequality chain yields <em>T</em> (<em>n</em>) ≤ 2(<em>c</em> ⌊<em>n</em>/2⌋) + Θ(<em>n</em>) ≤ <em>cn</em> + Θ(<em>n</em>).

<a id="b37"></a>

Now, indeed <em>cn</em> + Θ(<em>n</em>) = <em>O</em>(<em>n</em>), but the constant hidden by the <em>O</em>-notation must be larger than <em>c</em> because the anonymous function hidden by the Θ(<em>n</em>) is asymptotically positive. We cannot take the third step to conclude that <em>cn</em> + Θ(<em>n</em>) ≤ <em>cn</em>, thus exposing the fallacy.

<a id="b38"></a>

When using the substitution method, or more generally mathematical induction, you must be careful that the constants hidden by any asymptotic notation are the same constants throughout the proof. Consequently, it’s best to avoid asymptotic notation in your inductive hypothesis and to name constants explicitly.

<a id="b39"></a>

Here’s another fallacious use of the substitution method to show that the solution to recurrence [(4.11)](clrs-4-3.md#b6) is <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em>). We guess <em>T</em> (<em>n</em>) ≤ <em>cn</em> and then argue

<a id="b40"></a>

$$
\begin{aligned}T(n)&\le 2\left(c\left\lfloor\frac n2\right\rfloor\right)+\Theta(n)\\&\le cn+\Theta(n)\\&=O(n),\quad\Longleftarrow\ \text{wrong!}\end{aligned}
$$

<a id="b41"></a>

since <em>c</em> is a positive constant. The mistake stems from the difference between our goal—to prove that <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em>)—and our inductive hypothesis—to prove that <em>T</em> (<em>n</em>) ≤ <em>cn</em>. When using the substitution method, or in any inductive proof, you must prove the <em>exact</em> statement of the inductive hypothesis.

<a id="b42"></a>

In this case, we must explicitly prove that <em>T</em>(<em>n</em>) ≤ <em>cn</em> to show that <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em>).

<a id="b43"></a>

### Exercises

<a id="b44"></a>

<strong>4.3-1</strong> Use the substitution method to show that each of the following recurrences defined on the reals has the asymptotic solution specified:

[Solution](clrs-sup-3-s-4-3-1.md#b0) · [Manual](clrs-sup-2-s-4-3-1.md#b0)

<a id="b45"></a>

<strong><em>a.</em></strong> <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em> – 1) + <em>n</em> has solution <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em><sup>2</sup>).

<a id="b46"></a>

<strong><em>b.</em></strong> <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em>/2) + Θ(1) has solution <em>T</em> (<em>n</em>) = <em>O</em>(lg <em>n</em>).

<a id="b47"></a>

<strong><em>c.</em></strong> <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2) + <em>n</em> has solution <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>).

<a id="b48"></a>

<strong><em>d.</em></strong> <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2 + 17) + <em>n</em> has solution <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em> lg <em>n</em>).

<a id="b49"></a>

<strong><em>e.</em></strong> <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/3) + Θ(<em>n</em>) has solution <em>T</em> (<em>n</em>) = Θ(<em>n</em>).

<a id="b50"></a>

<strong><em>f.</em></strong> <em>T</em> (<em>n</em>) = 4<em>T</em> (<em>n</em>/2) + Θ(<em>n</em>) has solution <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>2</sup>).

<a id="b51"></a>

<strong>4.3-2</strong> The solution to the recurrence <em>T</em> (<em>n</em>) = 4<em>T</em> (<em>n</em>/2)+<em>n</em> turns out to be <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>2</sup>). Show that a substitution proof with the assumption <em>T</em> (<em>n</em>) ≤ <em>cn</em><sup>2</sup> fails. Then show how to subtract a lower-order term to make a substitution proof work.

[Solution](clrs-sup-3-s-4-3-2.md#b0) · [Manual](clrs-sup-2-s-4-3-2.md#b0)

<a id="b52"></a>

<strong>4.3-3</strong> The recurrence <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em> – 1) + 1 has the solution <em>T</em> (<em>n</em>) = <em>O</em>(2<sup><em>n</em></sup>). Show that a substitution proof fails with the assumption <em>T</em> (<em>n</em>) ≤ <em>c</em> 2<sup><em>n</em></sup>, where <em>c</em> &gt; 0 is constant. Then show how to subtract a lower-order term to make a substitution proof work.

[Solution](clrs-sup-3-s-4-3-3.md#b0) · [Manual](clrs-sup-2-s-4-3-3.md#b0)
