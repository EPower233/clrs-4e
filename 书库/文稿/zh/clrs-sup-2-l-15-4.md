# 哈夫曼编码

原版第 390–394 页 · [English](../en/clrs-sup-2-l-15-4.md) · [目录](../目录.md)

[教材](clrs-15-3.md#b0)

<a id="b0"></a>

目标：压缩一个由字符组成的数据文件。已知每个字符在文件中出现的次数，即频数。每个字符用一个比特序列表示，该序列称为码字。要用尽可能少的比特表示整个文件。

<a id="b1"></a>

定长码：所有码字的比特数都相同。对于 n ≥ 2 个字符，每个码字需要 ⌈lg n⌉ 比特。

<a id="b2"></a>

变长码：用不同数量的比特表示不同字符。具体来说，为出现频繁的字符分配较短的码字，为不常出现的字符分配较长的码字。

<a id="b3"></a>

例如，考虑一个包含 100,000 个字符的数据文件：

<a id="b4"></a>

|   | `a` | `b` | `c` | `d` | `e` | `f` |
| --- | --- | --- | --- | --- | --- | --- |
| 频数（千次） | 45 | 13 | 12 | 16 | 9 | 5 |
| 定长码字 | 000 | 001 | 010 | 011 | 100 | 101 |
| 变长码字 | 0 | 101 | 100 | 111 | 1101 | 1100 |

<a id="b5"></a>

若用定长码，每个字符需要 3 比特，100,000 个字符共需 300,000 比特。若用这里的变长码，则需要

<a id="b6"></a>

$$
\begin{array}{rrcrl}&45{,}000\cdot1&=&45{,}000&\\+&13{,}000\cdot3&=&39{,}000&\\+&12{,}000\cdot3&=&36{,}000&\\+&16{,}000\cdot3&=&48{,}000&\\+&9{,}000\cdot4&=&36{,}000&\\+&5{,}000\cdot4&=&20{,}000&\\\hline&&=&224{,}000&\text{位}\end{array}
$$

<a id="b7"></a>

### 无前缀码

<a id="b8"></a>

任何码字都不是其他码字的前缀。［本书早期版本称之为“前缀码”。第 4 版改称“无前缀码”，因为没有一个码字以其他码字为前缀。］使用无前缀码总能达到最优压缩效果。

<a id="b9"></a>

编码：只需按顺序将文件中每个字符的码字拼接起来。例如，对 `face` 编码，得到 1100 ⋅ 0 ⋅ 100 ⋅ 1101 = 110001001101，其中 ⋅ 表示拼接。

<a id="b10"></a>

解码：由于任何码字都不是其他码字的前缀，只需逐比特处理，直到找到匹配的码字。然后丢掉已经匹配的比特，继续处理压缩文件的剩余部分。例如，若编码为 100011001101，首先匹配到 100 = `c`，剩下 011001101。接着匹配到 0 = `a`，剩下 11001101。再匹配到 1100 = `f`，剩下 1101。最后匹配到 1101 = `e`。因此，编码后的文件表示 `cafe`。

<a id="b11"></a>

#### 二叉树表示

<a id="b12"></a>

使用一棵以字符为叶结点的二叉树。一个字符的码字由从根到该字符所在叶结点的简单路径给出，其中向左走记为 0，向右走记为 1。

<a id="b13"></a>

![Diagram from Huffman codes](../../assets/supfig/c070.svg)

<a id="b14"></a>

这里，每个叶结点都存有对应的字符及其频数（以千次为单位）。每个内部结点都存有其子树中各叶结点的频数之和。

<a id="b15"></a>

最优编码总是由一棵严格二叉树给出：每个内部结点都有 2 个孩子 ⇒ 若字母表为 C，则树中有 |C | 个叶结点和 |C | − 1 个内部结点。

<a id="b16"></a>

#### 给定树 T，如何计算用字母表 C 编码一个文件所需的比特数：

<a id="b17"></a>

对每个字符 c ∈ C，用 c.freq 表示其频数。用 d<sub>T</sub>(c) 表示 c 在 T 中的深度，它等于 c 的码字长度。那么，对文件编码所需的比特数，即 T 的代价，为

<a id="b18"></a>

$$
B(T)=\sum_{c\in C}c.\mathit{freq}\cdot d_{T}(c).
$$

<a id="b19"></a>

### 构造哈夫曼编码

<a id="b20"></a>

> ［以 David Huffman 的名字命名。］这个算法自底向上构造树 T。它反复选取频数最低的两个结点，让它们成为一个新结点的孩子，新结点的频数为这两个结点的频数之和。算法使用最小优先队列 Q，以所有结点都具有的 freq 属性为键。

<a id="b21"></a>

```
HUFFMAN(C)
  n = |C |
  Q = C
  for i = 1 to n − 1
    allocate a new node z
    x = EXTRACT-MIN(Q)
    y = EXTRACT-MIN(Q)
    z.left = x
    z.right = y
    z.freq = x.freq + y.freq
    INSERT(Q, z)
  return EXTRACT-MIN(Q)  // 树的根是唯一剩下的结点
```

<a id="b22"></a>

例：使用前面给出的频数：

<a id="b23"></a>

![Diagram from Huffman codes](../../assets/supfig/c071.svg)

<a id="b24"></a>

运行时间：令 n = |C |。运行时间取决于最小优先队列 Q 的实现方式。若采用二叉最小堆，可以在 O(n) 时间内初始化 Q。<strong>for</strong> 循环运行 n − 1 次，每次调用 `INSERT` 和 `EXTRACT-MIN` 都需要 O(lg n) 时间 ⇒ O(n lg n) 的总时间。

<a id="b25"></a>

### 正确性

<a id="b26"></a>

证明贪心选择性质和最优子结构性质。

<a id="b27"></a>

#### 引理（贪心选择性质）

<a id="b28"></a>

对于字符集 C，设 x 和 y 是频数最低的两个字符。则存在一种适用于 C 的最优无前缀码，其中 x 和 y 的码字长度相同，且只有最后一个比特不同。

<a id="b29"></a>

证明　给定表示某个最优无前缀码的树 T，对它做修改，使 x 和 y 成为深度最大的兄弟叶结点。这样，x 和 y 的码字就会长度相同，且最后一个比特不同。

<a id="b30"></a>

设 a, b 是 T 中深度最大的一对兄弟叶结点所表示的字符。不失一般性，假设 a.freq ≤ b.freq 且 x.freq ≤ y.freq。必有 x.freq ≤ a.freq 且 y.freq ≤ b.freq。

<a id="b31"></a>

可能有 x.freq = a.freq 或 y.freq = b.freq。若 x.freq = b.freq，则 a.freq = b.freq = x.freq = y.freq（[练习 15.3-1](clrs-15-3.md#b60)），引理显然成立。因此假设 x.freq ≠ b.freq ⇒ x ≠ b。

<a id="b32"></a>

在 T 中交换 a 和 x，得到 T′。在 T′ 中交换 b 和 y，得到 T′′。在 T′′ 中，x 和 y 是深度最大的兄弟叶结点。

<a id="b33"></a>

![Diagram from Huffman codes](../../assets/supfig/c072.svg)

<a id="b34"></a>

#### 断言

<a id="b35"></a>

$$
B(T^\prime)\le B(T).
$$

（交换 a 和 x 不会增加代价。）

<a id="b36"></a>

#### 断言的证明

<a id="b37"></a><a id="b38"></a><a id="b39"></a><a id="b40"></a><a id="b41"></a>

$$
\begin{aligned}&B(T)-B(T^{\prime})\\&=\sum_{c\in C}c.\mathit{freq}\cdot d_{T}(c)-\sum_{c\in C}c.\mathit{freq}\cdot d_{T^{\prime}}(c)\\&= x.\mathrm{freq} \cdot  d_{T}(x) + a.\mathrm{freq} \cdot  d_{T}(a) - x.\mathrm{freq} \cdot  d_{T}'(x) - a.\mathrm{freq} \cdot  d_{T}'(a)\\&= x.\mathrm{freq} \cdot  d_{T}(x) + a.\mathrm{freq} \cdot  d_{T}(a) - x.\mathrm{freq} \cdot  d_{T}(a) - a.\mathrm{freq} \cdot  d_{T}(x)\\&= (a.\mathrm{freq} - x.\mathrm{freq})(d_{T}(a) - d_{T}(x))\\&\ge  0.\end{aligned}
$$

<a id="b42"></a>

最后一行成立是因为 x.freq ≤ a.freq，且 a 是深度最大的叶结点 ⇒ d<sub>T</sub>(a) ≥ d<sub>T</sub>(x)。（断言）∎

<a id="b43"></a>

类似地，B(T′′) ≤ B(T′)，因为交换 y 和 b 不会增加代价。因此，B(T′′) ≤ B(T′) ≤ B(T)。T 是最优的 ⇒ B(T) ≤ B(T′′) ⇒ B(T′′) = B(T) ⇒ T′′ 也是最优的，且 x 和 y 是深度最大的兄弟叶结点。∎

<a id="b44"></a>

引理表明，构造最优树时，可以从一个贪心选择开始，即合并频数最低的两个字符。之所以说这是贪心选择，是因为一次合并的代价等于两个孩子的频数之和，而一棵树的代价等于所有合并的代价之和（[练习 15.3-4](clrs-15-3.md#b65)）。

<a id="b45"></a>

#### 引理（最优子结构性质）

<a id="b46"></a>

对于字符集 C，设 x, y 是频数最低的两个字符。引入新字符 z，令 z.freq = x.freq + y.freq，并令 C′ = (C − {x, y}) ∪ z。设树 T′ 表示 C′ 的一个最优无前缀码。将 T′ 中对应于 z 的叶结点替换为一个以 x 和 y 为孩子的内部结点，所得的树记为 T。则 T 表示 C 的一个最优无前缀码。

<a id="b47"></a>

证明　c ∈ C − {x, y} ⇒ d<sub>T</sub>(c) = d<sub>T</sub>′(c) ⇒ c.freq ⋅ d<sub>T</sub>(c) = c.freq ⋅ d<sub>T</sub>′(c)。

<a id="b48"></a>

$$
d_{T}(x) = d_{T}(y) = d_{T}'(z) + 1 ⇒
$$

<a id="b49"></a><a id="b50"></a>

$$
\begin{aligned}x.\mathrm{freq} \cdot  d_{T}(x) + y.\mathrm{freq} \cdot  d_{T}(y) &= (x.\mathrm{freq} + y.\mathrm{freq})(d_{T}'(z) + 1)\\&= z.\mathrm{freq} \cdot  d_{T}'(z) + (x.\mathrm{freq} + y.\mathrm{freq}),\allowbreak\end{aligned}
$$

<a id="b51"></a>

于是 B(T) = B(T′) + x.freq + y.freq，等价地，B(T′) = B(T) − x.freq − y.freq。

<a id="b52"></a>

现假设 T 所表示的不是 C 的最优无前缀码。那么，存在某棵最优树 T′′ 使得 B(T′′) &lt; B(T)。由上一个引理，不失一般性，可设 T′′ 中的 x 和 y 互为兄弟。将 x 和 y 的共同父结点替换为一个满足 z.freq = x.freq + y.freq 的叶结点 z，将所得的树记为 T′′′。于是，

<a id="b53"></a><a id="b54"></a><a id="b55"></a>

$$
\begin{aligned}B(T''') &= B(T'') - x.\mathrm{freq} - y.\mathrm{freq}\\&< B(T) - x.\mathrm{freq} - y.\mathrm{freq}\\&= B(T'),\allowbreak\end{aligned}
$$

<a id="b56"></a>

这说明 T′ 并非最优，产生矛盾。∎

<a id="b57"></a>

#### 定理

<a id="b58"></a>

`HUFFMAN` 生成最优无前缀码。

<a id="b59"></a>

证明　贪心选择性质和最优子结构性质都成立。∎
