# 后缀数组

原版第 700–707 页 · [English](../en/clrs-sup-2-l-32-5.md) · [目录](../目录.md)

[教材](clrs-32-5.md#b0)

<a id="b0"></a>

这里的目标与前几节的字符串匹配算法有所不同。后缀数组可以用来找出模式在文本中的所有出现位置，尽管这并非最高效的做法。后缀数组还可以解决其他问题。

<a id="b1"></a>

### 后缀数组的定义

<a id="b2"></a>

- 对于文本 T\[1: n\]，将后缀 T \[i: n\] 记作 T\[i:\]。

<a id="b3"></a>

- 假设将全部 n 个后缀按字典序排序，且 T\[j:\] 是排序后的第 i 个后缀。

<a id="b4"></a>

- 将 T 的后缀数组记为 SA\[1: n\]，则有 SA\[i\] = j。

<a id="b5"></a>

例：使用文本 T = `ratatat`［与教材中的例子相同］，得到以下后缀：

<a id="b6"></a>

| j | T\[j :\] |
| --- | --- |
| 1 | `ratatat` |
| 2 | `atatat` |
| 3 | `tatat` |
| 4 | `atat` |
| 5 | `tat` |
| 6 | `at` |
| 7 | `t` |

<a id="b7"></a>

从而

<a id="b8"></a>

| i | <em>SA</em>\[i\] | rank\[i\] | <em>LCP</em>\[i\] | 后缀 T\[ SA\[i\] :\] |
| --- | --- | --- | --- | --- |
| 1 | 6 | 4 | 0 | `at` |
| 2 | 4 | 3 | 2 | `atat` |
| 3 | 2 | 7 | 4 | `atatat` |
| 4 | 1 | 2 | 0 | `ratatat` |
| 5 | 7 | 6 | 0 | `t` |
| 6 | 5 | 1 | 1 | `tat` |
| 7 | 3 | 5 | 3 | `tatat` |

<a id="b9"></a>

> ［暂时略去 rank 和 LCP 两列，稍后再补上。］

<a id="b10"></a>

#### 如何用后缀数组查找模式

<a id="b11"></a>

- 模式的所有出现位置都对应后缀数组中连续的一段表项。

<a id="b12"></a>

- 在后缀数组上用二分查找寻找长度为 m 的模式。时间为 O(m lg n)。其中的因子 m 来自将后缀与模式进行比较。

<a id="b13"></a>

- 若找到该模式，则从这个位置分别向前、向后搜索，直到遇到不以该模式开头的后缀。（或者越过后缀数组的边界。）

<a id="b14"></a>

- 时间：若模式出现 k 次，则为 O(m lg n + km)。

<a id="b15"></a>

### 最长公共前缀（LCP）数组

<a id="b16"></a>

LCP = 最长公共前缀

<a id="b17"></a>

LCP\[i\] 等于排序后第 i 个和第 (i − 1) 个后缀（T\[ SA\[i\]:\] 和 T\[ SA\[i − 1\]:\]）的最长公共前缀的长度。

<a id="b18"></a>

LCP\[ SA\[1\]\] = 0，因为按字典序没有后缀排在 T\[ SA\[1\]:\] 之前。

<a id="b19"></a>

> ［现在给 `ratatat` 的例子补上 LCP 列。］

<a id="b20"></a>

#### 如何找到一个最长重复子串

<a id="b21"></a>

注意：不保证唯一。

<a id="b22"></a>

找出 LCP 数组中的最大值。

<a id="b23"></a>

若 LCP\[i\] 存放的是最大值，则 T\[ SA\[i\]: SA\[i\] + LCP\[i\] − 1\] 是一个最长重复子串。

<a id="b24"></a>

例：对于 `ratatat`，LCP 的最大值为 4，出现在 LCP\[3\] 中。最长重复子串为 T \[ SA\[3\]: SA\[3\] + LCP\[3\] − 1\] = T\[2: 5\] = `atat`。

<a id="b25"></a>

### 计算后缀数组

<a id="b26"></a>

下面将介绍一个运行时间为 O(n lg n) 的算法。［[思考题 32-2](clrs-32-problems.md#b6) 逐步介绍了一个运行时间为 Θ(n) 的算法。］

<a id="b27"></a>

思路：对文本做多趟处理，每一趟都按字典序对子串排序，子串长度是前一趟的两倍。到第 ⌈lg n⌉ 趟时，就在对所有后缀进行排序了。⇒ 已得到构造后缀数组所需的信息。

<a id="b28"></a>

由于共有 ⌈lg n⌉ 趟，若每趟都使用运行时间为 O(n lg n) 的排序算法，总时间将为 O(n lg<sup>2</sup> n)。这里仅第一趟使用运行时间为 O(n lg n) 的排序算法，其余各趟都用基数排序，每趟耗时 Θ(n)。

<a id="b29"></a>

观察：考虑字符串 s<sub>1</sub> = s′<sub>1</sub> s′′<sub>1</sub>（拼接而成）和 s<sub>2</sub> = s′<sub>2</sub> s′′<sub>2</sub>。假设按字典序有 s′<sub>1</sub> &lt; s′<sub>2</sub>。那么，无论 s′′<sub>1</sub> 和 s′′<sub>2</sub> 是什么，必有 s<sub>1</sub> &lt; s<sub>2</sub>。

<a id="b30"></a>

思路：用整数秩间接表示子串。s<sub>1</sub> &lt; s<sub>2</sub> 当且仅当以下秩的比较成立：s<sub>1</sub> &lt; s<sub>2</sub> 的秩（左边也取相应子串的秩）。相同子串的秩相等。

<a id="b31"></a>

初始子串只有一个字符长。将字符编码（例如 ASCII 码或 Unicode 码）作为秩。假定存在一个函数 ord，将字符映射到它的字符编码。

<a id="b32"></a>

长度超过一个字符的子串，其秩为正且 ≤ n。空子串的秩始终为 0。

<a id="b33"></a>

在内部使用对象记录子串及其秩：创建对象数组 substr-rank\[1: n\] 并对其排序，对象具有以下属性：

<a id="b34"></a>

- left-rank：子串左半部分的秩，

<a id="b35"></a>

- right-rank：子串右半部分的秩，

<a id="b36"></a>

- index：子串在文本 T 中的起始下标。

<a id="b37"></a>

先给出伪代码，再逐步演示一个例子。

<a id="b38"></a>

```
COMPUTE-SUFFIX-ARRAY(T, n)
  allocate arrays substr-rank[1 : n], rank[1 : n], and SA[1 : n]
  for i = 1 to n
    substr-rank[i].left-rank = ord(T[i])
    if i < n
      substr-rank[i].right-rank = ord(T[i + 1])
    else substr-rank[i].right-rank = 0
    substr-rank[i].index = i
  sort the array substr-rank into monotonically increasing order based
    on the left-rank attributes, using the right-rank attributes to break ties;
    if still a tie, the order does not matter
  l = 2
  while l < n
    MAKE-RANKS(substr-rank, rank, n)
    for i = 1 to n
      substr-rank[i].left-rank = rank[i]
      if i + l ≤ n
        substr-rank[i].right-rank = rank[i + l]
      else substr-rank[i].right-rank = 0
      substr-rank[i].index = i
    sort the array substr-rank into monotonically increasing order based
      on the left-rank attributes, using the right-rank attributes
      to break ties; if still a tie, the order does not matter
    l = 2l
  for i = 1 to n
    SA[i] = substr-rank[i].index
  return SA
```

<a id="b39"></a>

```
MAKE-RANKS(substr-rank, rank, n)
  r = 1
  rank[substr-rank[1].index] = r
  for i = 2 to n
    if substr-rank[i].left-rank ≠ substr-rank[i − 1].left-rank
        or substr-rank[i].right-rank ≠ substr-rank[i − 1].right-rank
      r = r + 1
    rank[substr-rank[i].index] = r
```

<a id="b40"></a>

以 `ratatat` 为例，令 ord 函数返回 ASCII 码。第一个 <strong>for</strong> 循环结束后，长度为 2 的子串所对应的 substr-rank 数组如下：

<a id="b41"></a>

| i | 左秩 | 右秩 | 索引 | 子串 |
| --- | --- | --- | --- | --- |
| 1 | 114 | 97 | 1 | `ra` |
| 2 | 97 | 116 | 2 | `at` |
| 3 | 116 | 97 | 3 | `ta` |
| 4 | 97 | 116 | 4 | `at` |
| 5 | 116 | 97 | 5 | `ta` |
| 6 | 97 | 116 | 6 | `at` |
| 7 | 116 | 0 | 7 | `t` |

<a id="b42"></a>

第一次排序后：

<a id="b43"></a>

| i | 左秩 | 右秩 | 索引 | 子串 |
| --- | --- | --- | --- | --- |
| 1 | 97 | 116 | 2 | `at` |
| 2 | 97 | 116 | 4 | `at` |
| 3 | 97 | 116 | 6 | `at` |
| 4 | 114 | 97 | 1 | `ra` |
| 5 | 116 | 0 | 7 | `t` |
| 6 | 116 | 97 | 3 | `ta` |
| 7 | 116 | 97 | 5 | `ta` |

<a id="b44"></a>

进入 <strong>while</strong> 循环的每次迭代时，变量 l 给出迄今为止已排序子串的长度上界。一旦 l ≥ n，就可以停止。某些子串可能在文本末尾被截断，因而字符数少于 l。

<a id="b45"></a>

每次迭代中，`MAKE-RANKS` 给每个子串赋予它在排序结果中的秩。秩是一个整数，取值从 1 到长度为 l 的不同子串的个数。`MAKE-RANKS` 从 r = 1 开始赋秩，每遇到一个新子串就将 r 加 1。

<a id="b46"></a>

在 <strong>while</strong> 循环内，<strong>for</strong> 循环按如下方式更新 substr-rank 数组：

<a id="b47"></a>

- 将 substr-rank\[i\].left-rank 设为 rank\[i\]，即子串 T\[i: i + l − 1\] 的秩。

<a id="b48"></a>

- 将 substr-rank\[i\].right-rank 设为 rank\[i + l\]，即子串 T\[i + l: i + 2l − 1\] 的秩。但若 i + l &gt; n，则该子串不存在，将 substr-rank\[i\].right-rank 设为 0。还要注意，可能有 i + 2l − 1 &gt; n，这时取的是 T\[i + l: n\] 的秩。

<a id="b49"></a>

- 将 substr-rank\[i\].index 设为 i。

<a id="b50"></a>

然后按 left-rank 属性对 substr-rank 数组排序，若该属性相等，则根据 right-rank 属性确定先后。排序后，已排序子串的长度就翻了一番。

<a id="b51"></a>

接着演示 `ratatat` 的例子最容易说明这一点。

<a id="b52"></a>

对于 <strong>while</strong> 循环中 l = 2 的那次迭代：

<a id="b53"></a>

调用 `MAKE-RANKS` 后

<a id="b54"></a>

| i | 秩 |
| --- | --- |
| 1 | 2 |
| 2 | 1 |
| 3 | 4 |
| 4 | 1 |
| 5 | 4 |
| 6 | 1 |
| 7 | 3 |

<a id="b55"></a>

<strong>for</strong> 循环结束后

<a id="b56"></a>

| i | 左秩 | 右秩 | 索引 | 子串 |
| --- | --- | --- | --- | --- |
| 1 | 2 | 4 | 1 | `rata` |
| 2 | 1 | 1 | 2 | `atat` |
| 3 | 4 | 4 | 3 | `tata` |
| 4 | 1 | 1 | 4 | `atat` |
| 5 | 4 | 3 | 5 | `tat` |
| 6 | 1 | 0 | 6 | `at` |
| 7 | 3 | 0 | 7 | `t` |

<a id="b57"></a>

排序后

<a id="b58"></a>

| i | 左秩 | 右秩 | 索引 | 子串 |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 6 | `at` |
| 2 | 1 | 1 | 2 | `atat` |
| 3 | 1 | 1 | 4 | `atat` |
| 4 | 2 | 4 | 1 | `rata` |
| 5 | 3 | 0 | 7 | `t` |
| 6 | 4 | 3 | 5 | `tat` |
| 7 | 4 | 4 | 3 | `tata` |

<a id="b59"></a>

为理解 `MAKE-RANKS` 的作用：

<a id="b60"></a>

- 长度至多为 2 的子串按排好序的次序列出如下：

<a id="b61"></a>

1\. `at`，出现于下标 2、4、6 处，

<a id="b62"></a>

2\. `ra`，出现于下标 1 处，

<a id="b63"></a>

3\. `t`，出现于下标 7 处，

<a id="b64"></a>

4\. `ta`，出现于下标 3、5 处。

<a id="b65"></a>

- 因此，rank\[2\] = rank\[4\] = rank\[6\] = 1，rank\[1\] = 2，rank\[7\] = 3，且 rank\[3\] = rank\[5\] = 4。

<a id="b66"></a>

为理解 <strong>for</strong> 循环的作用：

<a id="b67"></a>

- 它把长度至多为 2 的相邻子串拼接起来，构造出长度至多为 4 的子串。

<a id="b68"></a>

- substr-rank\[i\] = rank\[i\]，即左侧子串的秩。

<a id="b69"></a>

- substr-rank\[i\] = rank\[i + 2\]，即右侧子串的秩。但若 i + 2 &gt; n，则取 0。

<a id="b70"></a>

为理解排序步骤的作用：

<a id="b71"></a>

- 它对长度至多为 4 的子串排序。

<a id="b72"></a>

- 首先按 left-rank 排序。若两个长度至多为 2 的子串的 left-rank 值不同，则值较小者在前。

<a id="b73"></a>

- 若 left-rank 相等，则按 right-rank 排序。如果两个长度至多为 2 的子串的 left-rank 相等，但 right-rank 不同，则 right-rank 较小者在前。

<a id="b74"></a>

- 若 left-rank 和 right-rank 都相等，则任一子串都可以排在前面。

<a id="b75"></a>

一般地，将 2 换成 l，将 4 换成 2l。每次 <strong>while</strong> 循环迭代结束时把 l 加倍，为下一次迭代做准备。

<a id="b76"></a>

当 l = 4 时：

<a id="b77"></a>

调用 `MAKE-RANKS` 后

<a id="b78"></a>

| i | 秩 |
| --- | --- |
| 1 | 3 |
| 2 | 2 |
| 3 | 6 |
| 4 | 2 |
| 5 | 5 |
| 6 | 1 |
| 7 | 4 |

<a id="b79"></a>

<strong>for</strong> 循环结束后

<a id="b80"></a>

| i | 左秩 | 右秩 | 索引 | 子串 |
| --- | --- | --- | --- | --- |
| 1 | 3 | 5 | 1 | `ratatat` |
| 2 | 2 | 1 | 2 | `atatat` |
| 3 | 6 | 4 | 3 | `tatat` |
| 4 | 2 | 0 | 4 | `atat` |
| 5 | 5 | 0 | 5 | `tat` |
| 6 | 1 | 0 | 6 | `at` |
| 7 | 4 | 0 | 7 | `t` |

<a id="b81"></a>

排序后

<a id="b82"></a>

| i | 左秩 | 右秩 | 索引 | 子串 |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 6 | `at` |
| 2 | 2 | 0 | 4 | `atat` |
| 3 | 2 | 1 | 2 | `atatat` |
| 4 | 3 | 5 | 1 | `ratatat` |
| 5 | 4 | 0 | 7 | `t` |
| 6 | 5 | 0 | 5 | `tat` |
| 7 | 6 | 4 | 3 | `tatat` |

<a id="b83"></a>

一旦已排序子串中的最长者（即整个文本）的长度 ≥ n，就可以停止。

<a id="b84"></a>

此时，substr-rank\[i\].index 的值就是 SA\[i\]。

<a id="b85"></a>

#### 运行时间

<a id="b86"></a>

- 第一个 <strong>for</strong> 循环：Θ(n)。

<a id="b87"></a>

- 第一次排序：使用堆排序或归并排序，耗时 O(n lg n)。

<a id="b88"></a>

- <strong>while</strong> 循环迭代 ⌈lg n⌉ − 1 次。

<a id="b89"></a>

- 每次调用 `MAKE-RANKS`：Θ(n)。

<a id="b90"></a>

- 内层 <strong>for</strong> 循环：Θ(n)。

<a id="b91"></a>

- 循环内部的排序步骤：O(n lg n)。

<a id="b92"></a>

- <strong>while</strong> 循环的总时间为 O(n lg<sup>2</sup> n)。

<a id="b93"></a>

- 最后一个 <strong>for</strong> 循环：Θ(n)。

<a id="b94"></a>

- 总时间为 O(n lg<sup>2</sup> n)。

<a id="b95"></a>

观察：在 <strong>while</strong> 循环内，用于排序的 left-rank 和 right-rank 的值始终是从 0 到 n 的整数。

<a id="b96"></a>

- 可以采用基数排序，先按 right-rank 排序，再按 left-rank 排序。

<a id="b97"></a>

- 这就把 <strong>while</strong> 循环内部每次排序的时间降至 Θ(n)。

<a id="b98"></a>

- 进而将 <strong>while</strong> 循环的总时间降至 O(n lg n)。

<a id="b99"></a>

- 因此，总时间为 O(n lg n)。

<a id="b100"></a>

对某些输入，可以提前终止 <strong>while</strong> 循环（[练习 32.5-2](clrs-32-5.md#b52)）。

<a id="b101"></a>

### 计算最长公共前缀数组

<a id="b102"></a>

使用数组 rank 记录 SA 数组的逆映射，就像 `COMPUTE-SUFFIX-ARRAY` 中最终的 rank 数组一样。SA\[i\] = j ⇒ rank\[j\] = i，从而 rank\[ SA\[i\]\] = i。

<a id="b103"></a>

rank\[i\] 给出 T\[i:\] 在后缀最终排序结果中的位置。

<a id="b104"></a>

> ［现在回到第一个例子，填上 rank 的值。］

<a id="b105"></a>

为计算 LCP 数组，需要确定一个后缀去掉首字符后在排序结果中的位置。

<a id="b106"></a>

- 使用 rank 数组。

<a id="b107"></a>

- 考虑第 i 小的后缀 T\[ SA\[i\]:\]。

<a id="b108"></a>

- 去掉首字符得到 T\[ SA\[i\] + 1:\]，即从文本下标 SA\[i\] 处开始的后缀。

> 校注　公式 T\[SA\[i\] + 1:\] 正确。后面的文字把起始下标写成了 SA\[i\]，去掉首字符后应从 SA\[i\] + 1 开始。

<a id="b109"></a>

- 这个后缀在排序结果中的位置由 rank\[ SA\[i\] + 1\] 给出。

<a id="b110"></a>

- 例：对于从文本下标 4 处开始的后缀 `atat`，去掉首字符后，从下标 5 处开始的 `tat` 在排序结果中位于何处？

<a id="b111"></a>

- `atat` 出现在 SA 的第 2 个位置，因此 SA\[2\] = 4。

<a id="b112"></a>

- rank\[ SA\[2\] + 1\] = rank\[4 + 1\] = rank\[5\] = 6。

<a id="b113"></a>

- 而 `tat` 在排序结果中位于第 6 个位置：SA\[6\] = 5。

<a id="b114"></a>

#### 引理

<a id="b115"></a>

考虑后缀 T \[i − 1:\] 和 T\[i:\]，它们的秩分别为 rank\[i − 1\] 和 rank\[i\]。若 LCP\[rank\[i − 1\]\] = l &gt; 1，则对于 T\[i:\]（即 T\[i − 1:\] 去掉首字符后所得的后缀），有 LCP\[rank\[i\]\] ≥ l − 1。

<a id="b116"></a>

> ［证明略。］

<a id="b117"></a>

```
COMPUTE-LCP(T, SA, n)
  allocate arrays rank[1 : n] and LCP[1 : n]
  for i = 1 to n
    rank[SA[i]] = i  // 根据定义
  LCP[1] = 0  // 同样根据定义
  l = 0  // 初始化最长公共前缀的长度
  for i = 1 to n
    if rank[i] > 1
      j = SA[rank[i] − 1] // 按字典序，T[j :] 排在 T[i :] 之前
      m = max {i, j}
      while m + l ≤ n and T[i + l] == T[j + l]
        l = l + 1  // 下一个字符属于公共前缀
      LCP[rank[i]] = l  // T[j :] 与 T[i :] 的最长公共前缀的长度
      if l > 0
        l = l − 1  // 去掉公共前缀的首字符
  return LCP
```

<a id="b118"></a>

第一个 <strong>for</strong> 循环按定义填入 rank 数组。然后根据定义设置 LCP\[1\] = 0。

<a id="b119"></a>

主 <strong>for</strong> 循环按后缀长度递减的顺序填入 LCP 数组的剩余部分，即按 rank\[1\], rank\[2\], …, rank\[n\] 的下标顺序填写：

<a id="b120"></a>

- 考察后缀 T\[i:\] 时，确定排序结果中紧排在 T\[i:\] 之前的后缀 T\[j:\]。

<a id="b121"></a>

- T\[j:\] 与 T\[i:\] 的最长公共前缀的长度 ≥ l：

<a id="b122"></a>

- 在 <strong>for</strong> 循环的第一次迭代中，l = 0，这一性质成立。

<a id="b123"></a>

- 若 LCP\[rank\[i\]\] 的设置正确，则将 l 减 1 后，由引理可知，下一次迭代时这一性质仍成立。

<a id="b124"></a>

- 不过，T\[j:\] 与 T\[i:\] 的最长公共前缀的长度也可能 &gt; l。

<a id="b125"></a>

- 两个后缀每多出一个相同的前缀字符，<strong>while</strong> 循环就将 l 加 1。

<a id="b126"></a>

- 使用下标 m 是为了保证测试 T\[i + l\] `==` T\[j + l\] 不会越过文本末尾。

<a id="b127"></a>

- <strong>while</strong> 循环终止时，l 是 T\[j:\] 和 T\[i:\] 的最长公共前缀的长度。随后将这个长度填入 LCP 数组。

<a id="b128"></a>

#### 运行时间

<a id="b129"></a>

使用聚合分析。

<a id="b130"></a>

- 每个 <strong>for</strong> 循环都迭代 n 次，因此只需给出 <strong>while</strong> 循环总迭代次数的界。

<a id="b131"></a>

- <strong>while</strong> 循环的每次迭代都将 l 增加 1。

<a id="b132"></a>

- 测试 m + l ≤ n 保证 l ≤ n。

<a id="b133"></a>

- l 的初值为 0，且 l 在 <strong>for</strong> 循环最后一行中被减小的次数 ≤ n − 1 ⇒ l 被增加的次数 &lt; 2n。

<a id="b134"></a>

- 总时间为 Θ(n)。
