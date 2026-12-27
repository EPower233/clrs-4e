# 15.3 哈夫曼编码

原版第 570–581 页 · [English](../en/clrs-15-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 16.3 赫夫曼编码](../../references/clrs.pdf#page=259)

<a id="b0"></a>

哈夫曼编码能有效地压缩数据，通常可以节省 20% 到 90% 的存储空间，具体取决于待压缩数据的特征。输入数据为字符序列。哈夫曼的贪心算法利用一张记录每个字符出现次数（即其频度）的表，构造出用二进制串表示各个字符的最优方案。

<a id="b1"></a>

假设你有一个含有 100,000 个字符的数据文件，希望尽量紧凑地存储它，并且已知文件中 6 种不同字符出现的频度如[图 15.4](clrs-15-3.md#b3) 所示。字符 `a` 出现 45,000 次，字符 `b` 出现 13,000 次，依此类推。

<a id="b2"></a>

表示这样一个信息文件有许多种方法。这里考虑的是如何设计一种二进制字符编码（简称编码），用一个唯一的二进制串表示每个字符，我们称这个二进制串为码字。如果使用定长编码，表示 <em>n</em> ≥ 2 个字符就需要 ⌈lg <em>n</em>⌉ 比特。因此，对于 6 个字符，需要 3 比特，可取 `a` = 000、`b` = 001、`c` = 010、`d` = 011、`e` = 100 和 `f` = 101。用这种方法对整个文件编码需要 300,000 比特。你能做得更好吗？

<a id="b3"></a>

|   | a | b | c | d | e | f |
| --- | --- | --- | --- | --- | --- | --- |
| 频数（千次） | 45 | 13 | 12 | 16 | 9 | 5 |
| 定长码字 | 000 | 001 | 010 | 011 | 100 | 101 |
| 变长码字 | 0 | 101 | 100 | 111 | 1101 | 1100 |

<a id="b4"></a>

<strong>[图 15.4](clrs-15-3.md#b3)</strong> 一个字符编码问题。一个含有 100,000 个字符的数据文件中只有 `a` 到 `f` 这几种字符，各字符出现的频度如图所示。如果用 3 比特的码字表示每个字符，对该文件编码就需要 300,000 比特。采用图中的变长编码则只需要 224,000 比特。

<a id="b5"></a>

变长编码的效果可以远好于定长编码。其思想很简单，给经常出现的字符分配短码字，给不常出现的字符分配长码字。[图 15.4](clrs-15-3.md#b3) 展示了这样一种编码。在这里，1 位的二进制串 0 表示 `a`，4 位的二进制串 1100 表示

<a id="b6"></a>

`f`。用这种编码只需

<a id="b7"></a>

(45 · 1 + 13 · 3 + 12 · 3 + 16 · 3 + 9 · 4 + 5 · 4) · 1,000 = 224,000 比特

<a id="b8"></a>

就能表示该文件，节省了约 25% 的空间。事实上，我们将会看到，这是该文件的一种最优字符编码。

<a id="b9"></a>

### 无前缀码

<a id="b10"></a>

这里我们只考虑任何一个码字都不是其他码字的前缀的编码。这类编码称为无前缀码。虽然这里不作证明，但总能找到一种无前缀码，使其压缩效果在所有字符编码中达到最优，所以只考虑无前缀码并不失一般性。

<a id="b11"></a>

对于任何二进制字符编码，编码过程总是很简单，只需把表示文件中各个字符的码字依次连接起来。例如，采用[图 15.4](clrs-15-3.md#b3) 的变长无前缀码，含 4 个字符的文件 `face` 的编码为 1100 · 0 · 100 · 1101 = 110001001101，其中“·”表示连接。

<a id="b12"></a>

无前缀码的好处在于能简化解码。由于没有哪个码字是其他码字的前缀，编码后文件的第一个码字就能唯一确定。只需识别出开头的码字，将它还原成原来的字符，然后对编码后文件的剩余部分重复这个解码过程即可。在我们的例子中，二进制串 100011001101 只能解析为 100 · 0 · 1100 · 1101，解码后得到 `cafe`。

<a id="b13"></a>

![Figure 15.5 Trees corresponding to the coding schemes in Figure 15.4. Each leaf is labe…](../../assets/clrs/i8807.jpg)

<a id="b14"></a>

<strong>[图 15.5](clrs-15-3.md#b13)</strong> 与[图 15.4](clrs-15-3.md#b3) 中的编码方案对应的树。每个叶结点上标有一个字符及其出现的频度。每个内部结点上标有以它为根的子树中所有叶结点的频度之和。所有频度均以千次为单位。(a) 定长编码 `a` = 000、`b` = 001、`c` = 010、`d` = 011、`e` = 100、`f` = 101 对应的树。(b) 最优无前缀码 `a` = 0、`b` = 101、`c` = 100、`d` = 111、`e` = 1101、`f` = 1100 对应的树。

<a id="b15"></a>

为了在解码时轻松取出开头的码字，需要以一种方便的方式表示无前缀码。一种这样的表示方法是用一棵以给定字符为叶结点的二叉树。将字符的二进制码字解释为从根到该字符的简单路径，其中 0 表示“走向左孩子”，1 表示“走向右孩子”。[图 15.5](clrs-15-3.md#b13) 给出了例子中两种编码所对应的树。注意，这些树并非二叉搜索树，因为叶结点无须按排好序的次序出现，内部结点也不包含字符键。

<a id="b16"></a>

文件的最优编码总能用一棵严格二叉树表示，其中每个非叶结点都有两个孩子（见[练习 15.3-2](clrs-15-3.md#b61)）。在我们的例子中，定长编码并非最优，因为[图 15.5](clrs-15-3.md#b13)(a) 中与之对应的树不是严格二叉树，即存在以 10 开头的码字，却没有以 11 开头的码字。既然现在只需考虑严格二叉树，就可以得出结论，如果字符取自字母表 <em>C</em>，且所有字符的频度都为正，那么最优无前缀码对应的树就恰好有 |<em>C</em>| 个叶结点，字母表中的每个字母对应一个叶结点，并且恰好有 |<em>C</em> | − 1 个内部结点（见第 1175 页的[练习 B.5-3](clrs-b-5.md#b48)）。

<a id="b17"></a>

给定一棵与无前缀码对应的树 <em>T</em>，就可以计算出对文件编码所需的比特数。对于字母表 <em>C</em> 中的每个字符 <em>c</em>，令属性 <em>c</em>.freq 表示 <em>c</em> 在文件中出现的频度，令 <em>d</em><sub><em>T</em></sub>(<em>c</em>) 表示 <em>c</em> 所在叶结点在树中的深度。注意，<em>d</em><sub><em>T</em></sub> (<em>c</em>) 也是字符 <em>c</em> 的码字长度。因此，对文件编码所需的比特数为

<a id="b18"></a>

<math displaystyle="true"><mi>B</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>T</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><munder><mo>∑</mo><mrow><mi>c</mi><mo>∈</mo><mi>C</mi></mrow></munder><mi>c</mi><mo lspace="0" rspace="0">.</mo><mi>𝑓𝑟𝑒𝑞</mi></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">·</mo><msub><mi>d</mi><mi>T</mi></msub><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>c</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>,</mo></math>(15.4)

<a id="b19"></a>

我们将其定义为树 <em>T</em> 的代价。

<a id="b20"></a>

### 构造哈夫曼编码

<a id="b21"></a>

哈夫曼发明了一种构造最优无前缀码的贪心算法。为了纪念他，这种编码称为哈夫曼编码。与我们在[第 15.2 节](clrs-15-2.md)中的观察一致，该算法的正确性证明依赖于贪心选择性质和最优子结构。这里先给出伪代码，再证明这些性质成立。这样有助于说明算法如何作出贪心选择。

<a id="b22"></a>

过程 HUFFMAN 假设 <em>C</em> 是一个由 <em>n</em> 个字符组成的集合，且每个字符 <em>c</em> ∈ <em>C</em> 都是一个对象，其属性 <em>c</em>.freq 给出了该字符的频度。算法以自底向上的方式构建最优编码对应的树 <em>T</em>。它从一组 |<em>C</em>| 个叶结点开始，经过 |<em>C</em> | − 1 次“合并”操作构建出最终的树。算法使用一个以 freq 属性为键的最小优先队列 <em>Q</em>，找出频度最低的两个对象进行合并。将两个对象合并后得到一个新对象，其频度为原来两个对象的频度之和。

<a id="b23"></a>

```
HUFFMAN(C)
 1  n = |C |
 2  Q = C
 3  for i = 1 to n − 1
 4      allocate a new node z
 5      x = EXTRACT-MIN(Q)
 6      y = EXTRACT-MIN(Q)
 7      z.left = x
 8      z.right = y
 9      z.freq = x.freq + y.freq
10      INSERT(Q, z)
11  return EXTRACT-MIN(Q)   // 树的根是唯一剩下的结点
```

<a id="b24"></a>

对于我们的例子，哈夫曼算法的执行过程如[图 15.6](clrs-15-3.md#b25) 所示。由于字母表含有 6 个字母，初始队列大小为 <em>n</em> = 6，经过 5 次合并就能构建出这棵树。最终的树表示最优无前缀码。一个字母的码字就是从根到该字母的简单路径上各条边的标号序列。

<a id="b25"></a>

![Figure 15.6 The steps of Huffman’s algorithm for the frequencies given in Figure 15.4. …](../../assets/clrs/i8821.jpg)

<a id="b26"></a>

<strong>[图 15.6](clrs-15-3.md#b25)</strong> 哈夫曼算法处理[图 15.4](clrs-15-3.md#b3) 所给频率时的各个步骤。各分图都按频率递增的次序显示队列中的内容。每一步都合并频率最低的两棵树。叶结点用矩形表示，其中写有一个字符及其频率。内部结点用圆圈表示，其中写有其两个孩子的频率之和。连接内部结点与其孩子的边，通向左孩子的标为 0，通向右孩子的标为 1。从根到某个字母对应的叶结点的路径上，各条边的标号依次组成该字母的码字。(a) 初始的 <em>n</em> = 6 个结点组成的集合，每个字母对应一个结点。(b)～(e) 中间阶段。(f) 最终得到的树。

<a id="b27"></a>

HUFFMAN 过程的工作原理如下。第 2 行用 <em>C</em> 中的字符初始化最小优先队列 <em>Q</em>。第 3～10 行的 <strong>for</strong> 循环每次从队列中取出频率最低的两个结点 <em>x</em> 和 <em>y</em>，将代表二者合并结果的新结点 <em>z</em> 放回队列，以取代这两个结点。第 9 行将 <em>z</em> 的频率计算为 <em>x</em> 和 <em>y</em> 的频率之和。结点 <em>z</em> 以 <em>x</em> 为左孩子，以 <em>y</em> 为右孩子。（这个顺序是任意的。交换任一结点的左右孩子，就会得到代价相同的另一种编码。）经过 <em>n</em> − 1 次合并后，第 11 行返回队列中仅剩的一个结点，它就是编码树的根。

<a id="b28"></a>

省去变量 <em>x</em> 和 <em>y</em>，在第 7 行和第 8 行将调用 EXTRACT-MIN 所返回的值直接赋给 <em>z</em>.<em>left</em> 和 <em>z</em>.<em>right</em>，并把第 9 行改为 <em>z</em>.freq = <em>z</em>.<em>left</em>.freq+<em>z</em>.<em>right</em>.freq，算法也会产生相同的结果。不过，正确性证明中要用到结点名 <em>x</em> 和 <em>y</em>，因此我们保留了这两个变量。

<a id="b29"></a>

哈夫曼算法的运行时间取决于最小优先队列 <em>Q</em> 的实现方式。假设用二叉最小堆（见[第 6 章](clrs-6.md)）实现它。对于含 <em>n</em> 个字符的集合 <em>C</em>，[第 6.3 节](clrs-6-3.md)讨论的 BUILD-MIN-HEAP 过程可以在 <em>O</em>(<em>n</em>) 时间内完成第 2 行对 <em>Q</em> 的初始化。第 3～10 行的 <strong>for</strong> 循环恰好执行 <em>n</em> − 1 次，由于每次堆操作都在 <em>O</em>(lg <em>n</em>) 时间内完成，循环对运行时间的贡献为 <em>O</em>(<em>n</em> lg <em>n</em>)。因此，HUFFMAN 处理含 <em>n</em> 个字符的集合的总运行时间为 <em>O</em>(<em>n</em> lg <em>n</em>)。

<a id="b30"></a>

### 哈夫曼算法的正确性

<a id="b31"></a>

为了证明贪心算法 HUFFMAN 的正确性，我们将说明确定最优无前缀码的问题具有贪心选择性质和最优子结构性质。下面的引理说明贪心选择性质成立。

<a id="b32"></a>

> 引理 15.2（最优无前缀码具有贪心选择性质）

<a id="b33"></a>

设 <em>C</em> 是一个字母表，其中每个字符 <em>c</em> ∈ <em>C</em> 的频率为 <em>c</em>.freq。设 <em>x</em> 和 <em>y</em> 是 <em>C</em> 中频率最低的两个字符。那么，<em>C</em> 存在这样一种最优无前缀码，其中 <em>x</em> 和 <em>y</em> 的码字长度相同，且只有最后一位不同。

<a id="b34"></a>

证明　证明的思路是，取一棵表示任意一种最优无前缀码的树 <em>T</em>，对其加以修改，得到一棵表示另一种最优无前缀码的树，使得字符 <em>x</em> 和 <em>y</em> 在新树中对应于深度最大的两个兄弟叶结点。在这样的树中，<em>x</em> 和 <em>y</em> 的码字长度相同，且只有最后一位不同。

<a id="b35"></a>

设 <em>a</em> 和 <em>b</em> 是 <em>T</em> 中深度最大的任意两个兄弟叶结点对应的字符。不失一般性，假设 <em>a</em>.freq ≤ <em>b</em>.freq 且 <em>x</em>.freq ≤ <em>y</em>.freq。由于 <em>x</em>.freq 和 <em>y</em>.freq 依次是最低和次低的叶结点频率，而 <em>a</em>.freq 和 <em>b</em>.freq 是任意两个按从小到大排列的频率，因此有 <em>x</em>.freq ≤ <em>a</em>.freq 且 <em>y</em>.freq ≤ <em>b</em>.freq。

<a id="b36"></a>

在接下来的证明中，可能有 <em>x</em>.freq = <em>a</em>.freq 或 <em>y</em>.freq = <em>b</em>.freq，但若 <em>x</em>.freq = <em>b</em>.freq，则可推出 <em>a</em>.freq = <em>b</em>.freq = <em>x</em>.freq = <em>y</em>.freq（见[练习 15.3-1](clrs-15-3.md#b60)），此时引理显然成立。因此，假设 <em>x</em>.freq ≠ <em>b</em>.freq，这意味着 <em>x</em> ≠ <em>b</em>。

<a id="b37"></a>

![Figure 15.7 An illustration of the key step in the proof of Lemma 15.2. In the optimal …](../../assets/clrs/i8829.jpg)

<a id="b38"></a>

<strong>[图 15.7](clrs-15-3.md#b37)</strong> [引理 15.2](clrs-15-3.md#b32) 证明中关键步骤的示意图。在最优树 <em>T</em> 中，叶结点 <em>a</em> 和 <em>b</em> 是深度最大的两个兄弟结点。叶结点 <em>x</em> 和 <em>y</em> 对应于频率最低的两个字符，它们在 <em>T</em> 中的位置任意。假设 <em>x</em> ≠ <em>b</em>，交换叶结点 <em>a</em> 和 <em>x</em> 得到树 <em>T</em>′，再交换叶结点 <em>b</em> 和 <em>y</em> 得到树 <em>T</em> ″。由于每次交换都不会增加代价，所得的树 <em>T</em> ″ 也是最优树。

<a id="b39"></a>

如[图 15.7](clrs-15-3.md#b37) 所示，设想先在 <em>T</em> 中交换 <em>a</em> 和 <em>x</em> 的位置得到树 <em>T</em>′，再在 <em>T</em>′ 中交换 <em>b</em> 和 <em>y</em> 的位置得到树 <em>T</em>″，使 <em>x</em> 和 <em>y</em> 成为深度最大的两个兄弟叶结点。（注意，若 <em>x</em> = <em>b</em> 但 <em>y</em> ≠ <em>a</em>，则树 <em>T</em> ″ 中的 <em>x</em> 和 <em>y</em> 并不是深度最大的两个兄弟叶结点。由于我们假设 <em>x</em> ≠ <em>b</em>，这种情况不可能发生。）根据式 (15.4)，<em>T</em> 与 <em>T</em>′ 的代价之差为

<a id="b40"></a>

$$
\begin{aligned}&B(T)-B(T')\\&\qquad=\sum_{c\in C}c.\mathit{freq}\cdot d_T(c)-\sum_{c\in C}c.\mathit{freq}\cdot d_{T'}(c)\\&\qquad=x.\mathit{freq}\cdot d_T(x)+a.\mathit{freq}\cdot d_T(a)-x.\mathit{freq}\cdot d_{T'}(x)-a.\mathit{freq}\cdot d_{T'}(a)\\&\qquad=x.\mathit{freq}\cdot d_T(x)+a.\mathit{freq}\cdot d_T(a)-x.\mathit{freq}\cdot d_T(a)-a.\mathit{freq}\cdot d_T(x)\\&\qquad=(a.\mathit{freq}-x.\mathit{freq})(d_T(a)-d_T(x))\\&\qquad\ge0\,,\end{aligned}
$$

<a id="b41"></a>

这是因为 <em>a</em>.freq − <em>x</em>.freq 和 <em>d</em><sub><em>T</em></sub> (<em>a</em>) − <em>d</em><sub><em>T</em></sub> (<em>x</em>) 均为非负数。具体来说，<em>a</em>.freq − <em>x</em>.freq 非负是因为 <em>x</em> 是频率最低的叶结点，而 <em>d</em><sub><em>T</em></sub> (<em>a</em>) − <em>d</em><sub><em>T</em></sub> (<em>x</em>) 非负是因为 <em>a</em> 是 <em>T</em> 中深度最大的叶结点。类似地，交换 <em>y</em> 与 <em>b</em> 不会增加代价，因此 <em>B</em>(<em>T</em>′) − <em>B</em>(<em>T</em> ″) 非负。于是有 <em>B</em>(<em>T</em> ″) ≤ <em>B</em>(<em>T</em>′) ≤ <em>B</em>(<em>T</em>)，又由于 <em>T</em> 是最优树，故 <em>B</em>(<em>T</em>) ≤ <em>B</em>(<em>T</em> ″)，从而 <em>B</em>(<em>T</em> ″) = <em>B</em>(<em>T</em>)。因此，<em>T</em> ″ 是一棵最优树，其中 <em>x</em> 和 <em>y</em> 是深度最大的两个兄弟叶结点，引理得证。▪

<a id="b42"></a>

[引理 15.2](clrs-15-3.md#b32) 表明，通过合并逐步构造最优树时，不失一般性，可以从合并频率最低的两个字符这一贪心选择开始。为什么说这是贪心选择？可以把一次合并的代价看作被合并的两项的频率之和。[练习 15.3-4](clrs-15-3.md#b65) 表明，所构造的树的总代价等于各次合并的代价之和。每一步中，HUFFMAN 都从所有可能的合并中选取代价最小的一种。

<a id="b43"></a>

下面的引理说明，构造最优无前缀码的问题具有最优子结构性质。

<a id="b44"></a>

> 引理 15.3（最优无前缀码具有最优子结构性质）

<a id="b45"></a>

设 <em>C</em> 是给定的字母表，每个字符 <em>c</em> ∈ <em>C</em> 的频率为 <em>c</em>.freq。设 <em>x</em> 和 <em>y</em> 是 <em>C</em> 中频率最低的两个字符。从字母表 <em>C</em> 中删去字符 <em>x</em> 和 <em>y</em>，再加入一个新字符 <em>z</em>，得到字母表 <em>C</em>′，即 <em>C</em>′ = (<em>C</em> − {<em>x</em>, <em>y</em>}) ∪ {<em>z</em>}。对 <em>C</em>′ 中原有的各个字符，将 freq 定义为与 <em>C</em> 中相同的值，另令 <em>z</em>.freq = <em>x</em>.freq + <em>y</em>.freq。设 <em>T</em>′ 是表示字母表 <em>C</em>′ 的一种最优无前缀码的任意一棵树。将 <em>T</em>′ 中对应于 <em>z</em> 的叶结点替换为以 <em>x</em> 和 <em>y</em> 为孩子的内部结点，所得的树 <em>T</em> 就表示字母表 <em>C</em> 的一种最优无前缀码。

<a id="b46"></a>

证明　先考察式 (15.4) 中的各项代价，说明如何用树 <em>T</em>′ 的代价 <em>B</em>(<em>T</em>′) 表示树 <em>T</em> 的代价 <em>B</em>(<em>T</em>)。对每个字符 <em>c</em> ∈ <em>C</em> − {<em>x</em>, <em>y</em>}，都有 <em>d</em><sub><em>T</em></sub> (<em>c</em>) = <em>d</em><sub><em>T′</em></sub> (<em>c</em>)，因而 <em>c</em>.freq · d<sub><em>T</em></sub> (<em>c</em>) = <em>c</em>.freq · <em>d</em><sub><em>T′</em></sub> (<em>c</em>)。由于 <em>d</em><sub><em>T</em></sub> (<em>x</em>) = <em>d</em><sub><em>T</em></sub>

<a id="b47"></a>

(<em>y</em>) = <em>d</em><sub><em>T′</em></sub> (<em>z</em>) + 1，可得

<a id="b48"></a>

<em>x</em>.freq · <em>d</em><sub><em>T</em></sub> (<em>x</em>) + <em>y</em>.freq · <em>d</em><sub><em>T</em></sub> (<em>y</em>) = (<em>x</em>.freq + <em>y</em>.freq)(<em>d</em><sub><em>T′</em></sub> (<em>z</em>) + 1) <br> = <em>z</em>.freq · <em>d</em><sub><em>T′</em></sub>(<em>z</em>)+ (<em>x</em>.freq + <em>y</em>.freq)，

<a id="b49"></a>

由此可得

<a id="b50"></a>

<em>B</em>(<em>T</em>) = <em>B</em>(<em>T</em>′) + <em>x</em>.freq + <em>y</em>.freq

<a id="b51"></a>

或者，等价地，

<a id="b52"></a>

<em>B</em>(<em>T</em>′) = <em>B</em>(<em>T</em>) − <em>x</em>.freq − <em>y</em>.freq。

<a id="b53"></a>

现在用反证法证明引理。假设 <em>T</em> 所表示的不是 <em>C</em> 的最优无前缀码。那么，存在一棵最优树 <em>T</em>″，使得 <em>B</em>(<em>T</em>″) &lt; <em>B</em>(<em>T</em>)。由[引理 15.2](clrs-15-3.md#b32)，不失一般性，可假定 <em>T</em>″ 中的 <em>x</em> 和 <em>y</em> 互为兄弟结点。将树 <em>T</em>″ 中 <em>x</em> 和 <em>y</em> 的共同父结点替换为频率为 <em>z</em>.freq = <em>x</em>.freq + <em>y</em>.freq 的叶结点 <em>z</em>，所得的树记为 <em>T</em><sup>″′</sup>。于是

<a id="b54"></a>

<em>B</em>(<em>T</em>‴) = <em>B</em>(<em>T</em>″) − <em>x</em>.freq − <em>y</em>.freq<br> &lt; <em>B</em>(<em>T</em>) − <em>x</em>.freq − <em>y</em>.freq<br> = <em>B</em>(<em>T</em>′)，

<a id="b55"></a>

这与 <em>T</em>′ 表示 <em>C</em>′ 的一种最优无前缀码的假设相矛盾。因此，<em>T</em> 必定表示字母表 <em>C</em> 的一种最优无前缀码。▪

<a id="b56"></a>

> 定理 15.4

<a id="b57"></a>

过程 HUFFMAN 生成一种最优无前缀码。

<a id="b58"></a>

证明　由[引理 15.2](clrs-15-3.md#b32) 和[引理 15.3](clrs-15-3.md#b44) 立即可得。

<a id="b59"></a>

### 练习

<a id="b60"></a>

<strong>15.3-1</strong> 解释为什么在[引理 15.2](clrs-15-3.md#b32) 的证明中，若 <em>x</em>.freq = <em>b</em>.freq，就必有 <em>a</em>.freq = <em>b</em>.freq = <em>x</em>.freq = <em>y</em>.freq。

[答案](clrs-sup-3-s-15-3-1.md#b0) · [手册](clrs-sup-2-s-15-3-1.md#b0)

<a id="b61"></a>

<strong>15.3-2</strong> 证明，非严格二叉树不可能对应于最优无前缀码。

[答案](clrs-sup-3-s-15-3-2.md#b0) · [手册](clrs-sup-2-s-15-3-2.md#b0)

<a id="b62"></a>

<strong>15.3-3</strong> 对于下面这组由前 8 个斐波那契数给出的频率，一种最优哈夫曼编码是什么？

[答案](clrs-sup-3-s-15-3-3.md#b0) · [手册](clrs-sup-2-s-15-3-3.md#b0)

<a id="b63"></a>

`a`:1 `b`:1 `c`:2 `d`:3 `e`:5 `f`:8 `g`:13 `h`:21

<a id="b64"></a>

能否推广你的答案，找出频率为前 <em>n</em> 个斐波那契数时的最优编码？

<a id="b65"></a>

<strong>15.3-4</strong> 证明，表示某种编码的严格二叉树 <em>T</em> 的总代价 <em>B</em>(<em>T</em>)，等于对所有内部结点的两个孩子的频率之和再求和所得的结果。

[答案](clrs-sup-3-s-15-3-4.md#b0) · [手册](clrs-sup-2-s-15-3-4.md#b0)

<a id="b66"></a>

<strong>15.3-5</strong> 给定含 <em>n</em> 个字符的集合 <em>C</em> 上的一种最优无前缀码，你希望用尽可能少的位数传输编码本身。说明如何仅用 2<em>n</em> − 1 + <em>n</em> ⌈lg <em>n</em>⌉ 位表示 <em>C</em> 上任意一种最优无前缀码。（提示：用 2<em>n</em> − 1 位描述遍历这棵树时得到的树结构。）

[答案](clrs-sup-3-s-15-3-5.md#b0) · [手册](clrs-sup-2-s-15-3-5.md#b0)

<a id="b67"></a>

<strong>15.3-6</strong> 将哈夫曼算法推广到三元码字（即使用符号 0、1 和 2 的码字），并证明它能产生最优三元编码。

[答案](clrs-sup-3-s-15-3-6.md#b0) · [手册](clrs-sup-2-s-15-3-6.md#b0)

<a id="b68"></a>

<strong>15.3-7</strong> 一个数据文件包含一串 8 位字符，其中 256 个字符出现的频率大致相同，即最高字符频率小于最低字符频率的两倍。证明，在这种情况下，哈夫曼编码的效率不会高于普通的 8 位定长编码。

[答案](clrs-sup-3-s-15-3-7.md#b0) · [手册](clrs-sup-2-s-15-3-7.md#b0)

<a id="b69"></a>

<strong>15.3-8</strong> 证明，任何无损（可逆）压缩方案都无法保证对每个输入文件，相应的输出文件都更短。（提示：比较可能的文件数和可能的编码后文件数。）

[答案](clrs-sup-3-s-15-3-8.md#b0) · [手册](clrs-sup-2-s-15-3-8.md#b0)
