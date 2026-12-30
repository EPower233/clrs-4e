# Solution to Exercise 7.4-2

Source pages 163–165 · [中文](../zh/clrs-sup-2-s-7-4-2.md) · [目录](../目录.md)

[Question](clrs-7-4.md#b48)

<a id="b0"></a>

To show that quicksort’s best-case running time is Ω(n lg n), we use a technique similar to the one used in [Section 7.4.1](clrs-7-4.md#b1) to show that its worst-case running time is O(n<sup>2</sup>).

<a id="b1"></a>

Let T(n) be the best-case time for the procedure `QUICKSORT` on an input of size n. We have the recurrence

<a id="b2"></a>

$$
T(n) = \min  \{ T(q) + T(n - q - 1): 0 \le  q \le  n - 1\}  + \Theta (n).
$$

<a id="b3"></a>

We guess that T(n) ≥ cn lg n for some constant c. Substituting this guess into the recurrence, we obtain

<a id="b4"></a>

$$
\begin{aligned}T(n)&\ge\min\{cq\lg q+c(n-q-1)\lg(n-q-1):0\le q\le n-1\}+\Theta(n)\\&=c\cdot\min\{q\lg q+(n-q-1)\lg(n-q-1):0\le q\le n-1\}+\Theta(n).\end{aligned}
$$

<a id="b5"></a>

As we’ll show below, the expression q lg q + (n − q − 1) lg(n − q − 1) achieves a minimum over the range 0 ≤ q ≤ n − 1 when q = n − q − 1, or q = (n − 1)/2, since the first derivative of the expression with respect to q is 0 when q = (n − 1)/2 and the second derivative of the expression is positive. (It doesn’t matter that q is not an integer when n is even, since we’re just trying to determine the minimum value of a function, knowing that when we constrain q to integer values, the function’s value will be no lower.)

<a id="b6"></a>

Choosing q = (n − 1)/2 gives n − q − 1 = (n − 1)/2, and thus the bound

<a id="b7"></a>

$$
\begin{aligned}&\min\{q\lg q+(n-q-1)\lg(n-q-1):0\le q\le n-1\}\\&\qquad\quad{}\ge\frac{n-1}2\lg\frac{n-1}2+\left(n-\frac{n-1}2-1\right)\lg\left(n-\frac{n-1}2-1\right)\\&\qquad\quad{}=(n-1)\lg\frac{n-1}2.\end{aligned}
$$

<a id="b8"></a>

Continuing with our bounding of T(n), we obtain, for n ≥ 2,

<a id="b9"></a>

$$
\begin{aligned}T(n)&\ge c(n-1)\lg\frac{n-1}2+\Theta(n)\\&=c(n-1)\lg(n-1)-c(n-1)+\Theta(n)\\&=cn\lg(n-1)-c\lg(n-1)-c(n-1)+\Theta(n)\end{aligned}
$$

<a id="b10"></a>

$$
\ge cn\lg\left(\frac{n}{2}\right)-c\lg(n-1)-c(n-1)+\Theta(n)
$$

(since n ≥ 2)

<a id="b11"></a>

$$
\begin{aligned}&=cn\lg n-cn-c\lg(n-1)-cn+c+\Theta(n)\\&=cn\lg n-(2cn+c\lg(n-1)-c)+\Theta(n)\\&\ge cn\lg n,\end{aligned}
$$

<a id="b12"></a><a id="b13"></a>

since we can pick the constant c small enough so that the Θ(n) term dominates the quantity 2cn + c lg(n − 1) − c. Thus, the best-case running time of quicksort is $\Omega (n \lg  n)$.

<a id="b14"></a>

Letting f(q) = q lg q + (n − q − 1) lg(n − q − 1), we now show how to find the minimum value of this function in the range 0 ≤ q ≤ n − 1. We need to find the value of q for which the derivative of f with respect to q is 0. We rewrite this function as

<a id="b15"></a>

$$
f(q)=\frac{q\ln q+(n-q-1)\ln(n-q-1)}{\ln2},
$$

<a id="b16"></a>

and so

<a id="b17"></a>

$$
\begin{aligned}f'(q)&=\frac{d}{dq}\left(\frac{q\ln q+(n-q-1)\ln(n-q-1)}{\ln 2}\right)\\&=\frac{\ln q+1-\ln(n-q-1)-1}{\ln 2}\\&=\frac{\ln q-\ln(n-q-1)}{\ln 2}.\end{aligned}
$$

<a id="b18"></a>

The derivative f′(q) is 0 when q = n − q − 1, or when q = (n − 1)/2. To verify that q = (n − 1)/2 is indeed a minimum (not a maximum or an inflection point), we need to check that the second derivative of f is positive at q = (n − 1)/2:

<a id="b19"></a>

$$
\begin{aligned}f''(q)&=\frac{d}{dq}\left(\frac{\ln q-\ln(n-q-1)}{\ln 2}\right)\\&=\frac{1}{\ln 2}\left(\frac{1}{q}+\frac{1}{n-q-1}\right)\end{aligned}
$$

<a id="b20"></a>

and

<a id="b21"></a>

$$
\begin{aligned}f''\left(\frac{n-1}{2}\right)&=\frac{1}{\ln 2}\left(\frac{2}{n-1}+\frac{2}{n-1}\right)\\&=\frac{1}{\ln 2}\cdot\frac{4}{n-1}\end{aligned}
$$

<a id="b22"></a>

$$
>0
$$

(since n ≥ 2) .
