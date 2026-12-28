# 26.3 Parallel merge sort

Source pages 1004–1015 · [中文](../zh/clrs-26-3.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 27.3 多线程归并排序 · 第 482 页

<a id="b0"></a>

We first saw serial merge sort in [Section 2.3.1](clrs-2-3.md#b2), and in [Section 2.3.2](clrs-2-3.md#b25) we analyzed its running time and showed it to be Θ(<em>n</em> lg <em>n</em>). Because merge sort already uses the divide-and-conquer method, it seems like a terrific candidate for implementing using fork-join parallelism.

<a id="b1"></a>

The procedure P-MERGE-SORT modifies merge sort to spawn the first recursive call. Like its serial counterpart [MERGE-SORT](clrs-2-3.md#b24), the P-MERGE-SORT procedure sorts the subarray <em>A</em>\[<em>p</em> : <em>r</em>\]. After the <strong>sync</strong> statement in line 8 ensures that the two recursive spawns in lines 5 and 7 have finished, P-MERGE-SORT calls the [P-MERGE](clrs-26-3.md#b20) procedure, a parallel merging algorithm that you don’t need to examine yet.

<a id="b2"></a>

```
P-MERGE-SORT (A, p, r)
 1  if p ≥ r   // zero or one element?
 2      return
 3  q = ⌊(p + r)/2⌋   // midpoint of A[p : r]
 4  // Recursively sort A[p : q] in parallel.
 5  spawn P-MERGE-SORT (A, p, q)
 6  // Recursively sort A[q + 1 : r] in parallel.
 7  spawn P-MERGE-SORT (A, q + 1, r)
 8  sync   // wait for spawns
 9  // Merge A[p : q] and A[q + 1 : r] into A[p : r].
10  P-MERGE (A, p, q, r)
```

<a id="b3"></a>

First, let’s use work/span analysis to get some intuition for why we need a parallel merge procedure. After all, it may seem as though there should be plenty of parallelism just by parallelizing MERGE-SORT without worrying about parallelizing the merge. But what would happen if the call to P-MERGE in line 10 of P-MERGE-SORT were replaced by a call to the serial [MERGE](clrs-2-3.md#b17) procedure? Let’s call the pseudocode so modified P-NAIVE-MERGE-SORT.

<a id="b4"></a>

Let <em>T</em><sub>1</sub>(<em>n</em>) be the (worst-case) work of P-NAIVE-MERGE-SORT on an <em>n</em>-element subarray, where <em>n</em> = <em>r</em> −<em>p</em> + 1 is the number of elements in <em>A</em>\[<em>p</em> : <em>r</em>\], and let <em>T</em><sub>∞</sub>(<em>n</em>) be the span. Because MERGE is serial with running time Θ(<em>n</em>), both its work and span are Θ(<em>n</em>). Since the serial projection of P-NAIVE-MERGE-SORT is exactly MERGE-SORT, its work is <em>T</em><sub>1</sub>(<em>n</em>) = Θ(<em>n</em> lg <em>n</em>). The two recursive calls in lines 5 and 7 run in parallel, and so its span is given by the recurrence

<a id="b5"></a>

<em>T</em><sub>∞</sub>(<em>n</em>) = <em>T</em><sub>∞</sub>(<em>n</em>/2) + Θ(<em>n</em>)<br>= Θ(<em>n</em>),

<a id="b6"></a>

by case 1 of the master theorem. Thus the parallelism of P-NAIVE-MERGE-SORT is <em>T</em><sub>1</sub>(<em>n</em>)/<em>T</em><sub>∞</sub>(<em>n</em>) = Θ(lg <em>n</em>), which is an unimpressive amount of parallelism. To sort a million elements, for example, since lg 10<sup>6</sup> ≈ 20, it might achieve linear speedup on a few processors, but it would not scale up to dozens of processors.

<a id="b7"></a>

The parallelism bottleneck in P-NAIVE-MERGE-SORT is plainly the MERGE procedure. If we asymptotically reduce the span of merging, the master theorem dictates that the span of parallel merge sort will also get smaller. When you look at the pseudocode for MERGE, it may seem that merging is inherently serial, but it’s not. We can fashion a parallel merging algorithm. The goal is to reduce the span of parallel merging asymptotically, but if we want an efficient parallel algorithm, we must ensure that the Θ(<em>n</em>) bound on work doesn’t increase.

<a id="b8"></a>

[Figure 26.6](clrs-26-3.md#b11) depicts the divide-and-conquer strategy that we’ll use in P-MERGE. The heart of the algorithm is a recursive auxiliary procedure P-MERGE-AUX that merges two sorted subarrays of an array <em>A</em> into a subarray of another array <em>B</em> in parallel. Specifically, P-MERGE-AUX merges <em>A</em>\[<em>p</em><sub>1</sub> : <em>r</em><sub>1</sub>\] and <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\] into subarray <em>B</em>\[<em>p</em><sub>3</sub> : <em>r</em><sub>3</sub>\], where <em>r</em><sub>3</sub> = <em>p</em><sub>3</sub> + (<em>r</em><sub>1</sub> − <em>p</em><sub>1</sub> + 1) + (<em>r</em><sub>2</sub> − <em>p</em><sub>2</sub> + 1) − 1 = <em>p</em><sub>3</sub> + (<em>r</em><sub>1</sub> − <em>p</em><sub>1</sub>) + (<em>r</em><sub>2</sub> − <em>p</em><sub>2</sub>) + 1.

<a id="b9"></a>

The key idea of the recursive merging algorithm in P-MERGE-AUX is to split each of the two sorted subarrays of <em>A</em> around a pivot <em>x</em>, such that all the elements in the lower part of each subarray are at most <em>x</em> and all the elements in the upper part of each subarray are at least <em>x</em>. The procedure can then recurse in parallel on two subtasks: merging the two lower parts, and merging the two upper parts. The trick is to find a pivot <em>x</em> so that the recursion is not too lopsided. We don’t want a situation such as that in [QUICKSORT](clrs-7-1.md#b5), where bad partitioning elements lead to a dramatic loss of asymptotic efficiency. We could opt to partition around a random element, as [RANDOMIZED-QUICKSORT](clrs-7-3.md#b4) does, but because the input subarrays are sorted, P-MERGE-AUX can quickly determine a pivot that always works well.

<a id="b10"></a>

Specifically, the recursive merging algorithm picks the pivot <em>x</em> as the middle element of the larger of the two input subarrays, which we can assume without loss of generality is <em>A</em>\[<em>p</em><sub>1</sub> : <em>r</em><sub>1</sub>\], since otherwise, the two subarrays can just switch roles. That is, <em>x</em> = <em>A</em>\[<em>q</em><sub>1</sub>\], where <em>q</em><sub>1</sub> = ⌊(<em>p</em><sub>1</sub> + <em>r</em><sub>1</sub>)/2⌋. Because <em>A</em>\[<em>p</em><sub>1</sub> : <em>r</em><sub>1</sub>\] is sorted, <em>x</em> is a median of the subarray elements: every element in <em>A</em>\[<em>p</em><sub>1</sub> : <em>q</em><sub>1</sub> − 1\] is no more than <em>x</em>, and every element in <em>A</em>\[<em>q</em><sub>1</sub> + 1 : <em>r</em><sub>1</sub>\] is no less than <em>x</em>. Then the algorithm finds the “split point” <em>q</em><sub>2</sub> in the smaller subarray <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\] such that all the elements in <em>A</em>\[<em>p</em><sub>2</sub> : <em>q</em><sub>2</sub>−1\] (if any) are at most <em>x</em> and all the elements in <em>A</em>\[<em>q</em><sub>2</sub> : <em>r</em><sub>2</sub>\] (if any) are at least <em>x</em>. Intuitively, the subarray <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\] would still be sorted if <em>x</em> were inserted between <em>A</em>\[<em>q</em><sub>2</sub>−1\] and <em>A</em>\[<em>q</em><sub>2</sub>\] (although the algorithm doesn’t do that). Since <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\] is sorted, a minor variant of binary search (see [Exercise 2.3-6](clrs-2-3.md#b60)) with <em>x</em> as the search key can find the split point <em>q</em><sub>2</sub> in Θ(lg <em>n</em>) time in the worst case. As we’ll see when we get to the analysis, even if <em>x</em> splits <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\] badly—<em>x</em> is either smaller than all the subarray elements or larger—we’ll still have at least 1/4 of the elements in each of the two recursive merges. Thus the larger of the recursive merges operates on at most 3/4 elements, and the recursion is guaranteed to bottom out after Θ(lg <em>n</em>) recursive calls.

<a id="b11"></a>

![Figure 26.6 The idea behind P-MERGE-AUX, which merges two sorted subarrays Ap1 : r1](../../assets/credC3/fig-147-en.svg)

<a id="b12"></a>

<strong>[Figure 26.6](clrs-26-3.md#b11)</strong> The idea behind P-MERGE-AUX, which merges two sorted subarrays <em>A</em>\[<em>p</em><sub>1</sub> : <em>r</em><sub>1</sub>\] and <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\] into the subarray <em>B</em>\[<em>p</em><sub>3</sub> : <em>r</em><sub>3</sub>\] in parallel. Letting <em>x</em> = <em>A</em>\[<em>q</em><sub>1</sub>\] (shown in yellow) be a median of <em>A</em>\[<em>p</em><sub>1</sub> : <em>r</em><sub>1</sub>\] and <em>q</em><sub>2</sub> be a place in <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\] such that <em>x</em> would fall between <em>A</em>\[<em>q</em><sub>2</sub> − 1\] and <em>A</em>\[<em>q</em><sub>2</sub>\], every element in the subarrays <em>A</em>\[<em>p</em><sub>1</sub> : <em>q</em><sub>1</sub> − 1\] and <em>A</em>\[<em>p</em><sub>2</sub> : <em>q</em><sub>2</sub> − 1\] (shown in orange) is at most <em>x</em>, and every element in the subarrays <em>A</em>\[<em>q</em><sub>1</sub> + 1 : <em>r</em><sub>1</sub>\] and <em>A</em>\[<em>q</em><sub>2</sub> + 1 : <em>r</em><sub>2</sub>\] (shown in blue) is at least <em>x</em>. To merge, compute the index <em>q</em><sub>3</sub> where <em>x</em> belongs in <em>B</em>\[<em>p</em><sub>3</sub> : <em>r</em><sub>3</sub>\], copy <em>x</em> into <em>B</em>\[<em>q</em><sub>3</sub>\], and then recursively merge <em>A</em>\[<em>p</em><sub>1</sub> : <em>q</em><sub>1</sub> − 1\] with <em>A</em>\[<em>p</em><sub>2</sub> : <em>q</em><sub>2</sub> − 1\] into <em>B</em>\[<em>p</em><sub>3</sub> : <em>q</em><sub>3</sub> − 1\] and <em>A</em>\[<em>q</em><sub>1</sub> + 1 : <em>r</em><sub>1</sub>\] with <em>A</em>\[<em>q</em><sub>2</sub> : <em>r</em><sub>2</sub>\] into <em>B</em>\[<em>q</em><sub>3</sub> + 1 : <em>r</em><sub>3</sub>\].

<a id="b13"></a>

Now let’s put these ideas into pseudocode. We start with the serial procedure [FIND-SPLIT-POINT](clrs-26-3.md#b15) (<em>A</em>, <em>p</em>, <em>r</em>, <em>x</em>), which takes as input a sorted subarray <em>A</em>\[<em>p</em> : <em>r</em>\] and a key <em>x</em>. The procedure returns a split point of <em>A</em>\[<em>p</em> : <em>r</em>\]: an index <em>q</em> in the range <em>p</em> ≤ <em>q</em> ≤ <em>r</em> + 1 such that all the elements in <em>A</em>\[<em>p</em> : <em>q</em> − 1\] (if any) are at most <em>x</em> and all the elements in <em>A</em>\[<em>q</em> : <em>r</em>\] (if any) are at least <em>x</em>.

<a id="b14"></a>

The FIND-SPLIT-POINT procedure uses binary search to find the split point. Lines 1 and 2 establish the range of indices for the search. Each time through the <strong>while</strong> loop, line 5 compares the middle element of the range with the search key <em>x</em>, and lines 6 and 7 narrow the search range to either the lower half or the upper half of the subarray, depending on the result of the test. In the end, after the range has been narrowed to a single index, line 8 returns that index as the split point.

<a id="b15"></a>

```
FIND-SPLIT-POINT (A, p, r, x)
1  low = p   // low end of search range
2  high = r + 1   // high end of search range
3  while low < high   // more than one element?
4      mid = ⌊(low + high)/2⌋   // midpoint of range
5      if x ≤ A[mid]   // is answer q ≤ mid?
6          high = mid   // narrow search to A[low : mid]
7      else low = mid + 1   // narrow search to A[mid + 1 : high]
8  return low
```

<a id="b16"></a>

Because FIND-SPLIT-POINT contains no parallelism, its span is just its serial running time, which is also its work. On a subarray <em>A</em>\[<em>p</em> : <em>r</em>\] of size <em>n</em> = <em>r</em> − <em>p</em> + 1, each iteration of the <strong>while</strong> loop halves the search range, which means that the loop terminates after Θ(lg <em>n</em>) iterations. Since each iteration takes constant time, the algorithm runs in Θ(lg <em>n</em>) (worst-case) time. Thus the procedure has work and span Θ(lg <em>n</em>).

<a id="b17"></a>

Let’s now look at the pseudocode for the parallel merging procedure [P-MERGE](clrs-26-3.md#b20). Most of the pseudocode is devoted to the recursive procedure P-MERGE-AUX. The procedure P-MERGE itself is just a “wrapper” that sets up for P-MERGE-AUX. It allocates a new array <em>B</em>\[<em>p</em> : <em>r</em>\] to hold the output of P-MERGE-AUX in line 1. It then calls P-MERGE-AUX in line 2, passing the indices of the two subarrays to be merged and providing <em>B</em> as the output destination of the merged result, starting at index <em>p</em>. After P-MERGE-AUX returns, lines 3–4 perform a parallel copy of the output <em>B</em>\[<em>p</em> : <em>r</em>\] into the subarray <em>A</em>\[<em>p</em> : <em>r</em>\], which is where P-MERGE-SORT expects it.

<a id="b18"></a>

The P-MERGE-AUX procedure is the interesting part of the algorithm. Let’s start by understanding the parameters of this recursive parallel procedure. The input array <em>A</em> and the four indices <em>p</em><sub>1</sub>, <em>r</em><sub>1</sub>, <em>p</em><sub>2</sub>, <em>r</em><sub>2</sub> specify the subarrays <em>A</em>\[<em>p</em><sub>1</sub> : <em>r</em><sub>1</sub>\] and <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\] to be merged. The array <em>B</em> and the index <em>p</em><sub>3</sub> indicate that the merged result should be stored into <em>B</em>\[<em>p</em><sub>3</sub> : <em>r</em><sub>3</sub>\], where <em>r</em><sub>3</sub> = <em>p</em><sub>3</sub> + (<em>r</em><sub>1</sub> − <em>p</em><sub>1</sub>)+ (<em>r</em><sub>2</sub> − <em>p</em><sub>2</sub>)+ 1, as we saw earlier. The end index <em>r</em><sub>3</sub> of the output subarray is not needed by the pseudocode, but it helps conceptually to name the end index, as in the comment in line 13.

<a id="b19"></a>

The procedure begins by checking the base case of the recursion and doing some bookkeeping to simplify the rest of the pseudocode. Lines 1 and 2 test whether the two subarrays are both empty, in which case the procedure returns. Line 3 checks whether the first subarray contains fewer elements than the second subarray. Since the number of elements in the first subarray is <em>r</em><sub>1</sub> − <em>p</em><sub>1</sub> + 1 and the number in the second subarray is <em>r</em><sub>2</sub> − <em>p</em><sub>2</sub> + 1, the test omits the two “+1’s.” If the first subarray is the smaller of the two, lines 4 and 5 switch the roles of the subarrays so that <em>A</em>\[<em>p</em><sub>1</sub>, <em>r</em><sub>1</sub>\] refers to the larger subarray for the balance of the procedure.

<a id="b20"></a>

```
P-MERGE (A, p, q, r)
1  let B[p : r] be a new array   // allocate scratch array
2  P-MERGE-AUX (A, p, q, q + 1, r, B, p)   // merge from A into B
3  parallel for i = p to r   // copy  B back to  A in parallel
4      A[i] = B[i]
```

<a id="b21"></a>

```
P-MERGE-AUX (A, p₁, r₁, p₂, r₂, B, p₃)
 1  if p₁ > r₁ and p₂ > r₂   // are both subarrays empty?
 2      return
 3  if r₁ − p₁ < r₂ − p₂   // second subarray bigger?
 4      exchange p₁ with p₂   // swap subarray roles
 5      exchange r₁ with r₂
 6  q₁ = ⌊(p₁ + r₁)/2⌋   // midpoint of A[p₁ : r₁]
 7  x = A[q₁]   // median of A[p₁ : r₁] is pivot x
 8  q₂ = FIND-SPLIT-POINT (A, p₂, r₂, x)   // split A[p₂ : r₂] around x
 9  q₃ = p₃ + (q₁ − p₁) + (q₂ − p₂)   // where x belongs in B …
10  B[q₃] = x   // … put it there
11  // Recursively merge A[p₁ : q₁ − 1] and A[p₂ : q₂ − 1] into B[p₃ : q₃ − 1].
12  spawn P-MERGE-AUX (A, p₁, q₁ − 1, p₂, q₂ − 1, B, p₃)
13  // Recursively merge A[q₁ + 1 : r₁] and A[q₂ : r₂] into B[q₃ + 1 : r₃].
14  spawn P-MERGE-AUX (A, q₁ + 1, r₁, q₂, r₂, B, q₃ + 1)
15  sync   // wait for spawns
```

<a id="b22"></a>

We’re now at the crux of P-MERGE-AUX: implementing the parallel divide-and-conquer strategy. As we continue our pseudocode walk, you may find it helpful to refer again to [Figure 26.6](clrs-26-3.md#b11).

<a id="b23"></a>

First the divide step. Line 6 computes the midpoint <em>q</em><sub>1</sub> of <em>A</em>\[<em>p</em><sub>1</sub> : <em>r</em><sub>1</sub>\], which indexes a median <em>x</em> = <em>A</em>\[<em>q</em><sub>1</sub>\] of this subarray to be used as the pivot, and line 7 determines <em>x</em> itself. Next, line 8 uses the FIND-SPLIT-POINT procedure to find the index <em>q</em><sub>2</sub> in <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\] such that all elements in <em>A</em>\[<em>p</em><sub>2</sub> : <em>q</em><sub>2</sub> − 1\] are at most <em>x</em> and all the elements in <em>A</em>\[<em>q</em><sub>2</sub> : <em>r</em><sub>2</sub>\] are at least <em>x</em>. Line 9 computes the index <em>q</em><sub>3</sub> of the element that divides the output subarray <em>B</em>\[<em>p</em><sub>3</sub> : <em>r</em><sub>3</sub>\] into <em>B</em>\[<em>p</em><sub>3</sub> : <em>q</em><sub>3</sub> − 1\] and <em>B</em>\[<em>q</em><sub>3</sub> + 1 : <em>r</em><sub>3</sub>\], and then line 10 puts <em>x</em> directly into <em>B</em>\[<em>q</em><sub>3</sub>\], which is where it belongs in the output.

<a id="b24"></a>

Next is the conquer step, which is where the parallel recursion occurs. Lines 12 and 14 each spawn P-MERGE-AUX to recursively merge from <em>A</em> into <em>B</em>, the first to merge the smaller elements and the second to merge the larger elements. The <strong>sync</strong> statement in line 15 ensures that the subproblems finish before the procedure returns.

<a id="b25"></a>

There is no combine step, as <em>B</em>\[<em>p</em> : <em>r</em>\] already contains the correct sorted output.

<a id="b26"></a>

### Work/span analysis of parallel merging

<a id="b27"></a>

Let’s first analyze the worst-case span <em>T</em><sub>∞</sub>(<em>n</em>) of P-MERGE-AUX on input subarrays that together contain a total of <em>n</em> elements. The call to FIND-SPLIT-POINT in line 8 contributes Θ(lg <em>n</em>) to the span in the worst case, and the procedure performs at most a constant amount of additional serial work outside of the two recursive spawns in lines 12 and 14.

<a id="b28"></a>

Because the two recursive spawns operate logically in parallel, only one of them contributes to the overall worst-case span. We claimed earlier that neither recursive invocation ever operates on more than 3<em>n</em>/4 elements. Let’s see why. Let <em>n</em><sub>1</sub> = <em>r</em><sub>1</sub> − <em>p</em><sub>1</sub> + 1 and <em>n</em><sub>2</sub> = <em>r</em><sub>2</sub> − <em>p</em><sub>2</sub> + 1, where <em>n</em> = <em>n</em><sub>1</sub> + <em>n</em><sub>2</sub>, be the sizes of the two subarrays when line 6 starts executing, that is, after we have established that <em>n</em><sub>2</sub> ≤ <em>n</em><sub>1</sub> by swapping the roles of the two subarrays, if necessary. Since the pivot <em>x</em> is a median of of <em>A</em>\[<em>p</em><sub>1</sub> : <em>r</em><sub>1</sub>\], in the worst case, a recursive merge involves at most <em>n</em><sub>1</sub>/2 elements of <em>A</em>\[<em>p</em><sub>1</sub> : <em>r</em><sub>1</sub>\], but it might involve all <em>n</em><sub>2</sub> of the elements of <em>A</em>\[<em>p</em><sub>2</sub> : <em>r</em><sub>2</sub>\]. Thus we can bound the number of elements involved in a recursive invocation of P-MERGE-AUX by

<a id="b29"></a>

<em>n</em><sub>1</sub>/2 + <em>n</em><sub>2</sub> = (2<em>n</em><sub>1</sub> + 4<em>n</em><sub>2</sub>)/4<br>≤ (3<em>n</em><sub>1</sub> + 3<em>n</em><sub>2</sub>)/4 (since <em>n</em><sub>2</sub> ≤ <em>n</em><sub>1</sub>)<br>= 3<em>n</em>/4,

<a id="b30"></a>

proving the claim.

<a id="b31"></a>

The worst-case span of P-MERGE-AUX can therefore be described by the following recurrence:

<a id="b32"></a>

T<sub>∞</sub>(n) = T<sub>∞</sub>(3n/4) + Θ(lg n) :  (26.7)

<a id="b33"></a>

Because this recurrence falls under case 2 of the master theorem with <em>k</em> = 1, its solution is <em>T</em><sub>∞</sub>(<em>n</em>) = Θ(lg <sup>2</sup> <em>n</em>).

<a id="b34"></a>

Now let’s verify that the work <em>T</em><sub>1</sub>(<em>n</em>) of P-MERGE-AUX on <em>n</em> elements is linear. A lower bound of Ω(<em>n</em>) is straightforward, since each of the <em>n</em> elements is copied from array <em>A</em> to array <em>B</em>. We’ll show that <em>T</em><sub>1</sub>(<em>n</em>) = <em>O</em>(<em>n</em>) by deriving a recurrence for the worst-case work. The binary search in line 8 costs Θ(lg <em>n</em>) in the worst case, which dominates the other work outside of the recursive spawns. For the recursive spawns, observe that although lines 12 and 14 might merge different numbers of elements, the two recursive spawns together merge at most <em>n</em> − 1 elements (since <em>x</em> = <em>A</em>\[<em>q</em>\] is not merged). Moreover, as we saw when analyzing the span, a recursive spawn operates on at most 3<em>n</em>/4 elements. We therefore obtain the recurrence

<a id="b35"></a>

T<sub>1</sub>(n) = T<sub>1</sub>(αn) + T<sub>1</sub>((1 − α)n) + Θ(lg n),  (26.8)

<a id="b36"></a>

where <em>α</em> lies in the range 1/4 ≤ <em>α</em> ≤ 3/4. The value of <em>α</em> can vary from one recursive invocation to another.

<a id="b37"></a>

We’ll use the substitution method (see [Section 4.3](clrs-4-3.md)) to prove that the above recurrence (26.8) has solution <em>T</em><sub>1</sub>(<em>n</em>) = <em>O</em>(<em>n</em>). (You could also use the Akra-Bazzi method from [Section 4.7](clrs-4-7.md).) Assume that <em>T</em><sub>1</sub>(<em>n</em>) ≤ <em>c</em><sub>1</sub><em>n</em> − <em>c</em><sub>2</sub> lg <em>n</em> for some positive constants <em>c</em><sub>1</sub> and <em>c</em><sub>2</sub>. Using the properties of logarithms on pages 66–67—in particular, to deduce that lg <em>α</em> + lg(1 − <em>α</em>) = −Θ(1)—substitution yields

<a id="b38"></a>

<em>T</em><sub>1</sub>(<em>n</em>) ≤ (<em>c</em><sub>1</sub><em>αn</em> − <em>c</em><sub>2</sub> lg(<em>αn</em>)) + (<em>c</em><sub>1</sub>(1 − <em>α</em>)<em>n</em> − <em>c</em><sub>2</sub> lg((1 − <em>α</em>)<em>n</em>)) + Θ(lg <em>n</em>) = <em>c</em><sub>1</sub>(<em>α</em> + (1 − <em>α</em>))<em>n</em> − <em>c</em><sub>2</sub>(lg(<em>αn</em>) + lg((1 − <em>α</em>)<em>n</em>)) + Θ(lg <em>n</em>) = <em>c</em><sub>1</sub><em>n</em> − <em>c</em><sub>2</sub>(lg <em>α</em> + lg <em>n</em> + lg(1 − <em>α</em>) + lg <em>n</em>) + Θ(lg <em>n</em>) = <em>c</em><sub>1</sub><em>n</em> − <em>c</em><sub>2</sub> lg <em>n</em> − <em>c</em><sub>2</sub>(lg <em>n</em> + lg <em>α</em> + lg(1 − <em>α</em>)) + Θ(lg <em>n</em>) = <em>c</em><sub>1</sub><em>n</em> − <em>c</em><sub>2</sub> lg <em>n</em> − <em>c</em><sub>2</sub>(lg <em>n</em> − Θ(1)) + Θ(lg <em>n</em>) ≤ <em>c</em><sub>1</sub><em>n</em> − <em>c</em><sub>2</sub> lg <em>n</em>, if we choose <em>c</em><sub>2</sub> large enough that the <em>c</em><sub>2</sub>(lg <em>n</em> − Θ(1)) term dominates the Θ(lg <em>n</em>) term for sufficiently large <em>n</em>. Furthermore, we can choose <em>c</em><sub>1</sub> large enough to satisfy the implied Θ(1) base cases of the recurrence, completing the induction. The lower and upper bounds of Ω(<em>n</em>) and <em>O</em>(<em>n</em>) give <em>T</em><sub>1</sub>(<em>n</em>) = Θ(<em>n</em>), asymptotically the same work as for serial merging.

<a id="b39"></a>

The execution of the pseudocode in the P-MERGE procedure itself does not add asymptotically to the work and span of P-MERGE-AUX. The <strong>parallel for</strong> loop in lines 3–4 has Θ(lg <em>n</em>) span due to the loop control, and each iteration runs in constant time. Thus the Θ(lg<sup>2</sup><em>n</em>) span of P-MERGE-AUX dominates, yielding Θ(lg<sup>2</sup><em>n</em>) span overall for P-MERGE. The <strong>parallel for</strong> loop contains Θ(<em>n</em>) work, matching the asymptotic work of P-MERGE-AUX and yielding Θ(<em>n</em>) work overall for P-MERGE.

<a id="b40"></a>

### Analysis of parallel merge sort

<a id="b41"></a>

The “heavy lifting” is done. Now that we have determined the work and span of P-MERGE, we can analyze P-MERGE-SORT. Let <em>T</em><sub>1</sub>(<em>n</em>) and <em>T</em><sub>∞</sub>(<em>n</em>) be the work and span, respectively, of P-MERGE-SORT on an array of <em>n</em> elements. The call to P-MERGE in line 10 of P-MERGE-SORT dominates the costs of lines 1–3, for both work and span. Thus we obtain the recurrence

<a id="b42"></a>

<em>T</em><sub>1</sub>(<em>n</em>) = 2<em>T</em><sub>1</sub>(<em>n</em>/2) + Θ(<em>n</em>)

<a id="b43"></a>

for the work of P-MERGE-SORT, and we obtain the recurrence

<a id="b44"></a>

<em>T</em><sub>∞</sub>(<em>n</em>) = <em>T</em><sub>∞</sub>(<em>n</em>/2) + Θ(lg<sup>2</sup> <em>n</em>)

<a id="b45"></a>

for its span. The work recurrence has solution <em>T</em><sub>1</sub>(<em>n</em>) = Θ(<em>n</em> lg <em>n</em>) by case 2 of the master theorem with <em>k</em> = 0. The span recurrence has solution <em>T</em><sub>∞</sub> (<em>n</em>) = Θ(lg<sup>3</sup> <em>n</em>), also by case 2 of the master theorem, but with <em>k</em> = 2.

<a id="b46"></a>

Parallel merging gives P-MERGE-SORT a parallelism advantage over P-NAIVE-MERGE-SORT. The parallelism of P-NAIVE-MERGE-SORT, which calls the serial MERGE procedure, is only Θ(lg <em>n</em>). For P-MERGE-SORT, the parallelism is

<a id="b47"></a>

<em>T</em><sub>1</sub>(<em>n</em>)/<em>T</em><sub>∞</sub>(<em>n</em>) = Θ(<em>n</em> lg <em>n</em>)/Θ(lg<sup>3</sup> <em>n</em>)<br>= Θ(<em>n</em>/lg<sup>2</sup> <em>n</em>),

<a id="b48"></a>

which is much better, both in theory and in practice. A good implementation in practice would sacrifice some parallelism by coarsening the base case in order to reduce the constants hidden by the asymptotic notation. For example, you could switch to an efficient serial sort, perhaps quicksort, when the number of elements to be sorted is sufficiently small.

<a id="b49"></a>

### Exercises

<a id="b50"></a>

<strong>26.3-1</strong> Explain how to coarsen the base case of P-MERGE.

<a id="b51"></a>

<strong>26.3-2</strong> Instead of finding a median element in the larger subarray, as P-MERGE does, suppose that the merge procedure finds a median of all the elements in the two sorted subarrays using the result of [Exercise 9.3-10](clrs-9-3.md#b45).

<a id="b52"></a>

Give pseudocode for an efficient parallel merging procedure that uses this median-finding procedure. Analyze your algorithm.

<a id="b53"></a>

<strong>26.3-3</strong> Give an efficient parallel algorithm for partitioning an array around a pivot, as is done by the [PARTITION](clrs-7-1.md#b9) procedure. You need not partition the array in place. Make your algorithm as parallel as possible. Analyze your algorithm. (<em>Hint:</em> You might need an auxiliary array and might need to make more than one pass over the input elements.)

<a id="b54"></a>

<strong>26.3-4</strong> Give a parallel version of [FFT](clrs-30-2.md#b57). Make your implementation as parallel as possible. Analyze your algorithm.

<a id="b55"></a>

<strong>★ 26.3-5</strong> Show how to parallelize SELECT from [Section 9.3](clrs-9-3.md). Make your implementation as parallel as possible. Analyze your algorithm.
