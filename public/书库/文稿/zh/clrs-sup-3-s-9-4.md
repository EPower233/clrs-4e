# 思考题 9-4 解答

原版第 125–127 页 · [English](../en/clrs-sup-3-s-9-4.md) · [目录](../目录.md)

[原题](clrs-9-problems.md#b24)

<a id="b0"></a>

a. 我们的算法依赖于 `SELECT` 的一个特殊性质。它不仅返回第 i 小的元素，还会对输入数组进行划分，使前 i 个位置包含最小的 i 个元素（但未必排好序）。要看出 `SELECT` 具有这一性质，只需注意它仅在两处返回值，即第 7 行和第 21 行。如果 `SELECT` 在第 7 行返回，它已经将最小的 i − 1 个元素按顺序放入 A\[1: i − 1\]，然后将第 i 小的元素放入 A\[i\]。如果 `SELECT` 在第 21 行返回，那么第 1～10 行已将最小的 n mod 5 个元素放在 A 的开头，先前对 `PARTITION-AROUND` 的调用也已将其余小于 A\[q\] 的元素放到 A\[q\] 之前。

<a id="b1"></a>

根据书中的提示，我们给出如下改进算法，从 n 个元素中选出第 i 小的元素。每当调用时有 i ≥ n/2，算法就直接调用 `SELECT` 并返回其结果。此时 U<sub>i</sub>(n) = S(n)。

<a id="b2"></a>

当 i &lt; n/2 时，改进算法的工作过程如下。假设输入存放在子数组 A\[p + 1: p + n\] 中，并令 m = ⌊n/2⌋。首次调用时，p = 0。

<a id="b3"></a>

1\. 按下述方式划分输入。若 n 为偶数，将输入分为 A\[p + 1: p + m\] 和 A\[p + m + 1: p + n\] 两部分。若 n 为奇数，将输入分为三部分，即 A\[p + 1: p + m\]、A\[p + m + 1: p + n − 1\] 和剩下的 A\[p + n\]。

<a id="b4"></a>

2\. 对 i = 1, 2, …, m，比较 A\[p + i\] 和 A\[p + i + m\]，将较小的元素放入 A\[p + i + m\]，较大的元素放入 A\[p + i\]。

<a id="b5"></a>

3\. 递归找出 A\[p + m + 1: p + n\] 中第 i 小的元素，但让划分过程多做一件事：每当交换 A\[j\] 和 A\[k\]（其中 p + m + 1 ≤ j, k ≤ p + 2m）时，同时交换 A\[j − m\] 和 A\[k − m\]。（注意，若 n 为奇数，则 p + 2m &lt; n，因此涉及 A\[n\] 的交换不会引起涉及 A\[n − m\] 的交换。在递归查找 A\[p + m + 1: p + n\] 中第 i 小的元素时把 A\[n\] 也包括在内，这就解释了为何第 2 步比较时要把较小的元素放在下标较大的位置上。如果在 A\[n\] 和第 2 步找出的所有较小元素中，它是最小的 i 个元素之一，递归步骤就能正确处理它。）其思路是，在递归找出 A\[p + m + 1: p + n\] 中第 i 小的元素后，子数组 A\[p + m + 1: p + m + i\] 包含原来在 A\[p + m + 1: p + n\] 中最小的 i 个元素，子数组 A\[p + 1: p + i\] 则包含第 1 步找出的与它们逐一配对的较大元素。A\[p + 1: p + n\] 中第 i 小的元素必定是放在 A\[p + m + 1: p + m + i\] 中的最小的 i 个元素之一，或是放在 A\[p + 1: p + i\] 中的与它们配对的较大元素之一。

<a id="b6"></a>

4\. 将子数组 A\[p + 1: p + i\] 和 A\[p + m + 1: p + m + i\] 合并成一个数组 B\[1: 2i\]，调用 `SELECT` 找出 B 中第 i 小的元素，并返回这次调用 `SELECT` 的结果。

<a id="b7"></a>

各步的比较次数如下：

<a id="b8"></a>

1\. 无须比较。

<a id="b9"></a>

2\. 比较 m = ⌊n/2⌋ 次。

<a id="b10"></a>

3\. 由于该过程递归处理的 A\[p + m + 1: p + n\] 含有 ⌈n/2⌉ 个元素，比较次数为 U<sub>i</sub>(⌈n/2⌉)。

<a id="b11"></a>

4\. 由于该过程在含 2i 个元素的数组上调用 `SELECT`，比较次数为 S(2i)。

<a id="b12"></a>

因此，当 i &lt; n/2 时，总比较次数为

<a id="b13"></a>

$$
\left\lfloor\frac n2\right\rfloor+U_i\!\left(\left\lceil\frac n2\right\rceil\right)+S(2i).
$$

<a id="b14"></a>

b. 我们用代入法证明，如果 i &lt; n/2，则 U<sub>i</sub>(n) = n + O(S(2i) lg(n/i))。具体来说，我们将证明 U<sub>i</sub>(n) ≤ n + cS(2i) lg(n/i) − d(lg lg n)S(2i) = n + cS(2i) lg n − cS(2i) lg i − d(lg lg n)S(2i)，其中 c &gt; 0 是 O 记号中隐含的常数，d 是稍后选定的正常数，且 n ≥ 4。我们有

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

只要 cS(2i) lg(n/2 + 1) − d(lg(lg n − 1))S(2i) ≤ cS(2i) lg n − d(lg lg n)S(2i) 即可。通过代数变换，可得到下列一系列等价条件：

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

注意，1/2 + 1/n 随 n 的增大而减小，而 (lg n − 1)/ lg n 随 n 的增大而增大。当 n = 4 时，有 1/2 + 1/n = 3/4 且 (lg n − 1)/ lg n = 1/2。因此，只需选择 d 使 c lg(3/4) ≤ d lg(1/2) 成立，或等价地，使 c lg(3/4) ≤ −d 成立。两边同乘 −1，得到 d ≤ −c lg(3/4) = c lg(4/3)。因此，d 取任何不超过 c lg(4/3) 的值均可。

<a id="b27"></a>

c. 当 i 为常数时，S(2i) = O(1) 且 lg(n/i) = lg n − lg i = O(lg n)。因此，当 i 为小于 n/2 的常数时，有

<a id="b28"></a>

$$
\begin{aligned}U_{i}(n)&=n+O\left(S(2i)\lg\left(\frac{n}{i}\right)\right)\\&=n+O(O(1)\cdot O(\lg n))\\&=n+O(\lg n).\end{aligned}
$$

<a id="b29"></a>

d. 假设 i = n/k，其中 k ≥ 2。那么 i ≤ n/2。如果 k &gt; 2，则 i &lt; n/2，且有

<a id="b30"></a>

$$
\begin{aligned}U_{i}(n)&=n+O\left(S(2i)\lg\left(\frac{n}{i}\right)\right)\\&=n+O\left(S\left(\frac{2n}{k}\right)\lg\left(\frac{n}{\left(\frac{n}{k}\right)}\right)\right)\\&=n+O\left(S\left(\frac{2n}{k}\right)\lg k\right).\end{aligned}
$$

<a id="b31"></a>

如果 k = 2，则 n = 2i 且 lg k = 1。于是有

<a id="b32"></a>

$$
\begin{aligned}U_i(n)&=S(n)\\ &=n+(S(n)-n)\\ &\le n+(S(2i)-n)\\ &=n+\left(S\left(\frac{2n}{k}\right)-n\right)\\ &=n+\left(S\left(\frac{2n}{k}\right)\lg k-n\right)\\ &=n+O\left(S\left(\frac{2n}{k}\right)\lg k\right).\end{aligned}
$$
