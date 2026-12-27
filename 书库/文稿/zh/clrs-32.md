# 32 字符串匹配

原版第 1234–1237 页 · [English](../en/clrs-32.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 第32章 字符串匹配](../../references/clrs.pdf#page=591)

<a id="b0"></a>

文本编辑程序经常需要找出某个模式在文本中出现的所有位置。通常，文本是正在编辑的文档，要查找的模式是用户提供的某个特定单词。这个问题称为“字符串匹配”，高效的字符串匹配算法可以大大提高文本编辑程序的响应速度。字符串匹配算法还有许多其他应用，例如在 DNA 序列中查找特定模式。互联网搜索引擎也利用这些算法来查找与查询相关的网页。

<a id="b1"></a>

字符串匹配问题可以形式化地表述如下。文本以长度为 <em>n</em> 的数组 <em>T</em>\[1 : <em>n</em>\] 给出，模式则为长度为 <em>m</em> ≤ <em>n</em> 的数组 <em>P</em>\[1 : <em>m</em>\]。<em>P</em> 和 <em>T</em> 中的元素是取自字母表 Σ 的字符，字母表是一个有限字符集。例如，Σ 可以是集合 {`0`, `1`}，也可以是集合 {`a`, `b`, …, `z`}。字符数组 <em>P</em> 和 <em>T</em> 通常称为字符串。

<a id="b2"></a>

如[图 32.1](clrs-32.md#b3) 所示，若 0 ≤ <em>s</em> ≤ <em>n</em> – <em>m</em> 且 <em>T</em>\[<em>s</em> + 1:<em>s</em> + <em>m</em>\] = <em>P</em>\[1:<em>m</em>\]，即对 1 ≤ <em>j</em> ≤ <em>m</em> 都有 <em>T</em>\[<em>s</em> + <em>j</em>\] = <em>P</em>\[<em>j</em>\]，则称模式 <em>P</em> 在文本 <em>T</em> 中以偏移 s 出现（或等价地，模式 <em>P</em> 在文本 <em>T</em> 中从位置 s <strong>+ 1</strong> 开始出现）。若 <em>P</em> 在 <em>T</em> 中以偏移 <em>s</em> 出现，则 <em>s</em> 是有效偏移，否则 <em>s</em> 是无效偏移。字符串匹配问题就是找出给定模式 <em>P</em> 在给定文本 <em>T</em> 中出现的所有有效偏移。

<a id="b3"></a>

<table><tbody><tr><th scope="row">文本 <i>T</i></th><td>a</td><td>b</td><td>c</td><td>a</td><td>b</td><td>a</td><td>a</td><td>b</td><td>c</td><td>a</td><td>b</td><td>a</td><td>c</td></tr><tr><td colspan="4"></td><td></td><td></td><td></td><td></td><td colspan="6"></td></tr><tr><th scope="row">模式 <i>P</i></th><td colspan="3">s = 3 →</td><td>a</td><td>b</td><td>a</td><td>a</td><td colspan="6"></td></tr></tbody></table>

<a id="b4"></a>

<strong>[图 32.1](clrs-32.md#b3)</strong> 字符串匹配问题的一个例子，要求找出模式 <em>P</em> = `abaa` 在文本 <em>T</em> = `abcabaabcabac` 中出现的所有位置。该模式在文本中只出现一次，偏移为 <em>s</em> = 3，这是一个有效偏移。每条竖线都将模式中的一个字符与文本中匹配的字符连接起来，所有匹配的字符都用蓝色底纹标出。

<a id="b5"></a>

除了[第 32.1 节](clrs-32-1.md)中朴素的蛮力算法外，本章的每个字符串匹配算法都先根据模式进行一些预处理，然后找出所有有效偏移。我们称后一个阶段为“匹配”。下面列出本章各个字符串匹配算法的预处理时间和匹配时间。每个算法的总运行时间等于预处理时间与匹配时间之和。

<a id="b6"></a>

| 算法 | 预处理时间 | 匹配时间 |
| --- | --- | --- |
| 朴素算法 | 0 | <em>O</em>((<em>n</em> – <em>m</em> + 1)<em>m</em>) |
| Rabin-Karp 算法 | Θ(<em>m</em>) | <em>O</em>((<em>n</em> – <em>m</em> + 1)<em>m</em>) |
| 有限自动机 | <em>O</em>(<em>m</em> \|Σ\|) | Θ(<em>n</em>) |
| Knuth-Morris-Pratt 算法 | Θ(<em>m</em>) | Θ(<em>n</em>) |
| 后缀数组<sup>1</sup> | <em>O</em>(<em>n</em> lg <em>n</em>) | <em>O</em>(<em>m</em> lg <em>n</em> + <em>km</em>) |

<a id="b7"></a>

[第 32.2 节](clrs-32-2.md)介绍由 Rabin 和 Karp 提出的一种有趣的字符串匹配算法。尽管该算法的最坏情况运行时间 Θ((<em>n</em> – <em>m</em> + 1)<em>m</em>) 并不优于朴素方法，但它在平均情况下和实际应用中的表现都要好得多。此外，它还可以很自然地推广到其他模式匹配问题。接下来，[第 32.3 节](clrs-32-3.md)描述一种字符串匹配算法，它先构造一个有限自动机，专门用于查找给定模式 <em>P</em> 在文本中出现的位置。该算法的预处理时间为 <em>O</em>(<em>m</em> |Σ|)，但匹配时间仅为 Θ(<em>n</em>)。[第 32.4 节](clrs-32-4.md)介绍与之相似却巧妙得多的 Knuth-Morris-Pratt 算法（简称 KMP 算法），它的匹配时间同样为 Θ(<em>n</em>)，却将预处理时间缩短至仅 Θ(<em>m</em>)。

<a id="b8"></a>

[第 32.5 节](clrs-32-5.md)介绍一种截然不同的方法，研究后缀数组和最长公共前缀数组。利用这两个数组，既可以在文本中查找模式，也可以回答其他问题，例如文本中最长的重复子串是什么，两个文本之间最长的公共子串是什么。[第 32.5 节](clrs-32-5.md)构造后缀数组的算法需要 <em>O</em>(<em>n</em> lg <em>n</em>) 时间。该节还将说明，给定后缀数组后，如何在 <em>O</em>(<em>n</em>) 时间内计算最长公共前缀数组。

<a id="b9"></a>

### 记号与术语

<a id="b10"></a>

用 Σ<sup>\*</sup>（读作“西格玛星”）表示由字母表 Σ 中的字符构成的所有有限长字符串的集合。本章只考虑有限长的字符串。长度为 0 的空串记为 <em>ϵ</em>，也属于 Σ<sup>\*</sup>。字符串 <em>x</em> 的长度记为 |<em>x</em> |。两个字符串 <em>x</em> 和 <em>y</em> 的连接记为 <em>xy</em>，其长度为 |<em>x</em>| + |<em>y</em> |，由 <em>x</em> 中的各个字符后接 <em>y</em> 中的各个字符组成。

<a id="b11"></a>

![Figure 32.2 A graphical proof of Lemma 32.1. Suppose that x ⊐ z and y ⊐ z. The three pa…](../../assets/clrs/i18174.jpg)

<a id="b12"></a>

<strong>[图 32.2](clrs-32.md#b11)</strong> [引理 32.1](clrs-32.md#b14) 的图示证明。假设 <em>x</em> ⊐ <em>z</em> 且 <em>y</em> ⊐ <em>z</em>。图中三个部分分别说明引理的三种情况。竖线连接字符串中相匹配的区域（以蓝色表示）。(a) 若 |<em>x</em>| ≤ |<em>y</em> |，则 <em>x</em> ⊐ <em>y</em>。(b) 若 |<em>x</em>| ≥ |<em>y</em> |，则 <em>y</em> ⊐ <em>x</em>。(c) 若 |<em>x</em>| = |<em>y</em> |，则 <em>x</em> = <em>y</em>。

<a id="b13"></a>

若存在某个字符串 <em>y</em> ∈ Σ<sup>\*</sup>，使得 <em>x</em> = <em>wy</em>，则称字符串 <em>w</em> 是字符串 <em>x</em> 的前缀，记为 <em>w</em> ⊏ <em>x</em>。注意，若 <em>w</em> ⊏ <em>x</em>，则 |<em>w</em>| ≤ |<em>x</em> |。类似地，若存在某个 <em>y</em> ∈ Σ<sup>\*</sup>，使得 <em>x</em> = <em>yw</em>，则称字符串 <em>w</em> 是字符串 <em>x</em> 的后缀，记为 <em>w</em> ⊐ <em>x</em>。与前缀的情形一样，由 <em>w</em> ⊐ <em>x</em> 可得 |<em>w</em>| ≤ |<em>x</em> |。例如，`ab` ⊏ `abcca` 且 `cca` ⊐ `abcca`。若 <em>w</em> ⊏ <em>x</em> 且 |<em>w</em>| &lt; |<em>x</em> |，则称字符串 <em>w</em> 是 <em>x</em> 的真前缀，真后缀的定义与此类似。空串 <em>ϵ</em> 既是每个字符串的后缀，也是每个字符串的前缀。对任意字符串 <em>x</em> 和 <em>y</em> 以及任意字符 <em>a</em>，有 <em>x</em> ⊐ <em>y</em> 当且仅当 <em>xa</em> ⊐ <em>ya</em>。关系 ⊏ 和 ⊐ 都具有传递性。下面的引理稍后会用到。

<a id="b14"></a>

> 引理 32.1（重叠后缀引理）

<a id="b15"></a>

设字符串 <em>x</em>, <em>y</em> 和 <em>z</em> 满足 <em>x</em> ⊐ <em>z</em> 且 <em>y</em> ⊐ <em>z</em>。若 |<em>x</em>| ≤ |<em>y</em> |，则 <em>x</em> ⊐ <em>y</em>。若 |<em>x</em>| ≥ |<em>y</em> |，则 <em>y</em> ⊐ <em>x</em>。若 |<em>x</em>| = |<em>y</em> |，则 <em>x</em> = <em>y</em>。

<a id="b16"></a>

证明　图示证明见[图 32.2](clrs-32.md#b11)。▪

<a id="b17"></a>

为方便起见，将模式 <em>P</em>\[1:<em>m</em>\] 中长度为 <em>k</em> 个字符的前缀 <em>P</em>\[1:<em>k</em>\] 记为 <em>P</em>\[:<em>k</em>\]。于是可以写成 <em>P</em>\[:0\] = <em>ϵ</em> 和 <em>P</em>\[:<em>m</em>\] = <em>P</em> = <em>P</em>\[1:<em>m</em>\]。类似地，将文本 <em>T</em> 中长度为 <em>k</em> 个字符的前缀记为 <em>T</em>\[:<em>k</em>\]。使用这一记号，字符串匹配问题可以表述为求出范围 0 ≤ <em>s</em> ≤ <em>n</em> – <em>m</em> 内所有满足 <em>P</em> ⊐ <em>T</em>\[:<em>s</em> + <em>m</em>\] 的偏移 <em>s</em>。

<a id="b18"></a>

在伪代码中，我们允许把判断两个等长字符串是否相等作为一种基本操作。如果从左到右比较两个字符串，发现失配就停止比较，那么我们假设这种测试所需的时间是已发现的匹配字符数的线性函数。确切地说，假设测试“<em>x</em> == <em>y</em>”需要 Θ(<em>t</em>) 时间，其中 <em>t</em> 是满足 <em>z</em> ⊏ <em>x</em> 且 <em>z</em> ⊏ <em>y</em> 的最长字符串 <em>z</em> 的长度。
