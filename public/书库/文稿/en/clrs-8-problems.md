# Problems

Source pages 301–309 · [中文](../zh/clrs-8-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>8-1 Probabilistic lower bounds on comparison sorting</em></strong>

[Solution](clrs-sup-3-s-8-1.md#b0) · [Manual](clrs-sup-2-s-8-1.md#b0)

<a id="b1"></a>

In this problem, you will prove a probabilistic Ω(<em>n</em> lg <em>n</em>) lower bound on the running time of any deterministic or randomized comparison sort on <em>n</em> distinct input elements. You’ll begin by examining a deterministic comparison sort <em>A</em> with decision tree <em>T</em><sub><em>A</em></sub>. Assume that every permutation of <em>A</em>’s inputs is equally likely.

<a id="b2"></a>

<strong><em>a.</em></strong> Suppose that each leaf of <em>T</em><sub><em>A</em></sub> is labeled with the probability that it is reached given a random input. Prove that exactly <em>n</em>! leaves are labeled 1/<em>n</em>! and that the rest are labeled 0.

<a id="b3"></a>

<strong><em>b.</em></strong> Let <em>D</em>(<em>T</em>) denote the external path length of a decision tree <em>T</em>—the sum of the depths of all the leaves of <em>T</em>. Let <em>T</em> be a decision tree with <em>k</em> &gt; 1 leaves, and let <em>LT</em> and <em>RT</em> be the left and right subtrees of <em>T</em>. Show that <em>D</em>(<em>T</em>) = <em>D</em>(<em>LT</em>) + <em>D</em>(<em>RT</em>) + <em>k</em>.

<a id="b4"></a>

<strong><em>c.</em></strong> Let <em>d</em>(<em>k</em>) be the minimum value of <em>D</em>(<em>T</em>) over all decision trees <em>T</em> with <em>k</em> &gt; 1 leaves. Show that <em>d</em>(<em>k</em>) = min {<em>d</em>(<em>i</em>) + <em>d</em>(<em>k</em> – <em>i</em>) + <em>k</em> : 1 ≤ <em>i</em> ≤ <em>k</em> – 1}. (<em>Hint:</em> Consider a decision tree <em>T</em> with <em>k</em> leaves that achieves the minimum. Let <em>i</em><sub>0</sub> be the number of leaves in <em>LT</em> and <em>k</em> – <em>i</em><sub>0</sub> the number of leaves in <em>RT</em>.)

<a id="b5"></a>

<strong><em>d.</em></strong> Prove that for a given value of <em>k</em> &gt; 1 and <em>i</em> in the range 1 ≤ <em>i</em> ≤ <em>k</em> – 1, the function <em>i</em> lg <em>i</em> + (<em>k</em> – <em>i</em>) lg(<em>k</em> – <em>i</em>) is minimized at <em>i</em> = <em>k</em>/2. Conclude that <em>d</em>(<em>k</em>) = Ω (<em>k</em> lg <em>k</em>).

<a id="b6"></a>

<strong><em>e.</em></strong> Prove that <em>D</em>(<em>T</em><sub><em>A</em></sub>) = Ω (<em>n</em>! lg(<em>n</em>!)), and conclude that the average-case time to sort <em>n</em> elements is Ω(<em>n</em> lg <em>n</em>).

<a id="b7"></a>

Now consider a <em>randomized</em> comparison sort <em>B</em>. We can extend the decision-tree model to handle randomization by incorporating two kinds of nodes: ordinary comparison nodes and “randomization” nodes. A randomization node models a random choice of the form RANDOM(1, <em>r</em>) made by algorithm <em>B</em>. The node has <em>r</em> children, each of which is equally likely to be chosen during an execution of the algorithm.

<a id="b8"></a>

<strong><em>f.</em></strong> Show that for any randomized comparison sort <em>B</em>, there exists a deterministic comparison sort <em>A</em> whose expected number of comparisons is no more than those made by <em>B</em>.

<a id="b9"></a>

<strong><em>8-2 Sorting in place in linear time</em></strong>

[Solution](clrs-sup-3-s-8-2.md#b0) · [Manual](clrs-sup-2-s-8-2.md#b0)

<a id="b10"></a>

You have an array of <em>n</em> data records to sort, each with a key of 0 or 1. An algorithm for sorting such a set of records might possess some subset of the following three desirable characteristics:

<a id="b11"></a>

1\. The algorithm runs in <em>O</em>(<em>n</em>) time.

<a id="b12"></a>

2\. The algorithm is stable.

<a id="b13"></a>

3\. The algorithm sorts in place, using no more than a constant amount of storage space in addition to the original array.

<a id="b14"></a>

<strong><em>a.</em></strong> Give an algorithm that satisfies criteria 1 and 2 above.

<a id="b15"></a>

<strong><em>b.</em></strong> Give an algorithm that satisfies criteria 1 and 3 above.

<a id="b16"></a>

<strong><em>c.</em></strong> Give an algorithm that satisfies criteria 2 and 3 above.

<a id="b17"></a>

<strong><em>d.</em></strong> Can you use any of your sorting algorithms from parts (a)–(c) as the sorting method used in line 2 of RADIX-SORT, so that RADIX-SORT sorts <em>n</em> records with <em>b</em>-bit keys in <em>O</em>(<em>bn</em>) time? Explain how or why not.

<a id="b18"></a>

<strong><em>e.</em></strong> Suppose that the <em>n</em> records have keys in the range from 1 to <em>k</em>. Show how to modify counting sort so that it sorts the records in place in <em>O</em>(<em>n</em> + <em>k</em>) time. You may use <em>O</em>(<em>k</em>) storage outside the input array. Is your algorithm stable?

<a id="b19"></a>

<strong><em>8-3 Sorting variable-length items</em></strong>

[Solution](clrs-sup-3-s-8-3.md#b0) · [Manual](clrs-sup-2-s-8-3.md#b0)

<a id="b20"></a>

<strong><em>a.</em></strong> You are given an array of integers, where different integers may have different numbers of digits, but the total number of digits over <em>all</em> the integers in the array is <em>n</em>. Show how to sort the array in <em>O</em>(<em>n</em>) time.

<a id="b21"></a>

<strong><em>b.</em></strong> You are given an array of strings, where different strings may have different numbers of characters, but the total number of characters over all the strings is <em>n</em>. Show how to sort the strings in <em>O</em>(<em>n</em>) time. (The desired order is the standard alphabetical order: for example, a &lt; ab &lt; b.)

<a id="b22"></a>

<strong><em>8-4 Water jugs</em></strong>

[Solution](clrs-sup-3-s-8-4.md#b0) · [Manual](clrs-sup-2-s-8-4.md#b0)

<a id="b23"></a>

You are given <em>n</em> red and <em>n</em> blue water jugs, all of different shapes and sizes. All the red jugs hold different amounts of water, as do all the blue jugs, and you cannot tell from the size of a jug how much water it holds. Moreover, for every jug of one color, there is a jug of the other color that holds the same amount of water.

<a id="b24"></a>

Your task is to group the jugs into pairs of red and blue jugs that hold the same amount of water. To do so, you may perform the following operation: pick a pair of jugs in which one is red and one is blue, fill the red jug with water, and then pour the water into the blue jug. This operation tells you whether the red jug or the blue jug can hold more water, or that they have the same volume. Assume that such a comparison takes one time unit. Your goal is to find an algorithm that makes a minimum number of comparisons to determine the grouping. Remember that you may not directly compare two red jugs or two blue jugs.

<a id="b25"></a>

<strong><em>a.</em></strong> Describe a deterministic algorithm that uses Θ(<em>n</em><sup>2</sup>) comparisons to group the jugs into pairs.

<a id="b26"></a>

<strong><em>b.</em></strong> Prove a lower bound of Ω(<em>n</em> lg <em>n</em>) for the number of comparisons that an algorithm solving this problem must make.

<a id="b27"></a>

<strong><em>c.</em></strong> Give a randomized algorithm whose expected number of comparisons is <em>O</em>(<em>n</em> lg <em>n</em>), and prove that this bound is correct. What is the worst-case number of comparisons for your algorithm?

<a id="b28"></a>

<strong><em>8-5 Average sorting</em></strong>

<a id="b29"></a>

Suppose that, instead of sorting an array, we just require that the elements increase on average. More precisely, we call an <em>n</em>-element array <em>A</em> <strong><em>k-sorted</em></strong> if, for all <em>i</em> = 1, 2, … , <em>n</em> – <em>k</em>, the following holds:

<a id="b30"></a>

$$
\frac{\sum_{j=i}^{i+k-1}A[j]}k\le\frac{\sum_{j=i+1}^{i+k}A[j]}k\,.
$$

<a id="b31"></a>

<strong><em>a.</em></strong> What does it mean for an array to be 1-sorted?

<a id="b32"></a>

<strong><em>b.</em></strong> Give a permutation of the numbers 1, 2, … , 10 that is 2-sorted, but not sorted.

<a id="b33"></a>

<strong><em>c.</em></strong> Prove that an <em>n</em>-element array is <em>k</em>-sorted if and only if <em>A</em>\[<em>i</em>\] ≤ <em>A</em>\[<em>i</em> + <em>k</em>\] for all <em>i</em> = 1, 2, … , <em>n</em> – <em>k</em>.

<a id="b34"></a>

<strong><em>d.</em></strong> Give an algorithm that <em>k</em>-sorts an <em>n</em>-element array in <em>O</em>(<em>n</em> lg(<em>n</em>/<em>k</em>)) time.

<a id="b35"></a>

We can also show a lower bound on the time to produce a <em>k</em>-sorted array, when <em>k</em> is a constant.

<a id="b36"></a>

<strong><em>e.</em></strong> Show how to sort a <em>k</em>-sorted array of length <em>n</em> in <em>O</em>(<em>n</em> lg <em>k</em>) time. (<em>Hint:</em> Use the solution to [Exercise 6.5-11](clrs-6-5.md#b38).)

<a id="b37"></a>

<strong><em>f.</em></strong> Show that when <em>k</em> is a constant, <em>k</em>-sorting an <em>n</em>-element array requires Ω(<em>n</em> lg <em>n</em>) time. (<em>Hint:</em> Use the solution to part (e) along with the lower bound on comparison sorts.)

<a id="b38"></a>

<strong><em>8-6 Lower bound on merging sorted lists</em></strong>

<a id="b39"></a>

The problem of merging two sorted lists arises frequently. We have seen a procedure for it as the subroutine MERGE in [Section 2.3.1](clrs-2-3.md#b2). In this problem, you will prove a lower bound of 2<em>n</em> – 1 on the worst-case number of comparisons required to merge two sorted lists, each containing <em>n</em> items. First, you will show a lower bound of 2<em>n</em> – <em>o</em>(<em>n</em>) comparisons by using a decision tree.

<a id="b40"></a>

<strong><em>a.</em></strong> Given 2<em>n</em> numbers, compute the number of possible ways to divide them into two sorted lists, each with <em>n</em> numbers.

<a id="b41"></a>

<strong><em>b.</em></strong> Using a decision tree and your answer to part (a), show that any algorithm that correctly merges two sorted lists must perform at least 2<em>n</em> – <em>o</em>(<em>n</em>) comparisons.

<a id="b42"></a>

Now you will show a slightly tighter 2<em>n</em> – 1 bound.

<a id="b43"></a>

<strong><em>c.</em></strong> Show that if two elements are consecutive in the sorted order and from different lists, then they must be compared.

<a id="b44"></a>

<strong><em>d.</em></strong> Use your answer to part (c) to show a lower bound of 2<em>n</em> – 1 comparisons for merging two sorted lists.

<a id="b45"></a>

<strong><em>8-7 The 0-1 sorting lemma and columnsort</em></strong>

[Solution](clrs-sup-3-s-8-7.md#b0) · [Manual](clrs-sup-2-s-8-7.md#b0)

<a id="b46"></a>

A <strong><em>compare-exchange</em></strong> operation on two array elements <em>A</em>\[<em>i</em>\] and <em>A</em>\[<em>j</em>\], where <em>i</em> &lt; <em>j</em>, has the form

<a id="b47"></a>

```
COMPARE-EXCHANGE(A, i, j)
1  if A[i] > A[j]
2      exchange A[i] with A[j]
```

<a id="b48"></a>

After the compare-exchange operation, we know that <em>A</em>\[<em>i</em>\] ≤ <em>A</em>\[<em>j</em>\].

<a id="b49"></a>

An <strong><em>oblivious compare-exchange algorithm</em></strong> operates solely by a sequence of prespecified compare-exchange operations. The indices of the positions compared in the sequence must be determined in advance, and although they can depend on the number of elements being sorted, they cannot depend on the values being sorted, nor can they depend on the result of any prior compare-exchange operation. For example, the [COMPARE-EXCHANGE-INSERTION-SORT](clrs-8-problems.md#b51) procedure shows a variation of insertion sort as an oblivious compare-exchange algorithm. (Unlike the [INSERTION-SORT](clrs-2-1.md#b9) procedure, the oblivious version runs in Θ(<em>n</em><sup>2</sup>) time in all cases.)

<a id="b50"></a>

The <strong><em>0-1 sorting lemma</em></strong> provides a powerful way to prove that an oblivious compare-exchange algorithm produces a sorted result. It states that if an oblivious compare-exchange algorithm correctly sorts all input sequences consisting of only 0s and 1s, then it correctly sorts all inputs containing arbitrary values.

<a id="b51"></a>

```
COMPARE-EXCHANGE-INSERTION-SORT(A, n)
1  for i = 2 to n
2      for j = i – 1 downto 1
3          COMPARE-EXCHANGE(A, j, j + 1)
```

<a id="b52"></a>

You will prove the 0-1 sorting lemma by proving its contrapositive: if an oblivious compare-exchange algorithm fails to sort an input containing arbitrary values, then it fails to sort some 0-1 input. Assume that an oblivious compare-exchange algorithm X fails to correctly sort the array <em>A</em>\[1 : <em>n</em>\]. Let <em>A</em>\[<em>p</em>\] be the smallest value in <em>A</em> that algorithm X puts into the wrong location, and let <em>A</em>\[<em>q</em>\] be the value that algorithm X moves to the location into which <em>A</em>\[<em>p</em>\] should have gone. Define an array <em>B</em>\[1 : <em>n</em>\] of 0s and 1s as follows:

<a id="b53"></a>

$$
B[i]=\begin{cases}0&\text{if }A[i]\le A[p]\,,\\1&\text{if }A[i]>A[p]\,.\end{cases}
$$

<a id="b54"></a>

<strong><em>a.</em></strong> Argue that <em>A</em>\[<em>q</em>\] &gt; <em>A</em>\[<em>p</em>\], so that <em>B</em>\[<em>p</em>\] = 0 and <em>B</em>\[<em>q</em>\] = 1.

<a id="b55"></a>

<strong><em>b.</em></strong> To complete the proof of the 0-1 sorting lemma, prove that algorithm X fails to sort array <em>B</em> correctly.

<a id="b56"></a>

Now you will use the 0-1 sorting lemma to prove that a particular sorting algorithm works correctly. The algorithm, <strong><em>columnsort</em></strong>, works on a rectangular array of <em>n</em> elements. The array has <em>r</em> rows and <em>s</em> columns (so that <em>n</em> = <em>rs</em>), subject to three restrictions:

<a id="b57"></a>

- <em>r</em> must be even,

<a id="b58"></a>

- <em>s</em> must be a divisor of <em>r</em>, and

<a id="b59"></a>

- <em>r</em> ≥ 2<em>s</em><sup>2</sup>.

<a id="b60"></a>

When columnsort completes, the array is sorted in <strong><em>column-major order</em></strong>: reading down each column in turn, from left to right, the elements monotonically increase.

<a id="b61"></a>

Columnsort operates in eight steps, regardless of the value of <em>n</em>. The odd steps are all the same: sort each column individually. Each even step is a fixed permutation. Here are the steps:

<a id="b62"></a>

1\. Sort each column.

<a id="b63"></a>

2\. Transpose the array, but reshape it back to <em>r</em> rows and <em>s</em> columns. In other words, turn the leftmost column into the top <em>r</em>/<em>s</em> rows, in order; turn the next column into the next <em>r</em>/<em>s</em> rows, in order; and so on.

<a id="b64"></a>

3\. Sort each column.

<a id="b65"></a>

4\. Perform the inverse of the permutation performed in step 2.

<a id="b66"></a>

5\. Sort each column.

<a id="b67"></a>

6\. Shift the top half of each column into the bottom half of the same column, and shift the bottom half of each column into the top half of the next column to the right. Leave the top half of the leftmost column empty. Shift the bottom half of the last column into the top half of a new rightmost column, and leave the bottom half of this new column empty.

<a id="b68"></a>

7\. Sort each column.

<a id="b69"></a>

8\. Perform the inverse of the permutation performed in step 6.

<a id="b70"></a>

(a)

|   |   |   |
| --- | --- | --- |
| 10 | 14 | 5 |
| 8 | 7 | 17 |
| 12 | 1 | 6 |
| 16 | 9 | 11 |
| 4 | 15 | 2 |
| 18 | 3 | 13 |



(b)

|   |   |   |
| --- | --- | --- |
| 4 | 1 | 2 |
| 8 | 3 | 5 |
| 10 | 7 | 6 |
| 12 | 9 | 11 |
| 16 | 14 | 13 |
| 18 | 15 | 17 |



(c)

|   |   |   |
| --- | --- | --- |
| 4 | 8 | 10 |
| 12 | 16 | 18 |
| 1 | 3 | 7 |
| 9 | 14 | 15 |
| 2 | 5 | 6 |
| 11 | 13 | 17 |



(d)

|   |   |   |
| --- | --- | --- |
| 1 | 3 | 6 |
| 2 | 5 | 7 |
| 4 | 8 | 10 |
| 9 | 13 | 15 |
| 11 | 14 | 17 |
| 12 | 16 | 18 |



(e)

|   |   |   |
| --- | --- | --- |
| 1 | 4 | 11 |
| 3 | 8 | 14 |
| 6 | 10 | 17 |
| 2 | 9 | 12 |
| 5 | 13 | 16 |
| 7 | 15 | 18 |



(f)

|   |   |   |
| --- | --- | --- |
| 1 | 4 | 11 |
| 2 | 8 | 12 |
| 3 | 9 | 14 |
| 5 | 10 | 16 |
| 6 | 13 | 17 |
| 7 | 15 | 18 |



(g)

|   |   |   |   |
| --- | --- | --- | --- |
|   | 5 | 10 | 16 |
|   | 6 | 13 | 17 |
|   | 7 | 15 | 18 |
| 1 | 4 | 11 |   |
| 2 | 8 | 12 |   |
| 3 | 9 | 14 |   |



(h)

|   |   |   |   |
| --- | --- | --- | --- |
|   | 4 | 10 | 16 |
|   | 5 | 11 | 17 |
|   | 6 | 12 | 18 |
| 1 | 7 | 13 |   |
| 2 | 8 | 14 |   |
| 3 | 9 | 15 |   |



(i)

|   |   |   |
| --- | --- | --- |
| 1 | 7 | 13 |
| 2 | 8 | 14 |
| 3 | 9 | 15 |
| 4 | 10 | 16 |
| 5 | 11 | 17 |
| 6 | 12 | 18 |

<a id="b71"></a>

<strong>[Figure 8.5](clrs-8-problems.md#b70)</strong> The steps of columnsort. <strong>(a)</strong> The input array with 6 rows and 3 columns. (This example does not obey the <em>r</em> ≥ 2<em>s</em><sup>2</sup> requirement, but it works.) <strong>(b)</strong> After sorting each column in step 1. <strong>(c)</strong> After transposing and reshaping in step 2. <strong>(d)</strong> After sorting each column in step 3. <strong>(e)</strong> After performing step 4, which inverts the permutation from step 2. <strong>(f)</strong> After sorting each column in step 5. <strong>(g)</strong> After shifting by half a column in step 6. <strong>(h)</strong> After sorting each column in step 7. <strong>(i)</strong> After performing step 8, which inverts the permutation from step 6. Steps 6–8 sort the bottom half of each column with the top half of the next column. After step 8, the array is sorted in column-major order.

<a id="b72"></a>

You can think of steps 6–8 as a single step that sorts the bottom half of each column and the top half of the next column. [Figure 8.5](clrs-8-problems.md#b70) shows an example of the steps of columnsort with <em>r</em> = 6 and <em>s</em> = 3. (Even though this example violates the requirement that <em>r</em> ≥ 2<em>s</em><sup>2</sup>, it happens to work.)

<a id="b73"></a>

<strong><em>c.</em></strong> Argue that we can treat columnsort as an oblivious compare-exchange algorithm, even if we do not know what sorting method the odd steps use.

<a id="b74"></a>

Although it might seem hard to believe that columnsort actually sorts, you will use the 0-1 sorting lemma to prove that it does. The 0-1 sorting lemma applies because we can treat columnsort as an oblivious compare-exchange algorithm. A couple of definitions will help you apply the 0-1 sorting lemma. We say that an area of an array is <strong><em>clean</em></strong> if we know that it contains either all 0s or all 1s or if it is empty. Otherwise, the area might contain mixed 0s and 1s, and it is <strong><em>dirty</em></strong>. From here on, assume that the input array contains only 0s and 1s, and that we can treat it as an array with <em>r</em> rows and <em>s</em> columns.

<a id="b75"></a>

<strong><em>d.</em></strong> Prove that after steps 1–3, the array consists of clean rows of 0s at the top, clean rows of 1s at the bottom, and at most <em>s</em> dirty rows between them. (One of the clean rows could be empty.)

<a id="b76"></a>

<strong><em>e.</em></strong> Prove that after step 4, the array, read in column-major order, starts with a clean area of 0s, ends with a clean area of 1s, and has a dirty area of at most <em>s</em><sup>2</sup> elements in the middle. (Again, one of the clean areas could be empty.)

<a id="b77"></a>

<strong><em>f.</em></strong> Prove that steps 5–8 produce a fully sorted 0-1 output. Conclude that columnsort correctly sorts all inputs containing arbitrary values.

<a id="b78"></a>

<strong><em>g.</em></strong> Now suppose that <em>s</em> does not divide <em>r</em>. Prove that after steps 1–3, the array consists of clean rows of 0s at the top, clean rows of 1s at the bottom, and at most 2<em>s</em> –1 dirty rows between them. (Once again, one of the clean areas could be empty.) How large must <em>r</em> be, compared with <em>s</em>, for columnsort to correctly sort when <em>s</em> does not divide <em>r</em>?

<a id="b79"></a>

<strong><em>h.</em></strong> Suggest a simple change to step 1 that allows us to maintain the requirement that <em>r</em> ≥ 2<em>s</em><sup>2</sup> even when <em>s</em> does not divide <em>r</em>, and prove that with your change, columnsort correctly sorts.
