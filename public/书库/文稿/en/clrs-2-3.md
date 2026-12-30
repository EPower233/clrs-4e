# 2.3 Designing algorithms

Source pages 64–78 · [中文](../zh/clrs-2-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-2-4.md#b0) · [Manual](clrs-sup-2-l-2-4.md#b0)

参校 · 中文第 3 版 · 2.3 设计算法 · 第 30 页

<a id="b0"></a>

You can choose from a wide range of algorithm design techniques. Insertion sort uses the <strong><em>incremental</em></strong> method: for each element <em>A</em>\[<em>i</em>\], insert it into its proper place in the subarray <em>A</em>\[1 : <em>i</em>\], having already sorted the subarray <em>A</em>\[1 : <em>i</em> – 1\].

<a id="b1"></a>

This section examines another design method, known as “divide-and-conquer,” which we explore in more detail in [Chapter 4](clrs-4.md). We’ll use divide-and-conquer to design a sorting algorithm whose worst-case running time is much less than that of insertion sort. One advantage of using an algorithm that follows the divide-and-conquer method is that analyzing its running time is often straightforward, using techniques that we’ll explore in [Chapter 4](clrs-4.md).

<a id="b2"></a>

### 2.3.1 The divide-and-conquer method

<a id="b3"></a>

Many useful algorithms are <strong><em>recursive</em></strong> in structure: to solve a given problem, they <strong><em>recurse</em></strong> (call themselves) one or more times to handle closely related subproblems. These algorithms typically follow the <strong><em>divide-and-conquer</em></strong> method: they break the problem into several subproblems that are similar to the original problem but smaller in size, solve the subproblems recursively, and then combine these solutions to create a solution to the original problem.

<a id="b4"></a>

In the divide-and-conquer method, if the problem is small enough—the <strong><em>base case</em></strong>—you just solve it directly without recursing. Otherwise—the <strong><em>recursive case</em></strong>—you perform three characteristic steps:

<a id="b5"></a>

<strong>Divide</strong> the problem into one or more subproblems that are smaller instances of the same problem.

<a id="b6"></a>

<strong>Conquer</strong> the subproblems by solving them recursively.

<a id="b7"></a>

<strong>Combine</strong> the subproblem solutions to form a solution to the original problem.

<a id="b8"></a>

The <strong><em>merge sort</em></strong> algorithm closely follows the divide-and-conquer method. In each step, it sorts a subarray <em>A</em>\[<em>p</em> : <em>r</em>\], starting with the entire array <em>A</em>\[1 : <em>n</em>\] and recursing down to smaller and smaller subarrays. Here is how merge sort operates:

<a id="b9"></a>

<strong>Divide</strong> the subarray <em>A</em>\[<em>p</em> : <em>r</em>\] to be sorted into two adjacent subarrays, each roughly half the size. To do so, compute the midpoint <em>q</em> of <em>A</em>\[<em>p</em> : <em>r</em>\] (rounding down the average of <em>p</em> and <em>r</em>), and divide <em>A</em>\[<em>p</em> : <em>r</em>\] into subarrays <em>A</em>\[<em>p</em> : <em>q</em>\] and <em>A</em>\[<em>q</em> + 1 : <em>r</em>\].

<a id="b10"></a>

<strong>Conquer</strong> by sorting each of the two subarrays <em>A</em>\[<em>p</em> : <em>q</em>\] and <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] recursively using merge sort.

<a id="b11"></a>

<strong>Combine</strong> by merging the two sorted subarrays <em>A</em>\[<em>p</em> : <em>q</em>\] and <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] back into <em>A</em>\[<em>p</em> : <em>r</em>\], producing the sorted answer.

<a id="b12"></a>

The recursion “bottoms out”—it reaches the base case—when the subarray <em>A</em>\[<em>p</em> : <em>r</em>\] to be sorted has just 1 element, that is, when <em>p</em> equals <em>r</em>. As we noted in the initialization argument for INSERTION-SORT’s loop invariant, a subarray comprising just a single element is always sorted.

<a id="b13"></a>

