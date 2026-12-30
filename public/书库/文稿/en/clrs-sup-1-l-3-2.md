# O-notation, Ω-notation, and Θ-notation

Source pages 30–32 · [中文](../zh/clrs-sup-1-l-3-2.md) · [目录](../目录.md)

[Textbook](clrs-3-1.md#b0)

<a id="b0"></a>

> \[[Section 3.1](clrs-3-1.md) does not go over formal definitions of O-notation, Ω-notation, and Θ-notation, but is intended to informally introduce the three most commonly used types of asymptotic notation and show how to use these notations to reason about the worst-case running time of insertion sort.\]

<a id="b1"></a>

### O-notation

<a id="b2"></a>

O-notation characterizes an <em>upper bound</em> on the asymptotic behavior of a function: it says that a function grows <em>no faster</em> than a certain rate. This rate is based on the highest order term.

<a id="b3"></a>

For example, f(n) = 7n<sup>3</sup> + 100n<sup>2</sup> − 20n + 6 is O(n<sup>3</sup>), since the highest order term is 7n<sup>3</sup>, and therefore the function grows no faster than n<sup>3</sup>.

<a id="b4"></a>

Te function f(n) is also O(n<sup>5</sup>), O(n<sup>6</sup>), and O(n<sup>c</sup>) for any constant c ≥ 3.

<a id="b5"></a>

### Ω-notation

<a id="b6"></a>

Ω-notation characterizes a <em>lower bound</em> on the asymptotic behavior of a function: it says that a function grows <em>at least as fast</em> as a certain rate. This rate is again based on the highest-order term.

<a id="b7"></a>

For example, f(n) = 7n<sup>3</sup> + 100n<sup>2</sup> − 20n + 6 is Ω(n<sup>3</sup>), since the highest-order term, n<sup>3</sup>, grows at least as fast as n<sup>3</sup>.

<a id="b8"></a>

The function f(n) is also Ω(n<sup>2</sup>), Ω(n), and Ω(n<sup>c</sup>) for any constant c ≤ 3.

<a id="b9"></a>

### Θ-notation

<a id="b10"></a>

Θ-notation characterizes a <em>tight bound</em> on the asymptotic behavior of a function: it says that a function grows <em>precisely</em> at a certain rate, again based on the highest-order term.

<a id="b11"></a>

If a function is both O(f(n)) and Ω(f(n)), then a function is Θ(f(n)).

<a id="b12"></a>

### Example: Insertion sort

<a id="b13"></a>

We will characterize insertion sort’s Θ(n<sup>2</sup>) worst-case running time as an example of how to work with asymptotic notation.

<a id="b14"></a>

Here is the `INSERTION-SORT` procedure, from [Chapter 2](clrs-2.md):

<a id="b15"></a>

```
INSERTION-SORT(A, n)
  for i = 2 to n
    key = A[i]
    // Insert A[i into the sorted subarray A[1 : i − 1].
    j = i − 1
    while j > 0 and A[j] > key
      A[j + 1] = A[j]
      j = j − 1
    A[j + 1] = key
```

<a id="b16"></a>

First, show that `INSERTION-SORT` is runs inO(n<sup>2</sup>) time, regardless of the input:

<a id="b17"></a>

- The outer <strong>for</strong> loop runs n − 1 times regardless of the values being sorted.

<a id="b18"></a>

- The inner <strong>while</strong> loop iterates at most i − 1 times.

<a id="b19"></a>

- The exact number of iterations the <strong>while</strong> loop makes depends on the values it iterates over, but it will definitely iterate between 0 and i − 1 times.

<a id="b20"></a>

- Since i is at most n, the total number of iterations of the inner loop is at most (n − 1)(n − 1), which is less than n<sup>2</sup>.

<a id="b21"></a>

Since each iteration of the inner loop takes constant time, the total time spent in the inner loop is at most cn<sup>2</sup> for some constant c, or O(n<sup>2</sup>).

<a id="b22"></a>

Now show that `INSERTION-SORT` has a worst-case running time of Ω(n<sup>2</sup>) by demonstrating an input that makes the running time be at least some constant times n<sup>2</sup>:

<a id="b23"></a>

- Observe that for a value to end up k positions to the right of where it started, the line A\[j + 1\] = A\[j\] must have been executed k times.

<a id="b24"></a>

- Assume that n is a multiple of 3 so that we can divide the array A into groups of n/3 positions.

<a id="b25"></a>

| $\longleftarrow n/3\longrightarrow$ | $\longleftarrow n/3\longrightarrow$ | $\longleftarrow n/3\longrightarrow$ |
| --- | --- | --- |
|   |   |   |
| Each of the $n/3$ largest values moves → | through each of these $n/3$ positions → | to somewhere in these $n/3$ positions |

<a id="b26"></a>

- Suppose that the input to `INSERTION-SORT` has the n/3 largest values in the first n/3 array positions A\[1: n/3\]. The order within the first n/3 positions does not matter.

<a id="b27"></a>

- Once the array has been sorted, each of these n/3 values will end up somewhere in the last n/3 positions A\[2n/3 + 1: n\].

<a id="b28"></a>

- For that to happen, each of these n/3 values must pass through each of the middle n/3 positions A\[n/3 + 1: 2n/3\].

<a id="b29"></a>

Because at least n/3 values must pass through at least n/3 positions, the line A\[j + 1\] = A\[j\] executes at least (n/3)(n/3) = n<sup>2</sup>/9 times, which is Ω(n<sup>2</sup>). For this input, `INSERTION-SORT` takes time Ω(n<sup>2</sup>).

<a id="b30"></a>

Since we have shown that `INSERTION-SORT` runs in O(n<sup>2</sup>) time in all cases and that there is an input that makes it take Ω(n<sup>2</sup>) time, we can conclude that the worst-case running time of `INSERTION-SORT` is Θ(n<sup>2</sup>). The constant factors for the upper and lower bounds may differ. That doesn’t matter. The important point is to characterize the worst-case running time to within constant factors. We’re focusing on just the worst-case running time here, since the best-case running time for insertion sort is Θ(n).
