# 3.1 O-notation, Ω-notation, and Θ-notation

Source pages 86–91 · [中文](../zh/clrs-3-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-3-2.md#b0) · [Manual](clrs-sup-2-l-3-2.md#b0)

参校 · 中文第 3 版 · 3.1 渐近记号 · 第 39 页

<a id="b0"></a>

When we analyzed the worst-case running time of insertion sort in [Chapter 2](clrs-2.md), we started with the complicated expression

<a id="b1"></a>

$$
\begin{aligned}&\left(\frac{c_5}2+\frac{c_6}2+\frac{c_7}2\right)n^2+\left(c_1+c_2+c_4+\frac{c_5}2-\frac{c_6}2-\frac{c_7}2+c_8\right)n\\&\quad-(c_2+c_4+c_5+c_8)\,.\end{aligned}
$$

<a id="b2"></a>

We then discarded the lower-order terms (<em>c</em><sub>1</sub> + <em>c</em><sub>2</sub> + <em>c</em><sub>4</sub> + <em>c</em><sub>5</sub>/2 – <em>c</em><sub>6</sub>/2 – <em>c</em><sub>7</sub>/2 + <em>c</em><sub>8</sub>)<em>n</em> and <em>c</em><sub>2</sub> + <em>c</em><sub>4</sub> + <em>c</em><sub>5</sub> + <em>c</em><sub>8</sub>, and we also ignored the coefficient <em>c</em><sub>5</sub>/2 + <em>c</em><sub>6</sub>/2 + <em>c</em><sub>7</sub>/2 of <em>n</em><sup>2</sup>. That left just the factor <em>n</em><sup>2</sup>, which we put into Θ-notation as Θ(<em>n</em><sup>2</sup>). We use this style to characterize running times of algorithms: discard the lower-order terms and the coefficient of the leading term, and use a notation that focuses on the rate of growth of the running time.

<a id="b3"></a>

Θ-notation is not the only such “asymptotic notation.” In this section, we’ll see other forms of asymptotic notation as well. We start with intuitive looks at these notations, revisiting insertion sort to see how we can apply them. In the next section, we’ll see the formal definitions of our asymptotic notations, along with conventions for using them.

<a id="b4"></a>

Before we get into specifics, bear in mind that the asymptotic notations we’ll see are designed so that they characterize functions in general. It so happens that the functions we are most interested in denote the running times of algorithms. But asymptotic notation can apply to functions that characterize some other aspect of algorithms (the amount of space they use, for example), or even to functions that have nothing whatsoever to do with algorithms.

<a id="b5"></a>

### <em>O</em>-notation

<a id="b6"></a>

<em>O</em>-notation characterizes an <em>upper bound</em> on the asymptotic behavior of a function. In other words, it says that a function grows <em>no faster</em> than a certain rate, based on the highest-order term. Consider, for example, the function 7<em>n</em><sup>3</sup> + 100<em>n</em><sup>2</sup> – 20<em>n</em> + 6. Its highest-order term is 7<em>n</em><sup>3</sup>, and so we say that this function’s rate of growth is <em>n</em><sup>3</sup>. Because this function grows no faster than <em>n</em><sup>3</sup>, we can write that it is <em>O</em>(<em>n</em><sup>3</sup>). You might be surprised that we can also write that the function 7<em>n</em><sup>3</sup> + 100<em>n</em><sup>2</sup> – 20<em>n</em> + 6 is <em>O</em>(<em>n</em><sup>4</sup>). Why? Because the function grows more slowly than <em>n</em><sup>4</sup>, we are correct in saying that it grows no faster. As you might have guessed, this function is also <em>O</em>(<em>n</em><sup>5</sup>), <em>O</em>(<em>n</em><sup>6</sup>), and so on. More generally, it is <em>O</em>(<em>n</em><sup><em>c</em></sup>) for any constant <em>c</em> ≥ 3.

<a id="b7"></a>

### <strong>Ω</strong><strong>-notation</strong>

<a id="b8"></a>

Ω-notation characterizes a <em>lower bound</em> on the asymptotic behavior of a function. In other words, it says that a function grows <em>at least as fast</em> as a certain rate, based — as in <em>O</em>-notation—on the highest-order term. Because the highest-order term in the function 7<em>n</em><sup>3</sup> + 100<em>n</em><sup>2</sup> – 20<em>n</em> + 6 grows at least as fast as <em>n</em><sup>3</sup>, this function is Ω(<em>n</em><sup>3</sup>). This function is also Ω(<em>n</em><sup>2</sup>) and Ω(<em>n</em>). More generally, it is Ω(<em>n</em><sup><em>c</em></sup>) for any constant <em>c</em> ≤ 3.

<a id="b9"></a>

### <strong>Θ</strong><strong>-notation</strong>

<a id="b10"></a>

Θ-notation characterizes a <em>tight bound</em> on the asymptotic behavior of a function. It says that a function grows <em>precisely</em> at a certain rate, based—once again—on the highest-order term. Put another way, Θ-notation characterizes the rate of growth of the function to within a constant factor from above and to within a constant factor from below. These two constant factors need not be equal.

<a id="b11"></a>

If you can show that a function is both <em>O</em>(<em>f</em> (<em>n</em>)) and Ω(<em>f</em> (<em>n</em>)) for some function <em>f</em> (<em>n</em>), then you have shown that the function is Θ(<em>f</em> (<em>n</em>)). (The next section states this fact as a theorem.) For example, since the function 7<em>n</em><sup>3</sup> + 100<em>n</em><sup>2</sup> – 20<em>n</em> + 6 is both <em>O</em>(<em>n</em><sup>3</sup>) and Ω(<em>n</em><sup>3</sup>), it is also Θ(<em>n</em><sup>3</sup>).

<a id="b12"></a>

### Example: Insertion sort

<a id="b13"></a>

Let’s revisit insertion sort and see how to work with asymptotic notation to characterize its Θ(<em>n</em><sup>2</sup>) worst-case running time without evaluating summations as we did in [Chapter 2](clrs-2.md). Here is the [INSERTION-SORT](clrs-3-1.md#b14) procedure once again:

<a id="b14"></a>

```
INSERTION-SORT(A, n)
1  for i = 2 to n
2      key = A[i]
3      // Insert A[i] into the sorted subarray A[1 : i – 1].
4      j = i – 1
5      while j > 0 and A[j] > key
6          A[j + 1] = A[j]
7          j = j – 1
8      A[j + 1] = key
```

<a id="b15"></a>

What can we observe about how the pseudocode operates? The procedure has nested loops. The outer loop is a <strong>for</strong> loop that runs <em>n</em> – 1 times, regardless of the values being sorted. The inner loop is a <strong>while</strong> loop, but the number of iterations it makes depends on the values being sorted. The loop variable <em>j</em> starts at <em>i</em> – 1 and decreases by 1 in each iteration until either it reaches 0 or <em>A</em>\[<em>j</em>\] ≤ <em>key</em>. For a given value of <em>i</em>, the <strong>while</strong> loop might iterate 0 times, <em>i</em> – 1 times, or anywhere in between. The body of the <strong>while</strong> loop (lines 6–7) takes constant time per iteration of the <strong>while</strong> loop.

<a id="b16"></a>

<table><thead><tr><th scope="col" colspan="2"><i>A</i>[1 : <i>n</i>/3]</th><th scope="col" colspan="2"><i>A</i>[<i>n</i>/3 + 1 : 2<i>n</i>/3]</th><th scope="col" colspan="2"><i>A</i>[2<i>n</i>/3 + 1 : <i>n</i>]</th></tr></thead><tbody><tr><td colspan="2">each of the<br><i>n</i>/3 largest<br>values moves</td><td colspan="2">through each<br>of these<br><i>n</i>/3 positions</td><td colspan="2">to somewhere<br>in these<br><i>n</i>/3 positions</td></tr><tr><td></td><td colspan="2">⤻</td><td colspan="2">⤻</td><td></td></tr></tbody></table>

<a id="b17"></a>

<strong>[Figure 3.1](clrs-3-1.md#b16)</strong> The Ω(<em>n</em><sup>2</sup>) lower bound for insertion sort. If the first <em>n</em>/3 positions contain the <em>n</em>/3 largest values, each of these values must move through each of the middle <em>n</em>/3 positions, one position at a time, to end up somewhere in the last <em>n</em>/3 positions. Since each of <em>n</em>/3 values moves through at least each of <em>n</em>/3 positions, the time taken in this case is at least proportional to (<em>n</em>/3) (<em>n</em>/3) = <em>n</em><sup>2</sup>/9, or Ω(<em>n</em><sup>2</sup>).

<a id="b18"></a>

These observations suffice to deduce an <em>O</em>(<em>n</em><sup>2</sup>) running time for any case of INSERTION-SORT, giving us a blanket statement that covers all inputs. The running time is dominated by the inner loop. Because each of the <em>n</em> – 1 iterations of the outer loop causes the inner loop to iterate at most <em>i</em> – 1 times, and because <em>i</em> is at most <em>n</em>, the total number of iterations of the inner loop is at most (<em>n</em> – 1)(<em>n</em> – 1), which is less than <em>n</em><sup>2</sup>. Since each iteration of the inner loop takes constant time, the total time spent in the inner loop is at most a constant times <em>n</em><sup>2</sup>, or <em>O</em>(<em>n</em><sup>2</sup>).

<a id="b19"></a>

With a little creativity, we can also see that the worst-case running time of INSERTION-SORT is Ω(<em>n</em><sup>2</sup>). By saying that the worst-case running time of an algorithm is Ω(<em>n</em><sup>2</sup>), we mean that for every input size <em>n</em> above a certain threshold, there is at least one input of size <em>n</em> for which the algorithm takes at least <em>cn</em><sup>2</sup> time, for some positive constant <em>c</em>. It does not necessarily mean that the algorithm takes at least <em>cn</em><sup>2</sup> time for all inputs.

<a id="b20"></a>

Let’s now see why the worst-case running time of INSERTION-SORT is Ω(<em>n</em><sup>2</sup>). For a value to end up to the right of where it started, it must have been moved in line 6. In fact, for a value to end up <em>k</em> positions to the right of where it started, line 6 must have executed <em>k</em> times. As [Figure 3.1](clrs-3-1.md#b16) shows, let’s assume that <em>n</em> is a multiple of 3 so that we can divide the array <em>A</em> into groups of <em>n</em>/3 positions. Suppose that in the input to INSERTION-SORT, the <em>n</em>/3 largest values occupy the first <em>n</em>/3 array positions <em>A</em>\[1 : <em>n</em>/3\]. (It does not matter what relative order they have within the first <em>n</em>/3 positions.) Once the array has been sorted, each of these <em>n</em>/3 values ends up somewhere in the last <em>n</em>/3 positions <em>A</em>\[2<em>n</em>/3 + 1 : <em>n</em>\]. For that to happen, each of these <em>n</em>/3 values must pass through each of the middle <em>n</em>/3 positions <em>A</em>\[<em>n</em>/3 + 1 : 2<em>n</em>/3\]. Each of these <em>n</em>/3 values passes through these middle <em>n</em>/3 positions one position at a time, by at least <em>n</em>/3 executions of line 6. Because at least <em>n</em>/3 values have to pass through at least <em>n</em>/3 positions, the time taken by INSERTION-SORT in the worst case is at least proportional to (<em>n</em>/3)(<em>n</em>/3) = <em>n</em><sup>2</sup>/9, which is Ω(<em>n</em><sup>2</sup>).

<a id="b21"></a>

Because we have shown that INSERTION-SORT runs in <em>O</em>(<em>n</em><sup>2</sup>) time in all cases and that there is an input that makes it take Ω(<em>n</em><sup>2</sup>) time, we can conclude that the worst-case running time of INSERTION-SORT is Θ(<em>n</em><sup>2</sup>). It does not matter that the constant factors for upper and lower bounds might differ. What matters is that we have characterized the worst-case running time to within constant factors (discounting lower-order terms). This argument does not show that INSERTION-SORT runs in Θ(<em>n</em><sup>2</sup>) time in <em>all</em> cases. Indeed, we saw in [Chapter 2](clrs-2.md) that the best-case running time is Θ(<em>n</em>).

<a id="b22"></a>

### Exercises

<a id="b23"></a>

<strong>3.1-1</strong> Modify the lower-bound argument for insertion sort to handle input sizes that are not necessarily a multiple of 3.

[Solution](clrs-sup-3-s-3-1-1.md#b0) · [Manual](clrs-sup-2-s-3-1-1.md#b0)

<a id="b24"></a>

<strong>3.1-2</strong> Using reasoning similar to what we used for insertion sort, analyze the running time of the selection sort algorithm from [Exercise 2.2-2](clrs-2-2.md#b42).

[Solution](clrs-sup-3-s-3-1-2.md#b0) · [Manual](clrs-sup-2-s-3-1-2.md#b0)

<a id="b25"></a>

<strong>3.1-3</strong> Suppose that <em>α</em> is a fraction in the range 0 &lt; <em>α</em> &lt; 1. Show how to generalize the lower-bound argument for insertion sort to consider an input in which the <em>αn</em> largest values start in the first <em>αn</em> positions. What additional restriction do you need to put on <em>α</em>? What value of <em>α</em> maximizes the number of times that the <em>αn</em> largest values must pass through each of the middle (1 – 2<em>α</em>)<em>n</em> array positions?

[Solution](clrs-sup-3-s-3-1-3.md#b0) · [Manual](clrs-sup-2-s-3-1-3.md#b0)
