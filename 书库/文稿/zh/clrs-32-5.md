# 32.5 后缀数组

原版第 1270–1283 页 · [English](../en/clrs-32-5.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-32-5.md#b0) · [手册](clrs-sup-2-l-32-5.md#b0)

<a id="b0"></a>

本章到目前为止介绍的算法都能高效地找出模式在文本中出现的所有位置，但也仅此而已。本节将介绍另一种方法，即后缀数组。借助后缀数组，除了能找出模式在文本中出现的所有位置，还能完成许多其他任务。虽然后缀数组在找出模式的所有出现位置时，速度不及 Knuth–Morris–Pratt 算法等方法，但它的灵活性使它很值得研究。

<a id="b1"></a>

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T\[i\] | r | a | t | a | t | a | t |



| i | SA\[i\] | rank\[i\] | LCP\[i\] | 后缀 T\[SA\[i\] : \] |
| --- | --- | --- | --- | --- |
| 1 | 6 | 4 | 0 | at |
| 2 | 4 | 3 | 2 | atat |
| 3 | 2 | 7 | 4 | atatat |
| 4 | 1 | 2 | 0 | ratatat |
| 5 | 7 | 6 | 0 | t |
| 6 | 5 | 1 | 1 | tat |
| 7 | 3 | 5 | 3 | tatat |

<a id="b2"></a>

<strong>[图 32.11](clrs-32-5.md#b1)</strong> 长度为 <em>n</em> = 7 的文本 <em>T</em> = `ratatat` 的后缀数组 <em>SA</em>、秩数组 <em>rank</em>、最长公共前缀数组 LCP 以及按字典序排列的后缀。<em>rank</em>\[<em>i</em>\] 的值表示后缀 <em>T</em>\[<em>i</em>:\] 按字典序排列时所处的位置，即对 <em>i</em> = 1, 2，…，<em>n</em>，有 <em>rank</em>\[<em>SA</em>\[<em>i</em>\]\] = <em>i</em>。数组 <em>rank</em> 用来计算 LCP 数组。

<a id="b3"></a>

后缀数组只是以一种紧凑的方式表示长度为 <em>n</em> 的文本的全部 <em>n</em> 个后缀按字典序排列的次序。给定文本 <em>T</em>\[1:<em>n</em>\]，用 <em>T</em>\[<em>i</em>:\] 表示后缀 <em>T</em>\[<em>i</em>:<em>n</em>\]。<em>T</em> 的后缀数组 <em>SA</em>\[1:<em>n</em>\] 定义如下。若 <em>SA</em>\[<em>i</em>\] = <em>j</em>，则 <em>T</em>\[<em>j</em>:\] 是 <em>T</em> 按字典序排列的第 <em>i</em> 个后缀。[<sup>3</sup>](clrs-32-notes.md#b4) 换言之，<em>T</em> 按字典序排列的第 <em>i</em> 个后缀为 <em>T</em>\[<em>SA</em>\[<em>i</em>\]:\]。与后缀数组配合使用的另一个有用的数组是最长公共前缀数组 LCP\[1:<em>n</em>\]。数组元素 LCP\[<em>i</em>\] 给出排好序后第 <em>i</em> 个后缀与第 (<em>i</em> – 1) 个后缀的最长公共前缀的长度（规定 LCP\[<em>SA</em>\[1\]\] 为 0，因为按字典序没有比 <em>T</em>\[<em>SA</em>\[1\]:\] 更小的前缀）。[图 32.11](clrs-32-5.md#b1) 给出了含 7 个字符的文本 `ratatat` 的后缀数组和最长公共前缀数组。

> 校注　原页将数组名印成了 LCPOE，并把首项写成了 LCP\[SA\[1\]\]。对照图 32.11，数组应为 LCP\[1:n\]，首项为 LCP\[1\] = 0，因为按字典序排在首位的后缀没有前一个后缀可供比较。

<a id="b4"></a>

给定文本的后缀数组，就能在后缀数组上用二分查找搜索模式。模式在文本中的每次出现都是文本某个后缀的开头。由于后缀数组按字典序排好，模式的所有出现位置必定对应于后缀数组中一段连续表项所指后缀的开头。例如，在[图 32.11](clrs-32-5.md#b1) 中，`at` 在 `ratatat` 中的 3 次出现对应于后缀数组的第 1～3 项。如果通过二分查找在长度为 <em>n</em> 的后缀数组中找到了长度为 <em>m</em> 的模式（每次比较耗时 <em>O</em>(<em>m</em>)，故共需 <em>O</em>(<em>m</em> lg <em>n</em>) 时间），那么从该位置分别向前、向后搜索，直到遇到不以该模式开头的后缀（或越过后缀数组的边界），就可以找出模式在文本中的所有出现位置。若模式出现了 <em>k</em> 次，则找出这 <em>k</em> 次出现所需的时间为 <em>O</em>(<em>m</em> lg <em>n</em> + <em>km</em>)。

<a id="b5"></a>

借助最长公共前缀数组，可以找出一个最长重复子串，即在文本中出现不止一次的最长子串。如果 LCP\[<em>i</em>\] 的值是 LCP 数组中的最大值，那么 <em>T</em>\[<em>SA</em>\[<em>i</em>\]:<em>SA</em>\[<em>i</em>\] + LCP\[<em>i</em>\] – 1\] 就是一个最长重复子串。在[图 32.11](clrs-32-5.md#b1) 的例子中，LCP 数组只有一个元素取最大值，即 LCP\[3\] = 4。因此，由于 <em>SA</em>\[3\] = 2，最长重复子串为 <em>T</em>\[2:5\] = `atat`。[练习 32.5-3](clrs-32-5.md#b53) 要求你用后缀数组和最长公共前缀数组找出两个文本的最长公共子串。接下来，我们将介绍怎样在 <em>O</em>(<em>n</em> lg <em>n</em>) 时间内计算含 <em>n</em> 个字符的文本的后缀数组，以及在已知后缀数组和文本的情况下，怎样在 Θ(<em>n</em>) 时间内计算最长公共前缀数组。

<a id="b6"></a>

### 计算后缀数组

<a id="b7"></a>

计算长度为 <em>n</em> 的文本的后缀数组有好几种算法。其中一些算法能在线性时间内运行，但相当复杂。[思考题 32-2](clrs-32-problems.md#b6) 给出了这样一种算法。这里我们探讨一种比较简单的算法，其运行时间为 Θ(<em>n</em> lg <em>n</em>)。

<a id="b8"></a>

过程 [COMPUTE-SUFFIX-ARRAY](clrs-32-5.md#b12) 耗时 <em>O</em>(<em>n</em> lg <em>n</em>)，其思路是按字典序对文本的子串排序，逐步增加子串的长度。过程要对文本做若干趟处理，每一趟都将子串长度加倍。到第 ⌈lg <em>n</em>⌉ 趟时，过程就对所有后缀进行了排序，从而得到构造后缀数组所需的信息。要使算法在 <em>O</em>(<em>n</em> lg <em>n</em>) 时间内运行，关键在于从第二趟起，每一趟都在线性时间内完成排序。利用基数排序确实可以做到这一点。

<a id="b9"></a>

先来看一个简单的观察结果。考虑任意两个串 <em>s</em><sub>1</sub> 和 <em>s</em><sub>2</sub>。把 <em>s</em><sub>1</sub> 分解为 s′<sub>1</sub> 和 s″<sub>1</sub>，使得 <em>s</em><sub>1</sub> 由 s′<sub>1</sub> 与 s″<sub>1</sub> 连接而成。类似地，设 <em>s</em><sub>2</sub> 由 s′<sub>2</sub> 与 s″<sub>2</sub> 连接而成。现在假设按字典序 s′<sub>1</sub> 小于 s′<sub>2</sub>。那么，无论 s″<sub>1</sub> 和 s″<sub>2</sub> 是什么，按字典序 <em>s</em><sub>1</sub> 都必定小于 <em>s</em><sub>2</sub>。例如，令 <em>s</em><sub>1</sub> = `aaz`，<em>s</em><sub>2</sub> = `aba`，将 <em>s</em><sub>1</sub> 分解为 s′<sub>1</sub> = aa 和 s″<sub>1</sub> = z，将 <em>s</em><sub>2</sub> 分解为 s′<sub>2</sub> = ab 和 s″<sub>2</sub> = a。由于按字典序 s′<sub>1</sub> 小于 s′<sub>2</sub>，因此即使 s″<sub>2</sub> 按字典序小于 s″<sub>1</sub>，仍可推出 <em>s</em><sub>1</sub> 按字典序小于 <em>s</em><sub>2</sub>。

<a id="b10"></a>

COMPUTE-SUFFIX-ARRAY 用整数秩来表示文本的子串，从而避免直接比较子串。秩有一个简单的性质：一个子串按字典序小于另一个子串，当且仅当它的秩较小。相同的子串具有相同的秩。

<a id="b11"></a>

这些秩是怎么得到的呢？最初，所考察的子串只是文本中的单个字符。与许多程序设计语言一样，假定有一个函数 ord，将字符映射到表示该字符的正整数编码。函数 ord 可以采用 ASCII 编码、Unicode 编码，也可以是任何能给出字符相对次序的函数。例如，如果已知所有字符都是小写字母，那么取 ord(`a`) = 1、ord(`b`) = 2、…、ord(`z`) = 26 即可。当所考察的子串包含多个字符时，就根据它们排序后的相对次序来确定秩，这些秩均为不超过 <em>n</em> 的正整数。空子串的秩总是 0，因为按字典序它小于任何非空子串。

<a id="b12"></a>

```
COMPUTE-SUFFIX-ARRAY(T, n)
 1  allocate arrays substr-rank[1:n], rank[1:n], and SA[1:n]
 2  for i = 1 to n
 3      substr-rank[i].left-rank = ord(T[i])
 4      if i < n
 5          substr-rank[i].right-rank = ord(T[i + 1])
 6      else substr-rank[i].right-rank = 0
 7      substr-rank[i].index = i
 8  sort the array substr-rank into monotonically increasing order based on the  left-rank attributes, using the  right-rank attributes to break ties; if still a tie, the order does not matter
 9  l = 2
10  while l < n
11      MAKE-RANKS(substr-rank, rank, n)
12      for i = 1 to n
13          substr-rank[i].left-rank = rank[i]
14          if i + l ≤ n
15              substr-rank[i].right-rank = rank[i + l]
16          else substr-rank[i].right-rank = 0
17          substr-rank[i].index = i
18      sort the array substr-rank into monotonically increasing order based on the left-rank attributes, using the right-rank attributes to break ties; if still a tie, the order does not matter
19      l = 2l
20  for i = 1 to n
21      SA[i] = substr-rank[i].index
22  return SA
```

<a id="b13"></a>

```
MAKE-RANKS(substr-rank, rank, n)
1  r = 1
2  rank[substr-rank[1].index] = r
3  for i = 2 to n
4      if substr-rank[i].left-rank ≠ substr-rank[i – 1].left-rank or substr-rank[i].right-rank ≠ substr-rank[i – 1].right-rank
5          r = r + 1
6      rank[substr-rank[i].index] = r
```

<a id="b14"></a>

执行第 2～7 行后

| i | 左秩 | 右秩 | 索引 | 子串 |
| --- | --- | --- | --- | --- |
| 1 | 114 | 97 | 1 | ra |
| 2 | 97 | 116 | 2 | at |
| 3 | 116 | 97 | 3 | ta |
| 4 | 97 | 116 | 4 | at |
| 5 | 116 | 97 | 5 | ta |
| 6 | 97 | 116 | 6 | at |
| 7 | 116 | 0 | 7 | t |



执行第 8 行后

| i | 左秩 | 右秩 | 索引 | 子串 |
| --- | --- | --- | --- | --- |
| 1 | 97 | 116 | 2 | at |
| 2 | 97 | 116 | 4 | at |
| 3 | 97 | 116 | 6 | at |
| 4 | 114 | 97 | 1 | ra |
| 5 | 116 | 0 | 7 | t |
| 6 | 116 | 97 | 3 | ta |
| 7 | 116 | 97 | 5 | ta |

<a id="b15"></a>

<strong>[图 32.12](clrs-32-5.md#b14)</strong> 对于输入串 <em>T</em> = `ratatat`，图中给出了执行第 2～7 行的 <strong>for</strong> 循环后以及完成第 8 行的排序步骤后，下标 <em>i</em> = 1, 2，…，7 对应的 substr-<em>rank</em> 数组。

<a id="b16"></a>

过程 COMPUTE-SUFFIX-ARRAY 在内部用对象来记录子串按秩排列的相对次序。考察给定长度的子串时，过程创建一个含有 <em>n</em> 个对象的数组 substr-<em>rank</em>\[1:<em>n</em>\]，并对其排序。每个对象都有下列属性。

<a id="b17"></a>

- <em>left-rank</em> 存放子串左半部分的秩。

<a id="b18"></a>

- <em>right-rank</em> 存放子串右半部分的秩。

<a id="b19"></a>

- <em>index</em> 存放子串起始位置在文本 <em>T</em> 中的下标。

<a id="b20"></a>

在深入探讨过程的工作细节之前，先来看它如何处理输入文本 `ratatat`，此时 <em>n</em> = 7。假设 ord 函数返回字符的 ASCII 码，[图 32.12](clrs-32-5.md#b14) 给出了执行第 2～7 行的 <strong>for</strong> 循环后以及完成第 8 行的排序步骤后，substr-<em>rank</em> 数组的内容。对 <em>i</em> = 1, 2，…，<em>n</em>，执行第 2～7 行后，<em>left-rank</em> 和 <em>right-rank</em> 的值分别是位置 <em>i</em> 和 <em>i</em> + 1 处长度为 1 的子串的秩。这些初始秩就是字符的 ASCII 码。此时，<em>left-rank</em> 和 <em>right-rank</em> 的值分别给出了每个长度为 2 的子串左右两部分的秩。由于从下标 7 开始的子串只有一个字符，右半部分为空，因此它的 <em>right-rank</em> 为 0。完成第 8 行的排序步骤后，substr-<em>rank</em> 数组给出了所有长度为 2 的子串按字典序排列的相对次序，<em>index</em> 属性则记录了这些子串的起始位置。例如，按字典序最小的长度为 2 的子串是 `at`，它的起始位置为 substr-<em>rank</em>\[1\].<em>index</em>，其值等于 2。这个子串还出现在位置 substr-<em>rank</em>\[2\].<em>index</em> = 4 和 substr-<em>rank</em>\[3\].<em>index</em> = 6。

<a id="b21"></a>

随后，过程进入第 10～19 行的 <strong>while</strong> 循环。循环变量 <em>l</em> 给出了迄今已排好序的子串的长度上界。因此，进入 <strong>while</strong> 循环时，长度至多为 <em>l</em> = 2 的子串已排好序。第 11 行调用 MAKE-RANKS，根据 substr-<em>rank</em> 数组中的值，给每个这样的子串赋予它在排序结果中的秩，最小为 1，最大为长度为 2 的不同子串的个数。当 <em>l</em> = 2 时，MAKE-RANKS 将 <em>rank</em>\[<em>i</em>\] 置为长度为 2 的子串 <em>T</em>\[<em>i</em>:<em>i</em> + 1\] 的秩。[图 32.13](clrs-32-5.md#b22) 给出了这些新秩，它们不一定互不相同。例如，由于长度为 2 的子串 `at` 出现在位置 2、4 和 6，MAKE-RANKS 发现 substr-<em>rank</em>\[1\]、substr-<em>rank</em>\[2\] 和 substr-<em>rank</em>\[3\] 的 <em>left-rank</em> 值都相同，<em>right-rank</em> 值也都相同。由于 substr-<em>rank</em>\[1\].<em>index</em> = 2、substr-<em>rank</em>\[2\].<em>index</em> = 4、substr-<em>rank</em>\[3\].<em>index</em> = 6，且 `at` 是字典序最小的子串，MAKE-RANKS 就置 <em>rank</em>\[2\] = <em>rank</em>\[4\] = <em>rank</em>\[6\] = 1。

<a id="b22"></a>

执行第 11 行后

| i | 秩 |
| --- | --- |
| 1 | 2 |
| 2 | 1 |
| 3 | 4 |
| 4 | 1 |
| 5 | 4 |
| 6 | 1 |
| 7 | 3 |



执行第 12～17 行后

| i | 左秩 | 右秩 | 索引 | 子串 |
| --- | --- | --- | --- | --- |
| 1 | 2 | 4 | 1 | rata |
| 2 | 1 | 1 | 2 | atat |
| 3 | 4 | 4 | 3 | tata |
| 4 | 1 | 1 | 4 | atat |
| 5 | 4 | 3 | 5 | tat |
| 6 | 1 | 0 | 6 | at |
| 7 | 3 | 0 | 7 | t |



执行第 18 行后

| i | 左秩 | 右秩 | 索引 | 子串 |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 6 | at |
| 2 | 1 | 1 | 2 | atat |
| 3 | 1 | 1 | 4 | atat |
| 4 | 2 | 4 | 1 | rata |
| 5 | 3 | 0 | 7 | t |
| 6 | 4 | 3 | 5 | tat |
| 7 | 4 | 4 | 3 | tata |

<a id="b23"></a>

<strong>[图 32.13](clrs-32-5.md#b22)</strong> 第 10～19 行的 <strong>while</strong> 循环第一次迭代时，<em>l</em> = 2。图中给出了执行第 11 行后的 <em>rank</em> 数组，以及执行第 12～17 行后和执行第 18 行后的 substr-<em>rank</em> 数组。

<a id="b24"></a>

<strong>while</strong> 循环的这一次迭代将根据长度至多为 2 的子串排序后得到的秩，对长度至多为 4 的子串进行排序。

<a id="b25"></a>

第 12～17 行的 <strong>for</strong> 循环重新构造 substr-<em>rank</em> 数组。其中，substr-<em>rank</em>\[<em>i</em>\].<em>left-rank</em> 取自 <em>rank</em>\[<em>i</em>\]（长度为 2 的子串 <em>T</em>\[<em>i</em>:<em>i</em>+1\] 的秩），substr-<em>rank</em>\[<em>i</em>\].<em>right-rank</em> 取自 <em>rank</em>\[<em>i</em> + 2\]（长度为 2 的子串 <em>T</em>\[<em>i</em> + 2:<em>i</em> + 3\] 的秩，如果该子串的起始位置超出长度为 <em>n</em> 的文本的末尾，则秩为 0）。这两个秩合在一起就给出了长度为 4 的子串 <em>T</em>\[<em>i</em>:<em>i</em> + 3\] 的相对次序。[图 32.13](clrs-32-5.md#b22) 给出了执行第 12～17 行的结果，还给出了第 18 行对 substr-<em>rank</em> 数组排序的结果。排序依据是 <em>left-rank</em> 属性，若该属性值相同，则按 <em>right-rank</em> 属性决定先后次序。现在，substr-<em>rank</em> 给出了所有长度至多为 4 的子串按字典序排列的次序。

<a id="b26"></a>

在 <strong>while</strong> 循环的下一次迭代中，<em>l</em> = 4，过程根据长度至多为[<sup>4</sup>](clrs-32-notes.md#b5) 4 的子串排序后得到的秩，对长度至多为 8 的子串进行排序。[图 32.14](clrs-32-5.md#b27) 给出了长度为 4 的子串的秩以及排序前后的 substr-<em>rank</em> 数组。这是最后一次迭代，因为文本长度 <em>n</em> 等于 7，此时过程已将所有子串排好序。

<a id="b27"></a>

执行第 11 行后

| i | 秩 |
| --- | --- |
| 1 | 3 |
| 2 | 2 |
| 3 | 6 |
| 4 | 2 |
| 5 | 5 |
| 6 | 1 |
| 7 | 4 |



执行第 12～17 行后

| i | 左秩 | 右秩 | 索引 | 子串 |
| --- | --- | --- | --- | --- |
| 1 | 3 | 5 | 1 | ratatat |
| 2 | 2 | 1 | 2 | atatat |
| 3 | 6 | 4 | 3 | tatat |
| 4 | 2 | 0 | 4 | atat |
| 5 | 5 | 0 | 5 | tat |
| 6 | 1 | 0 | 6 | at |
| 7 | 4 | 0 | 7 | t |



执行第 18 行后

| i | 左秩 | 右秩 | 索引 | 子串 |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 6 | at |
| 2 | 2 | 0 | 4 | atat |
| 3 | 2 | 1 | 2 | atatat |
| 4 | 3 | 5 | 1 | ratatat |
| 5 | 4 | 0 | 7 | t |
| 6 | 5 | 0 | 5 | tat |
| 7 | 6 | 4 | 3 | tatat |

<a id="b28"></a>

<strong>[图 32.14](clrs-32-5.md#b27)</strong> 第 10～19 行的 <strong>while</strong> 循环第二次也是最后一次迭代时，<em>l</em> = 4。图中给出了执行第 11 行后的 <em>rank</em> 数组，以及执行第 12～17 行后和执行第 18 行后的 substr-<em>rank</em> 数组。

<a id="b29"></a>

一般而言，随着循环变量 <em>l</em> 增大，右半部分为空的子串越来越多。因此，值为 0 的 <em>right-rank</em> 也越来越多。由于在第 12～17 行的循环中 <em>i</em> 至多为 <em>n</em>，每个子串的左半部分始终非空，所以所有 <em>left-rank</em> 值始终为正。

<a id="b30"></a>

这个例子说明了过程 COMPUTE-SUFFIX-ARRAY 为什么能正确运行。第 2～7 行确定的初始秩就是文本中各字符的 ord 值，因此第 8 行对 substr-<em>rank</em> 数组排序后得到的次序，就对应于长度为 2 的子串的字典序。第 10～19 行的 <strong>while</strong> 循环每次迭代都从排好序的长度为 <em>l</em> 的子串出发，得到排好序的长度为 2<em>l</em> 的子串。一旦 <em>l</em> 达到或超过 <em>n</em>，所有子串就都排好了序。

<a id="b31"></a>

在 <strong>while</strong> 循环的每次迭代中，过程 MAKE-RANKS 对已经排好序的子串“重新赋秩”。这些子串或是由首次迭代前的第 8 行排好序的，或是由上次迭代中的第 18 行排好序的。MAKE-RANKS 接收已排好序的 substr-<em>rank</em> 数组，填充数组 <em>rank</em>\[1:<em>n</em>\]，使 <em>rank</em>\[<em>i</em>\] 为 substr-<em>rank</em> 数组所表示的第 <em>i</em> 个子串的秩。每个秩都是正整数，最小为 1，最大为长度为 2<em>l</em> 的不同子串的个数。若两个子串的 <em>left-rank</em> 值相同，且 <em>right-rank</em> 值也相同，就赋予它们相同的秩。否则，按字典序较小的子串在 substr-<em>rank</em> 数组中排得更靠前，得到的秩也较小。长度为 2<em>l</em> 的子串重新赋秩后，第 18 行按秩排序，为 <strong>while</strong> 循环的下一次迭代做好准备。

<a id="b32"></a>

一旦 <em>l</em> 达到或超过 <em>n</em>，所有子串就都排好了序，<em>index</em> 属性的值给出了排序后各子串的起始位置。这些下标正是构成后缀数组的值。

<a id="b33"></a>

下面分析 COMPUTE-SUFFIX-ARRAY 的运行时间。第 1～7 行需要 Θ(<em>n</em>) 时间。第 8 行无论使用归并排序（见[第 2.3.1 节](clrs-2-3.md#b2)）还是堆排序（见[第 6 章](clrs-6.md)），都需要 <em>O</em>(<em>n</em> lg <em>n</em>) 时间。由于第 10～19 行的 <strong>while</strong> 循环每迭代一次，<em>l</em> 的值就加倍，因此这个循环迭代 ⌈lg <em>n</em>⌉ – 1 次。每次迭代中，调用 MAKE-RANKS 需要 Θ(<em>n</em>) 时间，第 12～17 行的 <strong>for</strong> 循环也是如此。与第 8 行一样，第 18 行无论使用归并排序还是堆排序，都需要 <em>O</em>(<em>n</em> lg <em>n</em>) 时间。最后，第 20～21 行的 <strong>for</strong> 循环需要 Θ(<em>n</em>) 时间。算得总时间为 <em>O</em>(<em>n</em> lg<sup>2</sup> <em>n</em>)。

<a id="b34"></a>

只需注意到一个简单的事实，就能把运行时间降至 Θ(<em>n</em> lg <em>n</em>)。第 18 行排序所依据的 <em>left-rank</em> 和 <em>right-rank</em> 的值始终是 0 到 <em>n</em> 之间的整数。因此，可以用基数排序在 Θ(<em>n</em>) 时间内对 substr-<em>rank</em> 数组排序，先按 <em>right-rank</em> 做一遍计数排序（见[第 8 章](clrs-8.md)），再按 <em>left-rank</em> 做一遍计数排序。这样，第 10～19 行的 <strong>while</strong> 循环每次迭代只需 Θ(<em>n</em>) 时间，总时间为 Θ(<em>n</em> lg <em>n</em>)。

<a id="b35"></a>

[练习 32.5-2](clrs-32-5.md#b52) 要求你对 COMPUTE-SUFFIX-ARRAY 做一个简单的修改，使得对某些输入，第 10～19 行的 <strong>while</strong> 循环的迭代次数少于 ⌈lg <em>n</em>⌉ – 1。

<a id="b36"></a>

### 计算最长公共前缀数组

<a id="b37"></a>

回顾一下，LCP\[<em>i</em>\] 定义为按字典序第 (<em>i</em> – 1) 小的后缀 <em>T</em>\[<em>SA</em>\[<em>i</em> – 1\]:\] 和第 <em>i</em> 小的后缀 <em>T</em>\[<em>SA</em>\[<em>i</em>\]:\] 的最长公共前缀的长度。由于 <em>T</em>\[<em>SA</em>\[1\]:\] 是按字典序最小的后缀，规定 LCP\[1\] 为 0。

<a id="b38"></a>

为了计算 LCP 数组，需要一个与 <em>SA</em> 数组互逆的数组 <em>rank</em>，就像 COMPUTE-SUFFIX-ARRAY 中最后得到的 <em>rank</em> 数组一样，若 <em>SA</em>\[<em>i</em>\] = <em>j</em>，则 <em>rank</em>\[<em>j</em>\] = <em>i</em>。也就是说，对于 <em>i</em> = 1, 2，…，<em>n</em>，有 <em>rank</em>\[<em>SA</em>\[<em>i</em>\]\] = <em>i</em>。对后缀 <em>T</em>\[<em>i</em>:\] 而言，<em>rank</em>\[<em>i</em>\] 的值给出了这个后缀在字典序中的位置。[图 32.11](clrs-32-5.md#b1) 给出了 `ratatat` 这个例子中的 <em>rank</em> 数组。例如，后缀 `tat` 就是 <em>T</em>\[5:\]。要找出它在排序后的位置，只需查得 <em>rank</em>\[5\] = 6。

<a id="b39"></a>

为了计算 LCP 数组，需要确定去掉某个后缀的首字符后，余下的后缀在字典序中的位置。<em>rank</em> 数组就能派上用场。考虑第 <em>i</em> 小的后缀，即 <em>T</em>\[<em>SA</em>\[<em>i</em>\]:\]。去掉首字符后得到后缀 <em>T</em>\[<em>SA</em>\[<em>i</em>\] + 1:\]，也就是文本中从位置 <em>SA</em>\[<em>i</em>\] + 1 开始的后缀。这个后缀在排序后的位置由 <em>rank</em>\[<em>SA</em>\[<em>i</em>\] + 1\] 给出。例如，考虑后缀 `atat`，看看在字典序中哪里可以找到 `tat`（即 `atat` 去掉首字符后所得的串）。后缀 `atat` 位于后缀数组的位置 2，且 <em>SA</em>\[2\] = 4。因此，<em>rank</em>\[<em>SA</em>\[2\] + 1\] = <em>rank</em>\[5\] = 6，后缀 `tat` 果然位于排序后的位置 6。

<a id="b40"></a>

过程 [COMPUTE-LCP](clrs-32-5.md#b41) 生成 LCP 数组。下面的引理有助于证明该过程的正确性。

<a id="b41"></a>

```
COMPUTE-LCP(T, SA, n)
 1  allocate arrays rank[1:n] and LCP[1:n]
 2  for i = 1 to n
 3      rank[SA[i]] = i   // 根据定义
 4  LCP[1] = 0   // 同样根据定义
 5  l = 0   // 初始化最长公共前缀的长度
 6  for i = 1 to n
 7      if rank[i] > 1
 8          j = SA[rank[i] – 1]   // 按字典序，T[j:] 排在 T[i:] 之前
 9          m = max {i, j }
10          while m + l ≤ n and T[i + l] == T[j + l]
11              l = l + 1   // 下一个字符属于公共前缀
12          LCP[rank[i]] = l   // T[j:] 和 T[i:] 的最长公共前缀长度
13          if l > 0
14              l = l – 1   // 去掉公共前缀的首字符
15  return LCP
```

<a id="b42"></a>

> 引理 32.8

<a id="b43"></a>

考虑后缀 <em>T</em>\[<em>i</em> – 1:\] 和 <em>T</em>\[<em>i</em>:\]，在按字典序排好的所有后缀中，两者的位置分别是 <em>rank</em>\[<em>i</em> – 1\] 和 <em>rank</em>\[<em>i</em>\]。若 LCP\[<em>rank</em>\[<em>i</em> – 1\]\] = <em>l</em> &gt; 1，则对于从 <em>T</em>\[<em>i</em> – 1:\] 中去掉首字符得到的后缀 <em>T</em>\[<em>i</em>:\]，有 LCP\[<em>rank</em>\[<em>i</em>\]\] ≥ <em>l</em> – 1。

<a id="b44"></a>

证明　将所有后缀按字典序排序后，后缀 <em>T</em>\[<em>i</em> – 1:\] 位于位置 <em>rank</em>\[<em>i</em> – 1\]。紧排在它前面的后缀位于位置 <em>rank</em>\[<em>i</em> – 1\] – 1，即 <em>T</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em> – 1\] – 1\]:\]。根据假设和 LCP 数组的定义，这两个后缀 <em>T</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em>–1\]–1\]:\] 和 <em>T</em>\[<em>i</em>–1:\] 的最长公共前缀长度为 <em>l</em> &gt; 1。分别去掉这两个后缀的首字符，便得到后缀 <em>T</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em> – 1\] – 1\] + 1:\] 和 <em>T</em>\[<em>i</em>:\]。这两个后缀的最长公共前缀长度为 <em>l</em> – 1。如果按字典序排序后 <em>T</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em> – 1\] – 1\] + 1:\] 紧排在 <em>T</em>\[<em>i</em>:\] 之前（即 <em>rank</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em> – 1\] – 1\] + 1\] = <em>rank</em>\[<em>i</em>\] – 1），引理就得证了。

<a id="b45"></a>

现在假设排序后 <em>T</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em> – 1\] – 1\] + 1:\] 并不紧排在 <em>T</em>\[<em>i</em>:\] 之前。由于 <em>T</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em> – 1\] – 1\]:\] 紧排在 <em>T</em>\[<em>i</em>–1:\] 之前，且两者的前 <em>l</em> &gt; 1 个字符相同，因此排序后 <em>T</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em> – 1\] – 1\] + 1:\] 一定排在 <em>T</em>\[<em>i</em>:\] 前面的某个位置，两者之间还隔着一个或多个其他后缀。夹在中间的每个后缀的前 <em>l</em> – 1 个字符都必须与 <em>T</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em> – 1\] – 1\] + 1:\] 和 <em>T</em>\[<em>i</em>:\] 相同，否则它就会排在 <em>T</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em> – 1\] – 1\] + 1:\] 之前或 <em>T</em>\[<em>i</em>:\] 之后。因此，无论紧排在 <em>T</em>\[<em>i</em>:\] 之前的位置 <em>rank</em>\[<em>i</em>\] – 1 上是哪个后缀，它至少有前 <em>l</em> – 1 个字符与 <em>T</em>\[<em>i</em>:\] 相同。故 LCP\[<em>rank</em>\[<em>i</em>\]\] ≥ <em>l</em> – 1。▪

