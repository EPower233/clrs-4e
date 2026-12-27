# 7.4 Analysis of quicksort

原版第 268–276 页 · [中文](../zh/clrs-7-4.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 7.4 快速排序分析](../../references/clrs.pdf#page=115)

<a id="b0"></a>

[Section 7.2](clrs-7-2.md) gave some intuition for the worst-case behavior of quicksort and for why we expect the algorithm to run quickly. This section analyzes the behavior of quicksort more rigorously. We begin with a worst-case analysis, which applies to either QUICKSORT or RANDOMIZED-QUICKSORT, and conclude with an analysis of the expected running time of RANDOMIZED-QUICKSORT.

<a id="b1"></a>

### 7.4.1 Worst-case analysis

<a id="b2"></a>

We saw in [Section 7.2](clrs-7-2.md) that a worst-case split at every level of recursion in quicksort produces a Θ(<em>n</em><sup>2</sup>) running time, which, intuitively, is the worst-case running time of the algorithm. We now prove this assertion.

<a id="b3"></a>

We’ll use the substitution method (see [Section 4.3](clrs-4-3.md)) to show that the running time of quicksort is <em>O</em>(<em>n</em><sup>2</sup>). Let <em>T</em> (<em>n</em>) be the worst-case time for the procedure QUICKSORT on an input of size <em>n</em>. Because the procedure PARTITION produces two subproblems with total size <em>n</em> – 1, we obtain the recurrence

<a id="b4"></a>

T(n) = max {T(q) + T(n − 1 − q) : 0 ≤ q ≤ n − 1} + Θ(n),  (7.1)

<a id="b5"></a>

We guess that <em>T</em> (<em>n</em>) ≤ <em>cn</em><sup>2</sup> for some constant <em>c</em> &gt; 0. Substituting this guess into recurrence (7.1) yields

<a id="b6"></a>

<em>T</em> (<em>n</em>) ≤ max {<em>cq</em><sup>2</sup> + <em>c</em>(<em>n</em> – 1 – <em>q</em>)<sup>2</sup> : 0 ≤ <em>q</em> ≤ <em>n</em> – 1} + Θ(<em>n</em>)<br>= <em>c</em> · max {<em>q</em><sup>2</sup> + (<em>n</em> – 1 – <em>q</em>)<sup>2</sup> : 0 ≤ <em>q</em> ≤ <em>n</em> – 1} + Θ(<em>n</em>).

<a id="b7"></a>

Let’s focus our attention on the maximization. For <em>q</em> = 0, 1, … , <em>n</em> – 1, we have

<a id="b8"></a>

<em>q</em><sup>2</sup> + (<em>n</em> – 1 – <em>q</em>)<sup>2</sup> = <em>q</em><sup>2</sup> + (<em>n</em> – 1)<sup>2</sup> – 2<em>q</em>(<em>n</em> – 1) + <em>q</em><sup>2</sup><br>= (<em>n</em> – 1)<sup>2</sup> + 2<em>q</em>(<em>q</em> – (<em>n</em> – 1))<br>≤ (<em>n</em> – 1)<sup>2</sup>

<a id="b9"></a>

because <em>q</em> ≤ <em>n</em> – 1 implies that 2<em>q</em>(<em>q</em> – (<em>n</em> – 1)) ≤ 0. Thus every term in the maximization is bounded by (<em>n</em> – 1)<sup>2</sup>.

<a id="b10"></a>

Continuing with our analysis of <em>T</em> (<em>n</em>), we obtain

<a id="b11"></a>

<em>T</em> (<em>n</em>) ≤ <em>c</em>(<em>n</em> – 1)<sup>2</sup> + Θ(<em>n</em>)<br>≤ <em>cn</em><sup>2</sup> – <em>c</em>(2<em>n</em> – 1) + Θ(<em>n</em>)<br>≤ <em>cn</em><sup>2</sup>,

<a id="b12"></a>

by picking the constant <em>c</em> large enough that the <em>c</em>(2<em>n</em> – 1) term dominates the Θ(<em>n</em>) term. Thus <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em><sup>2</sup>). [Section 7.2](clrs-7-2.md) showed a specific case where quicksort takes Ω(<em>n</em><sup>2</sup>) time: when partitioning is maximally unbalanced. Thus, the worst-case running time of quicksort is Θ(<em>n</em><sup>2</sup>).

