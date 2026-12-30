# 4.5 The master method for solving recurrences

Source pages 153–160 · [中文](../zh/clrs-4-5.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-4-5.md#b0) · [Manual](clrs-sup-2-l-4-5.md#b0)

参校 · 中文第 3 版 · 4.5 用主方法求解递归式 · 第 67 页

<a id="b0"></a>

The master method provides a “cookbook” method for solving algorithmic recurrences of the form

<a id="b1"></a>

$$
T(n) = aT\left(\frac{n}{b}\right) + f(n), \tag{4.16}
$$

<a id="b2"></a>

where <em>a</em> &gt; 0 and <em>b</em> &gt; 1 are constants. We call <em>f</em> (<em>n</em>) a <strong><em>driving function</em></strong>, and we call a recurrence of this general form a <strong><em>master recurrence</em></strong>. To use the master method, you need to memorize three cases, but then you’ll be able to solve many master recurrences quite easily.

<a id="b3"></a>

A master recurrence describes the running time of a divide-and-conquer algorithm that divides a problem of size <em>n</em> into <em>a</em> subproblems, each of size <em>n</em>/<em>b</em> &lt; <em>n</em>. The algorithm solves the <em>a</em> subproblems recursively, each in <em>T</em> (<em>n</em>/<em>b</em>) time. The driving function <em>f</em> (<em>n</em>) encompasses the cost of dividing the problem before the recursion, as well as the cost of combining the results of the recursive solutions to subproblems. For example, the recurrence arising from Strassen’s algorithm is a master recurrence with <em>a</em> = 7, <em>b</em> = 2, and driving function <em>f</em> (<em>n</em>) = Θ(<em>n</em><sup>2</sup>).

<a id="b4"></a>

As we have mentioned, in solving a recurrence that describes the running time of an algorithm, one technicality that we’d often prefer to ignore is the requirement that the input size <em>n</em> be an integer. For example, we saw that the running time of merge sort can be described by recurrence (2.3), <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2) + Θ(<em>n</em>), on page 41. But if <em>n</em> is an odd number, we really don’t have two problems of exactly half the size. Rather, to ensure that the problem sizes are integers, we round one subproblem down to size ⌊<em>n</em>/2⌋ and the other up to size ⌈<em>n</em>/2⌉, so the true recurrence is <em>T</em> (<em>n</em>) = <em>T</em> (⌈<em>n</em>/2⌉ + <em>T</em> (⌊<em>n</em>/2⌋) + Θ(<em>n</em>). But this floors-and-ceilings recurrence is longer to write and messier to deal with than recurrence (2.3), which is defined on the reals. We’d rather not worry about floors and ceilings, if we don’t have to, especially since the two recurrences have the same Θ(<em>n</em> lg <em>n</em>) solution.

<a id="b5"></a>

The master method allows you to state a master recurrence without floors and ceilings and implicitly infer them. No matter how the arguments are rounded up or down to the nearest integer, the asymptotic bounds that it provides remain the same. Moreover, as we’ll see in [Section 4.6](clrs-4-6.md), if you define your master recurrence on the reals, without implicit floors and ceilings, the asymptotic bounds still don’t change. Thus you can ignore floors and ceilings for master recurrences. [Section 4.7](clrs-4-7.md) gives sufficient conditions for ignoring floors and ceilings in more general divide-and-conquer recurrences.

<a id="b6"></a>

### The master theorem

<a id="b7"></a>

The master method depends upon the following theorem.

<a id="b8"></a>

> <strong><em>Theorem 4.1 (Master theorem)</em></strong>

<a id="b9"></a>

Let <em>a</em> &gt; 0 and <em>b</em> &gt; 1 be constants, and let <em>f</em> (<em>n</em>) be a driving function that is defined and nonnegative on all sufficiently large reals. Define the recurrence <em>T</em> (<em>n</em>) on <em>n</em> ∈ N by

<a id="b10"></a>

$$
T(n) = aT\left(\frac{n}{b}\right) + f(n), \tag{4.17}
$$

<a id="b11"></a>

where <em>aT</em> (<em>n</em>/<em>b</em>) actually means <em>a</em><sup>′</sup><em>T</em> (⌊<em>n</em>/<em>b</em>⌋) + <em>a</em><sup>″</sup><em>T</em> (⌈<em>n</em>/<em>b</em>⌉) for some constants <em>a</em><sup>′</sup> ≥ 0 and <em>a</em><sup>″</sup> ≥ 0 satisfying <em>a</em> = <em>a</em><sup>′</sup> + <em>a</em><sup>″</sup>. Then the asymptotic behavior of <em>T</em> (<em>n</em>) can be characterized as follows:

<a id="b12"></a>

1\. If there exists a constant <em>ϵ</em> &gt; 0 such that f(n) = O(n<sup>log<sub>b</sub> a−ϵ</sup>), then T(n) = Θ(n<sup>log<sub>b</sub> a</sup>).

<a id="b13"></a>

2\. If there exists a constant <em>k</em> ≥ 0 such that f(n) = Θ(n<sup>log<sub>b</sub> a</sup> lg<sup>k</sup> n), then T(n) = Θ(n<sup>log<sub>b</sub> a</sup> lg<sup>k+1</sup> n).

<a id="b14"></a>

3\. If there exists a constant <em>ϵ</em> &gt; 0 such that f(n) = Ω(n<sup>log<sub>b</sub> a+ϵ</sup>), and if <em>f</em> (<em>n</em>) additionally satisfies the <strong><em>regularity condition</em></strong> <em>af</em> (<em>n</em>/<em>b</em>) ≤ <em>cf</em> (<em>n</em>) for some constant <em>c</em> &lt; 1 and all sufficiently large <em>n</em>, then <em>T</em> (<em>n</em>) = Θ(<em>f</em> (<em>n</em>)). ▪

<a id="b15"></a>

Before applying the master theorem to some examples, let’s spend a few moments to understand broadly what it says. The function n<sup>log<sub>b</sub> a</sup> is called the <strong><em>watershed function</em></strong>. In each of the three cases, we compare the driving function <em>f</em> (<em>n</em>) to the watershed function n<sup>log<sub>b</sub> a</sup>. Intuitively, if the watershed function grows asymptotically faster than the driving function, then case 1 applies. Case 2 applies if the two functions grow at nearly the same asymptotic rate. Case 3 is the “opposite” of case 1, where the driving function grows asymptotically faster than the watershed function. But the technical details matter.

<a id="b16"></a>

In case 1, not only must the watershed function grow asymptotically faster than the driving function, it must grow <em>polynomially</em> faster. That is, the watershed function n<sup>log<sub>b</sub> a</sup> must be asymptotically larger than the driving function <em>f</em> (<em>n</em>) by at least a factor of Θ(<em>n</em><sup><em>ϵ</em></sup>) for some constant <em>ϵ</em> &gt; 0.

<a id="b17"></a>

The master theorem then says that the solution is T(n) = Θ(n<sup>log<sub>b</sub> a</sup>). In this case, if we look at the recursion tree for the recurrence, the cost per level grows at least geometrically from root to leaves, and the total cost of leaves dominates the total cost of the internal nodes.

<a id="b18"></a>

In case 2, the watershed and driving functions grow at nearly the same asymptotic rate. But more specifically, the driving function grows faster than the watershed function by a factor of Θ(lg<sup><em>k</em></sup> <em>n</em>), where <em>k</em> ≥ 0. The master theorem says that we tack on an extra lg <em>n</em> factor to <em>f</em> (<em>n</em>), yielding the solution T(n) = Θ(n<sup>log<sub>b</sub> a</sup> lg<sup>k+1</sup> n). In this case, each level of the recursion tree costs approximately the same—Θ(n<sup>log<sub>b</sub> a</sup> lg<sup>k</sup> n)—and there are Θ(lg <em>n</em>) levels. In practice, the most common situation for case 2 occurs when <em>k</em> = 0, in which case the watershed and driving functions have the same asymptotic growth, and the solution is T(n) = Θ(n<sup>log<sub>b</sub> a</sup> lg n) .

<a id="b19"></a>

Case 3 mirrors case 1. Not only must the driving function grow asymptotically faster than the watershed function, it must grow <em>polynomially</em> faster. That is, the driving function <em>f</em> (<em>n</em>) must be asymptotically larger than the watershed function n<sup>log<sub>b</sub> a</sup> by at least a factor of Θ(<em>n</em><sup><em>ϵ</em></sup>) for some constant <em>ϵ</em> &gt; 0. Moreover, the driving function must satisfy the regularity condition that <em>af</em> (<em>n</em>/<em>b</em>) ≤ <em>cf</em> (<em>n</em>). This condition is satisfied by most of the polynomially bounded functions that you’re likely to encounter when applying case 3. The regularity condition might not be satisfied if the driving function grows slowly in local areas, yet relatively quickly overall. ([Exercise 4.5-5](clrs-4-5.md#b46) gives an example of such a function.) For case 3, the master theorem says that the solution is <em>T</em> (<em>n</em>) = Θ(<em>f</em> (<em>n</em>)). If we look at the recursion tree, the cost per level drops at least geometrically from the root to the leaves, and the root cost dominates the cost of all other nodes.

<a id="b20"></a>

It’s worth looking again at the requirement that there be polynomial separation between the watershed function and the driving function for either case 1 or case 3 to apply. The separation doesn’t need to be much, but it must be there, and it must grow polynomially. For example, for the recurrence <em>T</em> (<em>n</em>) = 4<em>T</em> (<em>n</em>/2) + <em>n</em><sup>1.99</sup> (admittedly not a recurrence you’re likely to see when analyzing an algorithm), the watershed function is n<sup>log<sub>b</sub> a</sup> = n<sup>2</sup>. Hence the driving function <em>f</em> (<em>n</em>) = <em>n</em><sup>1.99</sup> is polynomially smaller by a factor of <em>n</em><sup>0.01</sup>. Thus case 1 applies with <em>ϵ</em> = 0.01.

<a id="b21"></a>

### Using the master method

<a id="b22"></a>

To use the master method, you determine which case (if any) of the master theorem applies and write down the answer.

<a id="b23"></a>

As a first example, consider the recurrence <em>T</em> (<em>n</em>) = 9<em>T</em> (<em>n</em>/3) + <em>n</em>. For this recurrence, we have <em>a</em> = 9 and <em>b</em> = 3, which implies that n<sup>log<sub>b</sub> a</sup> = n<sup>log<sub>3</sub> 9</sup> = Θ(n<sup>2</sup>). Since <em>f</em> (<em>n</em>) = <em>n</em> = <em>O</em>(<em>n</em><sup>2–<em>ϵ</em></sup>) for any constant <em>ϵ</em> ≤ 1, we can apply case 1 of the master theorem to conclude that the solution is <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>2</sup>).

<a id="b24"></a>

Now consider the recurrence <em>T</em> (<em>n</em>) = <em>T</em> (2<em>n</em>/3) + 1, which has <em>a</em> = 1 and <em>b</em> = 3/2, which means that the watershed function is n<sup>log<sub>b</sub> a</sup> = n<sup>log<sub>3/2</sub> 1</sup> = n<sup>0</sup> = 1. Case 2 applies since f(n) = 1 = Θ(n<sup>log<sub>b</sub> a</sup> lg<sup>0</sup> n) = Θ(1). The solution to the recurrence is <em>T</em> (<em>n</em>) = Θ(lg <em>n</em>).

<a id="b25"></a>

For the recurrence <em>T</em> (<em>n</em>) = 3<em>T</em> (<em>n</em>/4) + <em>n</em> lg <em>n</em>, we have <em>a</em> = 3 and <em>b</em> = 4, which means that n<sup>log<sub>b</sub> a</sup> = n<sup>log<sub>4</sub> 3</sup> = O(n<sup>0.793</sup>). Since f(n) = n lg n = Ω(n<sup>log<sub>4</sub> 3+ϵ</sup>), where <em>ϵ</em> can be as large as approximately 0.2, case 3 applies as long as the regularity condition holds for <em>f</em> (<em>n</em>). It does, because for sufficiently large <em>n</em>, we have that <em>af</em> (<em>n</em>/<em>b</em>) = 3(<em>n</em>/4) lg(<em>n</em>/4) ≤ (3/4)<em>n</em> lg <em>n</em> = <em>cf</em> (<em>n</em>) for <em>c</em> = 3/4. By case 3, the solution to the recurrence is <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>).

<a id="b26"></a>

Next, let’s look at the recurrence <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2) + <em>n</em> lg <em>n</em>, where we have <em>a</em> = 2, <em>b</em> = 2, and n<sup>log<sub>b</sub> a</sup> = n<sup>log<sub>2</sub> 2</sup> = n. Case 2 applies since f(n) = n lg n = Θ(n<sup>log<sub>b</sub> a</sup> lg<sup>1</sup> n). We conclude that the solution is <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg<sup>2</sup> <em>n</em>).

