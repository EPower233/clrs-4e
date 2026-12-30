# 16.1 聚合分析

原版第 594–599 页 · [English](../en/clrs-16-1.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-16-2.md#b0) · [手册](clrs-sup-2-l-16-2.md#b0)

参校 · 中文第 3 版 · 17.1 聚合分析 · 第 272 页

<a id="b0"></a>

在聚合分析中，要证明对所有 <em>n</em>，由 <em>n</em> 次操作组成的序列在最坏情况下总共需要 <em>T</em> (<em>n</em>) 时间。因此，在最坏情况下，每次操作的平均代价，即摊还代价，为 <em>T</em> (<em>n</em>)/<em>n</em>。即使序列中有多种操作，这个摊还代价也适用于每次操作。本章将要研究的另外两种方法，即记账法和势能法，可以为不同类型的操作指定不同的摊还代价。

<a id="b1"></a>

### 栈操作

<a id="b2"></a>

作为聚合分析的第一个例子，我们来分析增添了一种新操作的栈。[第 10.1.3 节](clrs-10-1.md#b16)介绍了两种基本的栈操作，每种都需要 <em>O</em>(1) 时间。

<a id="b3"></a>

PUSH(<em>S</em>, <em>x</em>) 将对象 <em>x</em> 压入栈 <em>S</em>。

<a id="b4"></a>

POP(<em>S</em>) 弹出栈 <em>S</em> 的栈顶对象并返回该对象。对空栈调用 POP 会产生错误。

<a id="b5"></a>

<table><tbody><tr><td>栈顶 →</td><td>23</td><td></td><td></td><td></td><td></td></tr><tr><td></td><td>17</td><td></td><td></td><td></td><td></td></tr><tr><td></td><td>6</td><td></td><td></td><td></td><td></td></tr><tr><td></td><td>39</td><td></td><td></td><td></td><td></td></tr><tr><td></td><td>10</td><td>栈顶 →</td><td>10</td><td></td><td></td></tr><tr><td></td><td>47</td><td></td><td>47</td><td></td><td></td></tr><tr><th scope="col" colspan="2">(a)</th><th scope="col" colspan="2">(b)</th><th scope="col" colspan="2">(c)</th></tr></tbody></table>

<a id="b6"></a>

<strong>[图 16.1](clrs-16-1.md#b5)</strong> MULTIPOP 对栈 <em>S</em> 的作用。(a) 为栈的初始状态。MULTIPOP(<em>S</em>, 4) 弹出栈顶的 4 个对象，结果如 (b) 所示。下一个操作是 MULTIPOP(<em>S</em>, 7)，由于栈中剩余的对象不足 7 个，该操作将栈清空，如 (c) 所示。

<a id="b7"></a>

由于这两种操作的运行时间都是 <em>O</em>(1)，不妨将每次操作的代价都视为 1。因此，包含 <em>n</em> 次 PUSH 和 POP 操作的序列的总代价为 <em>n</em>，这 <em>n</em> 次操作的实际运行时间为 Θ(<em>n</em>)。

<a id="b8"></a>

现在增加一个栈操作 MULTIPOP(<em>S</em>, <em>k</em>)，它从栈 <em>S</em> 中移除栈顶的 <em>k</em> 个对象。如果栈中对象少于 <em>k</em> 个，就将栈中所有对象弹出。当然，这个过程假设 <em>k</em> 是正数，否则 MULTIPOP 操作不会改变栈。在 MULTIPOP 的伪代码中，如果当前栈中没有对象，操作 STACK-EMPTY 返回 TRUE，否则返回 FALSE。[图 16.1](clrs-16-1.md#b5) 展示了 MULTIPOP 的一个例子。

<a id="b9"></a>

```
MULTIPOP(S, k)
1  while not STACK-EMPTY(S) and k > 0
2      POP(S)
3      k = k − 1
```

<a id="b10"></a>

在含有 <em>s</em> 个对象的栈上执行 MULTIPOP(<em>S</em>, <em>k</em>)，运行时间是多少？实际运行时间与实际执行的 POP 操作次数成线性关系，因此可以按 PUSH 和 POP 的抽象代价均为 1 来分析 MULTIPOP。<strong>while</strong> 循环的迭代次数等于从栈中弹出的对象数 min {<em>s</em>, <em>k</em>}。每次循环迭代都在第 2 行调用一次 POP。因此，MULTIPOP 的总代价为 min {<em>s</em>, <em>k</em>}，实际运行时间是这个代价的线性函数。

<a id="b11"></a>

现在来分析在初始为空的栈上执行的一个由 <em>n</em> 次 PUSH、POP 和 MULTIPOP 操作组成的序列。由于栈的大小至多为 <em>n</em>，序列中一次 MULTIPOP 操作的最坏情况代价为 <em>O</em>(<em>n</em>)。因此，任意一次栈操作的最坏情况时间为 <em>O</em>(<em>n</em>)，进而一个包含 <em>n</em> 次操作的序列的代价为 <em>O</em>(<em>n</em><sup>2</sup>)，因为序列中至多有 <em>n</em> 次 MULTIPOP 操作，每次代价为 <em>O</em>(<em>n</em>)。这个分析虽然正确，但逐一考虑每次操作的最坏情况代价所得的结果 <em>O</em>(<em>n</em><sup>2</sup>) 并不是紧确的。

<a id="b12"></a>

单独一次 MULTIPOP 的代价确实可能很高，但聚合分析表明，在初始为空的栈上，任意由 <em>n</em> 次 PUSH、POP 和 MULTIPOP 操作组成的序列的代价都有上界 <em>O</em>(<em>n</em>)。为什么呢？对象只有先压入栈中，才能从栈中弹出。因此，在非空栈上调用 POP 的次数（包括在 MULTIPOP 中的调用）至多等于 PUSH 操作的次数，而后者至多为 <em>n</em>。对于任意 <em>n</em>，由 <em>n</em> 次 PUSH、POP 和 MULTIPOP 操作组成的任意序列总共需要 <em>O</em>(<em>n</em>) 时间。将其平摊到 <em>n</em> 次操作上，得到每次操作的平均代价为 <em>O</em>(<em>n</em>)/<em>n</em> = <em>O</em>(1)。聚合分析把平均代价作为每次操作的摊还代价。因此，在这个例子中，三种栈操作的摊还代价都是 <em>O</em>(1)。

<a id="b13"></a>

回顾一下，虽然一次栈操作的平均代价及其相应的平均运行时间为 <em>O</em>(1)，但分析并没有依赖概率推理。我们通过分析得出了 <em>n</em> 次操作组成的序列的最坏情况界 <em>O</em>(<em>n</em>)。将这一总代价除以 <em>n</em>，就得到每次操作的平均代价，也就是摊还代价，为 <em>O</em>(1)。

<a id="b14"></a>

### 二进制计数器递增

<a id="b15"></a>

作为聚合分析的另一个例子，考虑如何实现一个从 0 开始向上计数的 <em>k</em> 位二进制计数器。用位数组 <em>A</em>\[0 : <em>k</em> − 1\] 表示计数器。存储在计数器中的二进制数 <em>x</em> 的最低位在 <em>A</em>\[0\] 中，最高位在 <em>A</em>\[<em>k</em> − 1\] 中，因此 x = ∑<sub>i=0</sub><sup>k−1</sup> A\[i\] · 2<sup>i</sup>。初始时 <em>x</em> = 0，因而对 <em>i</em> = 0, 1，…，<em>k</em> − 1 均有 <em>A</em>\[<em>i</em>\] = 0。要给计数器中的值加 1（模 2<sup><em>k</em></sup>），就调用 INCREMENT 过程。

<a id="b16"></a>

```
INCREMENT(A, k)
1  i = 0
2  while i < k and A[i] == 1
3      A[i] = 0
4      i = i + 1
5  if i < k
6      A[i] = 1
```

<a id="b17"></a>

[图 16.2](clrs-16-1.md#b18) 展示了从初值 0 开始调用 16 次 INCREMENT，直到最终值为 16 的过程中，二进制计数器的变化情况。第 2–4 行的 <strong>while</strong> 循环每次迭代都在第 <em>i</em> 位上加 1。如果 <em>A</em>\[<em>i</em>\] = 1，那么加 1 会把第 <em>i</em> 位翻转为 0，并产生一个值为 1 的进位，在下一次循环迭代中加到第 <em>i</em> + 1 位上。否则循环结束，此时若 <em>i</em> &lt; <em>k</em>, <em>A</em>\[<em>i</em>\] 必定为 0，于是第 6 行在第 <em>i</em> 位上加 1，将 0 翻转为 1。如果循环结束时 <em>i</em> = <em>k</em>，说明这次 INCREMENT 调用将全部 <em>k</em> 位从 1 翻转为 0。每次 INCREMENT 操作的代价与翻转的位数成线性关系。

<a id="b18"></a>

<table><thead><tr><th>计数器的值</th><th><span>A[7]</span></th><th><span>A[6]</span></th><th><span>A[5]</span></th><th><span>A[4]</span></th><th><span>A[3]</span></th><th><span>A[2]</span></th><th><span>A[1]</span></th><th><span>A[0]</span></th><th>总代价</th></tr></thead><tbody><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td>1</td></tr><tr><td>2</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td>3</td></tr><tr><td>3</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td>4</td></tr><tr><td>4</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td>7</td></tr><tr><td>5</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td>8</td></tr><tr><td>6</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td>10</td></tr><tr><td>7</td><td>0</td><td>0</td><td>0</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td>11</td></tr><tr><td>8</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td>15</td></tr><tr><td>9</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td>16</td></tr><tr><td>10</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td>18</td></tr><tr><td>11</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td>19</td></tr><tr><td>12</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td>22</td></tr><tr><td>13</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td>23</td></tr><tr><td>14</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td>25</td></tr><tr><td>15</td><td>0</td><td>0</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td>26</td></tr><tr><td>16</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td>31</td></tr></tbody></table>

<a id="b19"></a>

<strong>[图 16.2](clrs-16-1.md#b18)</strong> 一个 8 位二进制计数器经过连续 16 次 INCREMENT 操作，值从 0 增加到 16 的过程。为得到下一个值而翻转的位用蓝色阴影标出。右侧列出了各步累计的位翻转代价。总代价始终小于 INCREMENT 操作总次数的 2 倍。

<a id="b20"></a>

和栈的例子一样，粗略分析可以得到一个正确但不紧确的界。在最坏情况下，数组 <em>A</em> 中的所有位都是 1，执行一次 INCREMENT 需要 Θ(<em>k</em>) 时间。因此，对初值为零的计数器连续执行 <em>n</em> 次 INCREMENT 操作，在最坏情况下需要 <em>O</em>(<em>nk</em>) 时间。

<a id="b21"></a>

虽然一次 INCREMENT 调用可能翻转全部 <em>k</em> 位，但并非每次调用都会翻转所有位。（注意这与 MULTIPOP 的相似之处，单次调用可能弹出许多对象，但并非每次调用都会弹出许多对象。）如[图 16.2](clrs-16-1.md#b18) 所示，每次调用 INCREMENT，<em>A</em>\[0\] 确实都会翻转。高一位的 <em>A</em>\[1\] 则每两次调用才翻转一次，即对初值为零的计数器连续执行 <em>n</em> 次 INCREMENT 操作，<em>A</em>\[1\] 会翻转 ⌊<em>n</em>/2⌋ 次。类似地，位 <em>A</em>\[2\] 每四次调用才翻转一次，即在 <em>n</em> 次 INCREMENT 操作中翻转 ⌊<em>n</em>/4⌋ 次。一般地，对于 <em>i</em> = 0, 1，…，<em>k</em> − 1，对初值为零的计数器连续执行 <em>n</em> 次 INCREMENT 操作，位 <em>A</em>\[<em>i</em>\] 会翻转 ⌊<em>n</em>/2<sup><em>i</em></sup>⌋ 次。当 <em>i</em> ≥ <em>k</em> 时，位 <em>A</em>\[<em>i</em>\] 不存在，因而不会翻转。因此，这一操作序列中位翻转的总次数为

<a id="b22"></a>

$$
\begin{aligned}\sum_{i=0}^{k-1}\left\lfloor\frac n{2^i}\right\rfloor&<n\sum_{i=0}^\infty\frac1{2^i}\\&=2n\,,\end{aligned}
$$

<a id="b23"></a>

这里使用了第 1142 页的式 (A.7)。因此，对初值为零的计数器连续执行 <em>n</em> 次 INCREMENT 操作，在最坏情况下需要 <em>O</em>(<em>n</em>) 时间。每次操作的平均代价，也就是每次操作的摊还代价，为 <em>O</em>(<em>n</em>)/<em>n</em> = <em>O</em>(1)。

<a id="b24"></a>

### 练习

<a id="b25"></a>

<strong>16.1-1</strong> 如果栈的操作集合中还包含一次将 <em>k</em> 个元素压入栈的 MULTIPUSH 操作，栈操作的摊还代价仍有 <em>O</em>(1) 这个界吗？

[答案](clrs-sup-3-s-16-1-1.md#b0) · [手册](clrs-sup-2-s-16-1-1.md#b0)

<a id="b26"></a>

<strong>16.1-2</strong> 证明如果在 <em>k</em> 位计数器的例子中加入 DECREMENT 操作，那么 <em>n</em> 次操作所需的时间可达 Θ(<em>nk</em>)。

[答案](clrs-sup-3-s-16-1-2.md#b0) · [手册](clrs-sup-2-s-16-1-2.md#b0)

<a id="b27"></a>

<strong>16.1-3</strong> 在某个数据结构上执行一个由 <em>n</em> 次操作组成的序列。若 <em>i</em> 恰为 2 的整数次幂，则第 <em>i</em> 次操作的代价为 <em>i</em>，否则为 1。用聚合分析确定每次操作的摊还代价。

[答案](clrs-sup-3-s-16-1-3.md#b0) · [手册](clrs-sup-2-s-16-1-3.md#b0)
