# 7.1 Description of quicksort

Source pages 256–261 · [中文](../zh/clrs-7-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-7-2.md#b0) · [Manual](clrs-sup-2-l-7-2.md#b0)

参校 · 中文第 3 版 · 7.1 快速排序的描述 · 第 109 页

<a id="b0"></a>

Quicksort, like merge sort, applies the divide-and-conquer method introduced in [Section 2.3.1](clrs-2-3.md#b2). Here is the three-step divide-and-conquer process for sorting a subarray <em>A</em>\[<em>p</em> : <em>r</em>\]:

<a id="b1"></a>

<strong>Divide</strong> by partitioning (rearranging) the array <em>A</em>\[<em>p</em> : <em>r</em>\] into two (possibly empty) subarrays <em>A</em>\[<em>p</em> : <em>q</em> – 1\] (the <strong><em>low side</em></strong>) and <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] (the <strong><em>high side</em></strong>) such that each element in the low side of the partition is less than or equal to the <strong><em>pivot</em></strong> <em>A</em>\[<em>q</em>\], which is, in turn, less than or equal to each element in the high side. Compute the index <em>q</em> of the pivot as part of this partitioning procedure.

<a id="b2"></a>

<strong>Conquer</strong> by calling quicksort recursively to sort each of the subarrays <em>A</em>\[<em>p</em> : <em>q</em> – 1\] and <em>A</em>\[<em>q</em> + 1 : <em>r</em>\].

<a id="b3"></a>

<strong>Combine</strong> by doing nothing: because the two subarrays are already sorted, no work is needed to combine them. All elements in <em>A</em>\[<em>p</em> : <em>q</em> – 1\] are sorted and less than or equal to <em>A</em>\[<em>q</em>\], and all elements in <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] are sorted and greater than or equal to the pivot <em>A</em>\[<em>q</em>\]. The entire subarray <em>A</em>\[<em>p</em> : <em>r</em>\] cannot help but be sorted!

<a id="b4"></a>

The QUICKSORT procedure implements quicksort. To sort an entire <em>n</em>-element array <em>A</em>\[1 : <em>n</em>\], the initial call is QUICKSORT (<em>A</em>, 1, <em>n</em>).

<a id="b5"></a>

```
QUICKSORT(A, p, r)
1  if p < r
2      // Partition the subarray around the pivot, which ends up in A[q].
3      q = PARTITION(A, p, r)
4      QUICKSORT(A, p, q – 1)   // recursively sort the low side
5      QUICKSORT(A, q + 1, r)   // recursively sort the high side
```

<a id="b6"></a>

### Partitioning the array

<a id="b7"></a>