<a id="b27"></a>

We can use the master method to solve the recurrences we saw in [Sections 2.3.2](clrs-2-3.md#b25), [4.1](clrs-4-1.md), and [4.2](clrs-4-2.md).

<a id="b28"></a>

Recurrence (2.3), <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2) + Θ(<em>n</em>), on page 41, characterizes the running time of merge sort. Since <em>a</em> = 2 and <em>b</em> = 2, the watershed function is n<sup>log<sub>b</sub> a</sup> = n<sup>log<sub>2</sub> 2</sup> = n. Case 2 applies because <em>f</em> (<em>n</em>) = Θ(<em>n</em>), and the solution is <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>).

<a id="b29"></a>

Recurrence (4.9), <em>T</em> (<em>n</em>) = 8<em>T</em> (<em>n</em>/2) + Θ(1), on page 84, describes the running time of the simple recursive algorithm for matrix multiplication. We have <em>a</em> = 8 and <em>b</em> = 2, which means that the watershed function is n<sup>log<sub>b</sub> a</sup> = n<sup>log<sub>2</sub> 8</sup> = n<sup>3</sup>. Since <em>n</em><sup>3</sup> is polynomially larger than the driving function <em>f</em> (<em>n</em>) = Θ(1)—indeed, we have <em>f</em> (<em>n</em>) = <em>O</em>(<em>n</em><sup>3–<em>ϵ</em></sup>) for any positive <em>ϵ</em> &lt; 3—case 1 applies. We conclude that <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>3</sup>).

