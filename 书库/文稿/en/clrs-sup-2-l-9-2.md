# Minimum and maximum

Source pages 195–196 · [中文](../zh/clrs-sup-2-l-9-2.md) · [目录](../目录.md)

[Textbook](clrs-9-1.md#b0)

<a id="b0"></a>

We can easily obtain an upper bound of n − 1 comparisons for finding the minimum of a set of n elements.

<a id="b1"></a>

- Examine each element in turn and keep track of the smallest one.

<a id="b2"></a>

- This is the best we can do, because each element, except the minimum, must be compared to a smaller element at least once.

<a id="b3"></a>

The following pseudocode finds the minimum element in array A\[1: n\]:

<a id="b4"></a>

```
MINIMUM(A, n)
  min = A[1]
  for i = 2 to n
    if min > A[i]
      min = A[i]
  return min
```

<a id="b5"></a>

The maximum can be found in exactly the same way by replacing the &gt; with &lt; in the above algorithm.

<a id="b6"></a>

### Simultaneous minimum and maximum

<a id="b7"></a>

Some applications need both the minimum and maximum of a set of elements.

<a id="b8"></a>

- For example, a graphics program may need to scale a set of (x, y) data to fit onto a rectangular display. To do so, the program must first find the minimum and maximum of each coordinate.

<a id="b9"></a>

A simple algorithm to find the minimum and maximum is to find each one independently. There will be n − 1 comparisons for the minimum and n − 1 comparisons for the maximum, for a total of 2n − 2 comparisons. This will result in Θ(n) time.

<a id="b10"></a>

In fact, at most 3 ⌊n/2⌋ comparisons suffice to find both the minimum and maximum:

<a id="b11"></a>

- Maintain the minimum and maximum of elements seen so far.

<a id="b12"></a>

- Don’t compare each element to the minimum and maximum separately.

<a id="b13"></a>

- Process elements in pairs.

<a id="b14"></a>

- Compare the elements of a pair to each other.

<a id="b15"></a>

- Then compare the larger element to the maximum so far, and compare the smaller element to the minimum so far.

<a id="b16"></a>

This leads to only 3 comparisons for every 2 elements.

<a id="b17"></a>

Setting up the initial values for the min and max depends on whether n is odd or even.

<a id="b18"></a>

- If n is even, compare the first two elements and assign the larger to max and the smaller to min. Then process the rest of the elements in pairs.

<a id="b19"></a>

- If n is odd, set both min and max to the first element. Then process the rest of the elements in pairs.

<a id="b20"></a>

### Analysis of the total number of comparisons

<a id="b21"></a>

- If n is even, do 1 initial comparison and then 3(n − 2)/2 more comparisons.

<a id="b22"></a>

$$
\begin{aligned}\text{\# of comparisons}&=\frac{3(n-2)}{2}+1\\&=\frac{3n-6}{2}+1\\&=\frac{3n}{2}-3+1\\&=\frac{3n}{2}-2.\end{aligned}
$$

<a id="b23"></a>

- If n is odd, do 3(n − 1)/2 = 3 ⌊n/2⌋ comparisons.

<a id="b24"></a>

In either case, the maximum number of comparisons is ≤ 3 ⌊n/2⌋.