<a id="b13"></a>

### 7.4.2 Expected running time

<a id="b14"></a>

We have already seen the intuition behind why the expected running time of RANDOMIZED-QUICKSORT is <em>O</em>(<em>n</em> lg <em>n</em>): if, in each level of recursion, the split induced by RANDOMIZED-PARTITION puts any constant fraction of the elements on one side of the partition, then the recursion tree has depth Θ(lg <em>n</em>) and <em>O</em>(<em>n</em>) work is performed at each level. Even if we add a few new levels with the most unbalanced split possible between these levels, the total time remains <em>O</em>(<em>n</em> lg <em>n</em>). We can analyze the expected running time of RANDOMIZED-QUICKSORT precisely by first understanding how the partitioning procedure operates and then using this understanding to derive an <em>O</em>(<em>n</em> lg <em>n</em>) bound on the expected running time. This upper bound on the expected running time, combined with the Θ(<em>n</em> lg <em>n</em>) best-case bound we saw in [Section 7.2](clrs-7-2.md), yields a Θ(<em>n</em> lg <em>n</em>) expected running time. We assume throughout that the values of the elements being sorted are distinct.

<a id="b15"></a>

### Running time and comparisons

<a id="b16"></a>

The QUICKSORT and RANDOMIZED-QUICKSORT procedures differ only in how they select pivot elements. They are the same in all other respects. We can therefore analyze RANDOMIZED-QUICKSORT by considering the QUICKSORT and PARTITION procedures, but with the assumption that pivot elements are selected randomly from the subarray passed to RANDOMIZED-PARTITION. Let’s start by relating the asymptotic running time of QUICKSORT to the number of times elements are compared (all in line 4 of PARTITION), understanding that this analysis also applies to RANDOMIZED-QUICKSORT. Note that we are counting the number of times that <em>array elements</em> are compared, not comparisons of indices.

<a id="b17"></a>

> <strong><em>Lemma 7.1</em></strong>

<a id="b18"></a>

The running time of QUICKSORT on an <em>n</em>-element array is <em>O</em>(<em>n</em> + <em>X</em>), where <em>X</em> is the number of element comparisons performed.

<a id="b19"></a>

<strong><em>Proof</em></strong> The running time of QUICKSORT is dominated by the time spent in the PARTITION procedure. Each time PARTITION is called, it selects a pivot element, which is never included in any future recursive calls to QUICKSORT and PARTITION. Thus, there can be at most <em>n</em> calls to PARTITION over the entire execution of the quicksort algorithm. Each time QUICKSORT calls PARTITION, it also recursively calls itself twice, so there are at most 2<em>n</em> calls to the QUICKSORT procedure itself.

<a id="b20"></a>

One call to PARTITION takes <em>O</em>(1) time plus an amount of time that is proportional to the number of iterations of the <strong>for</strong> loop in lines 3–6. Each iteration of this <strong>for</strong> loop performs one comparison in line 4, comparing the pivot element to another element of the array <em>A</em>. Therefore, the total time spent in the <strong>for</strong> loop across all executions is proportional to <em>X</em>. Since there are at most <em>n</em> calls to PARTITION and the time spent outside the <strong>for</strong> loop is <em>O</em>(1) for each call, the total time spent in PARTITION outside of the <strong>for</strong> loop is <em>O</em>(<em>n</em>). Thus the total time for quicksort is <em>O</em>(<em>n</em> + <em>X</em>). ▪

<a id="b21"></a>

