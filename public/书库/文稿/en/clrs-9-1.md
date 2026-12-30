# 9.1 Minimum and maximum

Source pages 313–315 · [中文](../zh/clrs-9-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-9-2.md#b0) · [Manual](clrs-sup-2-l-9-2.md#b0)

参校 · 中文第 3 版 · 9.1 最小值和最大值 · 第 133 页

<a id="b0"></a>

How many comparisons are necessary to determine the minimum of a set of <em>n</em> elements? To obtain an upper bound of <em>n</em> – 1 comparisons, just examine each element of the set in turn and keep track of the smallest element seen so far. The MINIMUM procedure assumes that the set resides in array <em>A</em>\[1 : <em>n</em>\].

<a id="b1"></a>

```
MINIMUM(A, n)
1  min = A[1]
2  for i = 2 to n
3      if min > A[i]
4          min = A[i]
5  return min
```

<a id="b2"></a>

It’s no more difficult to find the maximum with <em>n</em> – 1 comparisons.

<a id="b3"></a>

Is this algorithm for minimum the best we can do? Yes, because it turns out that there’s a lower bound of <em>n</em> – 1 comparisons for the problem of determining the minimum. Think of any algorithm that determines the minimum as a tournament among the elements. Each comparison is a match in the tournament in which the smaller of the two elements wins. Since every element except the winner must lose at least one match, we can conclude that <em>n</em> – 1 comparisons are necessary to determine the minimum. Hence the algorithm MINIMUM is optimal with respect to the number of comparisons performed.

<a id="b4"></a>

### Simultaneous minimum and maximum

<a id="b5"></a>

Some applications need to find both the minimum and the maximum of a set of <em>n</em> elements. For example, a graphics program may need to scale a set of (<em>x</em>, <em>y</em>) data to fit onto a rectangular display screen or other graphical output device. To do so, the program must first determine the minimum and maximum value of each coordinate.

<a id="b6"></a>

Of course, we can determine both the minimum and the maximum of <em>n</em> elements using Θ(<em>n</em>) comparisons. We simply find the minimum and maximum independently, using <em>n</em> – 1 comparisons for each, for a total of 2<em>n</em> – 2 = Θ(<em>n</em>) comparisons.

<a id="b7"></a>

Although 2<em>n</em> – 2 comparisons is asymptotically optimal, it is possible to improve the leading constant. We can find both the minimum and the maximum using at most 3 ⌊<em>n</em>/2⌋ comparisons. The trick is to maintain both the minimum and maximum elements seen thus far. Rather than processing each element of the input by comparing it against the current minimum and maximum, at a cost of 2 comparisons per element, process elements in pairs. Compare pairs of elements from the input first <em>with each other</em>, and then compare the smaller with the current minimum and the larger to the current maximum, at a cost of 3 comparisons for every 2 elements.

<a id="b8"></a>

How you set up initial values for the current minimum and maximum depends on whether <em>n</em> is odd or even. If <em>n</em> is odd, set both the minimum and maximum to the value of the first element, and then process the rest of the elements in pairs. If <em>n</em> is even, perform 1 comparison on the first 2 elements to determine the initial values of the minimum and maximum, and then process the rest of the elements in pairs as in the case for odd <em>n</em>.

<a id="b9"></a>

Let’s count the total number of comparisons. If <em>n</em> is odd, then 3 ⌊<em>n</em>/2⌋ comparisons occur. If <em>n</em> is even, 1 initial comparison occurs, followed by another 3(<em>n</em> – 2)/2 comparisons, for a total of 3<em>n</em>/2 – 2. Thus, in either case, the total number of comparisons is at most 3 ⌊<em>n</em>/2⌋.

<a id="b10"></a>

### Exercises

<a id="b11"></a>

<strong>9.1-1</strong> Show that the second smallest of <em>n</em> elements can be found with <em>n</em> + ⌈lg <em>n</em>⌉ – 2 comparisons in the worst case. (<em>Hint:</em> Also find the smallest element.)

[Solution](clrs-sup-3-s-9-1-1.md#b0) · [Manual](clrs-sup-2-s-9-1-1.md#b0)

<a id="b12"></a>

<strong>9.1-2</strong> Given <em>n</em> &gt; 2 distinct numbers, you want to find a number that is neither the minimum nor the maximum. What is the smallest number of comparisons that you need to perform?

[Solution](clrs-sup-3-s-9-1-2.md#b0) · [Manual](clrs-sup-2-s-9-1-2.md#b0)

<a id="b13"></a>

<strong>9.1-3</strong> A racetrack can run races with five horses at a time to determine their relative speeds. For 25 horses, it takes six races to determine the fastest horse, assuming transitivity (see page 1159). What’s the minimum number of races it takes to determine the fastest three horses out of 25?

<a id="b14"></a>

<strong>★ 9.1-4</strong> Prove the lower bound of ⌈3<em>n</em>/2⌉ – 2 comparisons in the worst case to find both the maximum and minimum of <em>n</em> numbers. (<em>Hint:</em> Consider how many numbers are potentially either the maximum or minimum, and investigate how a comparison affects these counts.)