<a id="b46"></a>

过程 COMPUTE-LCP 的工作方式如下。第 1 行分配数组 <em>rank</em> 和 LCP 后，第 2～3 行填充数组 <em>rank</em>，第 4 行根据 LCP 数组的定义将 LCP\[1\] 固定为 0。

<a id="b47"></a>

第 6～14 行的 <strong>for</strong> 循环按后缀长度递减的顺序填充 LCP 数组的其余部分。换言之，循环按 <em>rank</em>\[1\], <em>rank</em>\[2\], <em>rank</em>\[3\]，…，<em>rank</em>\[<em>n</em>\] 的顺序填充 LCP 数组中的相应位置，赋值在第 12 行完成。考察后缀 <em>T</em>\[<em>i</em>:\] 时，第 8 行确定按字典序排序后紧排在 <em>T</em>\[<em>i</em>:\] 之前的后缀 <em>T</em>\[<em>j</em>:\]。此时，<em>T</em>\[<em>j</em>:\] 和 <em>T</em>\[<em>i</em>:\] 的最长公共前缀长度至少为 <em>l</em>。在 <strong>for</strong> 循环的第一次迭代中，<em>l</em> = 0，这一性质显然成立。假设第 12 行正确设置了 LCP\[<em>rank</em>\[<em>i</em>\]\]，那么由第 14 行（若 <em>l</em> 为正则将其减 1）和[引理 32.8](clrs-32-5.md#b42) 可知，这一性质在下一次迭代中仍然成立。不过，<em>T</em>\[<em>j</em>:\] 和 <em>T</em>\[<em>i</em>:\] 的最长公共前缀长度可能大于迭代开始时 <em>l</em> 的值。两个前缀每多一个相同的字符，第 9～11 行就将 <em>l</em> 加 1，直到它等于最长公共前缀的长度。第 9 行设置下标 <em>m</em>，第 10 行的测试用到它，以确保为延长最长公共前缀而进行的测试 <em>T</em>\[<em>i</em> + <em>l</em>\] == <em>T</em>\[<em>j</em> + <em>l</em>\] 不会越过文本 <em>T</em> 的末尾。第 10～11 行的 <strong>while</strong> 循环终止时，<em>l</em> 就是 <em>T</em>\[<em>j</em>:\] 和 <em>T</em>\[<em>i</em>:\] 的最长公共前缀长度。

<a id="b48"></a>

简单的聚合分析表明，过程 COMPUTE-LCP 的运行时间为 Θ(<em>n</em>)。两个 <strong>for</strong> 循环各迭代 <em>n</em> 次，因此只需求出第 10～11 行 <strong>while</strong> 循环总迭代次数的上界。每次迭代都将 <em>l</em> 加 1，而测试 <em>m</em> + <em>l</em> ≤ <em>n</em> 保证 <em>l</em> 始终小于 <em>n</em>。由于 <em>l</em> 的初值为 0，且第 14 行至多将它减 1 共 <em>n</em> – 1 次，所以第 11 行对 <em>l</em> 执行加 1 操作的次数小于 2<em>n</em>。因此，COMPUTE-LCP 耗时 Θ(<em>n</em>)。

<a id="b49"></a>

### 练习

<a id="b50"></a>

<strong>32.5-1</strong> 在文本 `hippityhoppity` 上运行 COMPUTE-SUFFIX-ARRAY，写出第 10～19 行的 <strong>while</strong> 循环在每次迭代开始前以及该 <strong>while</strong> 循环最后一次迭代结束后的 substr-<em>rank</em> 和 <em>rank</em> 数组、返回的后缀数组 <em>SA</em> 以及排好序的各个后缀。将每个字母在字母表中的位置作为其 ord 值，因而 ord(`b`) = 2。

<a id="b51"></a>

然后，给定文本 `hippityhoppity` 及其后缀数组，写出 COMPUTE-LCP 第 6～14 行的 <strong>for</strong> 循环每次迭代结束后的 LCP 数组。

<a id="b52"></a>

<strong>32.5-2</strong> 对于某些输入，过程 COMPUTE-SUFFIX-ARRAY 第 10～19 行的 <strong>while</strong> 循环只需迭代少于 ⌈lg <em>n</em>⌉ – 1 次就能得出正确结果。修改 COMPUTE-SUFFIX-ARRAY（必要时也修改 MAKE-RANKS），使该过程在某些情况下无须完成全部 ⌈lg <em>n</em>⌉ – 1 次迭代就能停止。描述一种使该过程只需迭代 <em>O</em>(1) 次的输入。再描述一种迫使该过程达到最大迭代次数的输入。

[答案](clrs-sup-3-s-32-5-2.md#b0) · [手册](clrs-sup-2-s-32-5-2.md#b0)

<a id="b53"></a>

<strong>32.5-3</strong> 给定长度为 <em>n</em><sub>1</sub> 的文本 <em>T</em><sub>1</sub> 和长度为 <em>n</em><sub>2</sub> 的文本 <em>T</em><sub>2</sub>，说明如何利用后缀数组和最长公共前缀数组找出所有最长公共子串，即同时出现在 <em>T</em><sub>1</sub> 和 <em>T</em><sub>2</sub> 中的最长子串。你的算法应在 <em>O</em>(<em>n</em> lg <em>n</em> + <em>kl</em>) 时间内运行，其中 <em>n</em> = <em>n</em><sub>1</sub> + <em>n</em><sub>2</sub>，这样的最长子串共有 <em>k</em> 个，每个长度为 <em>l</em>。

[答案](clrs-sup-3-s-32-5-3.md#b0) · [手册](clrs-sup-2-s-32-5-3.md#b0)

<a id="b54"></a>

<strong>32.5-4</strong> Markram 教授提出以下方法，利用字符串 <em>T</em>\[1:<em>n</em>\] 的后缀数组和 LCP 数组找出其中的最长回文串。（回顾[思考题 14-2](clrs-14-problems.md#b2)，回文串是正读和反读都一样的非空字符串。）

[答案](clrs-sup-3-s-32-5-4.md#b0) · [手册](clrs-sup-2-s-32-5-4.md#b0)

<a id="b55"></a>

> 设 `@` 是未在 <em>T</em> 中出现过的字符。将 <em>T</em>、`@` 和 <em>T</em> 的逆串依次连接，构成文本 <em>T</em>′。把 <em>T</em>′ 的长度记作 <em>n</em>′ = 2<em>n</em> + 1。为 <em>T</em>′ 构造后缀数组 <em>SA</em> 和最长公共前缀数组 LCP。由于回文串及其逆串的下标在后缀数组中相邻，因此在满足 <em>SA</em>\[<em>i</em> – 1\] = <em>n</em>′ – <em>SA</em>\[<em>i</em>\] – LCP\[<em>i</em>\] + 2 的表项中，找出 LCP 值 LCP\[<em>i</em>\] 最大的各项。（这一约束可以避免把一个子串及其逆串误判为回文串。）对每个这样的下标 <em>i</em>，<em>T</em>′\[<em>SA</em>\[<em>i</em>\]:<em>SA</em>\[<em>i</em>\] + LCP\[<em>i</em>\] – 1\] 就是一个最长回文串。

<a id="b56"></a>

例如，若文本 <em>T</em> 为 `unreferenced`，<em>n</em> = 12，则文本 <em>T</em>′ 为 `unreferenced@decnerefernu`，<em>n</em>′ = 25，其后缀数组和 LCP 数组如下。

<a id="b57"></a>

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T′\[i\] | u | n | r | e | f | e | r | e | n | c | e | d | @ | d | e | c | n | e | r | e | f | e | r | n | u |
| SA\[i\] | 13 | 10 | 16 | 12 | 14 | 15 | 11 | 4 | 20 | 8 | 18 | 6 | 22 | 5 | 21 | 9 | 17 | 2 | 24 | 3 | 19 | 7 | 23 | 25 | 1 |
| LCP\[i\] | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 1 | 4 | 1 | 1 | 3 | 2 | 0 | 3 | 0 | 1 | 1 | 1 | 0 | 5 | 2 | 1 | 0 | 1 |

<a id="b58"></a>

LCP 的最大值出现在 LCP\[21\] = 5，且 <em>SA</em>\[20\] = 3 = <em>n</em>′ – <em>SA</em>\[21\] – LCP\[21\] + 2。<em>T</em>′ 中从下标 <em>SA</em>\[20\] 和 <em>SA</em>\[21\] 开始的后缀分别为 `referenced@decnerefernu` 和 `refernu`，两者都以长度为 5 的回文串 `refer` 开头。

<a id="b59"></a>

遗憾的是，这种方法并非万无一失。请给出一个输入串 <em>T</em>，使这种方法得到的结果比 <em>T</em> 中的最长回文串短，并解释为什么这一输入会使该方法失效。
