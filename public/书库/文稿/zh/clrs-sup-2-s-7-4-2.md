# 练习 7.4-2 解答

原版第 163–165 页 · [English](../en/clrs-sup-2-s-7-4-2.md) · [目录](../目录.md)

[原题](clrs-7-4.md#b48)

<a id="b0"></a>

为证明快速排序的最好情况运行时间为 Ω(n lg n)，我们采用与[第 7.4.1 节](clrs-7-4.md#b1)中证明其最坏情况运行时间为 O(n<sup>2</sup>) 所用方法类似的技巧。

<a id="b1"></a>

令 T(n) 为过程 `QUICKSORT` 在规模为 n 的输入上的最好情况运行时间。有递归式

<a id="b2"></a>

$$
T(n) = \min  \{ T(q) + T(n - q - 1): 0 \le  q \le  n - 1\}  + \Theta (n).
$$

<a id="b3"></a>

我们猜测存在某个常数 c，使得 T(n) ≥ cn lg n。将这个猜测代入递归式，得到

<a id="b4"></a>

$$
\begin{aligned}T(n)&\ge\min\{cq\lg q+c(n-q-1)\lg(n-q-1):0\le q\le n-1\}+\Theta(n)\\&=c\cdot\min\{q\lg q+(n-q-1)\lg(n-q-1):0\le q\le n-1\}+\Theta(n).\end{aligned}
$$

<a id="b5"></a>

正如下文将要证明的，表达式 q lg q + (n − q − 1) lg(n − q − 1) 在范围 0 ≤ q ≤ n − 1 内于 q = n − q − 1，即 q = (n − 1)/2 时达到最小值，因为该表达式对 q 的一阶导数在 q = (n − 1)/2 时为 0，且二阶导数为正。（当 n 为偶数时，q 不是整数，这无关紧要，因为我们只想确定函数的最小值，而将 q 限制为整数后，函数值不会更小。）

<a id="b6"></a>

选取 q = (n − 1)/2，得到 n − q − 1 = (n − 1)/2，从而得到以下界：

<a id="b7"></a>

$$
\begin{aligned}&\min\{q\lg q+(n-q-1)\lg(n-q-1):0\le q\le n-1\}\\&\qquad\quad{}\ge\frac{n-1}2\lg\frac{n-1}2+\left(n-\frac{n-1}2-1\right)\lg\left(n-\frac{n-1}2-1\right)\\&\qquad\quad{}=(n-1)\lg\frac{n-1}2.\end{aligned}
$$

<a id="b8"></a>

继续推导 T(n) 的界，对于 n ≥ 2，有

<a id="b9"></a>

$$
\begin{aligned}T(n)&\ge c(n-1)\lg\frac{n-1}2+\Theta(n)\\&=c(n-1)\lg(n-1)-c(n-1)+\Theta(n)\\&=cn\lg(n-1)-c\lg(n-1)-c(n-1)+\Theta(n)\end{aligned}
$$

<a id="b10"></a>

$$
\ge cn\lg\left(\frac{n}{2}\right)-c\lg(n-1)-c(n-1)+\Theta(n)
$$

（因为 n ≥ 2）

<a id="b11"></a>

$$
\begin{aligned}&=cn\lg n-cn-c\lg(n-1)-cn+c+\Theta(n)\\&=cn\lg n-(2cn+c\lg(n-1)-c)+\Theta(n)\\&\ge cn\lg n,\end{aligned}
$$

<a id="b12"></a><a id="b13"></a>

这是因为可以将常数 c 取得足够小，使得 Θ(n) 项占优于 2cn + c lg(n − 1) − c。因此，快速排序的最好情况运行时间为 $\Omega (n \lg  n)$。

<a id="b14"></a>

令 f(q) = q lg q + (n − q − 1) lg(n − q − 1)。现在说明如何求这个函数在区间 0 ≤ q ≤ n − 1 上的最小值。需要找出使 f 关于 q 的导数为 0 的 q 值。将该函数改写为

<a id="b15"></a>

$$
f(q)=\frac{q\ln q+(n-q-1)\ln(n-q-1)}{\ln2},
$$

<a id="b16"></a>

从而

<a id="b17"></a>

$$
\begin{aligned}f'(q)&=\frac{d}{dq}\left(\frac{q\ln q+(n-q-1)\ln(n-q-1)}{\ln 2}\right)\\&=\frac{\ln q+1-\ln(n-q-1)-1}{\ln 2}\\&=\frac{\ln q-\ln(n-q-1)}{\ln 2}.\end{aligned}
$$

<a id="b18"></a>

当 q = n − q − 1，即 q = (n − 1)/2 时，导数 f′(q) 为 0。为验证 q = (n − 1)/2 确实是极小值点（而非极大值点或拐点），需要检查 f 的二阶导数在 q = (n − 1)/2 处是否为正：

<a id="b19"></a>

$$
\begin{aligned}f''(q)&=\frac{d}{dq}\left(\frac{\ln q-\ln(n-q-1)}{\ln 2}\right)\\&=\frac{1}{\ln 2}\left(\frac{1}{q}+\frac{1}{n-q-1}\right)\end{aligned}
$$

<a id="b20"></a>

以及

<a id="b21"></a>

$$
\begin{aligned}f''\left(\frac{n-1}{2}\right)&=\frac{1}{\ln 2}\left(\frac{2}{n-1}+\frac{2}{n-1}\right)\\&=\frac{1}{\ln 2}\cdot\frac{4}{n-1}\end{aligned}
$$

<a id="b22"></a>

$$
>0
$$

（因为 n ≥ 2）.
