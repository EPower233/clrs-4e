# ★ 32.4 Knuth–Morris–Pratt 算法

原版第 1257–1270 页 · [English](../en/clrs-32-4.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 32.4 Knuth-Morris-Pratt算法](../../references/clrs.pdf#page=602)

<a id="b0"></a>

Knuth、Morris 和 Pratt 设计了一种线性时间的字符串匹配算法，完全省去了预先计算转移函数 <em>δ</em> 的工作。KMP 算法采用辅助函数 <em>π</em>，根据模式在 Θ(<em>m</em>) 时间内预先算出该函数，并将其存储在数组 <em>π</em>\[1:<em>m</em>\] 中。借助数组 <em>π</em>，算法可以按需即时计算转移函数 <em>δ</em>，而且从摊还的角度看，计算效率很高。粗略地说，对任意状态 <em>q</em> = 0, 1，…，<em>m</em> 和任意字符 <em>a</em> ∈ Σ，<em>π</em>\[<em>q</em>\] 的值包含了计算 <em>δ</em>(<em>q</em>, <em>a</em>) 所需的与 <em>a</em> 无关的信息。由于数组 <em>π</em> 只有 <em>m</em> 个表项，而 <em>δ</em> 有 Θ(<em>m</em> |Σ|) 个表项，KMP 算法通过计算 <em>π</em> 来代替计算 <em>δ</em>，使预处理时间缩短为原来的 |Σ| 分之一。与过程 FINITE-AUTOMATON-MATCHER 一样，完成预处理后，KMP 算法的匹配时间为 Θ(<em>n</em>)。

<a id="b1"></a>

### 模式的前缀函数

<a id="b2"></a>

模式的前缀函数 <em>π</em> 概括了模式与其自身错位匹配的情况。KMP 算法利用这一信息，既能避开朴素模式匹配算法中无谓的偏移测试，又无须预先计算字符串匹配自动机的完整转移函数 <em>δ</em>。

<a id="b3"></a>

考察朴素字符串匹配器的工作过程。[图 32.9](clrs-32-4.md#b13)(a) 给出了含有模式 <em>P</em> = `ababaca` 的模板相对于文本 <em>T</em> 的一个特定偏移 <em>s</em>。在这个例子中，已有 <em>q</em> = 5 个字符匹配成功，但模式的第 6 个字符与文本中的相应字符不匹配。知道已有 <em>q</em> 个字符匹配成功，就能确定文本中相应的字符。由于这 <em>q</em> 个文本字符已匹配，某些偏移必定无效。在图中的例子里，偏移 <em>s</em> + 1 必定无效，因为模式的第 1 个字符（`a`）将与文本中的一个字符对齐，而这个字符与模式的第 1 个字符不匹配，却与第 2 个字符（`b`）匹配。图 (b) 中的偏移 <em>s</em>′ = <em>s</em> + 2 则使模式的前 3 个字符与文本中必定匹配的 3 个字符对齐。

<a id="b4"></a>

更一般地，假设已知 <em>P</em>\[:<em>q</em>\] ⊐ <em>T</em>\[:<em>s</em> + <em>q</em>\]，或者等价地，<em>P</em>\[1:<em>q</em>\] = <em>T</em>\[<em>s</em> + 1:<em>s</em> + <em>q</em>\]。你希望移动 <em>P</em>，尽可能使 <em>P</em> 的某个较短前缀 <em>P</em>\[:<em>k</em>\] 与 <em>T</em>\[:<em>s</em> +<em>q</em>\] 的一个后缀匹配。不过，移动的距离可能有多种选择。在[图 32.9](clrs-32-4.md#b13)(b) 中，将 <em>P</em> 移动 2 个位置就可以做到这一点，此时 <em>P</em>\[:3\] ⊐ <em>T</em>\[:<em>s</em> + <em>q</em>\]。但将 <em>P</em> 移动 4 个位置也行，此时如[图 32.9](clrs-32-4.md#b13)(c) 所示，<em>P</em>\[:1\] ⊐ <em>T</em>\[:<em>s</em> +<em>q</em>\]。若有多种可行的移动距离，应选取最小者，以免漏掉任何可能的匹配。更确切地说，你需要回答下面的问题。

<a id="b5"></a>

> 已知模式字符 <em>P</em>\[1:<em>q</em>\] 与文本字符 <em>T</em>\[<em>s</em> + 1:<em>s</em> + <em>q</em>\] 匹配（即 <em>P</em>\[:<em>q</em>\] ⊐ <em>T</em>\[:<em>s</em> + <em>q</em>\]），最小的偏移 <em>s</em>′ &gt; <em>s</em> 是多少，才能使某个 <em>k</em> &lt; <em>q</em> 满足

<a id="b6"></a>

P\[1 : k\] = T\[s′ + 1 : s′ + k\],  (32.6)

<a id="b7"></a>

> （即 <em>P</em>\[:<em>k</em>\] ⊐ <em>T</em>\[:<em>s</em>′ + <em>k</em>\]），其中 <em>s</em>′ + <em>k</em> = <em>s</em> + <em>q</em>？

<a id="b8"></a>

也可以换个角度来考虑这个问题。已知 <em>P</em>\[:<em>q</em>\] ⊐ <em>T</em>\[:<em>s</em> + <em>q</em>\]，怎样找出 <em>P</em>\[:<em>q</em>\] 的最长真前缀 <em>P</em>\[:<em>k</em>\]，使它同时又是 <em>T</em>\[:<em>s</em> + <em>q</em>\] 的后缀？这两个问题是等价的，因为给定 <em>s</em> 和 <em>q</em> 后，在 <em>s</em>′ + <em>k</em> = <em>s</em> + <em>q</em> 这一条件下，求最小偏移 <em>s</em>′（[图 32.9](clrs-32-4.md#b13)(b) 中为 2）就相当于求最大的前缀长度 <em>k</em>（[图 32.9](clrs-32-4.md#b13)(b) 中为 3）。将 <em>P</em> 的这两个前缀的长度之差 <em>q</em> – <em>k</em> 加到偏移 <em>s</em> 上，就得到新的偏移 <em>s</em>′，即 <em>s</em>′ = <em>s</em> + (<em>q</em> – <em>k</em>)。最好的情况下，<em>k</em> = 0，因而 <em>s</em>′ = <em>s</em> + <em>q</em>，立刻就能排除偏移 <em>s</em> + 1, <em>s</em> + 2，…，<em>s</em> + <em>q</em> − 1。无论如何，在新的偏移 <em>s</em>′ 处，都无须再将 <em>P</em> 的前 <em>k</em> 个字符与 <em>T</em> 中的相应字符逐一比较，因为式 (32.6) 已经保证了它们匹配。

<a id="b9"></a>

如[图 32.9](clrs-32-4.md#b13)(d) 所示，可以通过将模式与自身比较来预先算出所需的信息。由于 <em>T</em>\[<em>s</em>′ + 1:<em>s</em>′ + <em>k</em>\] 是文本中已匹配部分的末尾一段，因此它是字符串 <em>P</em>\[:<em>q</em>\] 的后缀。于是，可以把式 (32.6) 看成要求找出满足 <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\] 的最大 <em>k</em> &lt; <em>q</em>。这样，新的偏移 <em>s</em>′ = <em>s</em> + (<em>q</em> – <em>k</em>) 就是下一个可能有效的偏移。对于 <em>q</em> 的每个取值，为了方便起见，我们存储新偏移 <em>s</em>′ 处匹配的字符个数 <em>k</em>，而不存储诸如应移动的距离 <em>s</em>′ – <em>s</em> 这样的量。

<a id="b10"></a>

下面更形式化地考察预先计算的信息。给定模式 <em>P</em>\[1:<em>m</em>\]，<em>P</em> 的前缀函数是满足下式的函数 <em>π</em> : {1, 2, …, <em>m</em>} → {0, 1, …, <em>m</em> –}

> 校注　值域的末项在原页只有 m 和一个减号。因为这里采用真后缀，最大长度为 m − 1。

<a id="b11"></a>

$\pi[q]=\max\{k:k<q\ \text{且}\ P[{:}k]\sqsupset P[{:}q]\}\,.$

<a id="b12"></a>

也就是说，在 <em>P</em> 的所有前缀中，同时又是 <em>P</em>\[:<em>q</em>\] 的真后缀的最长前缀的长度就是 <em>π</em>\[<em>q</em>\]。下面给出模式 `ababaca` 的完整前缀函数 <em>π</em>

<a id="b13"></a>

<table><tbody><tr><td>b</td><td>a</td><td>c</td><td>b</td><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>a</td><td>b</td><td>c</td><td>b</td><td>a</td><td>b</td><th scope="row"><i>T</i></th></tr><tr><td colspan="4"></td><td></td><td></td><td></td><td></td><td></td><td></td><td colspan="6"></td></tr><tr><td colspan="4">s →</td><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>c</td><td>a</td><th scope="row"><i>P</i></th><td colspan="4"></td></tr><tr><td colspan="4"></td><td colspan="5">← <i>q</i> →</td><td colspan="7"></td></tr></tbody></table>

(a)

<table><tbody><tr><td>b</td><td>a</td><td>c</td><td>b</td><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>a</td><td>b</td><td>c</td><td>b</td><td>a</td><td>b</td><th scope="row"><i>T</i></th></tr><tr><td colspan="6"></td><td></td><td></td><td></td><td colspan="7"></td></tr><tr><td colspan="6">s′ = s + 2 →</td><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>c</td><td>a</td><th scope="row"><i>P</i></th><td colspan="2"></td></tr><tr><td colspan="6"></td><td colspan="3">← <i>k</i> →</td><td colspan="7"></td></tr></tbody></table>

(b)

<table><tbody><tr><td>b</td><td>a</td><td>c</td><td>b</td><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>a</td><td>b</td><td>c</td><td>b</td><td>a</td><td>b</td><th scope="row"><i>T</i></th></tr><tr><td colspan="8"></td><td></td><td colspan="7"></td></tr><tr><td colspan="8">s + 4 →</td><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>c</td><td>a</td><th scope="row"><i>P</i></th></tr></tbody></table>

(c)

<table><tbody><tr><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><th scope="row"><i>P[:q]</i></th></tr><tr><td colspan="2"></td><td></td><td></td><td></td><td></td></tr><tr><td colspan="2"></td><td>a</td><td>b</td><td>a</td><th scope="row"><i>P[:k]</i></th></tr></tbody></table>

(d)

<a id="b14"></a>

<strong>[图 32.9](clrs-32-4.md#b13)</strong> 前缀函数 <em>π</em>。(a) 模式 <em>P</em> = `ababaca` 与文本 <em>T</em> 对齐，前 <em>q</em> = 5 个字符匹配。匹配的字符用蓝色表示，并以蓝线相连。(b) 只要知道匹配的是这 5 个字符 (<em>P</em>\[:5\])，就足以推断出偏移 <em>s</em> + 1 无效，而偏移 <em>s</em>′ = <em>s</em> + 2 与目前掌握的有关文本的全部信息都相符，因此可能有效。前缀 <em>P</em>\[:<em>k</em>\] 与迄今看到的文本对齐，其中 <em>k</em> = 3。(c) 偏移 <em>s</em> + 4 也可能有效，但此时只有前缀 <em>P</em>\[:1\] 与迄今看到的文本对齐。(d) 为了预先算出可用于这种推断的信息，将模式与自身比较。这里，<em>P</em> 的前缀中同时又是 <em>P</em>\[:5\] 的真后缀的最长者为 <em>P</em>\[:3\]。数组 <em>π</em> 表示这些预先算出的信息，因此 <em>π</em>\[5\] = 3。已知偏移为 <em>s</em> 时有 <em>q</em> 个字符匹配成功，则下一个可能有效的偏移为 <em>s</em>′ = <em>s</em> + (<em>q</em> – <em>π</em>\[<em>q</em>\])，如 (b) 所示。

<a id="b15"></a>

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P\[i\] | a | b | a | b | a | c | a |
| π\[i\] | 0 | 0 | 1 | 2 | 3 | 0 | 1 |

<a id="b16"></a>

下一页的过程 KMP-MATCHER 给出了 Knuth–Morris–Pratt 匹配算法。这个过程大体上沿用了 FINITE-AUTOMATON-MATCHER 的做法。为了计算 <em>π</em>，KMP-MATCHER 调用辅助过程 COMPUTE-PREFIX-FUNCTION。这两个过程有许多共同点，因为它们都将一个字符串与模式 <em>P</em> 进行匹配，其中 KMP-MATCHER 将文本 <em>T</em> 与 <em>P</em> 进行匹配，COMPUTE-PREFIX-FUNCTION 则将 <em>P</em> 与自身进行匹配。

<a id="b17"></a>

接下来，我们先分析这两个过程的运行时间，再证明它们的正确性。后者更为复杂。

<a id="b18"></a>

### 运行时间分析

<a id="b19"></a>

COMPUTE-PREFIX-FUNCTION 的运行时间为 Θ(<em>m</em>)。下面用摊还分析的聚合分析法（见[第 16.1 节](clrs-16-1.md)）来证明这一点。唯一的难点在于证明第 5～6 行的 <strong>while</strong> 循环总共执行 <em>O</em>(<em>m</em>) 次。先考察 <em>k</em> 的几个性质，由此证明该循环至多迭代 <em>m</em>–1 次。第一，第 3 行把 <em>k</em> 初始化为 0，而 <em>k</em> 只会通过第 8 行的递增操作而增大。在第 4～9 行的 <strong>for</strong> 循环的每次迭代中，这一操作至多执行一次。因此，<em>k</em> 的总增量至多为 <em>m</em>–1。第二，由于进入 <strong>for</strong> 循环时 <em>k</em> &lt; <em>q</em>，且每次迭代都会递增 <em>q</em>，故始终有 <em>k</em> &lt; <em>q</em>。因此，第 2 行和第 9 行的赋值保证了对所有 <em>q</em> = 1, 2，…，<em>m</em> 都有 <em>π</em>\[<em>q</em>\] &lt; <em>q</em>，这意味着 <strong>while</strong> 循环每迭代一次都会使 <em>k</em> 减小。第三，<em>k</em> 始终非负。综合以上事实可知，<strong>while</strong> 循环使 <em>k</em> 减小的总量，至多等于 <strong>for</strong> 循环所有迭代中 <em>k</em> 的总增量，即 <em>m</em> – 1。因此，<strong>while</strong> 循环总共至多迭代 <em>m</em> – 1 次，COMPUTE-PREFIX-FUNCTION 的运行时间为 Θ(<em>m</em>)。

<a id="b20"></a>

```
KMP-MATCHER(T, P, n, m)
 1  π = COMPUTE-PREFIX-FUNCTION(P, m)
 2  q = 0   // 已匹配的字符个数
 3  for i = 1 to n   // 从左到右扫描文本
 4      while q > 0 and P[q + 1] ≠ T[i]
 5          q = π[q]   // 下一个字符不匹配
 6      if P[q + 1] == T[i]
 7          q = q + 1   // 下一个字符匹配
 8      if q == m   // P 是否已全部匹配？
 9          print “Pattern occurs with shift” i – m
10          q = π[q]   // 寻找下一次匹配
```

<a id="b21"></a>

```
COMPUTE-PREFIX-FUNCTION(P, m)
 1  let π[1:m] be a new array
 2  π[1] = 0
 3  k = 0
 4  for q = 2 to m
 5      while k > 0 and P[k + 1] ≠ P[q]
 6          k = π[k]
 7      if P[k + 1] == P[q]
 8          k = k + 1
 9      π[q] = k
10  return π
```

<a id="b22"></a>

[练习 32.4-4](clrs-32-4.md#b72) 要求你用类似的聚合分析证明 KMP-MATCHER 的匹配时间为 Θ(<em>n</em>)。

<a id="b23"></a>

| <em>i</em> | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| <em>P\[i\]</em> | a | b | a | b | a | c | a |
| <em>π\[i\]</em> | 0 | 0 | 1 | 2 | 3 | 0 | 1 |

(a)

<table><tbody><tr><th scope="row"><i>P</i><sub>5</sub></th><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>c</td><td>a</td><td colspan="5"></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td><td colspan="8"></td></tr><tr><th scope="row"><i>P</i><sub>3</sub></th><td colspan="2"></td><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>c</td><td>a</td><td colspan="3"></td><td>π[5] = 3</td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td><td colspan="8"></td></tr><tr><th scope="row"><i>P</i><sub>1</sub></th><td colspan="4"></td><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>c</td><td>a</td><td></td><td>π[3] = 1</td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td><td colspan="8"></td></tr><tr><th scope="row"><i>P</i><sub>0</sub></th><td colspan="4"></td><td>ε</td><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>c</td><td>a</td><td>π[1] = 0</td></tr></tbody></table>

(b)

<a id="b24"></a>

<strong>[图 32.10](clrs-32-4.md#b23)</strong> 以模式 <em>P</em> = `ababaca` 和 <em>q</em> = 5 为例说明[引理 32.5](clrs-32-4.md#b30)。(a) 给定模式的 <em>π</em> 函数。由于 <em>π</em>\[5\] = 3, <em>π</em>\[3\] = 1 且 <em>π</em>\[1\]= 0，迭代应用 <em>π</em> 得到 <em>π</em><sup>\*</sup>[\[5\]](clrs-bibliography.md#b4) = {3, 1, 0}。(b) 将包含模式 <em>P</em> 的模板向右滑动，观察何时 <em>P</em> 的某个前缀 <em>P</em>\[:<em>k</em>\] 与 <em>P</em>\[:5\] 的某个真后缀匹配。当 <em>k</em> = 3, 1 和 0 时出现匹配。图中第一行给出了 <em>P</em>，红色竖线紧接在 <em>P</em>\[:5\] 之后。随后各行给出了 <em>P</em> 的所有能使 <em>P</em> 的某个前缀 <em>P</em>\[:<em>k</em>\] 与 <em>P</em>\[:5\] 的某个后缀匹配的偏移。匹配成功的字符用蓝色表示。蓝线连接对齐且匹配的字符。因此，{<em>k</em> : <em>k</em> &lt; 5 且 <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:5\]} = {3, 1, 0}。[引理 32.5](clrs-32-4.md#b30) 断言，对所有 <em>q</em> 都有 <em>π</em><sup>\*</sup>\[<em>q</em>\] = {<em>k</em> : <em>k</em> &lt; <em>q</em> 且 <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\]}。

<a id="b25"></a>

与 FINITE-AUTOMATON-MATCHER 相比，KMP 算法用 <em>π</em> 代替 <em>δ</em>，把模式的预处理时间从 <em>O</em>(<em>m</em> |Σ|) 降至 Θ(<em>m</em>)，同时实际匹配时间仍保持在 Θ(<em>n</em>)。

<a id="b26"></a>

### 前缀函数计算的正确性

<a id="b27"></a>

稍后我们将看到，前缀函数 <em>π</em> 有助于模拟字符串匹配自动机中的转移函数 <em>δ</em>。不过，首先得证明过程 COMPUTE-PREFIX-FUNCTION 确实能正确计算前缀函数。为此，需要找出所有同时又是给定前缀 <em>P</em>\[:<em>q</em>\] 的真后缀的前缀 <em>P</em>\[:<em>k</em>\]。<em>π</em>\[<em>q</em>\] 的值给出了这类前缀中最长者的长度，而下面的引理（见[图 32.10](clrs-32-4.md#b23)）表明，迭代应用前缀函数 <em>π</em> 可以生成所有同时又是 <em>P</em>\[:<em>q</em>\] 的真后缀的前缀 <em>P</em>\[:<em>k</em>\]。令

<a id="b28"></a>

$\pi^*[q]=\{\pi[q],\pi^{(2)}[q],\pi^{(3)}[q],\ldots,\pi^{(t)}[q]\},$

<a id="b29"></a>

其中 <em>π</em><sup>(<em>i</em>)</sup>\[<em>q</em>\] 用函数迭代来定义，即 <em>π</em><sup>(0)</sup>\[<em>q</em>\] = <em>q</em>，且当 <em>i</em> ≥ 1 时有 <em>π</em><sup>(<em>i</em>)</sup>\[<em>q</em>\] = <em>π</em>\[<em>π</em><sup>(<em>i</em>−1)</sup>\[<em>q</em>\]\]（从而 <em>π</em>\[<em>q</em>\] = <em>π</em><sup>(1)</sup>\[<em>q</em>\]）。<em>π</em><sup>\*</sup>\[<em>q</em>\] 中的序列在某个 <em>t</em> ≥ 1 满足 <em>π</em><sup>(<em>t</em>)</sup>\[<em>q</em>\] = 0 时终止。

<a id="b30"></a>

> 引理 32.5（前缀函数迭代引理）

<a id="b31"></a>

设 <em>P</em> 是长度为 <em>m</em>、前缀函数为 <em>π</em> 的模式。则对 <em>q</em> = 1, 2，…，<em>m</em>，有 <em>π</em><sup>\*</sup>\[<em>q</em>\] = {<em>k</em> : <em>k</em> &lt; <em>q</em> 且 <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\]}。

<a id="b32"></a>

证明　先证明 <em>π</em><sup>\*</sup>\[<em>q</em>\] ⊆ {<em>k</em> : <em>k</em> &lt; <em>q</em> 且 <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\]}，或等价地，证明

<a id="b33"></a>

i ∈ π<sup>\*</sup>\[q\] implies P\[: i\] ⊐ P\[: q\].  (32.7)

<a id="b34"></a>

若 <em>i</em> ∈ <em>π</em><sup>\*</sup>\[<em>q</em>\]，则存在某个 <em>u</em> &gt; 0 使得 <em>i</em> = <em>π</em><sup>(<em>u</em>)</sup>\[<em>q</em>\]。我们对 <em>u</em> 用归纳法证明式 (32.7)。当 <em>u</em> = 1 时，有 <em>i</em> = <em>π</em>\[<em>q</em>\]，而根据 <em>π</em> 的定义，<em>i</em> &lt; <em>q</em> 且 <em>P</em>\[:<em>π</em>\[<em>q</em>\]\] ⊐ <em>P</em>\[:<em>q</em>\]，故结论成立。现在考虑使 <em>π</em><sup>(<em>u</em>)</sup>\[<em>q</em>\] 和 <em>π</em><sup>(<em>u</em>+1)</sup>\[<em>q</em>\] 都属于 <em>π</em><sup>\*</sup>\[<em>q</em>\] 的某个 <em>u</em> ≥ 1。令 <em>i</em> = <em>π</em><sup>(<em>u</em>)</sup>\[<em>q</em>\]，于是 <em>π</em>\[<em>i</em>\] = <em>π</em><sup>(<em>u</em>+1)</sup>\[<em>q</em>\]。归纳假设为 <em>P</em>\[:<em>i</em>\] ⊐ <em>P</em>\[:<em>q</em>\]。由于关系 &lt; 和 ⊐ 都具有传递性，故 <em>π</em>\[<em>i</em>\] &lt; <em>i</em> &lt; <em>q</em> 且 <em>P</em>\[:<em>π</em>\[<em>i</em>\]\] ⊐ <em>P</em>\[:<em>i</em>\] ⊐ <em>P</em>\[:<em>q</em>\]，从而式 (32.7) 对 <em>π</em><sup>\*</sup>\[<em>q</em>\] 中所有 <em>i</em> 均成立。因此，<em>π</em><sup>\*</sup>\[<em>q</em>\] ⊆ {<em>k</em> : <em>k</em> &lt; <em>q</em> 且 <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\]}。

<a id="b35"></a>

下面用反证法证明 {<em>k</em> : <em>k</em> &lt; <em>q</em> 且 <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\]} ⊆ <em>π</em><sup>\*</sup>\[<em>q</em>\]。反设集合 {<em>k</em> : <em>k</em> &lt; <em>q</em> 且 <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\]} – <em>π</em><sup>\*</sup>\[<em>q</em>\] 非空，令 <em>j</em> 为该集合中的最大数。由于 <em>π</em>\[<em>q</em>\] 是 {<em>k</em> : <em>k</em> &lt; <em>q</em> 且 <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\]} 中的最大值，且 <em>π</em><sup>\*</sup> \[<em>q</em>\] ∈ <em>π</em><sup>\*</sup>\[<em>q</em>\]，故必有 <em>j</em> &lt; \[<em>q</em>\]。既已确定 <em>π</em><sup>\*</sup>\[<em>q</em>\] 中至少有一个大于 <em>j</em> 的整数，就用 <em>j</em>′ 表示其中最小的一个。（如果 <em>π</em><sup>\*</sup>\[<em>q</em>\] 中没有其他数大于 <em>j</em>，就可以取 <em>j</em>′ = <em>π</em>\[<em>q</em>\]。）由于 <em>j</em> ∈ {<em>k</em> : <em>k</em> &lt; <em>q</em> 且 <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\]}，故有 <em>P</em>\[:<em>j</em>\] ⊐ <em>P</em>\[:<em>q</em>\]，又由 <em>j</em>′ ∈ <em>π</em><sup>\*</sup>\[<em>q</em>\] 和式 (32.7) 可知 <em>P</em>\[:<em>j</em>′\] ⊐ <em>P</em>\[:<em>q</em>\]。因此，由[引理 32.1](clrs-32.md#b14) 可得 <em>P</em>\[:<em>j</em>\] ⊐ <em>P</em>\[:<em>j</em>′\]，且 <em>j</em> 是小于 <em>j</em>′ 且具有这一性质的最大值。于是必有 <em>π</em>\[<em>j</em>′\] = <em>j</em>，又由于 <em>j</em>′ ∈ <em>π</em><sup>\*</sup>\[<em>q</em>\]，必有 <em>j</em> ∈ <em>π</em><sup>\*</sup>\[<em>q</em>\]。这一矛盾证明了引理。▪

> 校注　原页在换页处将 π\[q\] 多印了一个星号，紧接着的 j &lt; \[q\] 又漏了 π。由引理 32.5 中 π\*\[q\] 的定义，两式应分别读作 π\[q\] ∈ π\*\[q\] 和 j &lt; π\[q\]。

<a id="b36"></a>

算法 COMPUTE-PREFIX-FUNCTION 按 <em>q</em> = 1, 2，…，<em>m</em> 的顺序依次计算 <em>π</em>\[<em>q</em>\]。由于对所有 <em>q</em> 都有 <em>π</em>\[<em>q</em>\] &lt; <em>q</em>，因此在 COMPUTE-PREFIX-FUNCTION 的第 2 行把 <em>π</em>\[1\] 置为 0 显然正确。下面我们利用下述引理及其推论来证明，当 <em>q</em> &gt; 1 时，COMPUTE-PREFIX-FUNCTION 能正确计算 <em>π</em>\[<em>q</em>\]。

<a id="b37"></a>

> 引理 32.6

<a id="b38"></a>

设 <em>P</em> 是长度为 <em>m</em> 的模式，<em>π</em> 是 <em>P</em> 的前缀函数。对 <em>q</em> = 1, 2，…，<em>m</em>，若 <em>π</em>\[<em>q</em>\] &gt; 0，则 <em>π</em>\[<em>q</em>\] – 1 ∈ <em>π</em><sup>\*</sup>\[<em>q</em> – 1\]。

<a id="b39"></a>

证明　令 <em>r</em> = <em>π</em>\[<em>q</em>\] &gt; 0，于是 <em>r</em> &lt; <em>q</em> 且 <em>P</em>\[:<em>r</em>\] ⊐ <em>P</em>\[:<em>q</em>\]，因而 <em>r</em> – 1 &lt; <em>q</em> – 1 且 <em>P</em>\[:<em>r</em> – 1\] ⊐ <em>P</em>\[:<em>q</em> – 1\]（分别去掉 <em>P</em>\[:<em>r</em>\] 和 <em>P</em>\[:<em>q</em>\] 的最后一个字符即可，因为 <em>r</em> &gt; 0）。因此由[引理 32.5](clrs-32-4.md#b30) 可知 <em>r</em> – 1 ∈ <em>π</em><sup>\*</sup>\[<em>q</em> – 1\]。于是有 <em>π</em>\[<em>q</em>\] – 1 = <em>r</em> – 1 ∈ <em>π</em><sup>\*</sup>\[<em>q</em> – 1\]。▪

<a id="b40"></a>

对 <em>q</em> = 2, 3，…，<em>m</em>，定义子集 <em>E</em><sub><em>q</em>–1</sub> ⊆ <em>π</em><sup>\*</sup>\[<em>q</em> – 1\] 如下

<a id="b41"></a>

<em>E</em><sub><em>q</em>–1</sub> = {<em>k</em> ∈ <em>π</em><sup>\*</sup>\[<em>q</em> – 1\]: <em>P</em>\[<em>k</em> + 1\] = <em>P</em>\[<em>q</em>\]} = {<em>k</em> : <em>k</em> &lt; <em>q</em> – 1 且 <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em> – 1\] 且 <em>P</em>\[<em>k</em> + 1\] = <em>P</em>\[<em>q</em>\]}（由[引理 32.5](clrs-32-4.md#b30)）= {<em>k</em> : <em>k</em> &lt; <em>q</em> – 1 且 <em>P</em>\[:<em>k</em> + 1\] ⊐ <em>P</em>\[:<em>q</em>\]}。

<a id="b42"></a>

集合 <em>E</em><sub><em>q</em>–1</sub> 由满足 <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em> – 1\] 的那些 <em>k</em> &lt; <em>q</em> – 1 组成，对这些值还有 <em>P</em>\[<em>k</em> + 1\] = <em>P</em>\[<em>q</em>\]，因而 <em>P</em>\[:<em>k</em> + 1\] ⊐ <em>P</em>\[:<em>q</em>\]。也就是说，<em>E</em><sub><em>q</em>–1</sub> 由这样的 <em>k</em> ∈ <em>π</em><sup>\*</sup>\[<em>q</em> – 1\] 组成，将 <em>P</em>\[:<em>k</em>\] 扩展为 <em>P</em>\[:<em>k</em> + 1\] 后，得到的正是 <em>P</em>\[:<em>q</em>\] 的一个真后缀。

<a id="b43"></a>

> 推论 32.7

<a id="b44"></a>

设 <em>P</em> 是长度为 <em>m</em> 的模式，<em>π</em> 是 <em>P</em> 的前缀函数。则对 <em>q</em> = 2, 3，…，<em>m</em>，有

<a id="b45"></a>

$$
\pi[q]=\begin{cases}0&\text{若 }E_{q-1}=\emptyset,\\1+\max E_{q-1}&\text{若 }E_{q-1}\ne\emptyset.\end{cases}
$$

<a id="b46"></a>

证明　若 <em>E</em><sub><em>q</em>–1</sub> 为空，则不存在这样的 <em>k</em> ∈ <em>π</em><sup>\*</sup>\[<em>q</em> – 1\]（包括 <em>k</em> = 0），使得将 <em>P</em>\[:<em>k</em>\] 扩展为 <em>P</em>\[:<em>k</em> + 1\] 后得到 <em>P</em>\[:<em>q</em>\] 的一个真后缀。因此，<em>π</em>\[<em>q</em>\]= 0。

<a id="b47"></a>

反之，若 <em>E</em><sub><em>q</em>–1</sub> 非空，则对每个 <em>k</em> ∈ <em>E</em><sub><em>q</em>–1</sub> 都有 <em>k</em> + 1 &lt; <em>q</em> 且 <em>P</em>\[:<em>k</em> + 1\] ⊐ <em>P</em>\[:<em>q</em>\]。因此，由 <em>π</em>\[<em>q</em>\] 的定义可得

<a id="b48"></a>

π\[q\] ≥ 1 + max E<sub>q−1</sub>.  (32.8)

<a id="b49"></a>

注意，<em>π</em>\[<em>q</em>\] &gt; 0。令 <em>r</em> = <em>π</em>\[<em>q</em>\] – 1，于是 <em>r</em> + 1 = <em>π</em>\[<em>q</em>\] &gt; 0，因而 <em>P</em>\[:<em>r</em> + 1\] ⊐ <em>P</em>\[:<em>q</em>\]。如果一个非空字符串是另一个字符串的后缀，那么两个字符串的最后一个字符必定相同。由于 <em>r</em> + 1 &gt; 0，前缀 <em>P</em>\[:<em>r</em> + 1\] 非空，因而 <em>P</em>\[<em>r</em> + 1\] = <em>P</em>\[<em>q</em>\]。此外，由[引理 32.6](clrs-32-4.md#b37) 可知 <em>r</em> ∈ <em>π</em><sup>\*</sup>\[<em>q</em> – 1\]。因此 <em>r</em> ∈ <em>E</em><sub><em>q</em>–1</sub>，从而 <em>π</em>\[<em>q</em>\] – 1 = <em>r</em> ≤ max <em>E</em><sub><em>q</em>–1</sub>，或等价地，

<a id="b50"></a>

π\[q\] ≤ 1 + max E<sub>q−1</sub>.  (32.9)

<a id="b51"></a>

结合式 (32.8) 和式 (32.9) 即得证。▪

<a id="b52"></a>

现在来完成 COMPUTE-PREFIX-FUNCTION 能正确计算 <em>π</em> 的证明。关键在于把 <em>E</em><sub><em>q</em>–1</sub> 的定义与[推论 32.7](clrs-32-4.md#b43) 的结论结合起来。这样，<em>π</em>\[<em>q</em>\] 就等于 <em>π</em><sup>\*</sup>\[<em>q</em> – 1\] 中满足 <em>P</em>\[<em>k</em> + 1\] = <em>P</em>\[<em>q</em>\] 的最大 <em>k</em> 值加 1。首先，在 COMPUTE-PREFIX-FUNCTION 中，第 4～9 行的 <strong>for</strong> 循环每次迭代开始时都有 <em>k</em> = <em>π</em>\[<em>q</em> – 1\]。首次进入循环时，第 2 行和第 3 行保证了这个条件成立。此后由于第 9 行的赋值，条件在每次迭代中依然成立。第 5～8 行调整 <em>k</em>，使之成为 <em>π</em>\[<em>q</em>\] 的正确值。第 5～6 行的 <strong>while</strong> 循环按递减顺序搜索所有 <em>k</em> ∈ <em>π</em><sup>\*</sup>\[<em>q</em> – 1\]，以求出 <em>π</em>\[<em>q</em>\] 的值。当 <em>k</em> 降至 0 或 <em>P</em>\[<em>k</em> + 1\] = <em>P</em>\[<em>q</em>\] 时，循环终止。由于“and”运算符采用短路求值，如果循环因 <em>P</em>\[<em>k</em> + 1\] = <em>P</em>\[<em>q</em>\] 而终止，那么 <em>k</em> 必定也是正数，因而 <em>k</em> 是 <em>E</em><sub><em>q</em>–1</sub> 中的最大值。

<a id="b53"></a>

在这种情况下，根据[推论 32.7](clrs-32-4.md#b43)，第 7～9 行将 <em>π</em>\[<em>q</em>\] 置为 <em>k</em> + 1。如果 <strong>while</strong> 循环是因 <em>k</em> = 0 而终止，则有两种可能。如果 <em>P</em>\[1\] = <em>P</em>\[<em>q</em>\]，则 <em>E</em><sub><em>q</em>–1</sub> = {0}，第 7～9 行将 <em>k</em> 和 <em>π</em>\[<em>q</em>\] 都置为 1。然而，如果 <em>k</em> = 0 且 <em>P</em>\[1\] ≠ <em>P</em>\[<em>q</em>\]，则 <em>E</em><sub><em>q</em>–1</sub> = ∅。在这种情况下，第 9 行仍根据[推论 32.7](clrs-32-4.md#b43) 将 <em>π</em>\[<em>q</em>\] 置为 0，至此完成了对 COMPUTE-PREFIX-FUNCTION 正确性的证明。

<a id="b54"></a>

### Knuth–Morris–Pratt 算法的正确性

<a id="b55"></a>

可以把过程 KMP-MATCHER 看作过程 FINITE-AUTOMATON-MATCHER 的另一种实现，它用前缀函数 <em>π</em> 计算状态转移。具体来说，我们将证明，在 KMP-MATCHER 和 FINITE-AUTOMATON-MATCHER 各自的 <strong>for</strong> 循环的第 <em>i</em> 次迭代中，检验状态 <em>q</em> 是否等于 <em>m</em> 时（在 KMP-MATCHER 的第 8 行和 FINITE-AUTOMATON-MATCHER 的第 4 行），两个过程中的状态值相同。一旦论证了 KMP-MATCHER 模拟了 FINITE-AUTOMATON-MATCHER 的行为，就可以由 FINITE-AUTOMATON-MATCHER 的正确性推出 KMP-MATCHER 的正确性（不过，稍后我们还会看到为什么 KMP-MATCHER 的第 10 行不可或缺）。

<a id="b56"></a>

在正式证明 KMP-MATCHER 正确地模拟了 FINITE-AUTOMATON-MATCHER 之前，我们先花点时间了解前缀函数 <em>π</em> 如何取代转移函数 <em>δ</em>。回想一下，字符串匹配自动机处于状态 <em>q</em> 时，如果扫描到字符 <em>a</em> = <em>T</em>\[<em>i</em>\]，就会转移到新状态 <em>δ</em>(<em>q</em>, <em>a</em>)。如果 <em>a</em> = <em>P</em>\[<em>q</em> + 1\]，即 <em>a</em> 继续与模式匹配，则状态号加 1，即 <em>δ</em>(<em>q</em>, <em>a</em>) = <em>q</em> + 1。否则，<em>a</em> ≠ <em>P</em>\[<em>q</em> + 1\]，因而 <em>a</em> 无法继续与模式匹配，状态号不会增加，即 0 ≤ <em>δ</em>(<em>q</em>, <em>a</em>) ≤ <em>q</em>。在第一种情况下，<em>a</em> 继续匹配，KMP-MATCHER 无需查阅函数 <em>π</em> 就转移到状态 <em>q</em> + 1。第 4 行的 <strong>while</strong> 循环条件一开始就为假，第 6 行的检验结果为真，第 7 行将 <em>q</em> 加 1。

<a id="b57"></a>

当字符 <em>a</em> 无法继续与模式匹配时，新状态 <em>δ</em>(<em>q</em>, <em>a</em>) 或者为 <em>q</em>，或者在自动机主干上位于 <em>q</em> 的左侧，此时函数 <em>π</em> 就派上了用场。KMP-MATCHER 第 4～5 行的 <strong>while</strong> 循环遍历 <em>π</em><sup>\*</sup>\[<em>q</em>\] 中的状态，直到到达某个状态 <em>q</em>′ 使得 <em>a</em> 与 <em>P</em>\[<em>q</em>′ + 1\] 匹配，或者 <em>q</em>′ 一直降到了 0。如果 <em>a</em> 与 <em>P</em>\[<em>q</em>′ + 1\] 匹配，第 7 行就将新状态置为 <em>q</em>′+1。要使模拟正确进行，这个值就应当等于 <em>δ</em>(<em>q</em>, <em>a</em>)。换句话说，新状态 <em>δ</em>(<em>q</em>, <em>a</em>) 应当是状态 0，或者是状态号比 <em>π</em><sup>\*</sup>\[<em>q</em>\] 中某个状态的状态号大 1 的状态。

<a id="b58"></a>

来看[图 32.6](clrs-32-3.md#b18) 和[图 32.10](clrs-32-4.md#b23) 中模式 <em>P</em> = `ababaca` 的例子。假设自动机已经匹配了 `ababa`，处于状态 <em>q</em> = 5。<em>π</em><sup>\*</sup>[\[5\]](clrs-bibliography.md#b4) 中的状态按递减顺序依次是 3、1 和 0。如果接下来扫描的字符是 `c`，就会看到，无论在 FINITE-AUTOMATON-MATCHER 中（第 3 行）还是在 KMP-MATCHER 中（第 7 行），自动机都转移到状态 <em>δ</em>(5, `c`) = 6。现在假设接下来扫描的字符换成 `b`，自动机应当转移到状态 <em>δ</em>(5, `b`) = 4。KMP-MATCHER 中的 <strong>while</strong> 循环执行一次第 5 行后便退出，自动机到达状态 <em>q</em>′ = <em>π</em>\[5\] = 3。由于 <em>P</em>\[<em>q</em>′ + 1\] = <em>P</em>\[4\] = `b`，第 6 行的检验结果为真，自动机转移到新状态 <em>q</em>′ + 1 = 4 = <em>δ</em>(5, `b`)。最后，假设接下来扫描的字符换成 `a`，自动机应当转移到状态 <em>δ</em>(5, `a`) = 1。第 4 行的检验前 3 次结果都为真。第一次发现 <em>P</em>\[6\] = `c` ≠ `a`，自动机转移到状态 <em>π</em>\[5\] = 3（<em>π</em><sup>\*</sup>[\[5\]](clrs-bibliography.md#b4) 中的第一个状态）。第二次发现 <em>P</em>\[4\] = `b` ≠ `a`，自动机转移到状态 <em>π</em>\[3\] = 1（<em>π</em><sup>\*</sup>[\[5\]](clrs-bibliography.md#b4) 中的第二个状态）。第三次发现 <em>P</em>\[2\] = `b` ≠ `a`，自动机转移到状态 <em>π</em>\[1\] = 0（<em>π</em><sup>\*</sup>[\[5\]](clrs-bibliography.md#b4) 中的最后一个状态）。一到达状态 <em>q</em>′ = 0，<strong>while</strong> 循环就退出。 这时第 6 行发现 <em>P</em>\[<em>q</em>′ + 1\] = <em>P</em>\[1\] = `a`，第 7 行使自动机转移到新状态 <em>q</em>′ + 1 = 1 = <em>δ</em>(5, `a`)。

<a id="b59"></a>

因此，直观地看，KMP-MATCHER 按递减顺序遍历 <em>π</em><sup>\*</sup>\[<em>q</em>\] 中的状态，在某个状态 <em>q</em>′ 停下来，随后可能转移到状态 <em>q</em>′+1。仅仅为了模拟 <em>δ</em>(<em>q</em>, <em>a</em>) 的计算，这样做似乎颇费周折，但别忘了，从渐近的角度看，KMP-MATCHER 并不比 FINITE-AUTOMATON-MATCHER 慢。

<a id="b60"></a>

现在可以正式证明 Knuth–Morris–Pratt 算法的正确性了。由[定理 32.4](clrs-32-3.md#b46) 可知，每次执行完 FINITE-AUTOMATON-MATCHER 的第 3 行后，都有 <em>q</em> = <em>σ</em>(<em>T</em>\[:<em>i</em>\])。因此，只需证明 KMP-MATCHER 的 <strong>for</strong> 循环也具有同样的性质。我们对循环迭代次数应用归纳法。初始时，两个过程首次进入各自的 <strong>for</strong> 循环时，都将 <em>q</em> 置为 0。考虑 KMP-MATCHER 的 <strong>for</strong> 循环的第 <em>i</em> 次迭代。由归纳假设，在本次迭代开始时，状态号 <em>q</em> 等于 <em>σ</em>(<em>T</em>\[:<em>i</em> – 1\])。我们需要证明，执行到第 8 行时，<em>q</em> 的新值为 <em>σ</em>(<em>T</em>\[:<em>i</em>\])。（同样，我们将单独处理第 10 行。）

<a id="b61"></a>

设 <em>q</em> 为本次 <strong>for</strong> 循环迭代开始时的状态号。当 KMP-MATCHER 考察字符 <em>T</em>\[<em>i</em>\] 时，在 <em>P</em> 的所有同时也是 <em>T</em>\[:<em>i</em>\] 的后缀的前缀中，最长的那个要么是 <em>P</em>\[:<em>q</em> + 1\]（此时 <em>P</em>\[<em>q</em> + 1\] = <em>T</em>\[<em>i</em>\]），要么是 <em>P</em>\[:<em>q</em>\] 的某个前缀（未必是真前缀，也可能为空）。我们分别考虑 3 种情况，即 <em>σ</em>(<em>T</em>\[:<em>i</em>\]) = 0, <em>σ</em>(<em>T</em>\[:<em>i</em>\]) = <em>q</em> + 1 和 0 &lt; <em>σ</em>(<em>T</em>\[:<em>i</em>\]) ≤ <em>q</em>。

<a id="b62"></a>

- 如果 <em>σ</em>(<em>T</em>\[:<em>i</em>\]) = 0，则 <em>P</em> 的前缀中只有 <em>P</em>\[:0\] = <em>ϵ</em> 也是 <em>T</em>\[:<em>i</em>\] 的后缀。第 4～5 行的 <strong>while</strong> 循环遍历 <em>π</em><sup>\*</sup>\[<em>q</em>\] 中的每个值 <em>q</em>′。虽然对每个 <em>q</em>′ ∈ <em>π</em><sup>\*</sup>\[<em>q</em>\] 都有 <em>P</em>\[:<em>q</em>′\] ⊐ <em>P</em>\[:<em>q</em>\] ⊐ <em>T</em>\[:<em>i</em> – 1\]（因为 &lt; 和 ⊐ 都是传递关系），但循环始终找不到使 <em>P</em>\[<em>q</em>′ + 1\] = <em>T</em>\[<em>i</em>\] 成立的 <em>q</em>′。当 <em>q</em> 降至 0 时，循环终止，第 7 行当然也就不会执行。因此，到第 8 行时有 <em>q</em> = 0，于是此时 <em>q</em> = <em>σ</em>(<em>T</em>\[:<em>i</em>\])。

<a id="b63"></a>

- 如果 <em>σ</em>(<em>T</em>\[:<em>i</em>\]) = <em>q</em>+1，则 <em>P</em>\[<em>q</em>+1\] = <em>T</em>\[<em>i</em>\]，第 4 行的 <strong>while</strong> 循环条件第一次检验时就为假。于是执行第 7 行，将状态号加 1，得到 <em>q</em> + 1，恰好等于 <em>σ</em>(<em>T</em>\[:<em>i</em>\])。

<a id="b64"></a>

- 如果 0 &lt; <em>σ</em>(<em>T</em>\[:<em>i</em>\]) ≤ <em>q</em>′，第 4～5 行的 <strong>while</strong> 循环至少迭代一次，按递减顺序逐一检查 <em>π</em><sup>\*</sup>\[<em>q</em>\] 中的值，直到在某个 <em>q</em>′ &lt; <em>q</em> 处停下来。因此，<em>P</em>\[:<em>q</em>′\] 是 <em>P</em>\[:<em>q</em>\] 的满足 <em>P</em>\[<em>q</em>′ + 1\] = <em>T</em>\[<em>i</em>\] 的最长前缀，故 <strong>while</strong> 循环终止时有 <em>q</em>′ + 1 = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>T</em>\[<em>i</em>\])。由于 <em>q</em> = <em>σ</em>(<em>T</em>\[:<em>i</em> – 1\])，由[引理 32.3](clrs-32-3.md#b42) 可得 <em>σ</em>(<em>T</em>\[:<em>i</em> – 1\]<em>T</em>\[<em>i</em>\]) = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>T</em>\[<em>i</em>\])。因此有

<a id="b65"></a>

<em>q</em>′ + 1 = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>T</em>\[<em>i</em>\])<br>= <em>σ</em>(<em>T</em>\[:<em>i</em> – 1\]<em>T</em>\[<em>i</em>\])<br>= <em>σ</em>(<em>T</em>\[:<em>i</em>\])

<a id="b66"></a>

在 <strong>while</strong> 循环终止时成立。第 7 行将 <em>q</em> 加 1 后，新状态号 <em>q</em> 就等于 <em>σ</em>(<em>T</em>\[:<em>i</em>\])。

<a id="b67"></a>

KMP-MATCHER 中的第 10 行不可或缺，否则在找到 <em>P</em> 的一次出现后，第 4 行就可能试图访问 <em>P</em>\[<em>m</em> + 1\]。（根据[练习 32.4-8](clrs-32-4.md#b78) 的提示，下一次执行第 4 行时 <em>q</em> = <em>σ</em>(<em>T</em>\[:<em>i</em> – 1\]) 的论证仍然成立。该提示指出，对任意 <em>a</em> ∈ Σ，有 <em>δ</em>(<em>m</em>, <em>a</em>) = <em>δ</em>(<em>π</em>\[<em>m</em>\], <em>a</em>)，等价地，<em>σ</em>(<em>Pa</em>) = <em>σ</em>(<em>P</em>\[:<em>π</em>\[<em>m</em>\]\]<em>a</em>)。）由于我们已经证明 KMP-MATCHER 模拟了 FINITE-AUTOMATON-MATCHER 的行为，Knuth–Morris–Pratt 算法正确性证明的其余部分可由 FINITE-AUTOMATON-MATCHER 的正确性推出。

<a id="b68"></a>

### 练习

<a id="b69"></a>

<strong>32.4-1</strong> 计算模式 `ababbabbabbababbabb` 的前缀函数 <em>π</em>。

<a id="b70"></a>

<strong>32.4-2</strong> 给出 <em>π</em><sup>\*</sup>\[<em>q</em>\] 的大小关于 <em>q</em> 的上界，并举例说明给出的界是紧确的。

<a id="b71"></a>

<strong>32.4-3</strong> 说明如何通过考察字符串 <em>PT</em>（由 <em>P</em> 和 <em>T</em> 连接而成、长度为 <em>m</em>+<em>n</em> 的字符串）的 <em>π</em> 函数，确定模式 <em>P</em> 在文本 <em>T</em> 中出现的所有位置。

<a id="b72"></a>

<strong>32.4-4</strong> 用聚合分析证明 KMP-MATCHER 的运行时间为 Θ(<em>n</em>)。

<a id="b73"></a>

<strong>32.4-5</strong> 用势函数证明 KMP-MATCHER 的运行时间为 Θ(<em>n</em>)。

<a id="b74"></a>

<strong>32.4-6</strong> 说明如何将 KMP-MATCHER 第 5 行（第 10 行不变）中的 <em>π</em> 替换为 <em>π</em>′ 来改进算法。对 <em>q</em> = 1, 2，…，<em>m</em> – 1，<em>π</em>′ 由下式递归定义

<a id="b75"></a>

$$
\pi'[q]=\begin{cases}0&\text{若 }\pi[q]=0,\\\pi'[\pi[q]]&\text{若 }\pi[q]\ne0\text{ 且 }P[\pi[q]+1]=P[q+1],\\\pi[q]&\text{若 }\pi[q]\ne0\text{ 且 }P[\pi[q]+1]\ne P[q+1].\end{cases}
$$

<a id="b76"></a>

解释修改后的算法为何正确，并说明这种改动在哪种意义上改进了算法。

<a id="b77"></a>

<strong>32.4-7</strong> 给出一个线性时间算法，判定文本 <em>T</em> 是否可由另一个字符串 <em>T</em>′ 循环移位得到。例如，`braze` 和 `zebra` 可以通过循环移位相互得到。

<a id="b78"></a>

★ 32.4-8 给出一个时间复杂度为 <em>O</em>(<em>m</em> |Σ|) 的算法，计算给定模式 <em>P</em> 所对应的字符串匹配自动机的转移函数 <em>δ</em>。（提示：证明如果 <em>q</em> = <em>m</em> 或 <em>P</em>\[<em>q</em> + 1\] ≠ <em>a</em>，则 <em>δ</em>(<em>q</em>, <em>a</em>) = <em>δ</em>(<em>π</em>\[<em>q</em>\], <em>a</em>)。）