<a id="b30"></a>

Finally, recurrence (4.10), <em>T</em> (<em>n</em>) = 7<em>T</em> (<em>n</em>/2) + Θ(<em>n</em><sup>2</sup>), on page 87, arose from the analysis of Strassen’s algorithm for matrix multiplication. For this recurrence, we have <em>a</em> = 7 and <em>b</em> = 2, and the watershed function is n<sup>log<sub>b</sub> a</sup> = n<sup>lg 7</sup>. Observing that lg 7 = 2.807355 …, we can let <em>ϵ</em> = 0.8 and bound the driving function <em>f</em> (<em>n</em>) = Θ(<em>n</em><sup>2</sup>) = <em>O</em>(<em>n</em><sup>lg 7–<em>ϵ</em></sup>). Case 1 applies with solution <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>lg 7</sup>).

<a id="b31"></a>

### When the master method doesn’t apply

<a id="b32"></a>

There are situations where you can’t use the master theorem. For example, it can be that the watershed function and the driving function cannot be asymptotically compared. We might have that f(n) ≫ n<sup>log<sub>b</sub> a</sup> for an infinite number of values of <em>n</em> but also that f(n) ≪ n<sup>log<sub>b</sub> a</sup> for an infinite number of different values of <em>n</em>. As a practical matter, however, most of the driving functions that arise in the study of algorithms can be meaningfully compared with the watershed function. If you encounter a master recurrence for which that’s not the case, you’ll have to resort to substitution or other methods.

