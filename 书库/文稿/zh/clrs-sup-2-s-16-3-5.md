# 练习 16.3-5 解答

原版第 435–436 页 · [English](../en/clrs-sup-2-s-16-3-5.md) · [目录](../目录.md)

[原题](clrs-16-3.md#b40)

<a id="b0"></a>

实现方法与[练习 10.1-7](clrs-10-1.md#b43) 的解答相同：

<a id="b1"></a>

将两个栈记为 S<sub>1</sub> 和 S<sub>2</sub>。

<a id="b2"></a>

要执行 `ENQUEUE`，将新元素压入栈 S<sub>1</sub>。这一操作需要 O(1) 时间。

<a id="b3"></a>

要执行 `DEQUEUE`，从栈 S<sub>2</sub> 弹出栈顶元素。如果请求执行 `DEQUEUE` 时栈 S<sub>2</sub> 为空，先把栈 S<sub>1</sub> 中的所有元素移到栈 S<sub>2</sub> 中，方法是每次从栈 S<sub>1</sub> 弹出一个元素，再将它压入栈 S<sub>2</sub>。转移时栈中元素的顺序被颠倒，因此最早入队的元素现在位于栈顶，可以用 `DEQUEUE` 移除。

<a id="b4"></a>

`DEQUEUE` 在最佳情况下需要 O(1) 时间，在最坏情况下需要 O(n) 时间。每个元素至多从栈 S<sub>1</sub> 移到栈 S<sub>2</sub> 一次，因此分摊到全部操作上，平均每次操作的时间为 O(1)。

<a id="b5"></a>

设常数 k 表示入栈与出栈操作实际代价的最大值，p<sub>i</sub> 表示第 i 次操作后栈 S<sub>1</sub> 中的元素数，q<sub>i</sub> 表示第 i 次操作后栈 S<sub>2</sub> 中的元素数。采用势函数 Φ(D<sub>i</sub>) = 2k(2p<sub>i</sub> + q<sub>i</sub>)。得到以下摊还代价：

<a id="b6"></a>

- 执行 `ENQUEUE` 时，c<sub>i</sub> ≤ k、p<sub>i</sub> = p<sub>i −1</sub> + 1 且 q<sub>i</sub> = q<sub>i −1</sub>。于是，Φ(D<sub>i</sub>) − Φ(D<sub>i −1</sub>) = 4k，从而

<a id="b7"></a><a id="b8"></a><a id="b9"></a>

$$
\begin{aligned}\hat{c}_{i}&=c_{i}+\Phi(D_{i})-\Phi(D_{i-1})\\&\le  5k\\&= O(1).\end{aligned}
$$

<a id="b10"></a>

- 栈 S<sub>2</sub> 非空时执行 `DEQUEUE`，有 c<sub>i</sub> ≤ k、p<sub>i</sub> = p<sub>i −1</sub> 且 q<sub>i</sub> = q<sub>i −1</sub> + 1。于是，Φ(D<sub>i</sub>) − Φ(D<sub>i −1</sub>) = −2k，从而

<a id="b11"></a><a id="b12"></a><a id="b13"></a>

$$
\begin{aligned}\hat{c}_{i}&=c_{i}+\Phi(D_{i})-\Phi(D_{i-1})\\&\le k-2k\\&= -k\\&= O(1).\end{aligned}
$$

<a id="b14"></a>

- 栈 S<sub>2</sub> 为空时执行 `DEQUEUE`，有 c<sub>i</sub> ≤ 2kp<sub>i −1</sub> + 1（将栈 S<sub>1</sub> 中的每个元素从 S<sub>1</sub> 弹出并压入栈 S<sub>2</sub>，然后从 S<sub>2</sub> 弹出一个元素）、p<sub>i</sub> = 0 且 q<sub>i</sub> = p<sub>i −1</sub> + 1。于是，

<a id="b15"></a>

$$
\begin{aligned}\Phi(D_{i})-\Phi(D_{i-1})&=2kp_{i-1}-2k(2p_{i-1})\\&=-2kp_{i-1},\end{aligned}
$$

<a id="b16"></a>

从而

<a id="b17"></a><a id="b18"></a><a id="b19"></a>

$$
\begin{aligned}\hat{c}_{i}&=c_{i}+\Phi(D_{i})-\Phi(D_{i-1})\\&\le(2kp_{i-1}+1)-2kp_{i-1}\\&= 1\\&= O(1).\end{aligned}
$$