Our goal for analyzing RANDOMIZED-QUICKSORT, therefore, is to compute the expected value E \[<em>X</em>\] of the random variable <em>X</em> denoting the total number of comparisons performed in all calls to PARTITION. To do so, we must understand when the quicksort algorithm compares two elements of the array and when it does not. For ease of analysis, let’s index the elements of the array <em>A</em> by their position in the sorted output, rather than their position in the input. That is, although the elements in <em>A</em> may start out in any order, we’ll refer to them by <em>z</em><sub>1</sub>, <em>z</em><sub>2</sub>, … , <em>z</em><sub><em>n</em></sub>, where <em>z</em><sub>1</sub> &lt; <em>z</em><sub>2</sub> &lt; ⋯ &lt; <em>z</em><sub><em>n</em></sub>, with strict inequality because we assume that all elements are distinct. We denote the set {<em>z</em><sub><em>i</em></sub>, <em>z</em><sub><em>i</em> + 1</sub>, … , <em>z</em><sub><em>j</em></sub>} by <em>Z</em><sub><em>ij</em></sub>.

<a id="b22"></a>

The next lemma characterizes when two elements are compared.

<a id="b23"></a>

> <strong><em>Lemma 7.2</em></strong>

<a id="b24"></a>

During the execution of RANDOMIZED-QUICKSORT on an array of <em>n</em> distinct elements <em>z</em><sub>1</sub> &lt; <em>z</em><sub>2</sub> &lt; ⋯ &lt; <em>z</em><sub><em>n</em></sub>, an element <em>z</em><sub><em>i</em></sub> is compared with an element <em>z</em><sub><em>j</em></sub>, where <em>i</em> &lt; <em>j</em>, if and only if one of them is chosen as a pivot before any other element in the set <em>Z</em><sub><em>ij</em></sub>. Moreover, no two elements are ever compared twice.

<a id="b25"></a>

<strong><em>Proof</em></strong> Let’s look at the first time that an element <em>x</em> ∈ <em>Z</em><sub><em>ij</em></sub> is chosen as a pivot during the execution of the algorithm. There are three cases to consider. If <em>x</em> is neither <em>z</em><sub><em>i</em></sub> nor <em>z</em><sub><em>j</em></sub>—that is, <em>z</em><sub><em>i</em></sub> &lt; <em>x</em> &lt; <em>z</em><sub><em>j</em></sub>—then <em>z</em><sub><em>i</em></sub> and <em>z</em><sub><em>j</em></sub> are not compared at any subsequent time, because they fall into different sides of the partition around <em>x</em>. If <em>x</em> = <em>z</em><sub><em>i</em></sub>, then PARTITION compares <em>z</em><sub><em>i</em></sub> with every other item in <em>Z</em><sub><em>ij</em></sub>. Similarly, if <em>x</em> = <em>z</em><sub><em>j</em></sub>, then PARTITION compares <em>z</em><sub><em>j</em></sub> with every other item in <em>Z</em><sub><em>ij</em></sub>. Thus, <em>z</em><sub><em>i</em></sub> and <em>z</em><sub><em>j</em></sub> are compared if and only if the first element to be chosen as a pivot from <em>Z</em><sub><em>ij</em></sub> is either <em>z</em><sub><em>i</em></sub> or <em>z</em><sub><em>j</em></sub>. In the latter two cases, where one of <em>z</em><sub><em>i</em></sub> and <em>z</em><sub><em>j</em></sub> is chosen as a pivot, since the pivot is removed from future comparisons, it is never compared again with the other element. ▪

<a id="b26"></a>

As an example of this lemma, consider an input to quicksort of the numbers 1 through 10 in some arbitrary order. Suppose that the first pivot element is 7. Then the first call to PARTITION separates the numbers into two sets: {1, 2, 3, 4, 5, 6} and {8, 9, 10}. In the process, the pivot element 7 is compared with all other elements, but no number from the first set (e.g., 2) is or ever will be compared with any number from the second set (e.g., 9). The values 7 and 9 are compared because 7 is the first item from <em>Z</em><sub>7,9</sub> to be chosen as a pivot. In contrast, 2 and 9 are never compared because the first pivot element chosen from <em>Z</em><sub>2,9</sub> is 7.

<a id="b27"></a>

The next lemma gives the probability that two elements are compared.

<a id="b28"></a>

> <strong><em>Lemma 7.3</em></strong>