<a id="b33"></a>

Even when the relative growths of the driving and watershed functions can be compared, the master theorem does not cover all the possibilities. There is a gap between cases 1 and 2 when f(n) = o(n<sup>log<sub>b</sub> a</sup>), yet the watershed function does not grow polynomially faster than the driving function. Similarly, there is a gap between cases 2 and 3 when f(n) = ω(n<sup>log<sub>b</sub> a</sup>) and the driving function grows more than polylogarithmically faster than the watershed function, but it does not grow polynomially faster. If the driving function falls into one of these gaps, or if the regularity condition in case 3 fails to hold, you’ll need to use something other than the master method to solve the recurrence.

<a id="b34"></a>

As an example of a driving function falling into a gap, consider the recurrence <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2) + <em>n</em>/lg <em>n</em>. Since <em>a</em> = 2 and <em>b</em> = 2, the watershed function is n<sup>log<sub>b</sub> a</sup> = n<sup>log<sub>2</sub> 2</sup> = n<sup>1</sup> = n. The driving function is <em>n</em>/lg <em>n</em> = <em>o</em>(<em>n</em>), which means that it grows asymptotically more slowly than the watershed function <em>n</em>. But <em>n</em>/lg <em>n</em> grows only <em>logarithmically</em> slower than <em>n</em>, not <em>polynomially</em> slower. More precisely, equation (3.24) on page 67 says that lg <em>n</em> = <em>o</em>(<em>n</em><sup><em>ϵ</em></sup>) for any constant <em>ϵ</em> &gt; 0, which means that 1/lg <em>n</em> = <em>ω</em>(<em>n</em><sup>–<em>ϵ</em></sup>) and n/lg n = ω(n<sup>1−ϵ</sup>) = ω(n<sup>log<sub>b</sub> a−ϵ</sup>). Thus no constant <em>ϵ</em> &gt; 0 exists such that n/lg n = O(n<sup>log<sub>b</sub> a−ϵ</sup>), which is required for case 1 to apply. Case 2 fails to apply as well, since n/lg n = Θ(n<sup>log<sub>b</sub> a</sup> lg<sup>k</sup> n), where <em>k</em> = –1, but <em>k</em> must be nonnegative for case 2 to apply.

