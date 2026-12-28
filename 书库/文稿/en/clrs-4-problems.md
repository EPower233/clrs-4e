# Problems

Source pages 175–181 · [中文](../zh/clrs-4-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>4-1 Recurrence examples</em></strong>

[答案](clrs-sup-3-s-4-1.md#b0) · [手册](clrs-sup-2-s-4-1.md#b0)

<a id="b1"></a>

Give asymptotically tight upper and lower bounds for <em>T</em> (<em>n</em>) in each of the following algorithmic recurrences. Justify your answers.

<a id="b2"></a>

<strong><em>a.</em></strong> <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2) + <em>n</em><sup>3</sup>.

<a id="b3"></a>

<strong><em>b.</em></strong> <em>T</em> (<em>n</em>) = <em>T</em> (8<em>n</em>/11) + <em>n</em>.

<a id="b4"></a>

<strong><em>c.</em></strong> <em>T</em> (<em>n</em>) = 16<em>T</em> (<em>n</em>/4) + <em>n</em><sup>2</sup>.

<a id="b5"></a>

<strong><em>d.</em></strong> <em>T</em> (<em>n</em>) = 4<em>T</em> (<em>n</em>/2) + <em>n</em><sup>2</sup> lg <em>n</em>.

<a id="b6"></a>

<strong><em>e.</em></strong> <em>T</em> (<em>n</em>) = 8<em>T</em> (<em>n</em>/3) + <em>n</em><sup>2</sup>.

<a id="b7"></a>

<strong><em>f.</em></strong> <em>T</em> (<em>n</em>) = 7<em>T</em> (<em>n</em>/2) + <em>n</em><sup>2</sup> lg <em>n</em>.

<a id="b8"></a>

<strong><em>g.</em></strong> T(n) = 2T(n/4) + √n.

<a id="b9"></a>

<strong><em>h.</em></strong> <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em> –2) + <em>n</em><sup>2</sup>.

<a id="b10"></a>

<strong><em>4-2 Parameter-passing costs</em></strong>

<a id="b11"></a>

Throughout this book, we assume that parameter passing during procedure calls takes constant time, even if an <em>N</em>-element array is being passed. This assumption is valid in most systems because a pointer to the array is passed, not the array itself. This problem examines the implications of three parameter-passing strategies:

<a id="b12"></a>

1\. Arrays are passed by pointer. Time = Θ(1).

<a id="b13"></a>

2\. Arrays are passed by copying. Time = Θ(<em>N</em>), where <em>N</em> is the size of the array.

<a id="b14"></a>

3\. Arrays are passed by copying only the subrange that might be accessed by the called procedure. Time = Θ(<em>n</em>) if the subarray contains <em>n</em> elements.

<a id="b15"></a>

Consider the following three algorithms:

<a id="b16"></a>

