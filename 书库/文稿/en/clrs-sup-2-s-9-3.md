# Solution to Problem 9-3

Source pages 211–215 · [中文](../zh/clrs-sup-2-s-9-3.md) · [目录](../目录.md)

[Question](clrs-9-problems.md#b10)

<a id="b0"></a>

<strong><em>a.</em></strong> The median x of the elements x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>, is an element x = x<sub>k</sub> satisfying |{x<sub>i</sub>: 1 ≤ i ≤ n and x<sub>i</sub> &lt; x}| ≤ n/2 and |{x<sub>i</sub>: 1 ≤ i ≤ n and x<sub>i</sub> &gt; x}| ≤ n/2. If each element x<sub>i</sub> is assigned a weight w<sub>i</sub> = 1/n, then we get

<a id="b1"></a>

$$
\begin{aligned}\sum_{x_i<x}w_i&=\sum_{x_i<x}\frac{1}{n}\\&=\frac{1}{n}\cdot\sum_{x_i<x}1\\&=\frac{1}{n}\cdot\lvert\{x_i:1\le i\le n\text{ and }x_i<x\}\rvert\\&\le\frac{1}{n}\cdot\frac{n}{2}\\&=\frac{1}{2},\end{aligned}
$$

<a id="b2"></a>

and

<a id="b3"></a>

$$
\begin{aligned}\sum_{x_i>x}w_i&=\sum_{x_i>x}\frac{1}{n}\\&=\frac{1}{n}\cdot\sum_{x_i>x}1\\&=\frac{1}{n}\cdot\lvert\{x_i:1\le i\le n\text{ and }x_i>x\}\rvert\\&\le\frac{1}{n}\cdot\frac{n}{2}\\&=\frac{1}{2},\end{aligned}
$$

<a id="b4"></a>

which proves that x is also the weighted median of x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub> with weights

<a id="b5"></a>

$$
w_i=\frac1n,\qquad i=1,2,\ldots,n.
$$

<a id="b6"></a>

<strong><em>b.</em></strong> First, sort the n elements into increasing order by x<sub>i</sub> values. Then, scan the array of sorted x<sub>i</sub>’s, starting with the smallest element and accumulating weights as you scan, until the total exceeds 1/2. The last element, say x<sub>k</sub>, whose weight caused the total to exceed 1/2, is the weighted median. Notice that the total weight of all elements smaller than x<sub>k</sub> is less than 1/2, because x<sub>k</sub> was the first element that caused the total weight to exceed 1/2. Similarly, the total weight of all elements larger than x<sub>k</sub> is also less than 1/2, because the total weight of all the elements up to and including x<sub>k</sub> exceeds 1/2.

<a id="b7"></a>

The sorting phase can be done in O(n lg n) worst-case time (using merge sort or heapsort), and the scanning phase takes O(n) time. The total running time in the worst case, therefore, is O(n lg n).

<a id="b8"></a>

<strong><em>c.</em></strong> To find the weighted median in Θ(n) worst-case time, use the Θ(n) worst-case median algorithm in [Section 9.3](clrs-9-3.md). (Although the first paragraph of the section only claims an O(n) upper bound, it is easy to see that the more precise running time of Θ(n) applies as well, since steps 1, 2, and 4 of `SELECT` actually take Θ(n) time.)

<a id="b9"></a>

The weighted-median algorithm works as follows. If n ≤ 2, just return the brute-force solution. Otherwise, proceed as follows. Find the actual median x<sub>k</sub> of the n elements and then partition around it. Then, compute the total weights of the two halves. If the weights of the two halves are each strictly less than 1/2, then the weighted median is x<sub>k</sub>. Otherwise, the weighted median should be in the half with total weight exceeding 1/2. The total weight of the “light” half is lumped into the weight of x<sub>k</sub>, and the search continues within the half that weighs more than 1/2. Here’s pseudocode, which takes as input a set

<a id="b10"></a>

$$
X = \{ x_{1},\allowbreak  x_{2},\allowbreak  \ldots ,\allowbreak  x_{n}\} :
$$

<a id="b11"></a>

```
WEIGHTED-MEDIAN(X)
  if n == 1
    return x₁
  elseif n == 2
    if w₁ ≥ w₂
      return x₁
    else return x₂
  else find the median x_{k} of X = {x₁, x₂, …, x_{n}}
    partition the set X around x_{k}
    compute W_{L}=\sum_{x_{i}<x_{k}}w_{i} and W_{G}=\sum_{x_{i}>x_{k}}w_{i}
    if W_{L} < 1/2 and W_{G} < 1/2
      return x_{k}
    elseif W_{L} > 1/2
      w_{k} = w_{k} + W_{G}
      X′ = {x_{i} ∈ X : x_{i} ≤ x_{k}}
      return WEIGHTED-MEDIAN(X′)
    else w_{k} = w_{k} + W_{L}
      X′ = {x_{i} ∈ X : x_{i} ≥ x_{k}}
      return WEIGHTED-MEDIAN(X′)
```

<a id="b12"></a>

The recurrence for the worst-case running time of `WEIGHTED-MEDIAN` is T(n) = T(n/2 + 1) + Θ(n), since there is at most one recursive call on half the number of elements, plus the median element x<sub>k</sub>, and all the work preceding the recursive call takes Θ(n) time. The solution of the recurrence is T(n) = Θ(n).

<a id="b13"></a>

<strong><em>d.</em></strong> Let the n points be denoted by their coordinates x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>, let the corresponding weights be w<sub>1</sub>, w<sub>2</sub>, …, w<sub>n</sub>, and let x = x<sub>k</sub> be the weighted median. For any point p, let $f(p)=\sum^{n}_{i=1}w_{i}|p-x_{i}|$; we want to find a point p such that f(p) is minimum. Let y be any point (real number) other than x. We show the optimality of the weighted median x by showing that f(y) − f(x) ≥ 0. We examine separately the cases in which y &gt; x and x &gt; y. For any x and y, we have

<a id="b14"></a>

$$
\begin{aligned}f(y)-f(x)&=\sum_{i=1}^n w_i\lvert y-x_i\rvert-\sum_{i=1}^n w_i\lvert x-x_i\rvert\\&=\sum_{i=1}^n w_i(\lvert y-x_i\rvert-\lvert x-x_i\rvert).\end{aligned}
$$

<a id="b15"></a>

When y &gt; x, we bound the quantity |y − x<sub>i</sub>| − |x − x<sub>i</sub>| from below by examining three cases:

<a id="b16"></a>

1\. x &lt; y ≤ x<sub>i</sub>: Here, |x − y| + |y − x<sub>i</sub>| = |x − x<sub>i</sub>| and |x − y| = y − x, which imply that |y − x<sub>i</sub>| − |x − x<sub>i</sub>| = − |x − y| = x − y.

<a id="b17"></a>

2\. x &lt; x<sub>i</sub> ≤ y: Here, |y − x<sub>i</sub>| ≥ 0 and |x<sub>i</sub> − x| ≤ y − x, which imply that

<a id="b18"></a>

$$
|y - x_{i}| - |x - x_{i}| \ge  -(y - x) = x - y .
$$

<a id="b19"></a>

3\. x<sub>i</sub> ≤ x &lt; y: Here, |x − x<sub>i</sub>| + |y − x| = |y − x<sub>i</sub>| and |y − x| = y − x, which imply that |y − x<sub>i</sub>| − |x − x<sub>i</sub>| = |y − x| = y − x.

<a id="b20"></a>

Separating out the first two cases, in which x &lt; x<sub>i</sub>, from the third case, in which x ≥ x<sub>i</sub>, we get

<a id="b21"></a>

$$
\begin{aligned}f(y)-f(x)&=\sum_{i=1}^nw_i(|y-x_i|-|x-x_i|)\\ &\ge\sum_{x<x_i}w_i(x-y)+\sum_{x\ge x_i}w_i(y-x)\\ &=(y-x)\left(\sum_{x\ge x_i}w_i-\sum_{x<x_i}w_i\right).\end{aligned}
$$

<a id="b22"></a>

The property that $\sum_{x_{i}<x}w_{i}<1/2$ implies that $\sum_{x\ge x_{i}}w_{i}\ge1/2$. This fact, combined with y − x &gt; 0, yields that f(y) − f(x) ≥ 0. In the third case, where x ≥ x<sub>i</sub> and |y − x<sub>i</sub>| − |x − x<sub>i</sub>| = |y − x| = y − x &gt; 0, we get

<a id="b23"></a><a id="b24"></a>

$$
\begin{aligned}f(y)-f(x)&=\sum_{i=1}^n w_i(\lvert y-x_i\rvert-\lvert x-x_i\rvert)\\&=\sum_{i=1}^n w_i(y-x)\\&\ge  0.\end{aligned}
$$

<a id="b25"></a>

When x &gt; y, we again bound the quantity |y − x<sub>i</sub>| − |x − x<sub>i</sub>| from below by examining three cases:

<a id="b26"></a>

1\. x<sub>i</sub> ≤ y &lt; x: Here, |y − x<sub>i</sub>| + |x − y| = |x − x<sub>i</sub>| and |x − y| = x − y, which imply that |y − x<sub>i</sub>| − |x − x<sub>i</sub>| = − |x − y| = y − x.

<a id="b27"></a>

2\. y ≤ x<sub>i</sub> &lt; x: Here, |y − x<sub>i</sub>| ≥ 0 and |x − x<sub>i</sub>| ≤ x − y, which imply that

<a id="b28"></a>

$$
|y - x_{i}| - |x - x_{i}| \ge  -(x - y) = y - x .
$$

<a id="b29"></a>

3\. y &lt; x ≤ x<sub>i</sub>. Here, |x − y| + |x − x<sub>i</sub>| = |y − x<sub>i</sub>| and |x − y| = x − y, which imply that |y − x<sub>i</sub>| − |x − x<sub>i</sub>| = |x − y| = x − y.

<a id="b30"></a>

Separating out the first two cases, in which x &gt; x<sub>i</sub>, from the third case, in which x ≤ x<sub>i</sub>, we get

<a id="b31"></a>

$$
\begin{aligned}f(y)-f(x)&=\sum_{i=1}^nw_i(|y-x_i|-|x-x_i|)\\ &\ge\sum_{x>x_i}w_i(y-x)+\sum_{x\le x_i}w_i(x-y)\\ &=(x-y)\left(\sum_{x\le x_i}w_i-\sum_{x>x_i}w_i\right).\end{aligned}
$$

<a id="b32"></a>

The property that $\sum_{x_{i}>x}w_{i}\le1/2$ implies that $\sum_{x\le x_{i}}w_{i}\ge1/2$. This fact, combined with x − y &gt; 0, yields that f(y) − f(x) &gt; 0. In the third case, where x ≤ x<sub>i</sub> and |y − x<sub>i</sub>| − |x − x<sub>i</sub>| = |x − y| = x − y &gt; 0, we get

<a id="b33"></a><a id="b34"></a>

$$
\begin{aligned}f(y)-f(x)&=\sum_{i=1}^n w_i(\lvert y-x_i\rvert-\lvert x-x_i\rvert)\\&=\sum_{i=1}^n w_i(x-y)\\&\ge  0.\end{aligned}
$$

<a id="b35"></a>

<strong><em>e.</em></strong> We are given n 2-dimensional points p<sub>1</sub>, p<sub>2</sub>, …, p<sub>n</sub>, where each p<sub>i</sub> is a pair of real numbers p<sub>i</sub> = (x<sub>i</sub>, y<sub>i</sub>), and positive weights w<sub>1</sub>, w<sub>2</sub>, …, w<sub>n</sub>. The goal is to find a point p = (x, y) that minimizes the sum

<a id="b36"></a>

$$
f(x,y)=\sum^{n}_{i=1}w_{i}(|x-x_{i}|+|y-y_{i}|).
$$

<a id="b37"></a>

We can express the cost function of the two variables, f(x, y), as the sum of two functions of one variable each: f(x, y) = g(x) + h(y), where g(x) = $\sum^{n}_{i=1}w_{i}|x-x_{i}|$, and $h(y)=\sum^{n}_{i=1}w_{i}|y-y_{i}|$. The goal of finding a point p = (x, y) that minimizes the value of f(x, y) can be achieved by treating each dimension independently, because g does not depend on y and h does not depend on x. Thus,

<a id="b38"></a>

$$
\begin{aligned}\min_{x,y}\{f(x,y)\}&=\min_{x,y}\{g(x)+h(y)\}\\ &=\min_x\left\{\min_y\{g(x)+h(y)\}\right\}\\ &=\min_x\left\{g(x)+\min_y\{h(y)\}\right\}\\ &=\min_x\{g(x)\}+\min_y\{h(y)\}.\end{aligned}
$$

<a id="b39"></a>

Consequently, finding the best location in 2 dimensions can be done by finding the weighted median x<sub>k</sub> of the x-coordinates and then finding the weighted median y<sub>j</sub> of the y-coordinates. The point (x<sub>k</sub>, y<sub>j</sub>) is an optimal solution for the 2-dimensional post-office location problem.