<a id="b29"></a>

Consider an execution of the procedure RANDOMIZED-QUICKSORT on an array of <em>n</em> distinct elements <em>z</em><sub>1</sub> &lt; <em>z</em><sub>2</sub> &lt; ⋯ &lt; <em>z</em><sub><em>n</em></sub>. Given two arbitrary elements <em>z</em><sub><em>i</em></sub> and <em>z</em><sub><em>j</em></sub> where <em>i</em> &lt; <em>j</em>, the probability that they are compared is 2/(<em>j</em> – <em>i</em> + 1).

<a id="b30"></a>

<strong><em>Proof</em></strong> Let’s look at the tree of recursive calls that RANDOMIZED-QUICKSORT makes, and consider the sets of elements provided as input to each call. Initially, the root set contains all the elements of <em>Z</em><sub><em>ij</em></sub>, since the root set contains every element in <em>A</em>. The elements belonging to <em>Z</em><sub><em>ij</em></sub> all stay together for each recursive call of RANDOMIZED-QUICKSORT until PARTITION chooses some element <em>x</em> ∈ <em>Z</em><sub><em>ij</em></sub> as a pivot. From that point on, the pivot <em>x</em> appears in no subsequent input set. The first time that RANDOMIZED-SELECT chooses a pivot <em>x</em> ∈ <em>Z</em><sub><em>ij</em></sub> from a set containing all the elements of <em>Z</em><sub><em>ij</em></sub>, each element in <em>Z</em><sub><em>ij</em></sub> is equally likely to be <em>x</em> because the pivot is chosen uniformly at random. Since |<em>Z</em><sub><em>ij</em></sub>| = <em>j</em> – <em>i</em> + 1, the probability is 1/(<em>j</em> – <em>i</em> + 1) that any given element in <em>Z</em><sub><em>ij</em></sub> is the first pivot chosen from <em>Z</em><sub><em>ij</em></sub>. Thus, by [Lemma 7.2](clrs-7-4.md#b23), we have

<a id="b31"></a>

Pr {<em>z</em><sub><em>i</em></sub> is compared with <em>z</em><sub><em>j</em></sub>} = Pr {<em>z</em><sub><em>i</em></sub> or <em>z</em><sub><em>j</em></sub> is the first pivot chosen from <em>Z</em><sub><em>ij</em></sub>} = Pr {<em>z</em><sub><em>i</em></sub> is the first pivot chosen from <em>Z</em><sub><em>ij</em></sub>} + Pr {<em>z</em><sub><em>j</em></sub> is the first pivot chosen from <em>Z</em><sub><em>ij</em></sub>}

<a id="b32"></a>

= $\frac2{j-i+1}$,

<a id="b33"></a>

where the second line follows from the first because the two events are mutually exclusive. ▪

<a id="b34"></a>

We can now complete the analysis of randomized quicksort.

<a id="b35"></a>

> <strong><em>Theorem 7.4</em></strong>

<a id="b36"></a>

The expected running time of RANDOMIZED-QUICKSORT on an input of <em>n</em> distinct elements is <em>O</em>(<em>n</em> lg <em>n</em>).

<a id="b37"></a>

<strong><em>Proof</em></strong> The analysis uses indicator random variables (see [Section 5.2](clrs-5-2.md)). Let the <em>n</em> distinct elements be <em>z</em><sub>1</sub> &lt; <em>z</em><sub>2</sub> &lt; ⋯ &lt; <em>z</em><sub><em>n</em></sub>, and for 1 ≤ <em>i</em> &lt; <em>j</em> ≤ <em>n</em>, define the indicator random variable <em>X</em><sub><em>ij</em></sub> = I {<em>z</em><sub><em>i</em></sub> is compared with <em>z</em><sub><em>j</em></sub>}. From [Lemma 7.2](clrs-7-4.md#b23), each pair is compared at most once, and so we can express <em>X</em> as follows:

<a id="b38"></a>

$$
X=\sum_{i=1}^{n-1}\sum_{j=i+1}^n X_{ij}\,.
$$

<a id="b39"></a>

By taking expectations of both sides and using linearity of expectation (equation (C.24) on page 1192) and [Lemma 5.1](clrs-5-2.md#b7) on page 130, we obtain

<a id="b40"></a>

$$
\begin{aligned}\mathrm E[X]&=\mathrm E\left[\sum_{i=1}^{n-1}\sum_{j=i+1}^n X_{ij}\right]\\&=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\mathrm E[X_{ij}]&&\text{(by linearity of expectation)}\\&=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\Pr\{z_i\text{ is compared with }z_j\}&&\text{(by Lemma 5.1)}\\&=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\frac2{j-i+1}&&\text{(by Lemma 7.3)}\,.\end{aligned}
$$

<a id="b41"></a>

We can evaluate this sum using a change of variables (<em>k</em> = <em>j</em> – <em>i</em>) and the bound on the harmonic series in equation (A.9) on page 1142:

<a id="b42"></a>

$$
\begin{aligned}\mathrm E[X]&=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\frac2{j-i+1}\\&=\sum_{i=1}^{n-1}\sum_{k=1}^{n-i}\frac2{k+1}\\&<\sum_{i=1}^{n-1}\sum_{k=1}^n\frac2k\\&=\sum_{i=1}^{n-1}O(\lg n)\\&=O(n\lg n)\,.\end{aligned}
$$

<a id="b43"></a>

This bound and [Lemma 7.1](clrs-7-4.md#b17) allow us to conclude that the expected running time of RANDOMIZED-QUICKSORT is <em>O</em>(<em>n</em> lg <em>n</em>) (assuming that the element values are distinct). ▪

<a id="b44"></a>

### Exercises

<a id="b45"></a>

<strong>7.4-1</strong> Show that the recurrence

<a id="b46"></a>

<em>T</em> (<em>n</em>) = max {<em>T</em> (<em>q</em>) + <em>T</em> (<em>n</em> – <em>q</em> – 1) : 0 ≤ <em>q</em> ≤ <em>n</em> – 1} + Θ(<em>n</em>)

<a id="b47"></a>

has a lower bound of <em>T</em> (<em>n</em>) = Ω (<em>n</em><sup>2</sup>).

<a id="b48"></a>

<strong>7.4-2</strong> Show that quicksort’s best-case running time is Ω(<em>n</em> lg <em>n</em>).

[答案](clrs-sup-3-s-7-4-2.md#b0) · [手册](clrs-sup-2-s-7-4-2.md#b0)

<a id="b49"></a>

<strong>7.4-3</strong> Show that the expression <em>q</em><sup>2</sup> + (<em>n</em> – <em>q</em> – 1)<sup>2</sup> achieves its maximum value over <em>q</em> = 0, 1, … , <em>n</em> – 1 when <em>q</em> = 0 or <em>q</em> = <em>n</em> – 1.

<a id="b50"></a>

<strong>7.4-4</strong> Show that RANDOMIZED-QUICKSORT’s expected running time is Ω(<em>n</em> lg <em>n</em>).

<a id="b51"></a>

<strong>7.4-5</strong> Coarsening the recursion, as we did in [Problem 2-1](clrs-2-problems.md#b0) for merge sort, is a common way to improve the running time of quicksort in practice. We modify the base case of the recursion so that if the array has fewer than <em>k</em> elements, the subarray is sorted by insertion sort, rather than by continued recursive calls to quicksort. Argue that the randomized version of this sorting algorithm runs in <em>O</em>(<em>nk</em> + <em>n</em> lg(<em>n</em>/<em>k</em>)) expected time. How should you pick <em>k</em>, both in theory and in practice?

<a id="b52"></a>

<strong>★ 7.4-6</strong> Consider modifying the PARTITION procedure by randomly picking three elements from subarray <em>A</em>\[<em>p</em> : <em>r</em>\] and partitioning about their median (the middle value of the three elements). Approximate the probability of getting worse than an <em>α</em>-to-(1–<em>α</em>) split, as a function of <em>α</em> in the range 0 &lt; <em>α</em> &lt; 1/2.