<strong><em>a.</em></strong> The recursive binary-search algorithm for finding a number in a sorted array (see [Exercise 2.3-6](clrs-2-3.md#b60)).

<a id="b17"></a>

<strong><em>b.</em></strong> The MERGE-SORT procedure from [Section 2.3.1](clrs-2-3.md#b2).

<a id="b18"></a>

<strong><em>c.</em></strong> The MATRIX-MULTIPLY-RECURSIVE procedure from [Section 4.1](clrs-4-1.md).

<a id="b19"></a>

Give nine recurrences <em>T</em><sub><em>a</em>1</sub>(<em>N, n</em>), <em>T</em><sub><em>a</em>2</sub>(<em>N, n</em>), … , <em>T</em><sub><em>c</em>3</sub>(<em>N, n</em>) for the worst-case running times of each of the three algorithms above when arrays and matrices are passed using each of the three parameter-passing strategies above. Solve your recurrences, giving tight asymptotic bounds.

<a id="b20"></a>

<strong><em>4-3 Solving recurrences with a change of variables</em></strong>

[答案](clrs-sup-3-s-4-3.md#b0) · [手册](clrs-sup-2-s-4-3.md#b0)

<a id="b21"></a>

Sometimes, a little algebraic manipulation can make an unknown recurrence similar to one you have seen before. Let’s solve the recurrence

<a id="b22"></a>

T(n) = 2T(√n) + Θ(lg n)  (4.25)

<a id="b23"></a>

by using the change-of-variables method.

<a id="b24"></a>

<strong><em>a.</em></strong> Define <em>m</em> = lg <em>n</em> and <em>S</em>(<em>m</em>) = <em>T</em> (2<sup><em>m</em></sup>). Rewrite recurrence (4.25) in terms of <em>m</em> and <em>S</em>(<em>m</em>).

<a id="b25"></a>

<strong><em>b.</em></strong> Solve your recurrence for <em>S</em>(<em>m</em>).

<a id="b26"></a>

<strong><em>c.</em></strong> Use your solution for <em>S</em>(<em>m</em>) to conclude that <em>T</em> (<em>n</em>) = Θ(lg <em>n</em> lg lg <em>n</em>).

<a id="b27"></a>

<strong><em>d.</em></strong> Sketch the recursion tree for recurrence (4.25), and use it to explain intuitively why the solution is <em>T</em> (<em>n</em>) = Θ(lg <em>n</em> lg lg <em>n</em>).

<a id="b28"></a>

Solve the following recurrences by changing variables:

<a id="b29"></a>

<strong><em>e.</em></strong> T(n) = 2T(√n) + Θ(1).

<a id="b30"></a>

<strong><em>f.</em></strong> T(n) = 3T(∛n) + Θ(n).

<a id="b31"></a>

<strong><em>4-4 More recurrence examples</em></strong>

[答案](clrs-sup-3-s-4-4.md#b0) · [手册](clrs-sup-2-s-4-4.md#b0)

<a id="b32"></a>

Give asymptotically tight upper and lower bounds for <em>T</em> (<em>n</em>) in each of the following recurrences. Justify your answers.

<a id="b33"></a>

<strong><em>a.</em></strong> <em>T</em> (<em>n</em>) = 5<em>T</em> (<em>n</em>/3) + <em>n</em> lg <em>n</em>.

<a id="b34"></a>

<strong><em>b.</em></strong> <em>T</em> (<em>n</em>) = 3<em>T</em> (<em>n</em>/3) + <em>n</em>/lg <em>n</em>.

<a id="b35"></a>

<strong><em>c.</em></strong> T(n) = 8T(n/2) + n<sup>3</sup>√n.

<a id="b36"></a>

<strong><em>d.</em></strong> <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2 –2) + <em>n</em>/2.

<a id="b37"></a>

<strong><em>e.</em></strong> <em>T</em> (<em>n</em>) = 2<em>T</em> (<em>n</em>/2) + <em>n</em>/lg <em>n</em>.

<a id="b38"></a>

<strong><em>f.</em></strong> <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em>/2) + <em>T</em> (<em>n</em>/4) + <em>T</em> (<em>n</em>/8) + <em>n</em>.

<a id="b39"></a>

<strong><em>g.</em></strong> <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em> – 1) + 1/<em>n</em>.

<a id="b40"></a>

<strong><em>h.</em></strong> <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em> – 1) + lg <em>n</em>.

<a id="b41"></a>

<strong><em>i.</em></strong> <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em> – 2) + 1/lg <em>n</em>.

<a id="b42"></a>

<strong><em>j.</em></strong> T(n) = √n T(√n) + n.

<a id="b43"></a>

<strong><em>4-5 Fibonacci numbers</em></strong>

