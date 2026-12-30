# Problems

Source pages 78–81 · [中文](../zh/clrs-2-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>2-1 Insertion sort on small arrays in merge sort</em></strong>

[Solution](clrs-sup-3-s-2-1.md#b0) · [Manual](clrs-sup-2-s-2-1.md#b0)

<a id="b1"></a>

Although merge sort runs in Θ(<em>n</em> lg <em>n</em>) worst-case time and insertion sort runs in Θ(<em>n</em><sup>2</sup>) worst-case time, the constant factors in insertion sort can make it faster in practice for small problem sizes on many machines. Thus it makes sense to <strong><em>coarsen</em></strong> the leaves of the recursion by using insertion sort within merge sort when subproblems become sufficiently small. Consider a modification to merge sort in which <em>n</em>/<em>k</em> sublists of length <em>k</em> are sorted using insertion sort and then merged using the standard merging mechanism, where <em>k</em> is a value to be determined.

<a id="b2"></a>

<strong><em>a.</em></strong> Show that insertion sort can sort the <em>n</em>/<em>k</em> sublists, each of length <em>k</em>, in Θ(<em>nk</em>) worst-case time.

<a id="b3"></a>

<strong><em>b.</em></strong> Show how to merge the sublists in Θ(<em>n</em> lg(<em>n</em>/<em>k</em>)) worst-case time.

<a id="b4"></a>

<strong><em>c.</em></strong> Given that the modified algorithm runs in Θ(<em>nk</em> + <em>n</em> lg(<em>n</em>/<em>k</em>)) worst-case time, what is the largest value of <em>k</em> as a function of <em>n</em> for which the modified algorithm has the same running time as standard merge sort, in terms of Θ-notation?

<a id="b5"></a>

<strong><em>d.</em></strong> How should you choose <em>k</em> in practice?

<a id="b6"></a>

<strong><em>2-2 Correctness of bubblesort</em></strong>

[Solution](clrs-sup-3-s-2-2.md#b0) · [Manual](clrs-sup-2-s-2-2.md#b0)

<a id="b7"></a>

Bubblesort is a popular, but inefficient, sorting algorithm. It works by repeatedly swapping adjacent elements that are out of order. The procedure [BUBBLESORT](clrs-2-problems.md#b8) sorts array <em>A</em>\[1 : <em>n</em>\].

<a id="b8"></a>

```
BUBBLESORT(A, n)
1  for i = 1 to n – 1
2      for j = n downto i + 1
3          if A[j] < A[j – 1]
4              exchange A[j] with A[j – 1]
```

<a id="b9"></a>

<strong><em>a.</em></strong> Let <em>A</em><sup>′</sup> denote the array <em>A</em> after BUBBLESORT(<em>A</em>, <em>n</em>) is executed. To prove that

<a id="b10"></a>

$$
A'[1]\le A'[2]\le\cdots\le A'[n]\,.\tag{2.5}
$$

<a id="b11"></a>

In order to show that BUBBLESORT actually sorts, what else do you need to prove?

<a id="b12"></a>

The next two parts prove inequality [(2.5)](clrs-2-problems.md#b10).

<a id="b13"></a>

<strong><em>b.</em></strong> State precisely a loop invariant for the <strong>for</strong> loop in lines 2–4, and prove that this loop invariant holds. Your proof should use the structure of the loop-invariant proof presented in this chapter.

<a id="b14"></a>

<strong><em>c.</em></strong> Using the termination condition of the loop invariant proved in part (b), state a loop invariant for the <strong>for</strong> loop in lines 1–4 that allows you to prove inequality [(2.5)](clrs-2-problems.md#b10). Your proof should use the structure of the loop-invariant proof presented in this chapter.

<a id="b15"></a>

<strong><em>d.</em></strong> What is the worst-case running time of BUBBLESORT? How does it compare with the running time of INSERTION-SORT?

<a id="b16"></a>

<strong><em>2-3 Correctness of Horner’s rule</em></strong>

[Solution](clrs-sup-3-s-2-3.md#b0) · [Manual](clrs-sup-2-s-2-3.md#b0)

<a id="b17"></a>

You are given the coefficients <em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>n</em></sub> of a polynomial

<a id="b18"></a>

$$
\begin{aligned}P(x)&=\sum_{k=0}^{n} a_k x^k\\[.25em]&=a_0+a_1x+a_2x^2+\cdots+a_{n-1}x^{n-1}+a_nx^n,\end{aligned}
$$

<a id="b19"></a>

and you want to evaluate this polynomial for a given value of <em>x</em>. <strong><em>Horner’s rule</em></strong> says to evaluate the polynomial according to this parenthesization:

<a id="b20"></a>

$$
P(x)=a_0+x\Bigl(a_1+x\bigl(a_2+\cdots+x(a_{n-1}+xa_n)\cdots\bigr)\Bigr).
$$

<a id="b21"></a>

The procedure [HORNER](clrs-2-problems.md#b22) implements Horner’s rule to evaluate <em>P</em>(<em>x</em>), given the coefficients <em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>n</em></sub> in an array <em>A</em>\[0 : <em>n</em>\] and the value of <em>x</em>.

<a id="b22"></a>

```
HORNER(A, n, x)
1  p = 0
2  for i = n downto 0
3      p = A[i] + x · p
4  return p
```

<a id="b23"></a>

<strong><em>a.</em></strong> In terms of Θ-notation, what is the running time of this procedure?

<a id="b24"></a>

<strong><em>b.</em></strong> Write pseudocode to implement the naive polynomial-evaluation algorithm that computes each term of the polynomial from scratch. What is the running time of this algorithm? How does it compare with HORNER?

<a id="b25"></a>

<strong><em>c.</em></strong> Consider the following loop invariant for the procedure HORNER: At the start of each iteration of the <strong>for</strong> loop of lines 2–3,

<a id="b26"></a>

$$
p=\sum_{k=0}^{n-(i+1)}A[k+i+1]\cdot x^k\,.
$$

<a id="b27"></a>

Interpret a summation with no terms as equaling 0. Following the structure of the loop-invariant proof presented in this chapter, use this loop invariant to show that, at termination, $p=\sum_{k=0}^n A[k]\cdot x^k$.

<a id="b28"></a>

<strong><em>2-4 Inversions</em></strong>

[Solution](clrs-sup-3-s-2-4.md#b0) · [Manual](clrs-sup-2-s-2-4.md#b0)

<a id="b29"></a>

Let <em>A</em>\[1 : <em>n</em>\] be an array of <em>n</em> distinct numbers. If <em>i</em> &lt; <em>j</em> and <em>A</em>\[<em>i</em>\] &gt; <em>A</em>\[<em>j</em>\], then the pair (<em>i, j</em>) is called an <strong><em>inversion</em></strong> of <em>A</em>.

<a id="b30"></a>

<strong><em>a.</em></strong> List the five inversions of the array 〈2, 3, 8, 6, 1〉.

<a id="b31"></a>

<strong><em>b.</em></strong> What array with elements from the set {1, 2, … , <em>n</em>} has the most inversions? How many does it have?

<a id="b32"></a>

<strong><em>c.</em></strong> What is the relationship between the running time of insertion sort and the number of inversions in the input array? Justify your answer.

<a id="b33"></a>

<strong><em>d.</em></strong> Give an algorithm that determines the number of inversions in any permutation on <em>n</em> elements in Θ(<em>n</em> lg <em>n</em>) worst-case time. (<em>Hint:</em> Modify merge sort.)