<a id="b35"></a>

To solve this kind of recurrence, you must use another method, such as the substitution method ([Section 4.3](clrs-4-3.md)) or the Akra-Bazzi method ([Section 4.7](clrs-4-7.md)). ([Exercise 4.6-3](clrs-4-6.md#b76) asks you to show that the answer is Θ(<em>n</em> lg lg <em>n</em>).) Although the master theorem doesn’t handle this particular recurrence, it does handle the overwhelming majority of recurrences that tend to arise in practice.

<a id="b36"></a>

### Exercises

<a id="b37"></a>

<strong>4.5-1</strong> Use the master method to give tight asymptotic bounds for the following recurrences.

[Solution](clrs-sup-3-s-4-5-1.md#b0) · [Manual](clrs-sup-2-s-4-5-1.md#b0)

<a id="b38"></a>

<strong><em>a.</em></strong>

$$
T(n)=2T\!\left(\frac{n}{4}\right)+1.
$$

<a id="b39"></a>

<strong><em>b.</em></strong>

$$
T(n)=2T\!\left(\frac{n}{4}\right)+\sqrt{n}.
$$

<a id="b40"></a>

<strong><em>c.</em></strong>

$$
T(n)=2T\!\left(\frac{n}{4}\right)+\sqrt{n}\lg^2 n.
$$

<a id="b41"></a>

<strong><em>d.</em></strong>

$$
T(n)=2T\!\left(\frac{n}{4}\right)+n.
$$

<a id="b42"></a>

<strong><em>e.</em></strong>

$$
T(n)=2T\!\left(\frac{n}{4}\right)+n^2.
$$

<a id="b43"></a>

<strong>4.5-2</strong> Professor Caesar wants to develop a matrix-multiplication algorithm that is asymptotically faster than Strassen’s algorithm. His algorithm will use the divide-and-conquer method, dividing each matrix into <em>n</em>/4 × <em>n</em>/4 submatrices, and the divide and combine steps together will take Θ(<em>n</em><sup>2</sup>) time. Suppose that the professor’s algorithm creates <em>a</em> recursive subproblems of size <em>n</em>/4. What is the largest integer value of <em>a</em> for which his algorithm could possibly run asymptotically faster than Strassen’s?

[Solution](clrs-sup-3-s-4-5-2.md#b0) · [Manual](clrs-sup-2-s-4-5-2.md#b0)

<a id="b44"></a>

<strong>4.5-3</strong> Use the master method to show that the solution to the binary-search recurrence <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em>/2) + Θ(1) is <em>T</em> (<em>n</em>) = Θ(lg <em>n</em>). (See [Exercise 2.3-6](clrs-2-3.md#b60) for a description of binary search.)

[Solution](clrs-sup-3-s-4-5-3.md#b0) · [Manual](clrs-sup-2-s-4-5-3.md#b0)

<a id="b45"></a>

<strong>4.5-4</strong> Consider the function <em>f</em> (<em>n</em>) = lg <em>n</em>. Argue that although <em>f</em> (<em>n</em>/2) &lt; <em>f</em> (<em>n</em>), the regularity condition <em>af</em> (<em>n</em>/<em>b</em>) ≤ <em>cf</em> (<em>n</em>) with <em>a</em> = 1 and <em>b</em> = 2 does not hold for any constant <em>c</em> &lt; 1. Argue further that for any <em>ϵ</em> &gt; 0, the condition in case 3 that f(n) = Ω(n<sup>log<sub>b</sub> a+ϵ</sup>) does not hold.

[Solution](clrs-sup-3-s-4-5-4.md#b0) · [Manual](clrs-sup-2-s-4-5-4.md#b0)

<a id="b46"></a>

<strong>4.5-5</strong> Show that for suitable constants <em>a</em>, <em>b</em>, and <em>ϵ</em>, the function <em>f</em> (<em>n</em>) = 2<sup>⌈lg <em>n</em>⌉</sup> satisfies all the conditions in case 3 of the master theorem except the regularity condition.

[Solution](clrs-sup-3-s-4-5-5.md#b0) · [Manual](clrs-sup-2-s-4-5-5.md#b0)
