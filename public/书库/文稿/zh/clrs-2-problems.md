# 思考题

原版第 78–81 页 · [English](../en/clrs-2-problems.md) · [目录](../目录.md)

<a id="b0"></a>

2-1 在归并排序中对小数组采用插入排序

[答案](clrs-sup-3-s-2-1.md#b0) · [手册](clrs-sup-2-s-2-1.md#b0)

<a id="b1"></a>

尽管归并排序的最坏情况运行时间为 Θ(<em>n</em> lg <em>n</em>)，插入排序的最坏情况运行时间为 Θ(<em>n</em><sup>2</sup>)，但在许多机器上，当问题规模较小时，插入排序的常数因子能使它在实际运行中更快。因此，在归并排序中，当子问题变得足够小时，改用插入排序来增大递归树叶结点所处理的子问题规模，是一种合理的做法。考虑对归并排序作如下修改：先用插入排序对 <em>n</em>/<em>k</em> 个长度为 <em>k</em> 的子表分别排序，再用标准的归并机制将它们合并，其中 <em>k</em> 的值待定。

<a id="b2"></a>

a. 证明插入排序可以在最坏情况时间 Θ(<em>nk</em>) 内将这 <em>n</em>/<em>k</em> 个长度均为 <em>k</em> 的子表分别排好序。

<a id="b3"></a>

b. 说明如何在最坏情况时间 Θ(<em>n</em> lg(<em>n</em>/<em>k</em>)) 内合并这些子表。

<a id="b4"></a>

c. 已知修改后的算法的最坏情况运行时间为 Θ(<em>nk</em> + <em>n</em> lg(<em>n</em>/<em>k</em>))。如果要求修改后的算法与标准归并排序的运行时间用 Θ 记号表示时相同，那么用 <em>n</em> 的函数表示时，<em>k</em> 最大可以取多大？

<a id="b5"></a>

d. 在实际应用中，应当如何选择 <em>k</em>？

<a id="b6"></a>

2-2 冒泡排序的正确性

[答案](clrs-sup-3-s-2-2.md#b0) · [手册](clrs-sup-2-s-2-2.md#b0)

<a id="b7"></a>

冒泡排序是一种流行但效率不高的排序算法。它反复交换次序颠倒的相邻元素。过程 [BUBBLESORT](clrs-2-problems.md#b8) 对数组 <em>A</em>\[1 : <em>n</em>\] 进行排序。

<a id="b8"></a>

```
BUBBLESORT(A, n)
1  for i = 1 to n – 1
2      for j = n downto i + 1
3          if A[j] < A[j – 1]
4              exchange A[j] with A[j – 1]
```

<a id="b9"></a>

a. 用 <em>A</em><sup>′</sup> 表示执行 BUBBLESORT(<em>A</em>, <em>n</em>) 之后的数组 <em>A</em>。要证明

<a id="b10"></a>

$$
A'[1]\le A'[2]\le\cdots\le A'[n]\,.\tag{2.5}
$$

<a id="b11"></a>

为了说明 BUBBLESORT 确实能完成排序，还需要证明什么？

<a id="b12"></a>

接下来的两小题将证明不等式 [(2.5)](clrs-2-problems.md#b10)。

<a id="b13"></a>

b. 为第 2–4 行的 <strong>for</strong> 循环准确地表述一个循环不变式，并证明这个循环不变式成立。证明应当采用本章介绍的循环不变式证明结构。

<a id="b14"></a>

c. 利用在 (b) 中证明的循环不变式的终止条件，为第 1–4 行的 <strong>for</strong> 循环给出一个循环不变式，使你能够据此证明不等式 [(2.5)](clrs-2-problems.md#b10)。证明应当采用本章介绍的循环不变式证明结构。

<a id="b15"></a>

d. BUBBLESORT 的最坏情况运行时间是多少？它与 INSERTION-SORT 的运行时间相比如何？

<a id="b16"></a>

2-3 霍纳法则的正确性

[答案](clrs-sup-3-s-2-3.md#b0) · [手册](clrs-sup-2-s-2-3.md#b0)

<a id="b17"></a>

给定如下多项式的系数 <em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>，…，<em>a</em><sub><em>n</em></sub>，

<a id="b18"></a>

$$
\begin{aligned}P(x)&=\sum_{k=0}^{n} a_k x^k\\[.25em]&=a_0+a_1x+a_2x^2+\cdots+a_{n-1}x^{n-1}+a_nx^n,\end{aligned}
$$

<a id="b19"></a>

要求出该多项式在 <em>x</em> 取给定值时的值。根据霍纳法则，可以按下面的加括号方式计算多项式的值：

<a id="b20"></a>

$$
P(x)=a_0+x\Bigl(a_1+x\bigl(a_2+\cdots+x(a_{n-1}+xa_n)\cdots\bigr)\Bigr).
$$

<a id="b21"></a>

给定存储在数组 <em>A</em>\[0 : <em>n</em>\] 中的系数 <em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>，…，<em>a</em><sub><em>n</em></sub> 以及 <em>x</em> 的值，过程 [HORNER](clrs-2-problems.md#b22) 用霍纳法则计算 <em>P</em>(<em>x</em>)。

<a id="b22"></a>

```
HORNER(A, n, x)
1  p = 0
2  for i = n downto 0
3      p = A[i] + x · p
4  return p
```

<a id="b23"></a>

a. 用 Θ 记号表示，这个过程的运行时间是多少？

<a id="b24"></a>

b. 写出朴素多项式求值算法的伪代码，该算法从头开始计算多项式中的每一项。这个算法的运行时间是多少？与 HORNER 相比如何？

<a id="b25"></a>

c. 考虑过程 HORNER 的下述循环不变式：在第 2–3 行的 <strong>for</strong> 循环每次迭代开始时，

<a id="b26"></a>

$$
p=\sum_{k=0}^{n-(i+1)}A[k+i+1]\cdot x^k\,.
$$

<a id="b27"></a>

规定不含任何项的求和式的值为 0。仿照本章给出的循环不变式证明的结构，利用这个循环不变式证明循环终止时 $p=\sum_{k=0}^n A[k]\cdot x^k$。

<a id="b28"></a>

2-4 逆序对

[答案](clrs-sup-3-s-2-4.md#b0) · [手册](clrs-sup-2-s-2-4.md#b0)

<a id="b29"></a>

设数组 <em>A</em>\[1 : <em>n</em>\] 含有 <em>n</em> 个互不相同的数。如果 <em>i</em> &lt; <em>j</em> 且 <em>A</em>\[<em>i</em>\] &gt; <em>A</em>\[<em>j</em>\]，就称数对 (<em>i, j</em>) 是 <em>A</em> 的一个逆序对。

<a id="b30"></a>

a. 列出数组 〈2, 3, 8, 6, 1〉 的 5 个逆序对。

<a id="b31"></a>

b. 用集合 {1, 2, … , <em>n</em>} 中的元素组成的数组中，哪一个的逆序对最多？有多少个？

<a id="b32"></a>

c. 插入排序的运行时间与输入数组中逆序对的个数有什么关系？说明理由。

<a id="b33"></a>

d. 给出一个算法，使之能在最坏情况时间 Θ(<em>n</em> lg <em>n</em>) 内，确定 <em>n</em> 个元素的任意排列中逆序对的个数。（提示：修改归并排序。）
