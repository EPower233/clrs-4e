# 3.2 Asymptotic notation: formal definitions

Source pages 91–103 · [中文](../zh/clrs-3-2.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 3.1 渐近记号 · 第 39 页

<a id="b0"></a>

Having seen asymptotic notation informally, let’s get more formal. The notations we use to describe the asymptotic running time of an algorithm are defined in terms of functions whose domains are typically the set N of natural numbers or the set R of real numbers. Such notations are convenient for describing a running-time function <em>T</em> (<em>n</em>). This section defines the basic asymptotic notations and also introduces some common “proper” notational abuses.

<a id="b1"></a>

![Figure 3.2 Graphic examples of the O, Ω, and Θ notations. In each part, the value of n0…](../../assets/clrs/i2178.jpg)

<a id="b2"></a>

<strong>[Figure 3.2](clrs-3-2.md#b1)</strong> Graphic examples of the <em>O</em>, Ω, and Θ notations. In each part, the value of <em>n</em><sub>0</sub> shown is the minimum possible value, but any greater value also works. <strong>(a)</strong> <em>O</em>-notation gives an upper bound for a function to within a constant factor. We write <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) if there are positive constants <em>n</em><sub>0</sub> and <em>c</em> such that at and to the right of <em>n</em><sub>0</sub>, the value of <em>f</em> (<em>n</em>) always lies on or below <em>cg</em>(<em>n</em>). <strong>(b)</strong> Ω-notation gives a lower bound for a function to within a constant factor. We write <em>f</em> (<em>n</em>) = Ω(<em>g</em>(<em>n</em>)) if there are positive constants <em>n</em><sub>0</sub> and <em>c</em> such that at and to the right of <em>n</em><sub>0</sub>, the value of <em>f</em> (<em>n</em>) always lies on or above <em>cg</em>(<em>n</em>). <strong>(c)</strong> Θ-notation bounds a function to within constant factors. We write <em>f</em> (<em>n</em>) = Θ(<em>g</em>(<em>n</em>)) if there exist positive constants <em>n</em><sub>0</sub>, <em>c</em><sub>1</sub>, and <em>c</em><sub>2</sub> such that at and to the right of <em>n</em><sub>0</sub>, the value of <em>f</em> (<em>n</em>) always lies between <em>c</em><sub>1</sub><em>g</em>(<em>n</em>) and <em>c</em><sub>2</sub><em>g</em>(<em>n</em>) inclusive.

<a id="b3"></a>

### <em>O</em>-notation

<a id="b4"></a>

As we saw in [Section 3.1](clrs-3-1.md), <em>O</em>-notation describes an <strong><em>asymptotic upper bound</em></strong>. We use <em>O</em>-notation to give an upper bound on a function, to within a constant factor.

<a id="b5"></a>

Here is the formal definition of <em>O</em>-notation. For a given function <em>g</em>(<em>n</em>), we denote by <em>O</em>(<em>g</em>(<em>n</em>)) (pronounced “big-oh of <em>g</em> of <em>n</em>” or sometimes just “oh of <em>g</em> of <em>n</em>”) the <em>set of functions</em>

<a id="b6"></a>

<em>O</em>(<em>g</em>(<em>n</em>)) = {<em>f</em> (<em>n</em>) : there exist positive constants <em>c</em> and <em>n</em><sub>0</sub> such that 0 ≤ <em>f</em> (<em>n</em>) ≤ <em>cg</em>(<em>n</em>) for all <em>n</em> ≥ <em>n</em><sub>0</sub>}.[<sup>1</sup>](clrs-3-notes.md#b3)

<a id="b7"></a>

A function <em>f</em> (<em>n</em>) belongs to the set <em>O</em>(<em>g</em>(<em>n</em>)) if there exists a positive constant <em>c</em> such that <em>f</em> (<em>n</em>) ≤ <em>cg</em>(<em>n</em>) for sufficiently large <em>n</em>. [Figure 3.2](clrs-3-2.md#b1)(a) shows the intuition behind <em>O</em>-notation. For all values <em>n</em> at and to the right of <em>n</em><sub>0</sub>, the value of the function <em>f</em> (<em>n</em>) is on or below <em>cg</em>(<em>n</em>).

<a id="b8"></a>

The definition of <em>O</em>(<em>g</em>(<em>n</em>)) requires that every function <em>f</em> (<em>n</em>) in the set <em>O</em>(<em>g</em>(<em>n</em>)) be <strong><em>asymptotically nonnegative</em></strong>: <em>f</em> (<em>n</em>) must be nonnegative whenever <em>n</em> is sufficiently large. (An <strong><em>asymptotically positive</em></strong> function is one that is positive for all sufficiently large <em>n</em>.) Consequently, the function <em>g</em>(<em>n</em>) itself must be asymptotically nonnegative, or else the set <em>O</em>(<em>g</em>(<em>n</em>)) is empty. We therefore assume that every function used within <em>O</em>-notation is asymptotically nonnegative. This assumption holds for the other asymptotic notations defined in this chapter as well.

<a id="b9"></a>

You might be surprised that we define <em>O</em>-notation in terms of sets. Indeed, you might expect that we would write “<em>f</em> (<em>n</em>) ∈ <em>O</em>(<em>g</em>(<em>n</em>))” to indicate that <em>f</em> (<em>n</em>) belongs to the set <em>O</em>(<em>g</em>(<em>n</em>)). Instead, we usually write “<em>f</em>

<a id="b10"></a>

(<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>))” and say “<em>f</em> (<em>n</em>) is big-oh of <em>g</em>(<em>n</em>)” to express the same notion. Although it may seem confusing at first to abuse equality in this way, we’ll see later in this section that doing so has its advantages.

<a id="b11"></a>

Let’s explore an example of how to use the formal definition of <em>O</em>-notation to justify our practice of discarding lower-order terms and ignoring the constant coefficient of the highest-order term. We’ll show that 4<em>n</em><sup>2</sup> + 100<em>n</em> + 500 = <em>O</em>(<em>n</em><sup>2</sup>), even though the lower-order terms have much larger coefficients than the leading term. We need to find positive constants <em>c</em> and <em>n</em><sub>0</sub> such that 4<em>n</em><sup>2</sup> + 100<em>n</em> + 500 ≤ <em>cn</em><sup>2</sup> for all <em>n</em> ≥ <em>n</em><sub>0</sub>. Dividing both sides by <em>n</em><sup>2</sup> gives 4 + 100/<em>n</em> + 500/<em>n</em><sup>2</sup> ≤ <em>c</em>. This inequality is satisfied for many choices of <em>c</em> and <em>n</em><sub>0</sub>. For example, if we choose <em>n</em><sub>0</sub> = 1, then this inequality holds for <em>c</em> = 604. If we choose <em>n</em><sub>0</sub> = 10, then <em>c</em> = 19 works, and choosing <em>n</em><sub>0</sub> = 100 allows us to use <em>c</em> = 5.05.

<a id="b12"></a>

We can also use the formal definition of <em>O</em>-notation to show that the function <em>n</em><sup>3</sup> – 100<em>n</em><sup>2</sup> does not belong to the set <em>O</em>(<em>n</em><sup>2</sup>), even though the coefficient of <em>n</em><sup>2</sup> is a large negative number. If we had <em>n</em><sup>3</sup> – 100<em>n</em><sup>2</sup> = <em>O</em>(<em>n</em><sup>2</sup>), then there would be positive constants <em>c</em> and <em>n</em><sub>0</sub> such that <em>n</em><sup>3</sup> – 100<em>n</em><sup>2</sup> ≤ <em>cn</em><sup>2</sup> for all <em>n</em> ≥ <em>n</em><sub>0</sub>. Again, we divide both sides by <em>n</em><sup>2</sup>, giving <em>n</em> – 100 ≤ <em>c</em>. Regardless of what value we choose for the constant <em>c</em>, this inequality does not hold for any value of <em>n</em> &gt; <em>c</em> + 100.

<a id="b13"></a>

### <strong>Ω</strong><strong>-notation</strong>

<a id="b14"></a>

Just as <em>O</em>-notation provides an asymptotic <em>upper</em> bound on a function, Ω-notation provides an <strong><em>asymptotic lower bound</em></strong>. For a given function <em>g</em>(<em>n</em>), we denote by Ω(<em>g</em>(<em>n</em>)) (pronounced “big-omega of <em>g</em> of <em>n</em>” or sometimes just “omega of <em>g</em> of <em>n</em>”) the set of functions

<a id="b15"></a>

Ω(<em>g</em>(<em>n</em>)) = {<em>f</em> (<em>n</em>) : there exist positive constants <em>c</em> and <em>n</em><sub>0</sub> such that 0 ≤ <em>cg</em>(<em>n</em>) ≤ <em>f</em> (<em>n</em>) for all <em>n</em> ≥ <em>n</em><sub>0</sub>}.

<a id="b16"></a>

[Figure 3.2](clrs-3-2.md#b1)(b) shows the intuition behind Ω-notation. For all values <em>n</em> at or to the right of <em>n</em><sub>0</sub>, the value of <em>f</em> (<em>n</em>) is on or above <em>cg</em>(<em>n</em>).

<a id="b17"></a>

We’ve already shown that 4<em>n</em><sup>2</sup> + 100<em>n</em> + 500 = <em>O</em>(<em>n</em><sup>2</sup>). Now let’s show that 4<em>n</em><sup>2</sup> + 100<em>n</em> + 500 = Ω(<em>n</em><sup>2</sup>). We need to find positive constants <em>c</em> and <em>n</em><sub>0</sub> such that 4<em>n</em><sup>2</sup> + 100<em>n</em> + 500 ≥ <em>cn</em><sup>2</sup> for all <em>n</em> ≥ <em>n</em><sub>0</sub>. As before, we divide both sides by <em>n</em><sup>2</sup>, giving 4 + 100/<em>n</em> + 500/<em>n</em><sup>2</sup> ≥ <em>c</em>. This inequality holds when <em>n</em><sub>0</sub> is any positive integer and <em>c</em> = 4.

<a id="b18"></a>

What if we had subtracted the lower-order terms from the 4<em>n</em><sup>2</sup> term instead of adding them? What if we had a small coefficient for the <em>n</em><sup>2</sup> term? The function would still be Ω(<em>n</em><sup>2</sup>). For example, let’s show that <em>n</em><sup>2</sup>/100 – 100<em>n</em> – 500 = Ω(<em>n</em><sup>2</sup>). Dividing by <em>n</em><sup>2</sup> gives 1/100 – 100/<em>n</em> – 500/<em>n</em><sup>2</sup> ≥ <em>c</em>. We can choose any value for <em>n</em><sub>0</sub> that is at least 10,005 and find a positive value for <em>c</em>. For example, when <em>n</em><sub>0</sub> = 10,005, we can choose <em>c</em> = 2.49 × 10<sup>–9</sup>. Yes, that’s a tiny value for <em>c</em>, but it is positive. If we select a larger value for <em>n</em><sub>0</sub>, we can also increase <em>c</em>. For example, if <em>n</em><sub>0</sub> = 100,000, then we can choose <em>c</em> = 0.0089. The higher the value of <em>n</em><sub>0</sub>, the closer to the coefficient 1/100 we can choose <em>c</em>.

<a id="b19"></a>

### <strong>Θ</strong><strong>-notation</strong>

<a id="b20"></a>

We use Θ-notation for <strong><em>asymptotically tight bounds</em></strong>. For a given function <em>g</em>(<em>n</em>), we denote by Θ(<em>g</em>(<em>n</em>)) (“theta of <em>g</em> of <em>n</em>”) the set of functions

<a id="b21"></a>

Θ(<em>g</em>(<em>n</em>)) = {<em>f</em> (<em>n</em>) : there exist positive constants <em>c</em><sub>1</sub>, <em>c</em><sub>2</sub>, and <em>n</em><sub>0</sub> such that 0 ≤ <em>c</em><sub>1</sub><em>g</em>(<em>n</em>) ≤ <em>f</em> (<em>n</em>) ≤ <em>c</em><sub>2</sub><em>g</em>(<em>n</em>) for all <em>n</em> ≥ <em>n</em><sub>0</sub>}.

<a id="b22"></a>

[Figure 3.2](clrs-3-2.md#b1)(c) shows the intuition behind Θ-notation. For all values of <em>n</em> at and to the right of <em>n</em><sub>0</sub>, the value of <em>f</em> (<em>n</em>) lies at or above <em>c</em><sub>1</sub><em>g</em>(<em>n</em>) and at or below <em>c</em><sub>2</sub><em>g</em>(<em>n</em>). In other words, for all <em>n</em> ≥ <em>n</em><sub>0</sub>, the function <em>f</em> (<em>n</em>) is equal to <em>g</em>(<em>n</em>) to within constant factors.

<a id="b23"></a>

The definitions of <em>O</em>-, Ω-, and Θ-notations lead to the following theorem, whose proof we leave as [Exercise 3.2-4](clrs-3-2.md#b94).

<a id="b24"></a>

> <strong><em>Theorem 3.1</em></strong>

<a id="b25"></a>

For any two functions <em>f</em> (<em>n</em>) and <em>g</em>(<em>n</em>), we have <em>f</em> (<em>n</em>) = Θ(<em>g</em>(<em>n</em>)) if and only if <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) and <em>f</em> (<em>n</em>) = Ω(<em>g</em>(<em>n</em>)). ▪

<a id="b26"></a>

We typically apply [Theorem 3.1](clrs-3-2.md#b24) to prove asymptotically tight bounds from asymptotic upper and lower bounds.

<a id="b27"></a>

### Asymptotic notation and running times

<a id="b28"></a>

When you use asymptotic notation to characterize an algorithm’s running time, make sure that the asymptotic notation you use is as precise as possible without overstating which running time it applies to. Here are some examples of using asymptotic notation properly and improperly to characterize running times.

<a id="b29"></a>

Let’s start with insertion sort. We can correctly say that insertion sort’s worst-case running time is <em>O</em>(<em>n</em><sup>2</sup>), Ω(<em>n</em><sup>2</sup>), and—due to [Theorem 3.1](clrs-3-2.md#b24)—Θ(<em>n</em><sup>2</sup>). Although all three ways to characterize the worst-case running times are correct, the Θ(<em>n</em><sup>2</sup>) bound is the most precise and hence the most preferred. We can also correctly say that insertion sort’s best-case running time is <em>O</em>(<em>n</em>), Ω(<em>n</em>), and Θ(<em>n</em>), again with Θ(<em>n</em>) the most precise and therefore the most preferred.

<a id="b30"></a>

Here is what we <em>cannot</em> correctly say: insertion sort’s running time is Θ(<em>n</em><sup>2</sup>). That is an overstatement because by omitting “worst-case” from the statement, we’re left with a blanket statement covering all cases. The error here is that insertion sort does not run in Θ(<em>n</em><sup>2</sup>) time in all cases since, as we’ve seen, it runs in Θ(<em>n</em>) time in the best case. We can correctly say that insertion sort’s running time is <em>O</em>(<em>n</em><sup>2</sup>), however, because in all cases, its running time grows no faster than <em>n</em><sup>2</sup>. When we say <em>O</em>(<em>n</em><sup>2</sup>) instead of Θ(<em>n</em><sup>2</sup>), there is no problem in having cases whose running time grows more slowly than <em>n</em><sup>2</sup>. Likewise, we cannot correctly say that insertion sort’s running time is Θ(<em>n</em>), but we can say that its running time is Ω(<em>n</em>).

<a id="b31"></a>

How about merge sort? Since merge sort runs in Θ(<em>n</em> lg <em>n</em>) time in all cases, we can just say that its running time is Θ(<em>n</em> lg <em>n</em>) without specifying worst-case, best-case, or any other case.

<a id="b32"></a>

People occasionally conflate <em>O</em>-notation with Θ-notation by mistakenly using <em>O</em>-notation to indicate an asymptotically tight bound. They say things like “an <em>O</em>(<em>n</em> lg <em>n</em>)-time algorithm runs faster than an <em>O</em>(<em>n</em><sup>2</sup>)-time algorithm.” Maybe it does, maybe it doesn’t. Since <em>O</em>-notation denotes only an asymptotic upper bound, that so-called <em>O</em>(<em>n</em><sup>2</sup>)-time algorithm might actually run in Θ(<em>n</em>) time. You should be careful to choose the appropriate asymptotic notation. If you want to indicate an asymptotically tight bound, use Θ-notation.

<a id="b33"></a>

We typically use asymptotic notation to provide the simplest and most precise bounds possible. For example, if an algorithm has a running time of 3<em>n</em><sup>2</sup> + 20<em>n</em> in all cases, we use asymptotic notation to write that its running time is Θ(<em>n</em><sup>2</sup>). Strictly speaking, we are also correct in writing that the running time is <em>O</em>(<em>n</em><sup>3</sup>) or Θ(3<em>n</em><sup>2</sup> + 20<em>n</em>). Neither of these expressions is as useful as writing Θ(<em>n</em><sup>2</sup>) in this case, however: <em>O</em>(<em>n</em><sup>3</sup>) is less precise than Θ(<em>n</em><sup>2</sup>) if the running time is 3<em>n</em><sup>2</sup> + 20<em>n</em>, and Θ(3<em>n</em><sup>2</sup> + 20<em>n</em>) introduces complexity that obscures the order of growth. By writing the simplest and most precise bound, such as Θ(<em>n</em><sup>2</sup>), we can categorize and compare different algorithms. Throughout the book, you will see asymptotic running times that are almost always based on polynomials and logarithms: functions such as <em>n</em>, <em>n</em> lg<sup>2</sup> <em>n</em>, <em>n</em><sup>2</sup> lg <em>n</em>, or <em>n</em><sup>1/2</sup>. You will also see some other functions, such as exponentials, lg lg <em>n</em>, and lg<sup>\*</sup><em>n</em> (see [Section 3.3](clrs-3-3.md)). It is usually fairly easy to compare the rates of growth of these functions. [Problem 3-3](clrs-3-problems.md#b12) gives you good practice.

<a id="b34"></a>

### Asymptotic notation in equations and inequalities

<a id="b35"></a>

Although we formally define asymptotic notation in terms of sets, we use the equal sign (=) instead of the set membership sign (∈) within formulas. For example, we wrote that 4<em>n</em><sup>2</sup> + 100<em>n</em> + 500 = <em>O</em>(<em>n</em><sup>2</sup>). We might also write 2<em>n</em><sup>2</sup> + 3<em>n</em> + 1 = 2<em>n</em><sup>2</sup> + Θ(<em>n</em>). How do we interpret such formulas?

<a id="b36"></a>

When the asymptotic notation stands alone (that is, not within a larger formula) on the right-hand side of an equation (or inequality), as in 4<em>n</em><sup>2</sup> + 100<em>n</em> + 500 = <em>O</em>(<em>n</em><sup>2</sup>), the equal sign means set membership: 4<em>n</em><sup>2</sup> + 100<em>n</em> + 500 ∈ <em>O</em>(<em>n</em><sup>2</sup>). In general, however, when asymptotic notation appears in a formula, we interpret it as standing for some anonymous function that we do not care to name. For example, the formula 2<em>n</em><sup>2</sup> + 3<em>n</em> + 1 = 2<em>n</em><sup>2</sup> + Θ(<em>n</em>) means that 2<em>n</em><sup>2</sup> + 3<em>n</em> + 1 = 2<em>n</em><sup>2</sup> + <em>f</em> (<em>n</em>), where <em>f</em> (<em>n</em>) ∈ Θ(<em>n</em>). In this case, we let <em>f</em> (<em>n</em>) = 3<em>n</em> + 1, which indeed belongs to Θ(<em>n</em>).

<a id="b37"></a>

Using asymptotic notation in this manner can help eliminate inessential detail and clutter in an equation. For example, in [Chapter 2](clrs-2.md) we expressed the worst-case running time of merge sort as the recurrence

<a id="b38"></a>

<em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2) + Θ(<em>n</em>).

<a id="b39"></a>

If we are interested only in the asymptotic behavior of <em>T</em> (<em>n</em>), there is no point in specifying all the lower-order terms exactly, because they are all understood to be included in the anonymous function denoted by the term Θ(<em>n</em>).

<a id="b40"></a>

The number of anonymous functions in an expression is understood to be equal to the number of times the asymptotic notation appears. For example, in the expression

<a id="b41"></a>

$$
\sum_{i=1}^n O(i)\,,
$$

<a id="b42"></a>

there is only a single anonymous function (a function of <em>i</em>). This expression is thus <em>not</em> the same as <em>O</em>(1) + <em>O</em>(2) + ⋯ + <em>O</em>(<em>n</em>), which doesn’t really have a clean interpretation.

<a id="b43"></a>

In some cases, asymptotic notation appears on the left-hand side of an equation, as in

<a id="b44"></a>

2<em>n</em><sup>2</sup> + Θ(<em>n</em>) = Θ(<em>n</em><sup>2</sup>).

<a id="b45"></a>

Interpret such equations using the following rule: <em>No matter how the anonymous functions are chosen on the left of the equal sign, there is a way to choose the anonymous functions on the right of the equal sign to make the equation valid</em>. Thus, our example means that for <em>any</em> function <em>f</em> (<em>n</em>) ∈ Θ(<em>n</em>), there is <em>some</em> function <em>g</em>(<em>n</em>) ∈ Θ(<em>n</em><sup>2</sup>) such that 2<em>n</em><sup>2</sup> + <em>f</em> (<em>n</em>) = <em>g</em>(<em>n</em>) for all <em>n</em>. In other words, the right-hand side of an equation provides a coarser level of detail than the left-hand side.

<a id="b46"></a>

We can chain together a number of such relationships, as in

<a id="b47"></a>

2<em>n</em><sup>2</sup> + 3<em>n</em> + 1 = 2<em>n</em><sup>2</sup> + Θ(<em>n</em>)<br>= Θ(<em>n</em><sup>2</sup>).

<a id="b48"></a>

By the rules above, interpret each equation separately. The first equation says that there is <em>some</em> function <em>f</em> (<em>n</em>) ∈ Θ(<em>n</em>) such that 2<em>n</em><sup>2</sup> + 3<em>n</em> + 1 = 2<em>n</em><sup>2</sup> + <em>f</em> (<em>n</em>) for all <em>n</em>. The second equation says that for <em>any</em> function <em>g</em>(<em>n</em>) ∈ Θ(<em>n</em>) (such as the <em>f</em> (<em>n</em>) just mentioned), there is <em>some</em> function <em>h</em>(<em>n</em>) ∈ Θ(<em>n</em><sup>2</sup>) such that 2<em>n</em><sup>2</sup> + <em>g</em>(<em>n</em>) = <em>h</em>(<em>n</em>) for all <em>n</em>. This interpretation implies that 2<em>n</em><sup>2</sup> + 3<em>n</em> + 1 = Θ(<em>n</em><sup>2</sup>), which is what the chaining of equations intuitively says.

<a id="b49"></a>

### Proper abuses of asymptotic notation

<a id="b50"></a>

Besides the abuse of equality to mean set membership, which we now see has a precise mathematical interpretation, another abuse of asymptotic notation occurs when the variable tending toward ∞ must be inferred from context. For example, when we say <em>O</em>(<em>g</em>(<em>n</em>)), we can assume that we’re interested in the growth of <em>g</em>(<em>n</em>) as <em>n</em> grows, and if we say <em>O</em>(<em>g</em>(<em>m</em>)) we’re talking about the growth of <em>g</em>(<em>m</em>) as <em>m</em> grows. The free variable in the expression indicates what variable is going to ∞.

<a id="b51"></a>

The most common situation requiring contextual knowledge of which variable tends to ∞ occurs when the function inside the asymptotic notation is a constant, as in the expression <em>O</em>(1). We cannot infer from the expression which variable is going to ∞, because no variable appears there. The context must disambiguate. For example, if the equation using asymptotic notation is <em>f</em> (<em>n</em>) = <em>O</em>(1), it’s apparent that the variable we’re interested in is <em>n</em>. Knowing from context that the variable of interest is <em>n</em>, however, allows us to make perfect sense of the expression by using the formal definition of <em>O</em>-notation: the expression <em>f</em>

<a id="b52"></a>

(<em>n</em>) = <em>O</em>(1) means that the function <em>f</em> (<em>n</em>) is bounded from above by a constant as <em>n</em> goes to ∞. Technically, it might be less ambiguous if we explicitly indicated the variable tending to ∞ in the asymptotic notation itself, but that would clutter the notation. Instead, we simply ensure that the context makes it clear which variable (or variables) tend to ∞.

<a id="b53"></a>

When the function inside the asymptotic notation is bounded by a positive constant, as in <em>T</em> (<em>n</em>) = <em>O</em>(1), we often abuse asymptotic notation in yet another way, especially when stating recurrences. We may write something like <em>T</em> (<em>n</em>) = <em>O</em>(1) for <em>n</em> &lt; 3. According to the formal definition of <em>O</em>-notation, this statement is meaningless, because the definition only says that <em>T</em> (<em>n</em>) is bounded above by a positive constant <em>c</em> for <em>n</em> ≥ <em>n</em><sub>0</sub> for some <em>n</em><sub>0</sub> &gt; 0. The value of <em>T</em> (<em>n</em>) for <em>n</em> &lt; <em>n</em><sub>0</sub> need not be so bounded. Thus, in the example <em>T</em> (<em>n</em>) = <em>O</em>(1) for <em>n</em> &lt; 3, we cannot infer any constraint on <em>T</em> (<em>n</em>) when <em>n</em> &lt; 3, because it might be that <em>n</em><sub>0</sub> &gt; 3.

<a id="b54"></a>

What is conventionally meant when we say <em>T</em> (<em>n</em>) = <em>O</em>(1) for <em>n</em> &lt; 3 is that there exists a positive constant <em>c</em> such that <em>T</em> (<em>n</em>) ≤ <em>c</em> for <em>n</em> &lt; 3. This convention saves us the trouble of naming the bounding constant, allowing it to remain anonymous while we focus on more important variables in an analysis. Similar abuses occur with the other asymptotic notations. For example, <em>T</em> (<em>n</em>) = Θ(1) for <em>n</em> &lt; 3 means that <em>T</em> (<em>n</em>) is bounded above and below by positive constants when <em>n</em> &lt; 3.

<a id="b55"></a>

Occasionally, the function describing an algorithm’s running time may not be defined for certain input sizes, for example, when an algorithm assumes that the input size is an exact power of 2. We still use asymptotic notation to describe the growth of the running time, understanding that any constraints apply only when the function is defined. For example, suppose that <em>f</em> (<em>n</em>) is defined only on a subset of the natural or nonnegative real numbers. Then <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) means that the bound 0 ≤ <em>T</em> (<em>n</em>) ≤ <em>cg</em>(<em>n</em>) in the definition of <em>O</em>-notation holds for all <em>n</em> ≥ <em>n</em><sub>0</sub> over the domain of <em>f</em> (<em>n</em>), that is, where <em>f</em> (<em>n</em>) is defined. This abuse is rarely pointed out, since what is meant is generally clear from context.

<a id="b56"></a>

In mathematics, it’s okay — and often desirable — to abuse a notation, as long as we don’t misuse it. If we understand precisely what is meant by the abuse and don’t draw incorrect conclusions, it can simplify our mathematical language, contribute to our higher-level understanding, and help us focus on what really matters.

<a id="b57"></a>

### <em>o</em>-notation

<a id="b58"></a>

The asymptotic upper bound provided by <em>O</em>-notation may or may not be asymptotically tight. The bound 2<em>n</em><sup>2</sup> = <em>O</em>(<em>n</em><sup>2</sup>) is asymptotically tight, but the bound 2<em>n</em> = <em>O</em>(<em>n</em><sup>2</sup>) is not. We use <em>o</em>-notation to denote an upper bound that is not asymptotically tight. We formally define <em>o</em>(<em>g</em>(<em>n</em>)) (“little-oh of <em>g</em> of <em>n</em>”) as the set

<a id="b59"></a>

<em>o</em>(<em>g</em>(<em>n</em>)) = {<em>f</em> (<em>n</em>) : for any positive constant <em>c</em> &gt; 0, there exists a constant <em>n</em><sub>0</sub> &gt; 0 such that 0 ≤ <em>f</em> (<em>n</em>) &lt; <em>cg</em>(<em>n</em>) for all <em>n</em> ≥ <em>n</em><sub>0</sub>}.

<a id="b60"></a>

For example, 2<em>n</em> = <em>o</em>(<em>n</em><sup>2</sup>), but 2<em>n</em><sup>2</sup> ≠ <em>o</em>(<em>n</em><sup>2</sup>).

<a id="b61"></a>

The definitions of <em>O</em>-notation and <em>o</em>-notation are similar. The main difference is that in <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)), the bound 0 ≤ <em>f</em> (<em>n</em>) ≤ <em>cg</em>(<em>n</em>) holds for <em>some</em> constant <em>c</em> &gt; 0, but in <em>f</em> (<em>n</em>) = <em>o</em>(<em>g</em>(<em>n</em>)), the bound 0 ≤ <em>f</em> (<em>n</em>) &lt; <em>cg</em>(<em>n</em>) holds for <em>all</em> constants <em>c</em> &gt; 0. Intuitively, in <em>o</em>-notation, the function <em>f</em> (<em>n</em>) becomes insignificant relative to <em>g</em>(<em>n</em>) as <em>n</em> gets large:

<a id="b62"></a>

$$
\lim_{n\to\infty}\frac{f(n)}{g(n)}=0\,.
$$

<a id="b63"></a>

Some authors use this limit as a definition of the <em>o</em>-notation, but the definition in this book also restricts the anonymous functions to be asymptotically nonnegative.

<a id="b64"></a>

### <strong><em>ω</em></strong><strong>-notation</strong>

<a id="b65"></a>

By analogy, <em>ω</em>-notation is to Ω-notation as <em>o</em>-notation is to <em>O</em>-notation. We use <em>ω</em>-notation to denote a lower bound that is not asymptotically tight. One way to define it is by

<a id="b66"></a>

<em>f</em> (<em>n</em>) ∈ <em>ω</em>(<em>g</em>(<em>n</em>)) if and only if <em>g</em>(<em>n</em>) ∈ <em>o</em>(<em>f</em> (<em>n</em>)).

<a id="b67"></a>

Formally, however, we define <em>ω</em>(<em>g</em>(<em>n</em>)) (“little-omega of <em>g</em> of <em>n</em>”) as the set

<a id="b68"></a>

<em>ω</em>(<em>g</em>(<em>n</em>)) = {<em>f</em> (<em>n</em>) : for any positive constant <em>c</em> &gt; 0, there exists a constant <em>n</em><sub>0</sub> &gt; 0 such that 0 ≤ <em>cg</em>(<em>n</em>) &lt; <em>f</em> (<em>n</em>) for all <em>n</em> ≥ <em>n</em><sub>0</sub>}.

<a id="b69"></a>

Where the definition of <em>o</em>-notation says that <em>f</em> (<em>n</em>) &lt; <em>cg</em>(<em>n</em>), the definition of <em>ω</em>-notation says the opposite: that <em>cg</em>(<em>n</em>) &lt; <em>f</em> (<em>n</em>). For examples of <em>ω</em>-notation, we have <em>n</em><sup>2</sup>/2 = <em>ω</em>(<em>n</em>), but <em>n</em><sup>2</sup>/2 ≠ <em>ω</em>(<em>n</em><sup>2</sup>). The relation <em>f</em> (<em>n</em>) = <em>ω</em>(<em>g</em>(<em>n</em>)) implies that

<a id="b70"></a>

$$
\lim_{n\to\infty}\frac{f(n)}{g(n)}=\infty\,,
$$

<a id="b71"></a>

if the limit exists. That is, <em>f</em> (<em>n</em>) becomes arbitrarily large relative to <em>g</em>(<em>n</em>) as <em>n</em> gets large.

<a id="b72"></a>

### Comparing functions

<a id="b73"></a>

Many of the relational properties of real numbers apply to asymptotic comparisons as well. For the following, assume that <em>f</em> (<em>n</em>) and <em>g</em>(<em>n</em>) are asymptotically positive.

<a id="b74"></a>

### Transitivity:

<a id="b75"></a>

|   |   |   |   |   |
| --- | --- | --- | --- | --- |
| <em>f</em> (<em>n</em>) = Θ(<em>g</em>(<em>n</em>)) | and | <em>g</em>(<em>n</em>) = Θ(<em>h</em>(<em>n</em>)) | imply | <em>f</em> (<em>n</em>) = Θ(<em>h</em>(<em>n</em>)), |
| <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) | and | <em>g</em>(<em>n</em>) = <em>O</em>(<em>h</em>(<em>n</em>)) | imply | <em>f</em> (<em>n</em>) = <em>O</em>(<em>h</em>(<em>n</em>)), |
| <em>f</em> (<em>n</em>) = Ω(<em>g</em>(<em>n</em>)) | and | <em>g</em>(<em>n</em>) = Ω(<em>h</em>(<em>n</em>)) | imply | <em>f</em> (<em>n</em>) = Ω(<em>h</em>(<em>n</em>)), |
| <em>f</em> (<em>n</em>) = <em>o</em>(<em>g</em>(<em>n</em>)) | and | <em>g</em>(<em>n</em>) = <em>o</em>(<em>h</em>(<em>n</em>)) | imply | <em>f</em> (<em>n</em>) = <em>o</em>(<em>h</em>(<em>n</em>)), |
| <em>f</em> (<em>n</em>) = <em>ω</em>(<em>g</em>(<em>n</em>)) | and | <em>g</em>(<em>n</em>) = <em>ω</em>(<em>h</em>(<em>n</em>)) | imply | <em>f</em> (<em>n</em>) = <em>ω</em>(<em>h</em>(<em>n</em>)). |

<a id="b76"></a>

### Reflexivity:

<a id="b77"></a>

<em>f</em> (<em>n</em>) = Θ(<em>f</em> (<em>n</em>)),

<a id="b78"></a>

<em>f</em> (<em>n</em>) = <em>O</em>(<em>f</em> (<em>n</em>)),

<a id="b79"></a>

<em>f</em> (<em>n</em>) = Ω(<em>f</em> (<em>n</em>)).

<a id="b80"></a>

### Symmetry:

<a id="b81"></a>

<em>f</em> (<em>n</em>) = Θ(<em>g</em>(<em>n</em>)) if and only if <em>g</em>(<em>n</em>) = Θ(<em>f</em> (<em>n</em>)).

<a id="b82"></a>

### Transpose symmetry:

<a id="b83"></a>

|   |   |   |
| --- | --- | --- |
| <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) | if and only if | <em>g</em>(<em>n</em>) = Ω(<em>f</em> (<em>n</em>)), |
| <em>f</em> (<em>n</em>) = <em>o</em>(<em>g</em>(<em>n</em>)) | if and only if | <em>g</em>(<em>n</em>) = <em>ω</em>(<em>f</em> (<em>n</em>)). |

<a id="b84"></a>

Because these properties hold for asymptotic notations, we can draw an analogy between the asymptotic comparison of two functions <em>f</em> and <em>g</em> and the comparison of two real numbers <em>a</em> and <em>b</em>:

<a id="b85"></a>

|   |   |   |
| --- | --- | --- |
| <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) | is like | <em>a</em> ≤ <em>b</em>, |
| <em>f</em> (<em>n</em>) = Ω(<em>g</em>(<em>n</em>)) | is like | <em>a</em> ≥ <em>b</em>, |
| <em>f</em> (<em>n</em>) = Θ(<em>g</em>(<em>n</em>)) | is like | <em>a</em> = <em>b</em>, |
| <em>f</em> (<em>n</em>) = <em>o</em>(<em>g</em>(<em>n</em>)) | is like | <em>a</em> &lt; <em>b</em>, |
| <em>f</em> (<em>n</em>) = <em>ω</em>(<em>g</em>(<em>n</em>)) | is like | <em>a</em> &gt; <em>b</em>. |

<a id="b86"></a>

We say that <em>f</em> (<em>n</em>) is <strong><em>asymptotically smaller</em></strong> than <em>g</em>(<em>n</em>) if <em>f</em> (<em>n</em>) = <em>o</em>(<em>g</em>(<em>n</em>)), and <em>f</em> (<em>n</em>) is <strong><em>asymptotically larger</em></strong> than <em>g</em>(<em>n</em>) if <em>f</em> (<em>n</em>) = <em>ω</em>(<em>g</em>(<em>n</em>)).

<a id="b87"></a>

One property of real numbers, however, does not carry over to asymptotic notation:

<a id="b88"></a>

<strong>Trichotomy:</strong> For any two real numbers <em>a</em> and <em>b</em>, exactly one of the following must hold: <em>a</em> &lt; <em>b</em>, <em>a</em> = <em>b</em>, or <em>a</em> &gt; <em>b</em>.

<a id="b89"></a>

Although any two real numbers can be compared, not all functions are asymptotically comparable. That is, for two functions <em>f</em> (<em>n</em>) and <em>g</em>(<em>n</em>), it may be the case that neither <em>f</em> (<em>n</em>) = <em>O</em>(<em>g</em>(<em>n</em>)) nor <em>f</em> (<em>n</em>) = Ω(<em>g</em>(<em>n</em>)) holds. For example, we cannot compare the functions <em>n</em> and <em>n</em><sup>1 + sin <em>n</em></sup> using asymptotic notation, since the value of the exponent in <em>n</em><sup>1 + sin <em>n</em></sup> oscillates between 0 and 2, taking on all values in between.

<a id="b90"></a>

### Exercises

<a id="b91"></a>

<strong>3.2-1</strong> Let <em>f</em> (<em>n</em>) and <em>g</em>(<em>n</em>) be asymptotically nonnegative functions. Using the basic definition of Θ-notation, prove that max {<em>f</em> (<em>n</em>), <em>g</em>(<em>n</em>)} = Θ(<em>f</em> (<em>n</em>) + <em>g</em>(<em>n</em>)).

[答案](clrs-sup-3-s-3-2-1.md#b0) · [手册](clrs-sup-2-s-3-2-1.md#b0)

<a id="b92"></a>

<strong>3.2-2</strong> Explain why the statement, “The running time of algorithm <em>A</em> is at least <em>O</em>(<em>n</em><sup>2</sup>),” is meaningless.

[答案](clrs-sup-3-s-3-2-2.md#b0) · [手册](clrs-sup-2-s-3-2-2.md#b0)

<a id="b93"></a>

<strong>3.2-3</strong> Is 2<sup><em>n</em> + 1</sup> = <em>O</em>(2<sup><em>n</em></sup>)? Is 2<sup>2<em>n</em></sup> = <em>O</em>(2<sup><em>n</em></sup>)?

[答案](clrs-sup-3-s-3-2-3.md#b0) · [手册](clrs-sup-2-s-3-2-3.md#b0)

<a id="b94"></a>

<strong>3.2-4</strong> Prove [Theorem 3.1](clrs-3-2.md#b24).

[答案](clrs-sup-3-s-3-2-4.md#b0) · [手册](clrs-sup-2-s-3-2-4.md#b0)

<a id="b95"></a>

<strong>3.2-5</strong> Prove that the running time of an algorithm is Θ(<em>g</em>(<em>n</em>)) if and only if its worst-case running time is <em>O</em>(<em>g</em>(<em>n</em>)) and its best-case running time is Ω(<em>g</em>(<em>n</em>)).

[答案](clrs-sup-3-s-3-2-5.md#b0) · [手册](clrs-sup-2-s-3-2-5.md#b0)

<a id="b96"></a>

<strong>3.2-6</strong> Prove that <em>o</em>(<em>g</em>(<em>n</em>)) ∩ <em>ω</em>(<em>g</em>(<em>n</em>)) is the empty set.

[答案](clrs-sup-3-s-3-2-6.md#b0) · [手册](clrs-sup-2-s-3-2-6.md#b0)

<a id="b97"></a>

<strong>3.2-7</strong> We can extend our notation to the case of two parameters <em>n</em> and <em>m</em> that can go to ∞ independently at different rates. For a given function <em>g</em>(<em>n</em>, <em>m</em>), we denote by <em>O</em>(<em>g</em>(<em>n</em>, <em>m</em>)) the set of functions

[答案](clrs-sup-3-s-3-2-7.md#b0) · [手册](clrs-sup-2-s-3-2-7.md#b0)

<a id="b98"></a>

<em>O</em>(<em>g</em>(<em>n</em>, <em>m</em>)) = {<em>f</em> (<em>n</em>, <em>m</em>) : there exist positive constants <em>c</em>, <em>n</em><sub>0</sub>, and <em>m</em><sub>0</sub> such that 0 ≤ <em>f</em> (<em>n</em>, <em>m</em>) ≤ <em>cg</em>(<em>n</em>, <em>m</em>) for all <em>n</em> ≥ <em>n</em><sub>0</sub> or <em>m</em> ≥ <em>m</em><sub>0</sub>}.

<a id="b99"></a>

Give corresponding definitions for Ω(<em>g</em>(<em>n</em>, <em>m</em>)) and Θ(<em>g</em>(<em>n</em>, <em>m</em>)).
