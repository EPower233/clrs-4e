# Solution to Problem 9-4

Source pages 125–127 · [中文](../zh/clrs-sup-3-s-9-4.md) · [目录](../目录.md)

[Question](clrs-9-problems.md#b24)

<a id="b0"></a>

<strong><em>a.</em></strong> Our algorithm relies on a particular property of `SELECT`: that not only does it return the ith smallest element, but that it also partitions the input array so that the first i positions contain the i smallest elements (though not necessarily in sorted order). To see that `SELECT` has this property, observe that there are only two ways in which returns a value: in lines 7 and 21. If `SELECT` returns in line 7, it has placed the i − 1 smallest elements into A\[1: i − 1\], in order, and then placed the ith smallest element into A\[i\]. If `SELECT` returns in line 21, then lines 1–10 placed the n mod 5 smallest elements into the beginning positions of A, and the prior calls to `PARTITION-AROUND` have placed the remaining elements smaller than A\[q\] into positions before A\[q\].

<a id="b1"></a>

Taking the hint from the book, here is our modified algorithm to select the ith smallest element of n elements. Whenever it is called with i ≥ n/2, it just calls `SELECT` and returns its result; in this case, U<sub>i</sub>(n) = S(n).

<a id="b2"></a>

When i &lt; n/2, our modified algorithm works as follows. Assume that the input is in a subarray A\[p + 1: p + n\], and let m = ⌊n/2⌋. In the initial call, p = 0.

<a id="b3"></a>

1\. Divide the input as follows. If n is even, divide the input into two parts: A\[p + 1: p + m\] and A\[p + m + 1: p + n\]. If n is odd, divide the input into three parts: A\[p + 1: p + m\], A\[p + m + 1: p + n − 1\], and A\[p + n\] as a leftover piece.

<a id="b4"></a>

2\. Compare A\[p + i\] and A\[p + i + m\] for i = 1, 2, …, m, putting the smaller of the the two elements into A\[p + i + m\] and the larger into A\[p + i\].

<a id="b5"></a>

3\. Recursively find the ith smallest element in A\[p + m + 1: p + n\], but with an additional action performed by the partitioning procedure: whenever it exchanges A\[j\] and A\[k\] (where p + m + 1 ≤ j, k ≤ p + 2m), it also exchanges A\[j − m\] and A\[k − m\]. (Note that if n is odd, then p + 2m &lt; n, so that no exchange involving A\[n − m\] occurs because of an exchange involving A\[n\]. Including A\[n\] in recursively finding the ith smallest element in A\[p + m + 1: p + n\] explains why the comparisons in step 2 put the smaller element in the higher-indexed positions: if A\[n\] is one of the i smallest elements out of itself and the smaller elements found in step 2, the recursive step treats it correctly.) The idea is that after recursively finding the ith smallest element in A\[p + m + 1: p + n\], the subarray A\[p + m + 1: p + m + i\] contains the i smallest elements that had been in A\[p + m + 1: p + n\] and the subarray A\[p + 1: p + i\] contains their larger counterparts, as found in step 1. The ith smallest element of A\[p + 1: p + n\] must be either one of the i smallest, as placed into A\[p + m + 1: p + m + i\], or it must be one of the larger counterparts, as placed into A\[p + 1: p + i\].

<a id="b6"></a>

4\. Collect the subarrays A\[p + 1: p + i\] and A\[p + m + 1: p + m + i\] into a single array B\[1: 2i\], call `SELECT` to find the ith smallest element of B, and return the result of this call to `SELECT`.

<a id="b7"></a>

The number of comparisons in each step is as follows:

<a id="b8"></a>

1\. No comparisons.

<a id="b9"></a>

2\. m = ⌊n/2⌋ comparisons.

<a id="b10"></a>

3\. Since the procedure recurses on A\[p + m + 1: p + n\], which has ⌈n/2⌉ elements, the number of comparisons is U<sub>i</sub>(⌈n/2⌉).

<a id="b11"></a>

4\. Since the procedure calls `SELECT` on an array with 2i elements, the number of comparisons is S(2i).

<a id="b12"></a>

Thus, when i &lt; n/2, the total number of comparisons is

<a id="b13"></a>

$$
\left\lfloor\frac n2\right\rfloor+U_i\!\left(\left\lceil\frac n2\right\rceil\right)+S(2i).
$$

<a id="b14"></a>

<strong><em>b.</em></strong> We show by substitution that if i &lt; n/2, then U<sub>i</sub>(n) = n + O(S(2i) lg(n/i)). In particular, we show that U<sub>i</sub>(n) ≤ n + cS(2i) lg(n/i) − d(lg lg n)S(2i) = n + cS(2i) lg n − cS(2i) lg i − d(lg lg n)S(2i), where c &gt; 0 is the constant hidden in the O-notation, d is a positive constant to be chosen later, and n ≥ 4. We have

<a id="b15"></a>

$$
\begin{aligned}U_{i}(n)&=\left\lfloor \frac{n}{2}\right\rfloor+U_{i}\left(\left\lceil \frac{n}{2}\right\rceil\right)+S(2i)\\&\le\left\lfloor \frac{n}{2}\right\rfloor+\left\lceil \frac{n}{2}\right\rceil+cS(2i)\lg\left\lceil \frac{n}{2}\right\rceil-cS(2i)\lg i\end{aligned}
$$

<a id="b16"></a>

$$
- d\left(\lg \lg \left\lceil \frac{n}{2}\right\rceil \right)S(2i)
$$

<a id="b17"></a>

$$
= n + cS(2i) \lg \left\lceil \frac{n}{2}\right\rceil - cS(2i) \lg i - d\left(\lg \lg \left\lceil \frac{n}{2}\right\rceil \right)S(2i)
$$

<a id="b18"></a>

$$
\le n + cS(2i) \lg \left(\frac{n}{2} + 1\right) - cS(2i) \lg i - d\left(\lg \lg \left(\frac{n}{2}\right)\right)S(2i)
$$

<a id="b19"></a>

$$
= n + cS(2i) \lg \left(\frac{n}{2} + 1\right) - cS(2i) \lg i - d(\lg (\lg n - 1))S(2i)
$$

<a id="b20"></a>

$$
\le  n + cS(2i) \lg  n - cS(2i) \lg  i - d(\lg  \lg  n)S(2i)
$$

<a id="b21"></a>

if cS(2i) lg(n/2 + 1) − d(lg(lg n − 1))S(2i) ≤ cS(2i) lg n − d(lg lg n)S(2i). Algebraic manipulations give the following sequence of equivalent conditions:

<a id="b22"></a>

$$
cS(2i) \lg \left(\frac{n}{2} + 1\right) - d(\lg (\lg n - 1))S(2i) \le cS(2i) \lg n - d(\lg \lg n)S(2i)
$$

<a id="b23"></a>

$$
c \lg \left(\frac{n}{2} + 1\right) - d(\lg (\lg n - 1)) \le c \lg n - d(\lg \lg n)
$$

<a id="b24"></a>

$$
c\left(\lg \left(\frac{n}{2} + 1\right) - \lg n\right) \le d(\lg (\lg n - 1) - \lg \lg n)
$$

<a id="b25"></a>

$$
\begin{aligned}c\left(\lg\frac{\frac{n}{2}+1}{n}\right)&\le d\lg\frac{\lg n-1}{\lg n}\\c\left(\lg\left(\frac{1}{2}+\frac{1}{n}\right)\right)&\le d\lg\frac{\lg n-1}{\lg n}\end{aligned}
$$

<a id="b26"></a>

Observe that 1/2 + 1/n decreases as n increases, but (lg n − 1)/ lg n increases as n increases. When n = 4, we have 1/2 + 1/n = 3/4 and (lg n − 1)/ lg n = 1/2. Thus, we just need to choose d such that c lg(3/4) ≤ d lg(1/2) or, equivalently, c lg(3/4) ≤ −d. Multiplying both sides by −1, we get d ≤ −c lg(3/4) = c lg(4/3). Thus, any value of d that is at most c lg(4/3) suffices.

<a id="b27"></a>

<strong><em>c.</em></strong> When i is a constant, S(2i) = O(1) and lg(n/i) = lg n − lg i = O(lg n). Thus, when i is a constant less than n/2, we have that

<a id="b28"></a>

$$
\begin{aligned}U_{i}(n)&=n+O\left(S(2i)\lg\left(\frac{n}{i}\right)\right)\\&=n+O(O(1)\cdot O(\lg n))\\&=n+O(\lg n).\end{aligned}
$$

<a id="b29"></a>

<strong><em>d.</em></strong> Suppose that i = n/k for k ≥ 2. Then i ≤ n/2. If k &gt; 2, then i &lt; n/2, and we have

<a id="b30"></a>

$$
\begin{aligned}U_{i}(n)&=n+O\left(S(2i)\lg\left(\frac{n}{i}\right)\right)\\&=n+O\left(S\left(\frac{2n}{k}\right)\lg\left(\frac{n}{\left(\frac{n}{k}\right)}\right)\right)\\&=n+O\left(S\left(\frac{2n}{k}\right)\lg k\right).\end{aligned}
$$

<a id="b31"></a>

If k = 2, then n = 2i and lg k = 1. We have

<a id="b32"></a>

$$
\begin{aligned}U_i(n)&=S(n)\\ &=n+(S(n)-n)\\ &\le n+(S(2i)-n)\\ &=n+\left(S\left(\frac{2n}{k}\right)-n\right)\\ &=n+\left(S\left(\frac{2n}{k}\right)\lg k-n\right)\\ &=n+O\left(S\left(\frac{2n}{k}\right)\lg k\right).\end{aligned}
$$
