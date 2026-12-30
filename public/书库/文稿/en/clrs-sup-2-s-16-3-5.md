# Solution to Exercise 16.3-5

Source pages 435–436 · [中文](../zh/clrs-sup-2-s-16-3-5.md) · [目录](../目录.md)

[Question](clrs-16-3.md#b40)

<a id="b0"></a>

The implementation is the same as in the answer given for [Exercise 10.1-7](clrs-10-1.md#b43):

<a id="b1"></a>

Call our two stacks S<sub>1</sub> and S<sub>2</sub>.

<a id="b2"></a>

To `ENQUEUE`, push a new element onto stack S<sub>1</sub>. This operation takes O(1) time.

<a id="b3"></a>

To `DEQUEUE`, pop the top element from stack S<sub>2</sub>. If stack S<sub>2</sub> is empty when a `DEQUEUE` is requested, first empty stack S<sub>1</sub> into stack S<sub>2</sub> by popping elements one at a time from stack S<sub>1</sub> and pushing them onto stack S<sub>2</sub>. Copying the stack reverses its order, so that the oldest element is then on top and can be removed with `DEQUEUE`.

<a id="b4"></a>

`DEQUEUE` takes O(1) time in the best case and O(n) time in the worst case. Each element is moved from stack S<sub>1</sub> to stack S<sub>2</sub> at most one time, so that the time averaged over all operations is O(1).

<a id="b5"></a>

Let the constant k the denote the maximum of the actual costs of pushing onto or popping from a stack, p<sub>i</sub> denote the number of elements in stack S<sub>1</sub> after the ith operation, and q<sub>i</sub> denote the number of elements in stack S<sub>2</sub> after the i operation. Use the potential function Φ(D<sub>i</sub>) = 2k(2p<sub>i</sub> + q<sub>i</sub>). We get the following amortized costs:

<a id="b6"></a>

- `ENQUEUE`: c<sub>i</sub> ≤ k, p<sub>i</sub> = p<sub>i −1</sub> + 1, and q<sub>i</sub> = q<sub>i −1</sub>. Then, Φ(D<sub>i</sub>) − Φ(D<sub>i −1</sub>) = 4k, so that

<a id="b7"></a><a id="b8"></a><a id="b9"></a>

$$
\begin{aligned}\hat{c}_{i}&=c_{i}+\Phi(D_{i})-\Phi(D_{i-1})\\&\le  5k\\&= O(1).\end{aligned}
$$

<a id="b10"></a>

- `DEQUEUE` when stack S<sub>2</sub> is not empty: c<sub>i</sub> ≤ k, p<sub>i</sub> = p<sub>i −1</sub>, and q<sub>i</sub> = q<sub>i −1</sub> + 1. Then, Φ(D<sub>i</sub>) − Φ(D<sub>i −1</sub>) = −2k, so that

<a id="b11"></a><a id="b12"></a><a id="b13"></a>

$$
\begin{aligned}\hat{c}_{i}&=c_{i}+\Phi(D_{i})-\Phi(D_{i-1})\\&\le k-2k\\&= -k\\&= O(1).\end{aligned}
$$

<a id="b14"></a>

- `DEQUEUE` when stack S<sub>2</sub> is empty: c<sub>i</sub> ≤ 2kp<sub>i −1</sub> + 1 (each item in stack S<sub>1</sub> is popped from S<sub>1</sub> and pushed onto stack S<sub>2</sub>, and then one item is popped from S<sub>2</sub>), p<sub>i</sub> = 0, and q<sub>i</sub> = p<sub>i −1</sub> + 1. Then,

<a id="b15"></a>

$$
\begin{aligned}\Phi(D_{i})-\Phi(D_{i-1})&=2kp_{i-1}-2k(2p_{i-1})\\&=-2kp_{i-1},\end{aligned}
$$

<a id="b16"></a>

so that

<a id="b17"></a><a id="b18"></a><a id="b19"></a>

$$
\begin{aligned}\hat{c}_{i}&=c_{i}+\Phi(D_{i})-\Phi(D_{i-1})\\&\le(2kp_{i-1}+1)-2kp_{i-1}\\&= 1\\&= O(1).\end{aligned}
$$