The key operation of the merge sort algorithm occurs in the “combine” step, which merges two adjacent, sorted subarrays. The merge operation is performed by the auxiliary procedure [MERGE](clrs-2-3.md#b17)(<em>A</em>, <em>p</em>, <em>q</em>, <em>r</em>), where <em>A</em> is an array and <em>p</em>, <em>q</em>, and <em>r</em> are indices into the array such that <em>p</em> ≤ <em>q</em> &lt; <em>r</em>. The procedure assumes that the adjacent subarrays <em>A</em>\[<em>p</em> : <em>q</em>\] and <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] were already recursively sorted. It <strong><em>merges</em></strong> the two sorted subarrays to form a single sorted subarray that replaces the current subarray <em>A</em>\[<em>p</em> : <em>r</em>\].

<a id="b14"></a>

To understand how the MERGE procedure works, let’s return to our card-playing motif. Suppose that you have two piles of cards face up on a table. Each pile is sorted, with the smallest-value cards on top. You wish to merge the two piles into a single sorted output pile, which is to be face down on the table. The basic step consists of choosing the smaller of the two cards on top of the face-up piles, removing it from its pile—which exposes a new top card—and placing this card face down onto the output pile. Repeat this step until one input pile is empty, at which time you can just take the remaining input pile and flip over the entire pile, placing it face down onto the output pile.

<a id="b15"></a>

Let’s think about how long it takes to merge two sorted piles of cards. Each basic step takes constant time, since you are comparing just the two top cards. If the two sorted piles that you start with each have <em>n</em>/2 cards, then the number of basic steps is at least <em>n</em>/2 (since in whichever pile was emptied, every card was found to be smaller than some card from the other pile) and at most <em>n</em> (actually, at most <em>n</em> – 1, since after <em>n</em> – 1 basic steps, one of the piles must be empty). With each basic step taking constant time and the total number of basic steps being between <em>n</em>/2 and <em>n</em>, we can say that merging takes time roughly proportional to <em>n</em>. That is, merging takes Θ(<em>n</em>) time.

<a id="b16"></a>

In detail, the MERGE procedure works as follows. It copies the two subarrays <em>A</em>\[<em>p</em> : <em>q</em>\] and <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] into temporary arrays <em>L</em> and <em>R</em> (“left” and “right”), and then it merges the values in <em>L</em> and <em>R</em> back into <em>A</em>\[<em>p</em> : <em>r</em>\]. Lines 1 and 2 compute the lengths <em>n</em><sub><em>L</em></sub> and <em>n</em><sub><em>R</em></sub> of the subarrays <em>A</em>\[<em>p</em> : <em>q</em>\] and <em>A</em>\[<em>q</em> + 1 : <em>r</em>\], respectively. Then line 3 creates arrays <em>L</em>\[0 : <em>n</em><sub><em>L</em></sub> – 1\] and <em>R</em>\[0 : <em>n</em><sub><em>R</em></sub> – 1\] with respective lengths <em>n</em><sub><em>L</em></sub> and <em>n</em><sub><em>R</em></sub>.[<sup>12</sup>](clrs-2-notes.md#b16) The <strong>for</strong> loop of lines 4–5 copies the subarray <em>A</em>\[<em>p</em> : <em>q</em>\] into <em>L</em>, and the <strong>for</strong> loop of lines 6–7 copies the subarray <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] into <em>R</em>.

<a id="b17"></a>

```
MERGE(A, p, q, r)
 1  n_{L} = q – p + 1   // length of A[p : q]
 2  n_{R} = r – q   // length of A[q + 1 : r]
 3  let L[0 : n_{L} – 1] and R[0 : n_{R} – 1] be new arrays
 4  for i = 0 to n_{L} – 1   // copy A[p : q] into L[0 : n_{L} – 1]
 5      L[i] = A[p + i]
 6  for j = 0 to n_{R} – 1   // copy A[q + 1 : r] into R[0 : n_{R} – 1]
 7      R[j] = A[q + j + 1]
 8  i = 0   // i indexes the smallest remaining element in L
 9  j = 0   // j indexes the smallest remaining element in R
10  k = p   // k indexes the location in A to fill
11  // As long as each of the arrays L and R contains an unmerged element, copy the smallest unmerged element back into A[p : r].
12  while i < n_{L} and j < n_{R}
13      if L[i] ≤ R[j]
14          A[k] = L[i]
15          i = i + 1
16      else A[k] = R[j]
17          j = j + 1
18      k = k + 1
19  // Having gone through one of L and R entirely, copy the remainder of the other to the end of A[p : r].
20  while i < n_{L}
21      A[k] = L[i]
22      i = i + 1
23      k = k + 1
24  while j < n_{R}
25      A[k] = R[j]
26      j = j + 1
27      k = k + 1
```

<a id="b18"></a>

Lines 8–18, illustrated in [Figure 2.3](clrs-2-3.md#b19), perform the basic steps. The <strong>while</strong> loop of lines 12–18 repeatedly identifies the smallest value in <em>L</em> and <em>R</em> that has yet to be copied back into <em>A</em>\[<em>p</em> : <em>r</em>\] and copies it back in. As the comments indicate, the index <em>k</em> gives the position of <em>A</em> that is being filled in, and the indices <em>i</em> and <em>j</em> give the positions in <em>L</em> and <em>R</em>, respectively, of the smallest remaining values. Eventually, either all of <em>L</em> or all of <em>R</em> is copied back into <em>A</em>\[<em>p</em> : <em>r</em>\], and this loop terminates. If the loop terminates because all of <em>R</em> has been copied back, that is, because <em>j</em> equals <em>n</em><sub><em>R</em></sub>, then <em>i</em> is still less than <em>n</em><sub><em>L</em></sub>, so that some of <em>L</em> has yet to be copied back, and these values are the greatest in both <em>L</em> and <em>R</em>. In this case, the <strong>while</strong> loop of lines 20–23 copies these remaining values of <em>L</em> into the last few positions of <em>A</em>\[<em>p</em> : <em>r</em>\]. Because <em>j</em> equals <em>n</em><sub><em>R</em></sub>, the <strong>while</strong> loop of lines 24–27 iterates 0 times. If instead the <strong>while</strong> loop of lines 12–18 terminates because <em>i</em> equals <em>n</em><sub><em>L</em></sub>, then all of <em>L</em> has already been copied back into <em>A</em>\[<em>p</em> : <em>r</em>\], and the <strong>while</strong> loop of lines 24–27 copies the remaining values of <em>R</em> back into the end of <em>A</em>\[<em>p</em> : <em>r</em>\].

<a id="b19"></a>

![Figure 2.3 The operation of the while loop in lines 8–18 in the call MERGE(A, 9, 12, 16…](../../assets/merge-redraw/i1698.svg)

Panels　[(a)](../../assets/merge-redraw/i1698-a.svg) · [(b)](../../assets/merge-redraw/i1698-b.svg) · [(c)](../../assets/merge-redraw/i1698-c.svg) · [(d)](../../assets/merge-redraw/i1698-d.svg) · [(e)](../../assets/merge-redraw/i1698-e.svg) · [(f)](../../assets/merge-redraw/i1698-f.svg) · [(g)](../../assets/merge-redraw/i1698-g.svg) · [(h)](../../assets/merge-redraw/i1698-h.svg)

<a id="b20"></a>

<strong>[Figure 2.3](clrs-2-3.md#b19)</strong> Initialization in lines 8–10 and the operation of the <strong>while</strong> loop in lines 12–18 in the call [MERGE](clrs-2-3.md#b17)(<em>A</em>, 9, 12, 16), when the subarray <em>A</em>\[9 : 16\] contains the values 〈2, 4, 6, 7, 1, 2, 3, 5〉. After allocating and copying into the arrays <em>L</em> and <em>R</em>, the array <em>L</em> contains 〈2, 4, 6, 7〉, and the array <em>R</em> contains 〈1, 2, 3, 5〉. Tan positions in <em>A</em> contain their final values, and tan positions in <em>L</em> and <em>R</em> contain values that have yet to be copied back into <em>A</em>. Taken together, the tan positions always comprise the values originally in <em>A</em>\[9 : 16\]. Blue positions in <em>A</em> contain values that will be copied over, and dark positions in <em>L</em> and <em>R</em> contain values that have already been copied back into <em>A</em>. <strong>(a)–(g)</strong> The arrays <em>A</em>, <em>L</em>, and <em>R</em>, and their respective indices <em>k</em>, <em>i</em>, and <em>j</em> prior to each iteration of the loop of lines 12–18. At the point in part (g), all values in <em>R</em> have been copied back into <em>A</em> (indicated by <em>j</em> equaling the length of <em>R</em>), and so the <strong>while</strong> loop in lines 12–18 terminates. <strong>(h)</strong> The arrays and indices at termination. The <strong>while</strong> loops of lines 20–23 and 24–27 copied back into <em>A</em> the remaining values in <em>L</em> and <em>R</em>, which are the largest values originally in <em>A</em>\[9 : 16\]. Here, lines 20–23 copied <em>L</em>\[2 : 3\] into <em>A</em>\[15 : 16\], and because all values in <em>R</em> had already been copied back into <em>A</em>, the <strong>while</strong> loop of lines 24–27 iterated 0 times. At this point, the subarray in <em>A</em>\[9 : 16\] is sorted.

> 校注　原书图 2.3(c) 将 R\[0\] 标为蓝色。此时 R\[0\] 的值 1 已写回 A\[9\]，j 已移到 1。这里按图例改为深色，与 (b)、(d) 保持一致。

<a id="b21"></a>

To see that the MERGE procedure runs in Θ(<em>n</em>) time, where <em>n</em> = <em>r</em> – <em>p</em> + 1,[<sup>13</sup>](clrs-2-notes.md#b17) observe that each of lines 1–3 and 8–10 takes constant time, and the <strong>for</strong> loops of lines 4–7 take Θ(<em>n</em><sub><em>L</em></sub> + <em>n</em><sub><em>R</em></sub>) = Θ(<em>n</em>) time.[<sup>14</sup>](clrs-2-notes.md#b18) To account for the three <strong>while</strong> loops of lines 12–18, 20–23, and 24–27, observe that each iteration of these loops copies exactly one value from <em>L</em> or <em>R</em> back into <em>A</em> and that every value is copied back into <em>A</em> exactly once. Therefore, these three loops together make a total of <em>n</em> iterations. Since each iteration of each of the three loops takes constant time, the total time spent in these three loops is Θ(<em>n</em>).

<a id="b22"></a>

We can now use the MERGE procedure as a subroutine in the merge sort algorithm. The procedure [MERGE-SORT](clrs-2-3.md#b24)(<em>A</em>, <em>p</em>, <em>r</em>) sorts the elements in the subarray <em>A</em>\[<em>p</em> : <em>r</em>\]. If <em>p</em> equals <em>r</em>, the subarray has just 1 element and is therefore already sorted. Otherwise, we must have <em>p</em> &lt; <em>r</em>, and MERGE-SORT runs the divide, conquer, and combine steps. The divide step simply computes an index <em>q</em> that partitions <em>A</em>\[<em>p</em> : <em>r</em>\] into two adjacent subarrays: <em>A</em>\[<em>p</em> : <em>q</em>\], containing ⌈<em>n</em>/2⌉ elements, and <em>A</em>\[<em>q</em> + 1 : <em>r</em>\], containing ⌊<em>n</em>/2⌋ elements.[<sup>15</sup>](clrs-2-notes.md#b19) The initial call MERGE-SORT(<em>A,</em> 1, <em>n</em>) sorts the entire array <em>A</em>\[1 : <em>n</em>\].

<a id="b23"></a>

[Figure 2.4](clrs-2-3.md#b30) illustrates the operation of the procedure for <em>n</em> = 8, showing also the sequence of divide and merge steps. The algorithm recursively divides the array down to 1-element subarrays. The combine steps merge pairs of 1-element subarrays to form sorted subarrays of length 2, merges those to form sorted subarrays of length 4, and merges those to form the final sorted subarray of length 8. If <em>n</em> is not an exact power of 2, then some divide steps create subarrays whose lengths differ by 1. (For example, when dividing a subarray of length 7, one subarray has length 4 and the other has length 3.) Regardless of the lengths of the two subarrays being merged, the time to merge a total of <em>n</em> items is Θ(<em>n</em>).

<a id="b24"></a>

```
MERGE-SORT(A, p, r)
1  if p ≥ r   // zero or one element?
2      return
3  q = ⌊(p + r)/2⌋   // midpoint of A[p : r]
4  MERGE-SORT(A, p, q)   // recursively sort A[p : q]
5  MERGE-SORT(A, q + 1, r)   // recursively sort A[q + 1 : r]
6  // Merge A[p : q] and A[q + 1 : r] into A[p : r].
7  MERGE(A, p, q, r)
```

<a id="b25"></a>

### 2.3.2 Analyzing divide-and-conquer algorithms

<a id="b26"></a>

When an algorithm contains a recursive call, you can often describe its running time by a <strong><em>recurrence equation</em></strong> or <strong><em>recurrence</em></strong>, which describes the overall running time on a problem of size <em>n</em> in terms of the running time of the same algorithm on smaller inputs. You can then use mathematical tools to solve the recurrence and provide bounds on the performance of the algorithm.

<a id="b27"></a>

A recurrence for the running time of a divide-and-conquer algorithm falls out from the three steps of the basic method. As we did for insertion sort, let <em>T</em> (<em>n</em>) be the worst-case running time on a problem of size <em>n</em>. If the problem size is small enough, say <em>n</em> &lt; <em>n</em><sub>0</sub> for some constant <em>n</em><sub>0</sub> &gt; 0, the straightforward solution takes constant time, which we write as Θ(1).[<sup>16</sup>](clrs-2-notes.md#b20) Suppose that the division of the problem yields <em>a</em> subproblems, each with size <em>n</em>/<em>b</em>, that is, 1/<em>b</em> the size of the original. For merge sort, both <em>a</em> and <em>b</em> are 2, but we’ll see other divide-and-conquer algorithms in which <em>a</em> ≠ <em>b</em>. It takes <em>T</em> (<em>n</em>/<em>b</em>) time to solve one subproblem of size <em>n</em>/<em>b</em>, and so it takes <em>aT</em> (<em>n</em>/<em>b</em>) time to solve all <em>a</em> of them. If it takes <em>D</em>(<em>n</em>) time to divide the problem into subproblems and <em>C</em>(<em>n</em>) time to combine the solutions to the subproblems into the solution to the original problem, we get the recurrence

<a id="b28"></a>

$$
T(n)=\begin{cases}\Theta(1)&\text{if }n<n_0\,,\\D(n)+aT\left(\frac{n}{b}\right)+C(n)&\text{otherwise}\,.\end{cases}
$$

<a id="b29"></a>

[Chapter 4](clrs-4.md) shows how to solve common recurrences of this form.

<a id="b30"></a>

![Figure 2.4 The operation of merge sort on the array A with length 8 that initially cont…](../../assets/merge-redraw/i1716.svg)

<a id="b31"></a>

<strong>[Figure 2.4](clrs-2-3.md#b30)</strong> The operation of [merge sort](clrs-2-3.md#b24) on the array <em>A</em> with length 8 that initially contains the sequence 〈12, 3, 7, 9, 14, 6, 11, 2〉. The indices <em>p</em>, <em>q</em>, and <em>r</em> into each subarray appear above their values. Numbers in italics indicate the order in which the MERGE-SORT and MERGE procedures are called following the initial call of MERGE-SORT(<em>A,</em> 1, 8).

<a id="b32"></a>

Sometimes, the <em>n</em>/<em>b</em> size of the divide step isn’t an integer. For example, the MERGE-SORT procedure divides a problem of size <em>n</em> into subproblems of sizes ⌈<em>n</em>/2⌉ and ⌊<em>n</em>/2⌋. Since the difference between ⌈<em>n</em>/2⌉ and ⌊<em>n</em>/2⌋ is at most 1, which for large <em>n</em> is much smaller than the effect of dividing <em>n</em> by 2, we’ll squint a little and just call them both size <em>n</em>/2. As [Chapter 4](clrs-4.md) will discuss, this simplification of ignoring floors and ceilings does not generally affect the order of growth of a solution to a divide-and-conquer recurrence.

<a id="b33"></a>

Another convention we’ll adopt is to omit a statement of the base cases of the recurrence, which we’ll also discuss in more detail in [Chapter 4](clrs-4.md).

<a id="b34"></a>

The reason is that the base cases are pretty much always <em>T</em>(<em>n</em>) = Θ(1) if <em>n</em> &lt; <em>n</em><sub>0</sub> for some constant <em>n</em><sub>0</sub> &gt; 0. That’s because the running time of an algorithm on an input of constant size is constant. We save ourselves a lot of extra writing by adopting this convention.

<a id="b35"></a>

### Analysis of merge sort

<a id="b36"></a>

Here’s how to set up the recurrence for <em>T</em> (<em>n</em>), the worst-case running time of merge sort on <em>n</em> numbers.

<a id="b37"></a>

<strong>Divide:</strong> The divide step just computes the middle of the subarray, which takes constant time. Thus, <em>D</em>(<em>n</em>) = Θ(1).

<a id="b38"></a>

<strong>Conquer:</strong> Recursively solving two subproblems, each of size <em>n</em>/2, contributes 2<em>T</em> (<em>n</em>/2) to the running time (ignoring the floors and ceilings, as we discussed).

<a id="b39"></a>

<strong>Combine:</strong> Since the MERGE procedure on an <em>n</em>-element subarray takes Θ(<em>n</em>) time, we have <em>C</em>(<em>n</em>) = Θ(<em>n</em>).

<a id="b40"></a>

When we add the functions <em>D</em>(<em>n</em>) and <em>C</em>(<em>n</em>) for the merge sort analysis, we are adding a function that is Θ(<em>n</em>) and a function that is Θ(1). This sum is a linear function of <em>n</em>. That is, it is roughly proportional to <em>n</em> when <em>n</em> is large, and so merge sort’s dividing and combining times together are Θ(<em>n</em>). Adding Θ(<em>n</em>) to the 2<em>T</em> (<em>n</em>/2) term from the conquer step gives the recurrence for the worst-case running time <em>T</em> (<em>n</em>) of merge sort:

<a id="b41"></a>

$$
T(n)=2T\left(\frac{n}{2}\right)+\Theta(n)\,.\tag{2.3}
$$

<a id="b42"></a>

[Chapter 4](clrs-4.md) presents the “master theorem,” which shows that <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>).[<sup>17</sup>](clrs-2-notes.md#b21) Compared with insertion sort, whose worst-case running time is Θ(<em>n</em><sup>2</sup>), merge sort trades away a factor of <em>n</em> for a factor of lg <em>n</em>. Because the logarithm function grows more slowly than any linear function, that’s a good trade. For large enough inputs, merge sort, with its Θ(<em>n</em> lg <em>n</em>) worst-case running time, outperforms insertion sort, whose worst-case running time is Θ(<em>n</em><sup>2</sup>).

<a id="b43"></a>

We do not need the master theorem, however, to understand intuitively why the solution to recurrence [(2.3)](clrs-2-3.md#b41) is <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>). For simplicity, assume that <em>n</em> is an exact power of 2 and that the implicit base case is <em>n</em> = 1. Then recurrence [(2.3)](clrs-2-3.md#b41) is essentially

<a id="b44"></a>

$$
T(n)=\begin{cases}c_1&\text{if }n=1\,,\\2T\left(\frac{n}{2}\right)+c_2n&\text{if }n>1\,,\end{cases}\tag{2.4}
$$

<a id="b45"></a>

where the constant <em>c</em><sub>1</sub> &gt; 0 represents the time required to solve a problem of size 1, and <em>c</em><sub>2</sub> &gt; 0 is the time per array element of the divide and combine steps.[<sup>18</sup>](clrs-2-notes.md#b22)

<a id="b46"></a>

[Figure 2.5](clrs-2-3.md#b49) illustrates one way of figuring out the solution to recurrence [(2.4)](clrs-2-3.md#b44). Part (a) of the figure shows <em>T</em> (<em>n</em>), which part (b) expands into an equivalent tree representing the recurrence. The <em>c</em><sub>2</sub><em>n</em> term denotes the cost of dividing and combining at the top level of recursion, and the two subtrees of the root are the two smaller recurrences <em>T</em> (<em>n</em>/2). Part (c) shows this process carried one step further by expanding <em>T</em> (<em>n</em>/2). The cost for dividing and combining at each of the two nodes at the second level of recursion is <em>c</em><sub>2</sub><em>n</em>/2. Continue to expand each node in the tree by breaking it into its constituent parts as determined by the recurrence, until the problem sizes get down to 1, each with a cost of <em>c</em><sub>1</sub>. Part (d) shows the resulting <strong><em>recursion tree</em></strong>.

<a id="b47"></a>

Next, add the costs across each level of the tree. The top level has total cost <em>c</em><sub>2</sub><em>n</em>, the next level down has total cost <em>c</em><sub>2</sub>(<em>n</em>/2) + <em>c</em><sub>2</sub>(<em>n</em>/2) = <em>c</em><sub>2</sub><em>n</em>, the level after that has total cost <em>c</em><sub>2</sub>(<em>n</em>/4) + <em>c</em><sub>2</sub>(<em>n</em>/4) + <em>c</em><sub>2</sub>(<em>n</em>/4) + <em>c</em><sub>2</sub>(<em>n</em>/4) = <em>c</em><sub>2</sub><em>n</em>, and so on. Each level has twice as many nodes as the level above, but each node contributes only half the cost of a node from the level above. From one level to the next, doubling and halving cancel each other out, so that the cost across each level is the same: <em>c</em><sub>2</sub><em>n</em>. In general, the level that is <em>i</em> levels below the top has 2<sup><em>i</em></sup> nodes, each contributing a cost of <em>c</em><sub>2</sub>(<em>n</em>/2<sup><em>i</em></sup>), so that the <em>i</em>th level below the top has total cost 2<sup><em>i</em></sup> · <em>c</em><sub>2</sub>(<em>n</em>/2<sup><em>i</em></sup>) = <em>c</em><sub>2</sub><em>n</em>. The bottom level has <em>n</em> nodes, each contributing a cost of <em>c</em><sub>1</sub>, for a total cost of <em>c</em><sub>1</sub><em>n</em>.

<a id="b48"></a>

The total number of levels of the recursion tree in [Figure 2.5](clrs-2-3.md#b49) is lg <em>n</em> + 1, where <em>n</em> is the number of leaves, corresponding to the input size. An informal inductive argument justifies this claim. The base case occurs when <em>n</em> = 1, in which case the tree has only 1 level. Since lg 1 = 0, we have that lg <em>n</em> + 1 gives the correct number of levels. Now assume as an inductive hypothesis that the number of levels of a recursion tree with 2<sup><em>i</em></sup> leaves is lg 2<sup><em>i</em></sup> + 1 = <em>i</em> + 1 (since for any value of <em>i</em>, we have that lg 2<sup><em>i</em></sup> = <em>i</em>). Because we assume that the input size is an exact power of 2, the next input size to consider is 2<sup><em>i</em> + 1</sup>. A tree with <em>n</em> = 2<sup><em>i</em> + 1</sup> leaves has 1 more level than a tree with 2<sup><em>i</em></sup> leaves, and so the total number of levels is (<em>i</em> + 1) + 1 = lg 2<sup><em>i</em> + 1</sup> + 1.

<a id="b49"></a>

![Figure 2.5 How to construct a recursion tree for the recurrence (2.4). Part (a) shows T…](../../assets/credA/i1734.svg)

<a id="b50"></a>

<strong>[Figure 2.5](clrs-2-3.md#b49)</strong> How to construct a recursion tree for the recurrence [(2.4)](clrs-2-3.md#b44). Part <strong>(a)</strong> shows <em>T</em> (<em>n</em>), which progressively expands in <strong>(b)–(d)</strong> to form the recursion tree. The fully expanded tree in part (d) has lg <em>n</em> + 1 levels. Each level above the leaves contributes a total cost of <em>c</em><sub>2</sub><em>n</em>, and the leaf level contributes <em>c</em><sub>1</sub><em>n</em>. The total cost, therefore, is <em>c</em><sub>2</sub><em>n</em> lg <em>n</em> + <em>c</em><sub>1</sub><em>n</em> = Θ(<em>n</em> lg <em>n</em>).

<a id="b51"></a>

To compute the total cost represented by the recurrence [(2.4)](clrs-2-3.md#b44), simply add up the costs of all the levels. The recursion tree has lg <em>n</em> + 1 levels. The levels above the leaves each cost <em>c</em><sub>2</sub><em>n</em>, and the leaf level costs <em>c</em><sub>1</sub><em>n</em>, for a total cost of <em>c</em><sub>2</sub><em>n</em> lg <em>n</em> + <em>c</em><sub>1</sub><em>n</em> = Θ(<em>n</em> lg <em>n</em>).

<a id="b52"></a>

### Exercises

<a id="b53"></a>

<strong>2.3-1</strong> Using [Figure 2.4](clrs-2-3.md#b30) as a model, illustrate the operation of merge sort on an array initially containing the sequence 〈3, 41, 52, 26, 38, 57, 9, 49〉.

<a id="b54"></a>

<strong>2.3-2</strong> The test in line 1 of the MERGE-SORT procedure reads “<strong>if</strong> <em>p</em> ≥ <em>r</em>” rather than “<strong>if</strong> <em>p</em> ≠ <em>r</em>.” If MERGE-SORT is called with <em>p</em> &gt; <em>r</em>, then the subarray <em>A</em>\[<em>p</em> : <em>r</em>\] is empty. Argue that as long as the initial call of MERGE-SORT(<em>A,</em> 1, <em>n</em>) has <em>n</em> ≥ 1, the test “<strong>if</strong> <em>p</em> ≠ <em>r</em>” suffices to ensure that no recursive call has <em>p</em> &gt; <em>r</em>.

[Solution](clrs-sup-3-s-2-3-2.md#b0) · [Manual](clrs-sup-2-s-2-3-2.md#b0)

<a id="b55"></a>

<strong>2.3-3</strong> State a loop invariant for the <strong>while</strong> loop of lines 12–18 of the MERGE procedure. Show how to use it, along with the <strong>while</strong> loops of lines 20–23 and 24–27, to prove that the MERGE procedure is correct.

[Solution](clrs-sup-3-s-2-3-3.md#b0) · [Manual](clrs-sup-2-s-2-3-3.md#b0)

<a id="b56"></a>

<strong>2.3-4</strong> Use mathematical induction to show that when <em>n</em> ≥ 2 is an exact power of 2, the solution of the recurrence

[Solution](clrs-sup-3-s-2-3-4.md#b0) · [Manual](clrs-sup-2-s-2-3-4.md#b0)

<a id="b57"></a>

$$
T(n)=\begin{cases}2&\text{if }n=2\,,\\2T\left(\frac{n}{2}\right)+n&\text{if }n>2\end{cases}
$$

<a id="b58"></a>

$$
\text{is } T(n)=n\lg n\,.
$$

<a id="b59"></a>

<strong>2.3-5</strong> You can also think of insertion sort as a recursive algorithm. In order to sort <em>A</em>\[1 : <em>n</em>\], recursively sort the subarray <em>A</em>\[1 : <em>n</em> – 1\] and then insert <em>A</em>\[<em>n</em>\] into the sorted subarray <em>A</em>\[1 : <em>n</em> – 1\]. Write pseudocode for this recursive version of insertion sort. Give a recurrence for its worst-case running time.

[Solution](clrs-sup-3-s-2-3-5.md#b0) · [Manual](clrs-sup-2-s-2-3-5.md#b0)

<a id="b60"></a>

<strong>2.3-6</strong> Referring back to the searching problem (see [Exercise 2.1-4](clrs-2-1.md#b49)), observe that if the subarray being searched is already sorted, the searching algorithm can check the midpoint of the subarray against <em>v</em> and eliminate half of the subarray from further consideration. The <strong><em>binary search</em></strong> algorithm repeats this procedure, halving the size of the remaining portion of the subarray each time. Write pseudocode, either iterative or recursive, for binary search. Argue that the worst-case running time of binary search is Θ(lg <em>n</em>).

[Solution](clrs-sup-3-s-2-3-6.md#b0) · [Manual](clrs-sup-2-s-2-3-6.md#b0)

<a id="b61"></a>

<strong>2.3-7</strong> The <strong>while</strong> loop of lines 5–7 of the INSERTION-SORT procedure in [Section 2.1](clrs-2-1.md) uses a linear search to scan (backward) through the sorted subarray <em>A</em>\[1 : <em>j</em> – 1\]. What if insertion sort used a binary search (see [Exercise 2.3-6](clrs-2-3.md#b60)) instead of a linear search? Would that improve the overall worst-case running time of insertion sort to Θ(<em>n</em> lg <em>n</em>)?

[Solution](clrs-sup-3-s-2-3-7.md#b0) · [Manual](clrs-sup-2-s-2-3-7.md#b0)

<a id="b62"></a>

<strong>2.3-8</strong> Describe an algorithm that, given a set <em>S</em> of <em>n</em> integers and another integer <em>x</em>, determines whether <em>S</em> contains two elements that sum to exactly <em>x</em>. Your algorithm should take Θ(<em>n</em> lg <em>n</em>) time in the worst case.

[Solution](clrs-sup-3-s-2-3-8.md#b0) · [Manual](clrs-sup-2-s-2-3-8.md#b0)
