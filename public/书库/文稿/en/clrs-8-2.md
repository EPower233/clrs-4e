# 8.2 Counting sort

Source pages 288–292 · [中文](../zh/clrs-8-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-8-3.md#b1) · [Manual](clrs-sup-2-l-8-3.md#b1)

参校 · 中文第 3 版 · 8.2 计数排序 · 第 122 页

<a id="b0"></a>

<strong><em>Counting sort</em></strong> assumes that each of the <em>n</em> input elements is an integer in the range 0 to <em>k</em>, for some integer <em>k</em>. It runs in Θ(<em>n</em> + <em>k</em>) time, so that when <em>k</em> = <em>O</em>(<em>n</em>), counting sort runs in Θ(<em>n</em>) time.

<a id="b1"></a>

Counting sort first determines, for each input element <em>x</em>, the number of elements less than or equal to <em>x</em>. It then uses this information to place element <em>x</em> directly into its position in the output array. For example, if 17 elements are less than or equal to <em>x</em>, then <em>x</em> belongs in output position 17. We must modify this scheme slightly to handle the situation in which several elements have the same value, since we do not want them all to end up in the same position.

<a id="b2"></a>

The [COUNTING-SORT](clrs-8-2.md#b3) procedure takes as input an array <em>A</em>\[1 : <em>n</em>\], the size <em>n</em> of this array, and the limit <em>k</em> on the nonnegative integer values in <em>A</em>. It returns its sorted output in the array <em>B</em>\[1 : <em>n</em>\] and uses an array <em>C</em> \[0 : <em>k</em>\] for temporary working storage.

<a id="b3"></a>

```
COUNTING-SORT(A, n, k)
 1  let B[1 : n] and C [0 : k] be new arrays
 2  for i = 0 to k
 3      C [i] = 0
 4  for j = 1 to n
 5      C [A[j]] = C [A[j]] + 1
 6  // C [i] now contains the number of elements equal to i.
 7  for i = 1 to k
 8      C [i] = C [i] + C [i – 1]
 9  // C [i] now contains the number of elements less than or equal to i.
10  // Copy A to B, starting from the end of A.
11  for j = n downto 1
12      B[C [A[j]]] = A[j]
13      C [A[j]] = C [A[j]] – 1   // to handle duplicate values
14  return B
```

<a id="b4"></a>

[Figure 8.2](clrs-8-2.md#b8) illustrates counting sort. After the <strong>for</strong> loop of lines 2–3 initializes the array <em>C</em> to all zeros, the <strong>for</strong> loop of lines 4–5 makes a pass over the array <em>A</em> to inspect each input element. Each time it finds an input element whose value is <em>i</em>, it increments <em>C</em> \[<em>i</em>\]. Thus, after line 5, <em>C</em> \[<em>i</em>\] holds the number of input elements equal to <em>i</em> for each integer <em>i</em> = 0, 1, … , <em>k</em>. Lines 7–8 determine for each <em>i</em> = 0, 1, … , <em>k</em> how many input elements are less than or equal to <em>i</em> by keeping a running sum of the array <em>C</em>.

<a id="b5"></a>

Finally, the <strong>for</strong> loop of lines 11–13 makes another pass over <em>A</em>, but in reverse, to place each element <em>A</em>\[<em>j</em>\] into its correct sorted position in the output array <em>B</em>. If all <em>n</em> elements are distinct, then when line 11 is first entered, for each <em>A</em>\[<em>j</em>\], the value <em>C</em> \[<em>A</em>\[<em>j</em>\]\] is the correct final position of <em>A</em>\[<em>j</em>\] in the output array, since there are <em>C</em> \[<em>A</em>\[<em>j</em>\]\] elements less than or equal to <em>A</em>\[<em>j</em>\]. Because the elements might not be distinct, the loop decrements <em>C</em> \[<em>A</em>\[<em>j</em>\]\] each time it places a value <em>A</em>\[<em>j</em>\] into <em>B</em>. Decrementing <em>C</em> \[<em>A</em>\[<em>j</em>\]\] causes the previous element in <em>A</em> with a value equal to <em>A</em>\[<em>j</em>\], if one exists, to go to the position immediately before <em>A</em>\[<em>j</em>\] in the output array <em>B</em>.

<a id="b6"></a>

How much time does counting sort require? The <strong>for</strong> loop of lines 2–3 takes Θ(<em>k</em>) time, the <strong>for</strong> loop of lines 4–5 takes Θ(<em>n</em>) time, the <strong>for</strong> loop of lines 7–8 takes Θ(<em>k</em>) time, and the <strong>for</strong> loop of lines 11–13 takes Θ(<em>n</em>) time. Thus, the overall time is Θ(<em>k</em> + <em>n</em>). In practice, we usually use counting sort when we have <em>k</em> = <em>O</em>(<em>n</em>), in which case the running time is Θ(<em>n</em>).

<a id="b7"></a>

Counting sort can beat the lower bound of Ω(<em>n</em> lg <em>n</em>) proved in [Section 8.1](clrs-8-1.md) because it is not a comparison sort. In fact, no comparisons between input elements occur anywhere in the code. Instead, counting sort uses the actual values of the elements to index into an array. The Ω(<em>n</em> lg <em>n</em>) lower bound for sorting does not apply when we depart from the comparison sort model.

<a id="b8"></a>

|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| <em>A</em> | 2 | 5 | 3 | 0 | 2 | 3 | 0 | 3 |



|   | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| <em>C</em> | 2 | 0 | 1 | 3 | 0 | 1 |

(a)

|   | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| <em>C</em> | 2 | 2 | 4 | 7 | 7 | 8 |

(b)

|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| <em>B</em> |   |   |   |   |   |   | 3 |   |



|   | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| <em>C</em> | 2 | 2 | 4 | 6 | 7 | 8 |

(c)

|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| <em>B</em> |   | 0 |   |   |   |   | 3 |   |



|   | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| <em>C</em> | 1 | 2 | 4 | 6 | 7 | 8 |

(d)

|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| <em>B</em> |   | 0 |   |   |   | 3 | 3 |   |



|   | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| <em>C</em> | 1 | 2 | 4 | 5 | 7 | 8 |

(e)

|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| <em>B</em> | 0 | 0 | 2 | 2 | 3 | 3 | 3 | 5 |

(f)

<a id="b9"></a>

<strong>[Figure 8.2](clrs-8-2.md#b8)</strong> The operation of COUNTING-SORT on an input array <em>A</em>\[1 : 8\], where each element of <em>A</em> is a nonnegative integer no larger than <em>k</em> = 5. <strong>(a)</strong> The array <em>A</em> and the auxiliary array <em>C</em> after line 5. <strong>(b)</strong> The array <em>C</em> after line 8. <strong>(c)–(e)</strong> The output array <em>B</em> and the auxiliary array <em>C</em> after one, two, and three iterations of the loop in lines 11–13, respectively. Only the tan elements of array <em>B</em> have been filled in. <strong>(f)</strong> The final sorted output array <em>B</em>.

<a id="b10"></a>

An important property of counting sort is that it is <strong><em>stable</em></strong>: elements with the same value appear in the output array in the same order as they do in the input array. That is, it breaks ties between two elements by the rule that whichever element appears first in the input array appears first in the output array. Normally, the property of stability is important only when satellite data are carried around with the element being sorted. Counting sort’s stability is important for another reason: counting sort is often used as a subroutine in radix sort. As we shall see in the next section, in order for radix sort to work correctly, counting sort must be stable.

<a id="b11"></a>

### Exercises

<a id="b12"></a>

<strong>8.2-1</strong> Using [Figure 8.2](clrs-8-2.md#b8) as a model, illustrate the operation of COUNTING-SORT on the array <em>A</em> = 〈6, 0, 2, 0, 1, 3, 4, 6, 1, 3, 2〉.

<a id="b13"></a>

<strong>8.2-2</strong> Prove that COUNTING-SORT is stable.

[Solution](clrs-sup-3-s-8-2-3.md#b0) · [Manual](clrs-sup-2-s-8-2-3.md#b0)

<a id="b14"></a>

<strong>8.2-3</strong> Suppose that we were to rewrite the <strong>for</strong> loop header in line 11 of the COUNTING-SORT as

[Solution](clrs-sup-3-s-8-2-3.md#b0) · [Manual](clrs-sup-2-s-8-2-3.md#b0)

<a id="b15"></a>

```
11  for j = 1 to n
```

<a id="b16"></a>

Show that the algorithm still works properly, but that it is not stable. Then rewrite the pseudocode for counting sort so that elements with the same value are written into the output array in order of increasing index and the algorithm is stable.

<a id="b17"></a>

<strong>8.2-4</strong> Prove the following loop invariant for COUNTING-SORT:

[Solution](clrs-sup-3-s-8-2-4.md#b0) · [Manual](clrs-sup-2-s-8-2-4.md#b0)

<a id="b18"></a>

> At the start of each iteration of the <strong>for</strong> loop of lines 11–13, the last element in <em>A</em> with value <em>i</em> that has not yet been copied into <em>B</em> belongs in <em>B</em>\[<em>C</em> \[<em>i</em>\]\].

<a id="b19"></a>

<strong>8.2-5</strong> Suppose that the array being sorted contains only integers in the range 0 to <em>k</em> and that there are no satellite data to move with those keys. Modify counting sort to use just the arrays <em>A</em> and <em>C</em>, putting the sorted result back into array <em>A</em> instead of into a new array <em>B</em>.

[Solution](clrs-sup-3-s-8-2-5.md#b0) · [Manual](clrs-sup-2-s-8-2-5.md#b0)

<a id="b20"></a>

<strong>8.2-6</strong> Describe an algorithm that, given <em>n</em> integers in the range 0 to <em>k</em>, preprocesses its input and then answers any query about how many of the <em>n</em> integers fall into a range \[<em>a</em> : <em>b</em>\] in <em>O</em>(1) time. Your algorithm should use Θ(<em>n</em> + <em>k</em>) preprocessing time.

[Solution](clrs-sup-3-s-8-2-6.md#b0) · [Manual](clrs-sup-2-s-8-2-6.md#b0)

<a id="b21"></a>

<strong>8.2-7</strong> Counting sort can also work efficiently if the input values have fractional parts, but the number of digits in the fractional part is small. Suppose that you are given <em>n</em> numbers in the range 0 to <em>k</em>, each with at most <em>d</em> decimal (base 10) digits to the right of the decimal point. Modify counting sort to run in Θ(<em>n</em> + 10<sup><em>d</em></sup> <em>k</em>) time.

[Solution](clrs-sup-3-s-8-2-7.md#b0) · [Manual](clrs-sup-2-s-8-2-7.md#b0)