The key to the algorithm is the [PARTITION](clrs-7-1.md#b9) procedure, which rearranges the subarray <em>A</em>\[<em>p</em> : <em>r</em>\] in place, returning the index of the dividing point between the two sides of the partition.

<a id="b8"></a>

[Figure 7.1](clrs-7-1.md#b18) shows how PARTITION works on an 8-element array. PARTITION always selects the element <em>x</em> = <em>A</em>\[<em>r</em>\] as the pivot. As the procedure runs, each element falls into exactly one of four regions, some of which may be empty. At the start of each iteration of the <strong>for</strong> loop in lines 3–6, the regions satisfy certain properties, shown in [Figure 7.2](clrs-7-1.md#b21). We state these properties as a loop invariant:

<a id="b9"></a>

```
PARTITION(A, p, r)
1  x = A[r]   // the pivot
2  i = p – 1   // highest index into the low side
3  for j = p to r – 1   // process each element other than the pivot
4      if A[j] ≤ x   // does this element belong on the low side?
5          i = i + 1   // index of a new slot in the low side
6          exchange A[i] with A[j]   // put this element there
7  exchange A[i + 1] with A[r]   // pivot goes just to the right of the low side
8  return i + 1   // new index of the pivot
```

<a id="b10"></a>

> At the beginning of each iteration of the loop of lines 3–6, for any array index <em>k</em>, the following conditions hold:

<a id="b11"></a>

1\. if <em>p</em> ≤ <em>k</em> ≤ <em>i</em>, then <em>A</em>\[<em>k</em>\] ≤ <em>x</em> (the tan region of [Figure 7.2](clrs-7-1.md#b21));

<a id="b12"></a>

2\. if <em>i</em> + 1 ≤ <em>k</em> ≤ <em>j</em> – 1, then <em>A</em>\[<em>k</em>\] &gt; <em>x</em> (the blue region);

<a id="b13"></a>

3\. if <em>k</em> = <em>r</em>, then <em>A</em>\[<em>k</em>\] = <em>x</em> (the yellow region).

<a id="b14"></a>

We need to show that this loop invariant is true prior to the first iteration, that each iteration of the loop maintains the invariant, that the loop terminates, and that correctness follows from the invariant when the loop terminates.

<a id="b15"></a>

<strong>Initialization:</strong> Prior to the first iteration of the loop, we have <em>i</em> = <em>p</em> – 1 and <em>j</em> = <em>p</em>. Because no values lie between <em>p</em> and <em>i</em> and no values lie between <em>i</em> + 1 and <em>j</em> – 1, the first two conditions of the loop invariant are trivially satisfied. The assignment in line 1 satisfies the third condition.

<a id="b16"></a>

<strong>Maintenance:</strong> As [Figure 7.3](clrs-7-1.md#b23) shows, we consider two cases, depending on the outcome of the test in line 4. [Figure 7.3](clrs-7-1.md#b23)(a) shows what happens when <em>A</em>\[<em>j</em>\] &gt; <em>x</em>: the only action in the loop is to increment <em>j</em>. After <em>j</em> has been incremented, the second condition holds for <em>A</em>\[<em>j</em> – 1\] and all other entries remain unchanged. [Figure 7.3](clrs-7-1.md#b23)(b) shows what happens when <em>A</em>\[<em>j</em>\] ≤ <em>x</em>: the loop increments <em>i</em>, swaps <em>A</em>\[<em>i</em>\] and <em>A</em>\[<em>j</em>\], and then increments <em>j</em>. Because of the swap, we now have that <em>A</em>\[<em>i</em>\] ≤ <em>x</em>, and condition 1 is satisfied. Similarly, we also have that <em>A</em>\[<em>j</em> – 1\] &gt; <em>x</em>, since the item that was swapped into <em>A</em>\[<em>j</em> – 1\] is, by the loop invariant, greater than <em>x</em>.

<a id="b17"></a>

<strong>Termination:</strong> Since the loop makes exactly <em>r</em> – <em>p</em> iterations, it terminates, whereupon <em>j</em> = <em>r</em>. At that point, the unexamined subarray <em>A</em>\[<em>j</em> : <em>r</em> – 1\] is empty, and every entry in the array belongs to one of the other three sets described by the invariant. Thus, the values in the array have been partitioned into three sets: those less than or equal to <em>x</em> (the low side), those greater than <em>x</em> (the high side), and a singleton set containing <em>x</em> (the pivot).

<a id="b18"></a>

<table><tbody><tr><td></td><th scope="col"><i>i</i></th><th scope="col"><i>p,j</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>r</i></th></tr><tr><th scope="row">(a)</th><td></td><td>2</td><td>8</td><td>7</td><td>1</td><td>3</td><td>5</td><td>6</td><td>4</td></tr><tr><td colspan="10"></td></tr><tr><td></td><th scope="col"><i></i></th><th scope="col"><i>p,i</i></th><th scope="col"><i>j</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>r</i></th></tr><tr><th scope="row">(b)</th><td></td><td>2</td><td>8</td><td>7</td><td>1</td><td>3</td><td>5</td><td>6</td><td>4</td></tr><tr><td colspan="10"></td></tr><tr><td></td><th scope="col"><i></i></th><th scope="col"><i>p,i</i></th><th scope="col"><i></i></th><th scope="col"><i>j</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>r</i></th></tr><tr><th scope="row">(c)</th><td></td><td>2</td><td>8</td><td>7</td><td>1</td><td>3</td><td>5</td><td>6</td><td>4</td></tr><tr><td colspan="10"></td></tr><tr><td></td><th scope="col"><i></i></th><th scope="col"><i>p,i</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>j</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>r</i></th></tr><tr><th scope="row">(d)</th><td></td><td>2</td><td>8</td><td>7</td><td>1</td><td>3</td><td>5</td><td>6</td><td>4</td></tr><tr><td colspan="10"></td></tr><tr><td></td><th scope="col"><i></i></th><th scope="col"><i>p</i></th><th scope="col"><i>i</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>j</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>r</i></th></tr><tr><th scope="row">(e)</th><td></td><td>2</td><td>1</td><td>7</td><td>8</td><td>3</td><td>5</td><td>6</td><td>4</td></tr><tr><td colspan="10"></td></tr><tr><td></td><th scope="col"><i></i></th><th scope="col"><i>p</i></th><th scope="col"><i></i></th><th scope="col"><i>i</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>j</i></th><th scope="col"><i></i></th><th scope="col"><i>r</i></th></tr><tr><th scope="row">(f)</th><td></td><td>2</td><td>1</td><td>3</td><td>8</td><td>7</td><td>5</td><td>6</td><td>4</td></tr><tr><td colspan="10"></td></tr><tr><td></td><th scope="col"><i></i></th><th scope="col"><i>p</i></th><th scope="col"><i></i></th><th scope="col"><i>i</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>j</i></th><th scope="col"><i>r</i></th></tr><tr><th scope="row">(g)</th><td></td><td>2</td><td>1</td><td>3</td><td>8</td><td>7</td><td>5</td><td>6</td><td>4</td></tr><tr><td colspan="10"></td></tr><tr><td></td><th scope="col"><i></i></th><th scope="col"><i>p</i></th><th scope="col"><i></i></th><th scope="col"><i>i</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>r</i></th></tr><tr><th scope="row">(h)</th><td></td><td>2</td><td>1</td><td>3</td><td>8</td><td>7</td><td>5</td><td>6</td><td>4</td></tr><tr><td colspan="10"></td></tr><tr><td></td><th scope="col"><i></i></th><th scope="col"><i>p</i></th><th scope="col"><i></i></th><th scope="col"><i>i</i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i></i></th><th scope="col"><i>r</i></th></tr><tr><th scope="row">(i)</th><td></td><td>2</td><td>1</td><td>3</td><td>4</td><td>7</td><td>5</td><td>6</td><td>8</td></tr></tbody></table>

<a id="b19"></a>

<strong>[Figure 7.1](clrs-7-1.md#b18)</strong> The operation of PARTITION on a sample array. Array entry <em>A</em>\[<em>r</em>\] becomes the pivot element <em>x</em>. Tan array elements all belong to the low side of the partition, with values at most <em>x</em>. Blue elements belong to the high side, with values greater than <em>x</em>. White elements have not yet been put into either side of the partition, and the yellow element is the pivot <em>x</em>. <strong>(a)</strong> The initial array and variable settings. None of the elements have been placed into either side of the partition. <strong>(b)</strong> The value 2 is “swapped with itself” and put into the low side. <strong>(c)–(d)</strong> The values 8 and 7 are placed into to high side. <strong>(e)</strong> The values 1 and 8 are swapped, and the low side grows. <strong>(f)</strong> The values 3 and 7 are swapped, and the low side grows. <strong>(g)–(h)</strong> The high side of the partition grows to include 5 and 6, and the loop terminates. <strong>(i)</strong> Line 7 swaps the pivot element so that it lies between the two sides of the partition, and line 8 returns the pivot’s new index.

<a id="b20"></a>

The final two lines of PARTITION finish up by swapping the pivot with the leftmost element greater than <em>x</em>, thereby moving the pivot into its correct place in the partitioned array, and then returning the pivot’s new index. The output of PARTITION now satisfies the specifications given for the divide step. In fact, it satisfies a slightly stronger condition: after line 3 of QUICKSORT, <em>A</em>\[<em>q</em>\] is strictly less than every element of <em>A</em>\[<em>q</em> + 1 : <em>r</em>\].

<a id="b21"></a>

![Figure 7.2 The four regions maintained by the procedure PARTITION on a subarray Ap : r…](../../assets/credA/i4524.svg)

<a id="b22"></a>

<strong>[Figure 7.2](clrs-7-1.md#b21)</strong> The four regions maintained by the procedure PARTITION on a subarray <em>A</em>\[<em>p</em> : <em>r</em>\]. The tan values in <em>A</em>\[<em>p</em> : <em>i</em>\] are all less than or equal to <em>x</em>, the blue values in <em>A</em>\[<em>i</em> + 1 : <em>j</em> – 1\] are all greater than <em>x</em>, the white values in <em>A</em>\[<em>j</em> : <em>r</em> – 1\] have unknown relationships to <em>x</em>, and <em>A</em>\[<em>r</em>\] = <em>x</em>.

<a id="b23"></a>

![Figure 7.3 The two cases for one iteration of procedure PARTITION. (a) If Aj > x, the…](../../assets/credA/i4525.svg)

<a id="b24"></a>

<strong>[Figure 7.3](clrs-7-1.md#b23)</strong> The two cases for one iteration of procedure PARTITION. <strong>(a)</strong> If <em>A</em>\[<em>j</em>\] &gt; <em>x</em>, the only action is to increment <em>j</em>, which maintains the loop invariant. <strong>(b)</strong> If <em>A</em>\[<em>j</em>\] ≤ <em>x</em>, index <em>i</em> is incremented, <em>A</em>\[<em>i</em>\] and <em>A</em>\[<em>j</em>\] are swapped, and then <em>j</em> is incremented. Again, the loop invariant is maintained.

<a id="b25"></a>

[Exercise 7.1-3](clrs-7-1.md#b29) asks you to show that the running time of PARTITION on a subarray <em>A</em>\[<em>p</em> : <em>r</em>\] of <em>n</em> = <em>r</em> – <em>p</em> + 1 elements is Θ(<em>n</em>).

<a id="b26"></a>

### Exercises

<a id="b27"></a>

<strong>7.1-1</strong> Using [Figure 7.1](clrs-7-1.md#b18) as a model, illustrate the operation of PARTITION on the array <em>A</em> = 〈13, 19, 9, 5, 12, 8, 7, 4, 21, 2, 6, 11〉.

<a id="b28"></a>

<strong>7.1-2</strong> What value of <em>q</em> does PARTITION return when all elements in the subarray <em>A</em>\[<em>p</em> : <em>r</em>\] have the same value? Modify PARTITION so that <em>q</em> = ⌊(<em>p</em> + <em>r</em>)/2⌋ when all elements in the subarray <em>A</em>\[<em>p</em> : <em>r</em>\] have the same value.

[Solution](clrs-sup-3-s-7-1-2.md#b0) · [Manual](clrs-sup-2-s-7-1-2.md#b0)

<a id="b29"></a>

<strong>7.1-3</strong> Give a brief argument that the running time of PARTITION on a subarray of size <em>n</em> is Θ(<em>n</em>).

[Solution](clrs-sup-3-s-7-1-3.md#b0) · [Manual](clrs-sup-2-s-7-1-3.md#b0)

<a id="b30"></a>

<strong>7.1-4</strong> Modify QUICKSORT to sort into monotonically decreasing order.

[Solution](clrs-sup-3-s-7-1-4.md#b0) · [Manual](clrs-sup-2-s-7-1-4.md#b0)