[答案](clrs-sup-3-s-4-5.md#b0) · [手册](clrs-sup-2-s-4-5.md#b0)

<a id="b44"></a>

This problem develops properties of the Fibonacci numbers, which are defined by recurrence (3.31) on page 69. We’ll explore the technique of generating functions to solve the Fibonacci recurrence. Define the <strong><em>generating function</em></strong> (or <strong><em>formal power series</em></strong>) ℱ as

<a id="b45"></a>

$$
\begin{aligned}\mathcal F(z)&=\sum_{i=0}^{\infty}F_i z^i\\&=0+z+z^2+2z^3+3z^4+5z^5+8z^6+13z^7+21z^8+\cdots\,,\end{aligned}
$$

<a id="b46"></a>

where <em>F</em><sub><em>i</em></sub> is the <em>i</em>th Fibonacci number.

<a id="b47"></a>

<strong><em>a.</em></strong> Show that ℱ (<em>z</em>) = <em>z</em> + <em>z</em>ℱ (<em>z</em>) + <em>z</em><sup>2</sup>ℱ (<em>z</em>).

<a id="b48"></a>

<strong><em>b.</em></strong> Show that

<a id="b49"></a>

$$
\begin{aligned}\mathcal F(z)&=\frac{z}{1-z-z^2}\\&=\frac{z}{(1-\phi z)(1-\widehat\phi z)}\\&=\frac1{\sqrt5}\left(\frac1{1-\phi z}-\frac1{1-\widehat\phi z}\right)\,,\end{aligned}
$$

<a id="b50"></a>

where <em>ϕ</em> is the golden ratio, and ϕ̂ is its conjugate (see page 69).

<a id="b51"></a>

<strong><em>c.</em></strong> Show that

<a id="b52"></a>

$$
\mathcal F(z)=\sum_{i=0}^{\infty}\frac1{\sqrt5}(\phi^i-\widehat\phi^i)z^i\,.
$$

<a id="b53"></a>

You may use without proof the generating-function version of equation (A.7) on page 1142, ∑<sub>k=0</sub><sup>∞</sup> x<sup>k</sup> = 1/(1 − x). Because this equation involves a generating function, <em>x</em> is a formal variable, not a real-valued variable, so that you don’t have to worry about convergence of the summation or about the requirement in equation (A.7) that |<em>x</em>| &lt; 1, which doesn’t make sense here.

<a id="b54"></a>

<strong><em>d.</em></strong> Use part (c) to prove that F<sub>i</sub> = ϕ<sup>i</sup>/√5 for <em>i</em> &gt; 0, rounded to the nearest integer. (<em>Hint:</em> Observe that |ϕ̂| &lt; 1.)

<a id="b55"></a>

<strong><em>e.</em></strong> Prove that <em>F</em><sub><em>i</em>+2</sub> ≥ <em>ϕ</em><sup><em>i</em></sup> for <em>i</em> ≥ 0.

<a id="b56"></a>

<strong><em>4-6 Chip testing</em></strong>

[答案](clrs-sup-3-s-4-6.md#b0) · [手册](clrs-sup-2-s-4-6.md#b0)

<a id="b57"></a>

Professor Diogenes has <em>n</em> supposedly identical integrated-circuit chips that in principle are capable of testing each other. The professor’s test jig accommodates two chips at a time. When the jig is loaded, each chip tests the other and reports whether it is good or bad. A good chip always reports accurately whether the other chip is good or bad, but the professor cannot trust the answer of a bad chip. Thus, the four possible outcomes of a test are as follows:

<a id="b58"></a>

| Chip <em>A</em> says | Chip <em>B</em> says | Conclusion |
| --- | --- | --- |
| <em>B</em> is good | <em>A</em> is good | both are good, or both are bad |
| <em>B</em> is good | <em>A</em> is bad | at least one is bad |
| <em>B</em> is bad | <em>A</em> is good | at least one is bad |
| <em>B</em> is bad | <em>A</em> is bad | at least one is bad |

<a id="b59"></a>

<strong><em>a.</em></strong> Show that if at least <em>n</em>/2 chips are bad, the professor cannot necessarily determine which chips are good using any strategy based on this kind of pairwise test. Assume that the bad chips can conspire to fool the professor.

<a id="b60"></a>

Now you will design an algorithm to identify which chips are good and which are bad, assuming that more than <em>n</em>/2 of the chips are good. First, you will determine how to identify one good chip.

<a id="b61"></a>

<strong><em>b.</em></strong> Show that ⌊<em>n</em>/2⌋ pairwise tests are sufficient to reduce the problem to one of nearly half the size. That is, show how to use ⌊<em>n</em>/2⌋ pairwise tests to obtain a set with at most ⌈<em>n</em>/2⌉ chips that still has the property that more than half of the chips are good.

<a id="b62"></a>

<strong><em>c.</em></strong> Show how to apply the solution to part (b) recursively to identify one good chip. Give and solve the recurrence that describes the number of tests needed to identify one good chip.

<a id="b63"></a>

You have now determined how to identify one good chip.

<a id="b64"></a>

<strong><em>d.</em></strong> Show how to identify all the good chips with an additional Θ(<em>n</em>) pairwise tests.

<a id="b65"></a>

<strong><em>4-7 Monge arrays</em></strong>

<a id="b66"></a>

An <em>m</em> × <em>n</em> array <em>A</em> of real numbers is a <strong><em>Monge array</em></strong> if for all <em>i</em>, <em>j</em>, <em>k</em>, and <em>l</em> such that 1 ≤ <em>i</em> &lt; <em>k</em> ≤ <em>m</em> and 1 ≤ <em>j</em> &lt; <em>l</em> ≤ <em>n</em>, we have

<a id="b67"></a>

<em>A</em>\[<em>i</em>, <em>j</em>\] + <em>A</em>\[<em>k, l</em>\] ≤ <em>A</em>\[<em>i, l</em>\] + <em>A</em>\[<em>k</em>, <em>j</em>\].

<a id="b68"></a>

In other words, whenever we pick two rows and two columns of a Monge array and consider the four elements at the intersections of the rows and the columns, the sum of the upper-left and lower-right elements is less than or equal to the sum of the lower-left and upper-right elements. For example, the following array is Monge:

<a id="b69"></a>

|   |   |   |   |   |
| --- | --- | --- | --- | --- |
| 10 | 17 | 13 | 28 | 23 |
| 17 | 22 | 16 | 29 | 23 |
| 24 | 28 | 22 | 34 | 24 |
| 11 | 13 | 6 | 17 | 7 |
| 45 | 44 | 32 | 37 | 23 |
| 36 | 33 | 19 | 21 | 6 |
| 75 | 66 | 51 | 53 | 34 |

<a id="b70"></a>

<strong><em>a.</em></strong> Prove that an array is Monge if and only if for all <em>i</em> = 1, 2, …, <em>m</em> – 1 and <em>j</em> = 1, 2, …, <em>n</em> – 1, we have

<a id="b71"></a>

<em>A</em>\[<em>i</em>, <em>j</em>\] + <em>A</em>\[<em>i</em> + 1, <em>j</em> + 1\] ≤ <em>A</em>\[<em>i</em>, <em>j</em> + 1\] + <em>A</em>\[<em>i</em> + 1, <em>j</em>\].

<a id="b72"></a>

(<em>Hint:</em> For the “if” part, use induction separately on rows and columns.)

<a id="b73"></a>

<strong><em>b.</em></strong> The following array is not Monge. Change one element in order to make it Monge. (<em>Hint:</em> Use part (a).)

<a id="b74"></a>

|   |   |   |   |
| --- | --- | --- | --- |
| 37 | 23 | 22 | 32 |
| 21 | 6 | 7 | 10 |
| 53 | 34 | 30 | 31 |
| 32 | 13 | 9 | 6 |
| 43 | 21 | 15 | 8 |

<a id="b75"></a>

<strong><em>c.</em></strong> Let <em>f</em> (<em>i</em>) be the index of the column containing the leftmost minimum element of row <em>i</em>. Prove that <em>f</em> (1) ≤ <em>f</em> (2) ≤ ⋯ ≤ <em>f</em> (<em>m</em>) for any <em>m</em> × <em>n</em> Monge array.

<a id="b76"></a>

<strong><em>d.</em></strong> Here is a description of a divide-and-conquer algorithm that computes the leftmost minimum element in each row of an <em>m</em> × <em>n</em> Monge array <em>A</em>:

<a id="b77"></a>

> Construct a submatrix <em>A</em><sup>′</sup> of <em>A</em> consisting of the even-numbered rows of <em>A</em>. Recursively determine the leftmost minimum for each row of <em>A</em><sup>′</sup>. Then compute the leftmost minimum in the odd-numbered rows of <em>A</em>.

<a id="b78"></a>

Explain how to compute the leftmost minimum in the odd-numbered rows of <em>A</em> (given that the leftmost minimum of the even-numbered rows is known) in <em>O</em>(<em>m</em> + <em>n</em>) time.

<a id="b79"></a>

<strong><em>e.</em></strong> Write the recurrence for the running time of the algorithm in part (d). Show that its solution is <em>O</em>(<em>m</em> + <em>n</em> log <em>m</em>).
