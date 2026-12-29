# Problems

Source pages 276–282 · [中文](../zh/clrs-7-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>7-1 Hoare partition correctness</em></strong>

<a id="b1"></a>

The version of PARTITION given in this chapter is not the original partitioning algorithm. Here is the original partitioning algorithm, which is due to C. A. R. Hoare.

<a id="b2"></a>

```
HOARE-PARTITION(A, p, r)
 1  x = A[p]
 2  i = p – 1
 3  j = r + 1
 4  while TRUE
 5      repeat
 6          j = j – 1
 7      until A[j] ≤ x
 8      repeat
 9          i = i + 1
10      until A[i] ≥ x
11      if i < j
12          exchange A[i] with A[j]
13      else return j
```

<a id="b3"></a>

<strong><em>a.</em></strong> Demonstrate the operation of HOARE-PARTITION on the array <em>A</em> = 〈13, 19, 9, 5, 12, 8, 7, 4, 11, 2, 6, 21〉, showing the values of the array and the indices <em>i</em> and <em>j</em> after each iteration of the <strong>while</strong> loop in lines 4– 13.

<a id="b4"></a>

<strong><em>b.</em></strong> Describe how the PARTITION procedure in [Section 7.1](clrs-7-1.md) differs from HOARE-PARTITION when all elements in <em>A</em>\[<em>p</em> : <em>r</em>\] are equal. Describe a practical advantage of HOARE-PARTITION over PARTITION for use in quicksort.

<a id="b5"></a>

The next three questions ask you to give a careful argument that the procedure HOARE-PARTITION is correct. Assuming that the subarray <em>A</em>\[<em>p</em> : <em>r</em>\] contains at least two elements, prove the following:

<a id="b6"></a>

<strong><em>c.</em></strong> The indices <em>i</em> and <em>j</em> are such that the procedure never accesses an element of <em>A</em> outside the subarray <em>A</em>\[<em>p</em> : <em>r</em>\].

<a id="b7"></a>

<strong><em>d.</em></strong> When HOARE-PARTITION terminates, it returns a value <em>j</em> such that <em>p</em> ≤ <em>j</em> &lt; <em>r</em>.

<a id="b8"></a>

<strong><em>e.</em></strong> Every element of <em>A</em>\[<em>p</em> : <em>j</em>\] is less than or equal to every element of <em>A</em>\[<em>j</em> + 1 : <em>r</em>\] when HOARE-PARTITION terminates.

<a id="b9"></a>

The PARTITION procedure in [Section 7.1](clrs-7-1.md) separates the pivot value (originally in <em>A</em>\[<em>r</em>\]) from the two partitions it forms. The HOARE-PARTITION procedure, on the other hand, always places the pivot value (originally in <em>A</em>\[<em>p</em>\]) into one of the two partitions <em>A</em>\[<em>p</em> : <em>j</em>\] and <em>A</em>\[<em>j</em> + 1 : <em>r</em>\]. Since <em>p</em> ≤ <em>j</em> &lt; <em>r</em>, neither partition is empty.

<a id="b10"></a>

<strong><em>f.</em></strong> Rewrite the QUICKSORT procedure to use HOARE-PARTITION.

<a id="b11"></a>

<strong><em>7-2 Quicksort with equal element values</em></strong>

[Solution](clrs-sup-3-s-7-2.md#b0) · [Manual](clrs-sup-2-s-7-2.md#b0)

<a id="b12"></a>

The analysis of the expected running time of randomized quicksort in [Section 7.4.2](clrs-7-4.md#b13) assumes that all element values are distinct. This problem examines what happens when they are not.

<a id="b13"></a>

<strong><em>a.</em></strong> Suppose that all element values are equal. What is randomized quicksort’s running time in this case?

<a id="b14"></a>

<strong><em>b.</em></strong> The PARTITION procedure returns an index <em>q</em> such that each element of <em>A</em>\[<em>p</em> : <em>q</em> – 1\] is less than or equal to <em>A</em>\[<em>q</em>\] and each element of <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] is greater than <em>A</em>\[<em>q</em>\]. Modify the PARTITION procedure to produce a procedure PARTITION′ (<em>A</em>, <em>p</em>, <em>r</em>), which permutes the elements of <em>A</em>\[<em>p</em> : <em>r</em>\] and returns two indices <em>q</em> and <em>t</em>, where <em>p</em> ≤ <em>q</em> ≤ <em>t</em> ≤ <em>r</em>, such that

<a id="b15"></a>

- all elements of <em>A</em>\[<em>q</em> : <em>t</em>\] are equal,

<a id="b16"></a>

- each element of <em>A</em>\[<em>p</em> : <em>q</em> – 1\] is less than <em>A</em>\[<em>q</em>\], and

<a id="b17"></a>

- each element of <em>A</em>\[<em>t</em> + 1 : <em>r</em>\] is greater than <em>A</em>\[<em>q</em>\].

<a id="b18"></a>

Like PARTITION, your PARTITION′ procedure should take Θ(<em>r</em> – <em>p</em>) time.

<a id="b19"></a>

<strong><em>c.</em></strong> Modify the RANDOMIZED-PARTITION procedure to call PARTITION′, and name the new procedure RANDOMIZED-PARTITION′. Then modify the QUICKSORT procedure to produce a procedure QUICKSORT′ (<em>A</em>, <em>p</em>, <em>r</em>) that calls RANDOMIZED-PARTITION′ and recurses only on partitions where elements are not known to be equal to each other.

<a id="b20"></a>

<strong><em>d.</em></strong> Using QUICKSORT′, adjust the analysis in [Section 7.4.2](clrs-7-4.md#b13) to avoid the assumption that all elements are distinct.

<a id="b21"></a>

<strong><em>7-3 Alternative quicksort analysis</em></strong>

[Solution](clrs-sup-3-s-7-3.md#b0) · [Manual](clrs-sup-2-s-7-3.md#b0)

<a id="b22"></a>

An alternative analysis of the running time of randomized quicksort focuses on the expected running time of each individual recursive call to RANDOMIZED-QUICKSORT, rather than on the number of comparisons performed. As in the analysis of [Section 7.4.2](clrs-7-4.md#b13), assume that the values of the elements are distinct.

<a id="b23"></a>

<strong><em>a.</em></strong> Argue that, given an array of size <em>n</em>, the probability that any particular element is chosen as the pivot is 1/<em>n</em>. Use this probability to define indicator random variables <em>X</em><sub><em>i</em></sub> = I {<em>i</em>th smallest element is chosen as the pivot}. What is E \[<em>X</em><sub><em>i</em></sub>\]?

<a id="b24"></a>

<strong><em>b.</em></strong> Let <em>T</em> (<em>n</em>) be a random variable denoting the running time of quicksort on an array of size <em>n</em>. Argue that

<a id="b25"></a>

$$
\mathrm E[T(n)]=\mathrm E\left[\sum_{q=1}^n X_q\left(T(q-1)+T(n-q)+\Theta(n)\right)\right]\,.\tag{7.2}
$$

<a id="b26"></a>

<strong><em>c.</em></strong> Show how to rewrite equation (7.2) as

<a id="b27"></a>

$$
\mathrm E[T(n)]=\frac2n\sum_{q=1}^{n-1}\mathrm E[T(q)]+\Theta(n)\,.\tag{7.3}
$$

<a id="b28"></a>

<strong><em>d.</em></strong> Show that

<a id="b29"></a>

$$
\sum_{q=1}^{n-1}q\lg q\le\frac{n^2}2\lg n-\frac{n^2}8\tag{7.4}
$$

<a id="b30"></a>

for <em>n</em> ≥ 2. (<em>Hint:</em> Split the summation into two parts, one summation for <em>q</em> = 1, 2, … , ⌈<em>n</em>/2⌉ – 1 and one summation for <em>q</em> = ⌈<em>n</em>/2⌉ , … , <em>n</em> – 1.)

<a id="b31"></a>

<strong><em>e.</em></strong> Using the bound from equation (7.4), show that the recurrence in equation (7.3) has the solution E \[<em>T</em> (<em>n</em>)\] = <em>O</em>(<em>n</em> lg <em>n</em>). (<em>Hint:</em> Show, by substitution, that E \[<em>T</em> (<em>n</em>)\] ≤ <em>an</em> lg <em>n</em> for sufficiently large <em>n</em> and for some positive constant <em>a</em>.)

<a id="b32"></a>

<strong><em>7-4 Stooge sort</em></strong>

[Solution](clrs-sup-3-s-7-4.md#b0) · [Manual](clrs-sup-2-s-7-4.md#b0)

<a id="b33"></a>

Professors Howard, Fine, and Howard have proposed a deceptively simple sorting algorithm, named [stooge sort](clrs-7-problems.md#b37) in their honor.

<a id="b34"></a>

<strong><em>a.</em></strong> Argue that the call STOOGE-SORT(<em>A</em>, 1, <em>n</em>) correctly sorts the array <em>A</em>\[1 : <em>n</em>\].

<a id="b35"></a>

<strong><em>b.</em></strong> Give a recurrence for the worst-case running time of STOOGE-SORT and a tight asymptotic (Θ-notation) bound on the worst-case running time.

<a id="b36"></a>

<strong><em>c.</em></strong> Compare the worst-case running time of STOOGE-SORT with that of insertion sort, merge sort, heapsort, and quicksort. Do the professors deserve tenure?

<a id="b37"></a>

```
STOOGE-SORT(A, p, r)
1  if A[p] > A[r]
2      exchange A[p] with A[r]
3  if p + 1 < r
4      k = ⌊(r – p + 1)/3⌋   // round down
5      STOOGE-SORT(A,  p, r – k)   // first two-thirds
6      STOOGE-SORT(A,  p + k, r)   // last two-thirds
7      STOOGE-SORT(A,  p, r – k)   // first two-thirds again
```

<a id="b38"></a>

<strong><em>7-5 Stack depth for quicksort</em></strong>

[Solution](clrs-sup-3-s-7-5.md#b0) · [Manual](clrs-sup-2-s-7-5.md#b0)

<a id="b39"></a>

The QUICKSORT procedure of [Section 7.1](clrs-7-1.md) makes two recursive calls to itself. After QUICKSORT calls PARTITION, it recursively sorts the low side of the partition and then it recursively sorts the high side of the partition. The second recursive call in QUICKSORT is not really necessary, because the procedure can instead use an iterative control structure. This transformation technique, called <strong><em>tail-recursion elimination</em></strong>, is provided automatically by good compilers. Applying tail-recursion elimination transforms QUICKSORT into the TRE-QUICKSORT procedure.

<a id="b40"></a>

```
TRE-QUICKSORT(A, p, r)
1  while p < r
2      // Partition and then sort the low side.
3      q = PARTITION(A, p, r)
4      TRE-QUICKSORT(A, p, q – 1)
5      p = q + 1
```

<a id="b41"></a>

<strong><em>a.</em></strong> Argue that TRE-QUICKSORT(<em>A</em>, 1, <em>n</em>) correctly sorts the array <em>A</em>\[1 : <em>n</em>\].

<a id="b42"></a>

Compilers usually execute recursive procedures by using a <strong><em>stack</em></strong> that contains pertinent information, including the parameter values, for each recursive call. The information for the most recent call is at the top of the stack, and the information for the initial call is at the bottom. When a procedure is called, its information is <strong><em>pushed</em></strong> onto the stack, and when it terminates, its information is <strong><em>popped</em></strong>. Since we assume that array parameters are represented by pointers, the information for each procedure call on the stack requires <em>O</em>(1) stack space. The <strong><em>stack depth</em></strong> is the maximum amount of stack space used at any time during a computation.

<a id="b43"></a>

<strong><em>b.</em></strong> Describe a scenario in which TRE-QUICKSORT’s stack depth is Θ(<em>n</em>) on an <em>n</em>-element input array.

<a id="b44"></a>

<strong><em>c.</em></strong> Modify TRE-QUICKSORT so that the worst-case stack depth is Θ(lg <em>n</em>). Maintain the <em>O</em>(<em>n</em> lg <em>n</em>) expected running time of the algorithm.

<a id="b45"></a>

<strong><em>7-6 Median-of-3 partition</em></strong>

<a id="b46"></a>

One way to improve the RANDOMIZED-QUICKSORT procedure is to partition around a pivot that is chosen more carefully than by picking a random element from the subarray. A common approach is the <strong><em>median-of-3</em></strong> method: choose the pivot as the median (middle element) of a set of 3 elements randomly selected from the subarray. (See [Exercise 7.4-6](clrs-7-4.md#b52).) For this problem, assume that the <em>n</em> elements in the input subarray <em>A</em>\[<em>p</em> : <em>r</em>\] are distinct and that <em>n</em> ≥ 3. Denote the sorted version of <em>A</em>\[<em>p</em> : <em>r</em>\] by <em>z</em><sub>1</sub>, <em>z</em><sub>2</sub>, … , <em>z</em><sub><em>n</em></sub>. Using the median-of-3 method to choose the pivot element <em>x</em>, define <em>p</em><sub><em>i</em></sub> = Pr {<em>x</em> = <em>z</em><sub><em>i</em></sub>}.

<a id="b47"></a>

<strong><em>a.</em></strong> Give an exact formula for <em>p</em><sub><em>i</em></sub> as a function of <em>n</em> and <em>i</em> for <em>i</em> = 2, 3, … , <em>n</em> – 1. (Observe that <em>p</em><sub>1</sub> = <em>p</em><sub><em>n</em></sub> = 0.)

<a id="b48"></a>

<strong><em>b.</em></strong> By what amount does the median-of-3 method increase the likelihood of choosing the pivot to be <em>x</em> = <em>z</em><sub>⌊(<em>n</em> + 1)/2⌋</sub>, the median of <em>A</em>\[<em>p</em> : <em>r</em>\], compared with the ordinary implementation? Assume that <em>n</em> → ∞, and give the limiting ratio of these probabilities.

<a id="b49"></a>

<strong><em>c.</em></strong> Suppose that we define a “good” split to mean choosing the pivot as <em>x</em> = <em>z</em><sub><em>i</em></sub>, where <em>n</em>/3 ≤ <em>i</em> ≤ 2<em>n</em>/3. By what amount does the median-of-3 method increase the likelihood of getting a good split compared with the ordinary implementation? (<em>Hint:</em> Approximate the sum by an integral.)

<a id="b50"></a>

<strong><em>d.</em></strong> Argue that in the Ω(<em>n</em> lg <em>n</em>) running time of quicksort, the median-of-3 method affects only the constant factor.

<a id="b51"></a>

<strong><em>7-7 Fuzzy sorting of intervals</em></strong>

<a id="b52"></a>

Consider a sorting problem in which you do not know the numbers exactly. Instead, for each number, you know an interval on the real line to which it belongs. That is, you are given <em>n</em> closed intervals of the form \[<em>a</em><sub><em>i</em></sub>, <em>b</em><sub><em>i</em></sub>\], where <em>a</em><sub><em>i</em></sub> ≤ <em>b</em><sub><em>i</em></sub>. The goal is to <strong><em>fuzzy-sort</em></strong> these intervals: to produce a permutation 〈<em>i</em><sub>1</sub>, <em>i</em><sub>2</sub>, … , <em>i</em><sub><em>n</em></sub>〉 of the intervals such that for <em>j</em> = 1, 2, … , <em>n</em>, there exist c<sub>j</sub> ∈ \[a<sub>i<sub>j</sub></sub>, b<sub>i<sub>j</sub></sub>\] satisfying <em>c</em><sub>1</sub> ≤ <em>c</em><sub>2</sub> ≤ ⋯ ≤ <em>c</em><sub><em>n</em></sub>.

<a id="b53"></a>

<strong><em>a.</em></strong> Design a randomized algorithm for fuzzy-sorting <em>n</em> intervals. Your algorithm should have the general structure of an algorithm that quicksorts the left endpoints (the <em>a</em><sub><em>i</em></sub> values), but it should take advantage of overlapping intervals to improve the running time. (As the intervals overlap more and more, the problem of fuzzy-sorting the intervals becomes progressively easier. Your algorithm should take advantage of such overlapping, to the extent that it exists.)

<a id="b54"></a>

<strong><em>b.</em></strong> Argue that your algorithm runs in Θ(<em>n</em> lg <em>n</em>) expected time in general, but runs in Θ(<em>n</em>) expected time when all of the intervals overlap (i.e., when there exists a value <em>x</em> such that <em>x</em> ∈ \[<em>a</em><sub><em>i</em></sub>, <em>b</em><sub><em>i</em></sub>\] for all <em>i</em>). Your algorithm should not be checking for this case explicitly, but rather, its performance should naturally improve as the amount of overlap increases.
