# 35.5 The subset-sum problem

Source pages 1449–1457 · [中文](../zh/clrs-35-5.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-35-6.md#b0) · [Manual](clrs-sup-2-l-35-6.md#b0)

参校 · 中文第 3 版 · 35.5 子集和问题 · 第 677 页

<a id="b0"></a>

Recall from [Section 34.5.5](clrs-34-5.md#b93) that an instance of the subset-sum problem is given by a pair (<em>S</em>, <em>t</em>), where <em>S</em> is a set {<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>} of positive integers and <em>t</em> is a positive integer. This decision problem asks whether there exists a subset of <em>S</em> that adds up exactly to the target value <em>t</em>. As we saw in [Section 34.5.5](clrs-34-5.md#b93), this problem is NP-complete.

<a id="b1"></a>

The optimization problem associated with this decision problem arises in practical applications. The optimization problem seeks a subset of {<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>} whose sum is as large as possible but not larger than <em>t</em>. For example, consider a truck that can carry no more than <em>t</em> pounds, which is to be loaded with up to <em>n</em> different boxes, the <em>i</em>th of which weighs <em>x</em><sub><em>i</em></sub> pounds. How heavy a load can the truck take without exceeding the <em>t</em>-pound weight limit?

<a id="b2"></a>

We start this section with an exponential-time algorithm to compute the optimal value for this optimization problem. Then we show how to modify the algorithm so that it becomes a fully polynomial-time approximation scheme. (Recall that a fully polynomial-time approximation scheme has a running time that is polynomial in 1/<em>ϵ</em> as well as in the size of the input.)

<a id="b3"></a>

### An exponential-time exact algorithm

<a id="b4"></a>

Suppose that you compute, for each subset <em>S</em>′ of <em>S</em>, the sum of the elements in <em>S</em>′, and then you select, among the subsets whose sum does not exceed <em>t</em>, the one whose sum is closest to <em>t</em>. This algorithm returns the optimal solution, but it might take exponential time. To implement this algorithm, you can use an iterative procedure that, in iteration <em>i</em>, computes the sums of all subsets of {<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>i</em></sub>}, using as a starting point the sums of all subsets of {<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>i</em>−1</sub>}. In doing so, you would realize that once a particular subset <em>S</em>′ has a sum exceeding <em>t</em>, there is no reason to maintain it, since no superset of <em>S</em>′ can be an optimal solution. Let’s see how to implement this strategy.

<a id="b5"></a>

The procedure EXACT-SUBSET-SUM takes an input set <em>S</em> = {<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>}, the size <em>n</em> = |<em>S</em>|, and a target value <em>t</em>. This procedure iteratively computes <em>L</em><sub><em>i</em></sub>, the list of sums of all subsets of {<em>x</em><sub>1</sub>, … , <em>x</em><sub><em>i</em></sub>} that do not exceed <em>t</em>, and then it returns the maximum value in <em>L</em><sub><em>n</em></sub>.

<a id="b6"></a>

If <em>L</em> is a list of positive integers and <em>x</em> is another positive integer, then let <em>L</em> + <em>x</em> denote the list of integers derived from <em>L</em> by increasing each element of <em>L</em> by <em>x</em>. For example, if <em>L</em> = 〈1, 2, 3, 5, 9〉, then <em>L</em> + 2 = 〈3, 4, 5, 7, 11〉. This notation extends to sets, so that

<a id="b7"></a>

$$
S + x = \{ s + x : s \in  S\} .
$$

<a id="b8"></a>

```
EXACT-SUBSET-SUM (S, n, t)
1  L₀ = 〈0〉
2  for i = 1 to n
3      L_{i} = MERGE-LISTS (L_{i−1}, L_{i−1} + x_{i})
4      remove from L_{i} every element that is greater than t
5  return the largest element in L_{n}
```

<a id="b9"></a>

EXACT-SUBSET-SUM invokes an auxiliary procedure MERGE-LISTS (<em>L</em>, <em>L</em>′), which returns the sorted list that is the merge of its two sorted input lists <em>L</em> and <em>L</em>′, with duplicate values removed. Like the [MERGE](clrs-2-3.md#b17) procedure we used in merge sort, MERGE-LISTS runs in <em>O</em>(|<em>L</em>| + |<em>L</em>′|) time. We omit the pseudocode for MERGE-LISTS.

<a id="b10"></a>

To see how EXACT-SUBSET-SUM works, let <em>P</em><sub><em>i</em></sub> denote the set of values obtained by selecting each (possibly empty) subset of {<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, …, <em>x</em><sub><em>i</em></sub>} and summing its members. For example, if <em>S</em> = {1, 4, 5}, then

<a id="b11"></a>

$$
\begin{aligned}P_{1} &= \{ 0,\allowbreak  1\} ,\allowbreak\\P_{2} &= \{ 0,\allowbreak  1,\allowbreak  4,\allowbreak  5\} ,\allowbreak\\P_{3} &= \{ 0,\allowbreak  1,\allowbreak  4,\allowbreak  5,\allowbreak  6,\allowbreak  9,\allowbreak  10\} .\end{aligned}
$$

<a id="b12"></a>

Given the identity

<a id="b13"></a>

$$
P_{i} = P_{i-1} ∪ (P_{i-1} + x_{i}),\allowbreak \tag{35.21}
$$

<a id="b14"></a>

you can prove by induction on <em>i</em> (see [Exercise 35.5-1](clrs-35-5.md#b61)) that the list <em>L</em><sub><em>i</em></sub> is a sorted list containing every element of <em>P</em><sub><em>i</em></sub> whose value is not more than <em>t</em>. Since the length of <em>L</em><sub><em>i</em></sub> can be as much as 2<sup><em>i</em></sup>, EXACT-SUBSET-SUM is an exponential-time algorithm in general, although it is a polynomial-time algorithm in the special cases in which <em>t</em> is polynomial in |<em>S</em>| or all the numbers in <em>S</em> are bounded by a polynomial in |<em>S</em>|.

<a id="b15"></a>

### A fully polynomial-time approximation scheme

<a id="b16"></a>

The key to devising a fully polynomial-time approximation scheme for the subset-sum problem is to “trim” each list <em>L</em><sub><em>i</em></sub> after it is created. Here’s the idea behind trimming: if two values in <em>L</em> are close to each other, then since the goal is just an approximate solution, there is no need to maintain both of them explicitly. More precisely, use a trimming parameter <em>δ</em> such that 0 &lt; <em>δ</em> &lt; 1. When <strong><em>trimming</em></strong> a list <em>L</em> by <em>δ</em>, remove as many elements from <em>L</em> as possible, in such a way that if <em>L</em>′ is the result of trimming <em>L</em>, then for every element <em>y</em> that was removed from <em>L</em>, some element <em>z</em> still in <em>L</em>′ approximates <em>y</em>. For <em>z</em> to approximate <em>y</em>, it must be no greater than <em>y</em> and also within a factor of 1 + <em>δ</em> of <em>y</em>, so that

<a id="b17"></a>

<math displaystyle="true"><mfrac><mi>y</mi><mrow><mn>1</mn><mo>+</mo><mi>δ</mi></mrow></mfrac></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">≤</mo><mi>z</mi><mo>≤</mo><mi>y</mi><mo lspace="0" rspace="0">.</mo></math>(35.22)

<a id="b18"></a>

You can think of such a <em>z</em> as “representing” <em>y</em> in the new list <em>L</em>′. Each removed element <em>y</em> is represented by a remaining element <em>z</em> satisfying inequality (35.22). For example, suppose that <em>δ</em> = 0.1 and

<a id="b19"></a>

$$
L = \langle 10,\allowbreak  11,\allowbreak  12,\allowbreak  15,\allowbreak  20,\allowbreak  21,\allowbreak  22,\allowbreak  23,\allowbreak  24,\allowbreak  29\rangle .
$$

<a id="b20"></a>

Then trimming <em>L</em> results in

<a id="b21"></a>

$$
L' = \langle 10,\allowbreak  12,\allowbreak  15,\allowbreak  20,\allowbreak  23,\allowbreak  29\rangle ,\allowbreak
$$

<a id="b22"></a>

where the deleted value 11 is represented by 10, the deleted values 21 and 22 are represented by 20, and the deleted value 24 is represented by 23.

<a id="b23"></a>

Because every element of the trimmed version of the list is also an element of the original version of the list, trimming can dramatically decrease the number of elements kept while keeping a close (and slightly smaller) representative value in the list for each deleted element.

<a id="b24"></a>

The procedure TRIM trims list <em>L</em> = 〈<em>y</em><sub>1</sub>, <em>y</em><sub>2</sub>, … , <em>y</em><sub><em>m</em></sub>〉 in Θ(<em>m</em>) time, given <em>L</em> and the trimming parameter <em>δ</em>. It assumes that <em>L</em> is sorted into monotonically increasing order. The output of the procedure is a trimmed, sorted list. The procedure scans the elements of <em>L</em> in monotonically increasing order. A number is appended onto the returned list <em>L</em>′ only if it is the first element of <em>L</em> or if it cannot be represented by the most recent number placed into <em>L</em>′.

<a id="b25"></a>

```
TRIM (L, δ)
1  let m be the length of L
2  L′ = 〈y₁〉
3  last = y₁
4  for i = 2 to m
5      if y_{i} > last · (1 + δ)   // y_{i} ≥ last because L is sorted
6          append y_{i} onto the end of L′
7          last = y_{i}
8  return L′
```

<a id="b26"></a>

Given the procedure TRIM, the procedure [APPROX-SUBSET-SUM](clrs-35-5.md#b30) implements the approximation scheme. This procedure takes as input a set <em>S</em> = {<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>} of <em>n</em> integers (in arbitrary order), the size <em>n</em> = |<em>S</em>|, the target integer <em>t</em>, and an approximation parameter <em>ϵ</em>, where

<a id="b27"></a>

$$
0 < \epsilon  < 1.\tag{35.23}
$$

<a id="b28"></a>

It returns a value <em>z</em><sup>\*</sup> whose value is within a factor of 1 + <em>ϵ</em> of the optimal solution.

<a id="b29"></a>

The APPROX-SUBSET-SUM procedure works as follows. Line 1 initializes the list <em>L</em><sub>0</sub> to be the list containing just the element 0. The <strong>for</strong> loop in lines 2–5 computes <em>L</em><sub><em>i</em></sub> as a sorted list containing a suitably trimmed version of the set <em>P</em><sub><em>i</em></sub>, with all elements larger than <em>t</em> removed. Since the procedure creates <em>L</em><sub><em>i</em></sub> from <em>L</em><sub><em>i</em>−1</sub>, it must ensure that the repeated trimming doesn’t introduce too much compounded inaccuracy. That’s why instead of the trimming parameter being <em>ϵ</em> in the call to TRIM, it has the smaller value <em>ϵ</em>/2<em>n</em>. We’ll soon see that APPROX-SUBSET-SUM returns a correct approximation if one exists.

<a id="b30"></a>

```
APPROX-SUBSET-SUM (S, n, t, ϵ)
1  L₀ = 〈0〉
2  for i = 1 to n
3      L_{i} = MERGE-LISTS (L_{i−1}, L_{i−1} + x_{i})
4      L_{i} = TRIM (L_{i}, ϵ/2n)
5      remove from L_{i} every element that is greater than t
6  let z^{*} be the largest value in L_{n}
7  return z^{*}
```

<a id="b31"></a>

As an example, suppose that APPROX-SUBSET-SUM is given

<a id="b32"></a>

<em>S</em> = 〈104, 102, 201, 101〉 with <em>t</em> = 308 and $\epsilon=0.40$. The trimming parameter <em>δ</em> is $\epsilon/(2n)=0.40/8=0.05$. The procedure computes the following values on the indicated lines:

> 校注　原页把分母 8 误印为 80。示例中共有 4 个数，故 δ = ϵ/(2n) = 0.40/8 = 0.05。本页已据此改排。

<a id="b33"></a>

line 1: <em>L</em><sub>0</sub> = 〈0〉,

<a id="b34"></a>

$$
\begin{aligned}\text{line 3:}\quad L_{1}&=\langle 0,\allowbreak 104\rangle,\\\text{line 4:}\quad L_{1}&=\langle 0,\allowbreak 104\rangle,\\\text{line 5:}\quad L_{1}&=\langle 0,\allowbreak 104\rangle,\end{aligned}
$$

<a id="b35"></a>

$$
\begin{aligned}\text{line 3:}\quad L_{2}&=\langle 0,\allowbreak 102,\allowbreak 104,\allowbreak 206\rangle,\\\text{line 4:}\quad L_{2}&=\langle 0,\allowbreak 102,\allowbreak 206\rangle,\\\text{line 5:}\quad L_{2}&=\langle 0,\allowbreak 102,\allowbreak 206\rangle,\end{aligned}
$$

<a id="b36"></a>

$$
\begin{aligned}\text{line 3:}\quad L_{3}&=\langle 0,\allowbreak 102,\allowbreak 201,\allowbreak 206,\allowbreak 303,\allowbreak 407\rangle,\\\text{line 4:}\quad L_{3}&=\langle 0,\allowbreak 102,\allowbreak 201,\allowbreak 303,\allowbreak 407\rangle,\\\text{line 5:}\quad L_{3}&=\langle 0,\allowbreak 102,\allowbreak 201,\allowbreak 303\rangle,\end{aligned}
$$

<a id="b37"></a>

$$
\begin{aligned}\text{line 3:}\quad L_{4}&=\langle 0,\allowbreak 101,\allowbreak 102,\allowbreak 201,\allowbreak 203,\allowbreak 302,\allowbreak 303,\allowbreak 404\rangle,\\\text{line 4:}\quad L_{4}&=\langle 0,\allowbreak 101,\allowbreak 201,\allowbreak 302,\allowbreak 404\rangle,\\\text{line 5:}\quad L_{4}&=\langle 0,\allowbreak 101,\allowbreak 201,\allowbreak 302\rangle.\end{aligned}
$$

<a id="b38"></a>

The procedure returns <em>z</em><sup>\*</sup> = 302 as its answer, which is well within <em>ϵ</em> = 40% of the optimal answer 307 = 104 + 102 + 101. In fact, it is within 2%.

<a id="b39"></a>

> <strong><em>Theorem 35.7</em></strong>

<a id="b40"></a>

APPROX-SUBSET-SUM is a fully polynomial-time approximation scheme for the subset-sum problem.

<a id="b41"></a>

<strong><em>Proof</em></strong> The operations of trimming <em>L</em><sub><em>i</em></sub> in line 4 and removing from <em>L</em><sub><em>i</em></sub> every element that is greater than <em>t</em> maintain the property that every element of <em>L</em><sub><em>i</em></sub> is also a member of <em>P</em><sub><em>i</em></sub>. Therefore, the value <em>z</em><sup>\*</sup> returned in line 7 is indeed the sum of some subset of <em>S</em>, that is, <em>z</em><sup>\*</sup> ∈ <em>P</em><sub><em>n</em></sub>. Let <em>y</em><sup>\*</sup> ∈ <em>P</em><sub><em>n</em></sub> denote an optimal solution to the subset-sum problem, so that it is the greatest value in <em>P</em><sub><em>n</em></sub> that is less than or equal to <em>t</em>. Because line 5 ensures that <em>z</em><sup>\*</sup> ≤ <em>t</em>, we know that <em>z</em><sup>\*</sup> ≤ <em>y</em><sup>\*</sup>. By inequality (35.1), we need to show that <em>y</em><sup>\*</sup>/<em>z</em><sup>\*</sup> ≤ 1 + <em>ϵ</em>. We must also show that the running time of this algorithm is polynomial in both 1/<em>ϵ</em> and the size of the input.

<a id="b42"></a>

As [Exercise 35.5-2](clrs-35-5.md#b62) asks you to show, for every element <em>y</em> in <em>P</em><sub><em>i</em></sub> that is at most <em>t</em>, there exists an element <em>z</em> ∈ <em>L</em><sub><em>i</em></sub> such that

<a id="b43"></a>

$$
\frac{y}{\left(1+\frac{\epsilon}{2n}\right)^i}\le z\le y.\tag{35.24}
$$

<a id="b44"></a>

Inequality (35.24) must hold for <em>y</em><sup>\*</sup> ∈ <em>P</em><sub><em>n</em></sub>, and therefore there exists an element <em>z</em> ∈ <em>L</em><sub><em>n</em></sub> such that

<a id="b45"></a>

$$
\frac{y^*}{\left(1+\frac{\epsilon}{2n}\right)^n}\le z\le y^*,
$$

<a id="b46"></a>

and thus

<a id="b47"></a>

$$
\frac{y^*}{z}\le\left(1+\frac{\epsilon}{2n}\right)^n.\tag{35.25}
$$

<a id="b48"></a>

Since there exists an element <em>z</em> ∈ <em>L</em><sub><em>n</em></sub> fulfilling inequality (35.25), the inequality must hold for <em>z</em><sup>\*</sup>, which is the largest value in <em>L</em><sub><em>n</em></sub>, which is to say

<a id="b49"></a>

$$
\frac{y^*}{z^*}\le\left(1+\frac{\epsilon}{2n}\right)^n.\tag{35.26}
$$

<a id="b50"></a>

Now we show that <em>y</em><sup>\*</sup>/<em>z</em><sup>\*</sup> ≤ 1 + <em>ϵ</em>. We do so by showing that (1 +<em>ϵ</em>/2<em>n</em>)<sup><em>n</em></sup> ≤ 1 + <em>ϵ</em>. First, inequality (35.23), 0 &lt; <em>ϵ</em> &lt; 1, implies that

<a id="b51"></a>

$$
\left(\frac{\epsilon}{2}\right)^{2} \le \frac{\epsilon}{2}.\tag{35.27}
$$

<a id="b52"></a>

Next, from equation (3.16) on page 66, we have lim<sub><em>n</em>→∞</sub>(1 + <em>ϵ</em>/2<em>n</em>)<sup><em>n</em></sup> = <em>e</em><sup><em>ϵ</em>/2</sup>. [Exercise 35.5-3](clrs-35-5.md#b63) asks you to show that

<a id="b53"></a>

$$
\frac{d}{dn}\left(1+\frac{\epsilon}{2n}\right)^n>0.\tag{35.28}
$$

<a id="b54"></a>

Therefore, the function (1 + <em>ϵ</em>/2<em>n</em>)<sup><em>n</em></sup> increases with <em>n</em> as it approaches its limit of <em>e</em><sup><em>ϵ</em>/2</sup>, and we have

<a id="b55"></a>

$$
\begin{aligned}\left(1+\frac{\epsilon}{2n}\right)^n&\le e^{\frac{\epsilon}{2}}\\&\le 1+\frac{\epsilon}{2}+\left(\frac{\epsilon}{2}\right)^2&&\text{(by inequality (3.15) on page 66)}\\&\le 1+\epsilon&&\text{(by inequality (35.27))}.\end{aligned}\tag{35.29}
$$

<a id="b56"></a>

Combining inequalities (35.26) and (35.29) completes the analysis of the approximation ratio.

<a id="b57"></a>

To show that APPROX-SUBSET-SUM is a fully polynomial-time approximation scheme, we derive a bound on the length of <em>L</em><sub><em>i</em></sub>. After trimming, successive elements <em>z</em> and <em>z</em>′ of <em>L</em><sub><em>i</em></sub> must have the relationship <em>z</em>′/<em>z</em> &gt; 1 + <em>ϵ</em>/2<em>n</em>. That is, they must differ by a factor of at least 1 + <em>ϵ</em>/2<em>n</em>. Each list, therefore, contains the value 0, possibly the value 1, and up to ⌊log<sub>1 + <em>ϵ</em>/2<em>n</em></sub> <em>t</em>⌋ additional values. The number of elements in each list <em>L</em><sub><em>i</em></sub> is at most

<a id="b58"></a>

$$
\begin{aligned}\log_{1+\frac{\epsilon}{2n}}t+2&=\frac{\ln t}{\ln\left(1+\frac{\epsilon}{2n}\right)}+2\\&\le\frac{2n\left(1+\frac{\epsilon}{2n}\right)\ln t}{\epsilon}+2&&\text{(by inequality (3.23) on page 67)}\\&<\frac{3n\ln t}{\epsilon}+2&&\text{(by inequality (35.23), }0<\epsilon<1\text{)}.\end{aligned}
$$

<a id="b59"></a>

This bound is polynomial in the size of the input—which is the number of bits lg <em>t</em> needed to represent <em>t</em> plus the number of bits needed to represent the set <em>S</em>, which in turn is polynomial in <em>n</em>—and in 1/<em>ϵ</em>. Since the running time of APPROX-SUBSET-SUM is polynomial in the lengths of the lists <em>L</em><sub><em>i</em></sub>, we conclude that APPROX-SUBSET-SUM is a fully polynomial-time approximation scheme. ▪

<a id="b60"></a>

### Exercises

<a id="b61"></a>

<strong>35.5-1</strong> Prove equation (35.21). Then show that after executing line 4 of EXACT-SUBSET-SUM, <em>L</em><sub><em>i</em></sub> is a sorted list containing every element of <em>P</em><sub><em>i</em></sub> whose value is not more than <em>t</em>.

<a id="b62"></a>

<strong>35.5-2</strong> Using induction on <em>i</em>, prove inequality (35.24).

<a id="b63"></a>

<strong>35.5-3</strong> Prove inequality (35.28).

<a id="b64"></a>

<strong>35.5-4</strong> How can you modify the approximation scheme presented in this section to find a good approximation to the smallest value not less than <em>t</em> that is a sum of some subset of the given input list?

<a id="b65"></a>

<strong>35.5-5</strong> Modify the APPROX-SUBSET-SUM procedure to also return the subset of <em>S</em> that sums to the value <em>z</em><sup>\*</sup>.
