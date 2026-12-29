# 思考题 2-3 解答

原版第 41–42 页 · [English](../en/clrs-sup-2-s-2-3.md) · [目录](../目录.md)

[原题](clrs-2-problems.md#b16)

<a id="b0"></a>

a. 过程 `HORNER` 的运行时间为 Θ(n)。<strong>for</strong> 循环迭代 n + 1 次，每次迭代需要常数时间。

<a id="b1"></a>

b. 以下过程从头计算多项式的每一项。

<a id="b2"></a>

```
EVALUATE-POLYNOMIAL(A, n, x)
  p = 0
  for i = 0 to n
    power = 1
    for k = 1 to i
      power = power ⋅ x
    p = p + A[i] ⋅ power
  return p
```

<a id="b3"></a>

注意，当 i = 0 时，<strong>for</strong> 循环一次也不执行。

<a id="b4"></a>

为确定运行时间，注意外层 <strong>for</strong> 循环迭代 n + 1 次。给定 i 的值，内层 <strong>for</strong> 循环迭代 i 次，每次只需常数时间。内层循环的总迭代次数为 0 + 1 + 2 + ⋯ + n = n(n + 1)/2，即 Θ(n<sup>2</sup>)。（注意，虽然参数 n 可以等于 0，但此时输入规模为 1，所以无须考虑在输入规模为 0 时如何对 Θ(n<sup>2</sup>) 求值。）这种方法比霍纳法则慢。

<a id="b5"></a>

c. 初始化：<strong>for</strong> 循环第一次迭代开始时，i = n，因此循环不变式中的求和从 k = 0 到 k = −1。也就是说，这是一个空和，等于 0，恰好是 p 的初值。

<a id="b6"></a>

<strong>保持：</strong> 假设对给定的 i 值，进入 <strong>for</strong> 循环的某次迭代时，循环不变式成立，即 $p=\sum^{n-(i+1)}_{k=0}A[k+i+1]\cdot x^{k}$。用 p′ 表示第 3 行计算出的 p 的新值。于是有

<a id="b7"></a>

$$
\begin{aligned}p'&=A[i]+x\cdot p\\&=A[i]+x\cdot\sum_{k=0}^{n-(i+1)}A[k+i+1]\cdot x^k\\&=A[i]+\sum_{k=0}^{n-(i+1)}A[k+i+1]\cdot x^{k+1}\\&=A[i]+\sum_{k=1}^{n-i}A[k+i]\cdot x^k\\&=\sum_{k=0}^{n-i}A[k+i]\cdot x^k.\end{aligned}
$$

<a id="b8"></a>

进入下一次迭代时，将 i 减 1，因此本次迭代中的值 i 就是下一次迭代中的 i + 1。于是，进入下一次迭代时有 p = $\sum^{n-(i+1)}_{k=0}A[k+i+1]\cdot x^{k}$，循环不变式得以保持。

<a id="b9"></a>

<strong>终止：</strong> <strong>for</strong> 循环执行 n + 1 次迭代后终止。终止时，i = −1。由循环不变式可知，$p=\sum^{n}_{k=0}A[k]\cdot x^{k}$，其值等于 P(x)。
