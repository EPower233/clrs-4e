# 32.1 朴素字符串匹配算法

原版第 1237–1240 页 · [English](../en/clrs-32-1.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-32-2.md#b0) · [手册](clrs-sup-2-l-32-2.md#b0)

参校 · 中文第 3 版 · 32.1 朴素字符串匹配算法 · 第 592 页

<a id="b0"></a>

NAIVE-STRING-MATCHER 过程通过一个循环找出所有有效偏移。循环对 <em>s</em> 的 <em>n</em>−<em>m</em>+1 个可能取值逐一检查条件 <em>P</em>\[1:<em>m</em>\] = <em>T</em>\[<em>s</em>+1:<em>s</em>+<em>m</em>\]。

<a id="b1"></a>

```
NAIVE-STRING-MATCHER(T, P, n, m)
1  for s = 0 to n – m
2      if P[1:m] == T[s + 1:s + m]
3          print “Pattern occurs with shift” s
```

<a id="b2"></a>

[图 32.3](clrs-32-1.md#b5) 将朴素字符串匹配过程描绘为把一块含有模式的“模板”沿着文本滑动，记录在哪些偏移处模板上的所有字符都与文本中相应的字符相同。第 1～3 行的 <strong>for</strong> 循环显式地考察每个可能的偏移。第 2 行的测试判定当前偏移是否有效。这一测试隐式地循环检查对应位置上的字符，直到所有位置均匹配成功或发现失配为止。第 3 行打印出每个有效偏移 <em>s</em>。

<a id="b3"></a>

过程 NAIVE-STRING-MATCHER 需要 <em>O</em>((<em>n</em> – <em>m</em> + 1)<em>m</em>) 时间，这个界在最坏情况下是紧的。例如，考虑文本串 `a` <sup><em>n</em></sup>（由 <em>n</em> 个 `a` 组成的串）和模式 `a` <sup><em>m</em></sup>。对于偏移 <em>s</em> 的 <em>n</em>−<em>m</em>+1 个可能取值中的每一个，第 2 行比较相应字符的隐式循环都必须执行 <em>m</em> 次才能确认该偏移有效。因此，最坏情况运行时间为 Θ((<em>n</em> − <em>m</em> + 1)<em>m</em>)，当 <em>m</em> = ⌊<em>n</em>/2⌋ 时即为 Θ(<em>n</em><sup>2</sup>)。由于无需预处理，NAIVE-STRING-MATCHER 的运行时间等于它的匹配时间。

<a id="b4"></a>

在求解这一问题时，NAIVE-STRING-MATCHER 远非最优过程。事实上，本章将说明 Knuth-Morris-Pratt 算法的最坏情况性能要好得多。朴素字符串匹配算法效率低，是因为它在考察 <em>s</em> 的其他取值时，完全忽略了此前针对 <em>s</em> 的某个取值所获得的文本信息。然而，这样的信息可能非常有用。例如，若 <em>P</em> = `aaab` 且 <em>s</em> = 0 是有效偏移，那么偏移 1、2、3 都无效，因为 <em>T</em>\[4\] = `b`。接下来几节将研究有效利用此类信息的几种方法。

<a id="b5"></a>

<table><tbody><tr><td></td><td>a</td><td>c</td><td>a</td><td>a</td><td>b</td><td>c</td></tr><tr><td></td><td></td><td></td><td colspan="4"></td></tr><tr><td>s = 0</td><td>a</td><td>a</td><td>b</td><td colspan="3"></td></tr></tbody></table>

(a)

<table><tbody><tr><td></td><td>a</td><td>c</td><td>a</td><td>a</td><td>b</td><td>c</td></tr><tr><td colspan="2"></td><td></td><td colspan="4"></td></tr><tr><td colspan="2">s = 1 →</td><td>a</td><td>a</td><td>b</td><td colspan="2"></td></tr></tbody></table>

(b)

<table><tbody><tr><td></td><td>a</td><td>c</td><td>a</td><td>a</td><td>b</td><td>c</td></tr><tr><td colspan="3"></td><td></td><td></td><td></td><td></td></tr><tr><td colspan="3">s = 2 →</td><td>a</td><td>a</td><td>b</td><td></td></tr></tbody></table>

(c)

<table><tbody><tr><td></td><td>a</td><td>c</td><td>a</td><td>a</td><td>b</td><td>c</td></tr><tr><td colspan="4"></td><td></td><td></td><td></td></tr><tr><td colspan="4">s = 3 →</td><td>a</td><td>a</td><td>b</td></tr></tbody></table>

(d)

<a id="b6"></a>

<strong>[图 32.3](clrs-32-1.md#b5)</strong> NAIVE-STRING-MATCHER 过程对模式 <em>P</em> = `aab` 和文本 <em>T</em> = `acaabc` 的执行过程。可以把模式 <em>P</em> 想象成一块沿着文本滑动的模板。(a)～(d) 朴素字符串匹配算法依次尝试的四种对齐方式。各分图中，竖线连接已发现相匹配的对应区域（蓝色），红色锯齿线连接发现的第一对失配字符（如果有的话）。算法找到模式的一次出现，偏移为 <em>s</em> = 2，见图 (c)。

<a id="b7"></a>

### 练习

<a id="b8"></a>

<strong>32.1-1</strong> 展示朴素字符串匹配算法在文本 <em>T</em> = `000010001010001` 中查找模式 <em>P</em> = `0001` 时所做的各次比较。

<a id="b9"></a>

<strong>32.1-2</strong> 假设模式 <em>P</em> 中所有字符都互不相同。说明如何加快 NAIVE-STRING-MATCHER，使其在含 <em>n</em> 个字符的文本 <em>T</em> 上的运行时间为 <em>O</em>(<em>n</em>)。

[答案](clrs-sup-3-s-32-1-2.md#b0) · [手册](clrs-sup-2-s-32-1-2.md#b0)

<a id="b10"></a>

<strong>32.1-3</strong> 假设模式 <em>P</em> 和文本 <em>T</em> 分别是从 <em>d</em> 元字母表 Σ<sub><em>d</em></sub> = {0, 1, …, <em>d</em> – 1} 中随机选取的长度为 <em>m</em> 和 <em>n</em> 的字符串，其中 <em>d</em> ≥ 2。证明，朴素算法第 2 行的隐式循环所做的逐字符比较次数的期望值为

[答案](clrs-sup-3-s-32-1-3.md#b0) · [手册](clrs-sup-2-s-32-1-3.md#b0)

<a id="b11"></a>

$$
(n-m+1)\frac{1-d^{-m}}{1-d^{-1}}\le2(n-m+1)
$$

<a id="b12"></a>

这里统计的是该循环所有执行过程中的比较总次数。（假设对于给定偏移，朴素算法一旦发现失配或匹配了整个模式，就停止比较字符。）因此，对于随机选取的字符串，朴素算法的效率相当高。

<a id="b13"></a>

<strong>32.1-4</strong> 假设模式 <em>P</em> 中可以出现间隙字符 ♢，它能与任意字符串（甚至长度为 0 的串）匹配。例如，模式 `ab` ♢`ba` ♢ `c` 在文本 `cabccbacbacab` 中的一种出现方式是

[答案](clrs-sup-3-s-32-1-4.md#b0) · [手册](clrs-sup-2-s-32-1-4.md#b0)

<a id="b14"></a>

$$
\mathtt c\,\underbrace{\mathtt{ab}}_{\mathtt{ab}}\,\underbrace{\mathtt{cc}}_{\diamond}\,\underbrace{\mathtt{ba}}_{\mathtt{ba}}\,\underbrace{\mathtt{cba}}_{\diamond}\,\underbrace{\mathtt c}_{\mathtt c}\,\mathtt{ab}
$$

<a id="b15"></a>

另一种出现方式是

<a id="b16"></a>

$$
\mathtt c\,\underbrace{\mathtt{ab}}_{\mathtt{ab}}\,\underbrace{\mathtt{ccbac}}_{\diamond}\,\underbrace{\mathtt{ba}}_{\mathtt{ba}}\,\underbrace{\phantom{\mathtt{ab}}}_{\diamond}\,\underbrace{\mathtt c}_{\mathtt c}\,\mathtt{ab}.
$$

<a id="b17"></a>

间隙字符可以在模式中出现任意多次，但不能出现在文本中。给出一个多项式时间算法，判断这种模式 <em>P</em> 是否在给定文本 <em>T</em> 中出现，并分析算法的运行时间。
