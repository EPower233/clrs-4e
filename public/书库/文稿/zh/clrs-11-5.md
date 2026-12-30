# 11.5 实践中的注意事项

原版第 404–413 页 · [English](../en/clrs-11-5.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-11-6.md#b0) · [手册](clrs-sup-2-l-11-6.md#b0)

<a id="b0"></a>

高效的散列表算法既有理论价值，也有极其重要的实际意义。常数因子可能举足轻重。因此，本节讨论现代 CPU 的两个方面，它们都未纳入[第 2.2 节](clrs-2-2.md)介绍的标准 RAM 模型

<a id="b1"></a>

存储层次结构　现代 CPU 的存储系统分为若干层，从快速寄存器，经由一级或多级高速缓存，直至主存。下一层总能比上一层存放更多数据，但访问速度较慢。这样一来，完全在快速寄存器中完成的一项复杂计算（例如计算复杂的散列函数），其耗时可能比从主存读取一次数据还要少。此外，高速缓存按缓存块组织，每块大小比如为 64 字节，同一块中的字节总是一起从主存中取出。让存储器的访问具有局部性能带来显著收益，因为重复使用同一个缓存块比从主存中取出另一个缓存块高效得多。

<a id="b2"></a>

标准 RAM 模型通过统计探查的散列表槽数来衡量散列表操作的效率。实际上，这一指标只能粗略地反映实际情况，因为一个缓存块一旦进入高速缓存，随后对该块的探查就比必须访问主存的探查快得多。

<a id="b3"></a>

高级指令集　现代 CPU 可能配备复杂的指令集，实现了可用于加密或其他密码学运算的高级原语。这些指令可能有助于设计效率极高的散列函数。

<a id="b4"></a>

[第 11.5.1 节](clrs-11-5.md#b5)讨论线性探查。在具有存储层次结构的系统中，线性探查成为解决冲突的首选方法。第 11.5.2 节介绍如何基于密码学原语构造适用于分层存储模型计算机的“高级”散列函数。

<a id="b5"></a>

### 11.5.1 线性探查

<a id="b6"></a>

人们常因线性探查在标准 RAM 模型下表现不佳而低估它。但在分层存储模型下，线性探查的表现十分出色，因为相继的探查通常都在同一缓存块内进行。

<a id="b7"></a>

### 线性探查中的删除操作

<a id="b8"></a>

实际应用中往往不采用线性探查的另一个原因是，如果不用特殊值 DELETED，删除操作似乎很复杂，甚至无法实现。下面我们将看到，即使没有 DELETED 标记，从采用线性探查的散列表中删除元素也并不那么困难。这个删除过程适用于线性探查，但并不普遍适用于开放寻址探查，因为采用线性探查时，所有键都遵循同一个简单的循环探查序列（尽管起点不同）。

<a id="b9"></a>

删除过程依赖于线性探查散列函数 <em>h</em>(<em>k</em>, <em>i</em>) = (<em>h</em><sub>1</sub>(<em>k</em>) + <em>i</em>) mod <em>m</em> 的一个“逆”函数。该散列函数将键 <em>k</em> 和探查序号 <em>i</em> 映射到散列表中的一个槽号。逆函数 <em>g</em> 则将键 <em>k</em> 和槽号 <em>q</em>（其中 0 ≤ <em>q</em> &lt; <em>m</em>）映射到能到达槽 <em>q</em> 的探查序号：

<a id="b10"></a>

$$
g(k,\allowbreak  q) = (q - h_{1}(k)) \bmod  m.
$$

<a id="b11"></a>

若 <em>h</em>(<em>k</em>, <em>i</em>) = <em>q</em>，则 <em>g</em>(<em>k</em>, <em>q</em>) = <em>i</em>，因而 <em>h</em>(<em>k</em>, <em>g</em>(<em>k</em>, <em>q</em>)) = <em>q</em>。

<a id="b12"></a>

[LINEAR-PROBING-HASH-DELETE](clrs-11-5.md#b15) 过程从散列表 <em>T</em> 中删除存放在位置 <em>q</em> 的键。[图 11.6](clrs-11-5.md#b13) 展示了它的工作原理。该过程首先在第 2 行把 <em>T</em>\[<em>q</em>\] 设为 NIL，从而删除位置 <em>q</em> 中的键。接着，它寻找这样一个槽 <em>q</em>′（如果存在的话），其中的键应移到键 <em>k</em> 刚腾出的槽 <em>q</em> 中。第 9 行要回答的关键问题是，为了保证仍能查找到 <em>k</em>′，是否需要将槽 <em>q</em>′ 中的键 <em>k</em>′ 移到腾出的槽 <em>q</em> 中？如果 <em>g</em>(<em>k</em>′, <em>q</em>) &lt; <em>g</em>(<em>k</em>′, <em>q</em>′)，那么在将 <em>k</em>′ 插入表中的过程中，曾经检查过槽 <em>q</em>，但发现它已被占用。可是现在，查找 <em>k</em>′ 时会探查的槽 <em>q</em> 却是空的。此时，第 10 行将键 <em>k</em>′ 移到槽 <em>q</em> 中，然后继续查找，看后面的键中是否有需要移到 <em>k</em>′ 移走后刚腾出的槽 <em>q</em>′ 中的键。

<a id="b13"></a>

<table><thead><tr><th></th><th>(a)</th><th>(b)</th></tr></thead><tbody><tr><td>0</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"></td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"></td></tr><tr><td>1</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"></td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"></td></tr><tr><td>2</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">82</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">82</td></tr><tr><td>3</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">43</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">93</td></tr><tr><td>4</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">74</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">74</td></tr><tr><td>5</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">93</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">92</td></tr><tr><td>6</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">92</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"></td></tr><tr><td>7</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"></td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);"></td></tr><tr><td>8</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">18</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">18</td></tr><tr><td>9</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">38</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">38</td></tr></tbody></table>

<a id="b14"></a>

<strong>[图 11.6](clrs-11-5.md#b13)</strong> 采用线性探查的散列表中的删除操作。散列表的大小为 10，<em>h</em><sub>1</sub>(<em>k</em>) = <em>k</em> mod 10。(a) 依次插入键 74、43、93、18、82、38、92 后的散列表。(b) 从槽 3 删除键 43 后的散列表。为了保证仍能查找到键 93，先把它前移到槽 3，再把键 92 前移到键 93 刚腾出的槽 5。其余键都无需移动。

<a id="b15"></a>

```
LINEAR-PROBING-HASH-DELETE(T, q)
 1  while TRUE
 2      T[q] = NIL   // 将槽 q 置空
 3      q′ = q   // 查找的起点
 4      repeat
 5          q′ = (q′ + 1) mod m   // 线性探查的下一个槽号
 6          k′ = T[q′]   // 下一个尝试移动的键
 7          if k′ == NIL
 8              return   // 找到空槽时返回
 9      until g(k′, q) < g(k′, q′)   // 是否先探查了空槽 q，后探查了 q′？
10      T[q] = k′   // 将 k′ 移入槽 q
11      q = q′   // 腾出槽 q′
```

<a id="b16"></a>

### 线性探查分析

<a id="b17"></a>

线性探查是一种常用的实现方法，但它会出现一种称为一次聚集的现象。被占用的槽连成越来越长的一段段，使平均查找时间增加。之所以会出现聚集，是因为一个空槽如果前面紧挨着 <em>i</em> 个已占用的槽，那么它在下一次插入时被填满的概率就是 (<em>i</em> + 1)/<em>m</em>。连续被占用的槽段越长，就越容易继续变长，平均查找时间也随之增加。

<a id="b18"></a>

在标准 RAM 模型下，一次聚集会带来问题，通常一般形式的双重散列比线性探查表现更好。相比之下，在分层存储模型下，一次聚集却是有利的，因为许多元素往往一起存放在同一个缓存块中。查找时先搜完一个缓存块，再接着搜下一个缓存块。采用线性探查时，对键 <em>k</em> 执行 HASH-INSERT、HASH-SEARCH 或 LINEAR-PROBING-HASH-DELETE 的运行时间，至多为从 <em>h</em><sub>1</sub>(<em>k</em>) 到下一个空槽的距离的常数倍。

<a id="b19"></a>

下面的定理由 Pagh 等人 [\[351\]](clrs-bibliography-351.md#b0) 给出。Thorup [\[438\]](clrs-bibliography-401.md#b37) 给出了一个较新的证明。这里略去证明。为什么需要 5 重独立性并非显而易见，详见所引文献中的证明。

<a id="b20"></a>

> 定理 11.9

<a id="b21"></a>

如果 <em>h</em><sub>1</sub> 具有 5 重独立性，且 <em>α</em> ≤ 2/3，那么在采用线性探查的散列表中，查找、插入或删除一个键都只需要常数期望时间。▪

<a id="b22"></a>

（事实上，当 <em>α</em> = 1 − <em>ϵ</em> 时，期望操作时间为 <em>O</em>(1/<em>ϵ</em> <sup>2</sup>)。）

<a id="b23"></a>

### ★ 11.5.2 适用于分层存储模型的散列函数

<a id="b24"></a>

本节举例说明如何在具有存储层次结构的现代计算机系统中设计高效的散列表。

<a id="b25"></a>

在具有存储层次结构的系统中，线性探查是解决冲突的好选择，因为它按顺序进行探查，一连串探查往往都落在同一缓存块内。但是，散列函数较复杂（例如具有[定理 11.9](clrs-11-5.md#b20) 中的 5 重独立性）时，线性探查的效率才最高。好在有了存储层次结构，复杂的散列函数也能高效实现。

<a id="b26"></a>

如[第 11.3.5 节](clrs-11-3.md#b88)所述，一种方法是使用 SHA-256 这样的密码散列函数。这些函数比较复杂，其随机性足以满足散列表应用的要求。在配备专用指令的机器上，密码函数的效率可以相当高。

<a id="b27"></a>

这里我们介绍另一种简单的散列函数，它只用到加法、乘法和交换一个字的前后两半这几种操作。这个函数可以完全在快速寄存器中实现。在具有存储层次结构的机器上，与随机访问散列表中一个槽所需的时间相比，它的时延很小。它与 RC6 加密算法有关，在实际应用中可以把它看作一个“随机预言机”。

<a id="b28"></a>

### wee 散列函数

<a id="b29"></a>

用 <em>w</em> 表示机器字长（例如 <em>w</em> = 64），假设它为偶数。令 <em>a</em> 和 <em>b</em> 为 <em>w</em> 位无符号（非负）整数，且 <em>a</em> 为奇数。用 swap(<em>x</em>) 表示将 <em>w</em> 位输入 <em>x</em> 中各长 <em>w/</em>2 位的两半互换后得到的 <em>w</em> 位结果。也就是说，

<a id="b30"></a>

$$
\operatorname{swap}(x)=\left(x\ggg\frac w2\right)+\left(x\lll\frac w2\right)
$$

<a id="b31"></a>

其中，“⋙”表示“逻辑右移”（与式 (11.2) 中相同），“⋘”表示“左移”。定义

<a id="b32"></a>

<em>f</em><sub><em>a</em></sub>(<em>k</em>) = swap((2<em>k</em><sup>2</sup> + <em>ak</em>) mod 2<sup><em>w</em></sup>)。

<a id="b33"></a>

因此，要计算 <em>f</em><sub><em>a</em></sub>(<em>k</em>)，先在模 2<sup><em>w</em></sup> 下求出二次函数 2<em>k</em><sup>2</sup> + <em>ak</em> 的值，再把所得结果的左右两半互换。

<a id="b34"></a>

用 <em>r</em> 表示希望在计算散列函数时执行的“轮数”。这里取 <em>r</em> = 4，不过对任意非负的 <em>r</em>，这个散列函数都有明确定义。用 f<sub>a</sub><sup>(r)</sup>(k) 表示从输入值 <em>k</em> 开始将 <em>f</em><sub><em>a</em></sub> 共迭代 <em>r</em> 次（即 <em>r</em> 轮）得到的结果。对任意奇数 <em>a</em> 和任意 <em>r</em> ≥ 0，尽管函数 f<sub>a</sub><sup>(r)</sup> 很复杂，它仍是一对一的（见[练习 11.5-1](clrs-11-5.md#b53)）。在密码学家看来，f<sub>a</sub><sup>(r)</sup> 可以视为一种简单的分组密码，作用于 <em>w</em> 位输入分组，轮数为 <em>r</em>，密钥为 <em>a</em>。

<a id="b35"></a>

我们首先针对短输入定义微型散列函数 <em>h</em>。这里的“短”指“长度 <em>t</em> 至多为 <em>w</em> 位”，即输入能够放在一个机器字内。我们希望对不同长度的输入采用不同的散列方式。对于参数 <em>a</em>, <em>b</em> 和 <em>r</em>，以及 <em>t</em> 位输入 <em>k</em>，微型散列函数 <em>h</em><sub><em>a</em>,<em>b</em>,<em>t</em>,<em>r</em></sub>(<em>k</em>) 定义为

<a id="b36"></a>

<math displaystyle="true"><msub><mi>h</mi><mrow><mi>a</mi><mo>,</mo><mi>b</mi><mo>,</mo><mi>t</mi><mo>,</mo><mi>r</mi></mrow></msub><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>k</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><mo stretchy="false" lspace="0" rspace="0">(</mo><msubsup><mi>f</mi><mrow><mi>a</mi><mo>+</mo><mn>2</mn><mi>t</mi></mrow><mrow><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>r</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></mrow></msubsup><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>k</mi><mo>+</mo><mi>b</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".25em">mod</mo><mi>m</mi><mo lspace="0" rspace="0">.</mo></math>(11.7)

<a id="b37"></a>

也就是说，要求 <em>t</em> 位输入 <em>k</em> 的散列值，先对 <em>k</em> + <em>b</em> 应用 f<sub>a+2t</sub><sup>(r)</sup>，再将最终结果对 <em>m</em> 取模。加上 <em>b</em> 可对输入进行依赖于散列函数的随机化，从而保证在处理变长输入时，长度为 0 的输入没有固定的散列值。给 <em>a</em> 加上 2<em>t</em> 可以确保散列函数对不同长度的输入有不同的行为。（这里用 2<em>t</em> 代替 <em>t</em>，是为了保证若 <em>a</em> 为奇数，则密钥 <em>a</em> + 2<em>t</em> 也为奇数。）我们把这个散列函数称为“wee”（微小），因为它只需极少的内存，更确切地说，只利用计算机的高速寄存器就能高效地实现它。（文献中并没有为这个散列函数命名，它是我们为本教材设计的一个变体。）

<a id="b38"></a>

### wee 散列函数的速度

<a id="b39"></a>

利用局部性所能获得的效率提升令人惊讶。实验（由本书作者进行，未发表）表明，计算微型散列函数所需的时间，比探查散列表中随机选取的一个槽还要少。这些实验在一台笔记本电脑（2019 款 MacBook Pro）上进行，取 <em>w</em> = 64 和 <em>a</em> = 123。对于大型散列表，计算微型散列函数的速度是对散列表进行一次探查的 2 到 10 倍。

<a id="b40"></a>

### 变长输入的 wee 散列函数

<a id="b41"></a>

如[第 11.3.5 节](clrs-11-3.md#b88)所述，有时输入很长，长度超过一个 <em>w</em> 位的字，或者输入长度可变。上面定义的微型散列函数适用于长度至多为一个 <em>w</em> 位字的输入，我们可以将其扩展到长输入或变长输入。下面介绍一种扩展方法。

<a id="b42"></a>

假设输入 <em>k</em> 的长度为 <em>t</em>（以位计）。把 <em>k</em> 拆分成由 <em>w</em> 位字组成的序列 〈<em>k</em><sub>1</sub>, <em>k</em><sub>2</sub>, …, <em>k</em><sub><em>u</em></sub>〉，其中 <em>u</em> = ⌈<em>t</em>/<em>w</em>⌉, <em>k</em><sub>1</sub> 包含 <em>k</em> 的最低 <em>w</em> 位，<em>k</em><sub><em>u</em></sub> 包含最高的若干位。如果 <em>t</em> 不是 <em>w</em> 的倍数，则 <em>k</em><sub><em>u</em></sub> 不足 <em>w</em> 位，此时用 0 填充 <em>k</em><sub><em>u</em></sub> 中未用到的高位。定义函数 chop，使其返回由 <em>k</em> 中各个 <em>w</em> 位字组成的序列：

<a id="b43"></a>

chop(<em>k</em>) = 〈<em>k</em><sub>1</sub>, <em>k</em><sub>2</sub>, …, <em>k</em><sub><em>u</em></sub>〉。

<a id="b44"></a>

chop 操作最重要的性质是，在给定 <em>t</em> 的情况下，它是一一映射。对于任意两个 <em>t</em> 位的键 <em>k</em> 和 <em>k</em>′，若 <em>k</em> ≠ <em>k</em>′，则 chop(<em>k</em>) ≠ chop(<em>k</em>′)，并且由 chop(<em>k</em>) 和 <em>t</em> 可以推出 <em>k</em>。chop 操作还有一个有用的性质，即单字输入键产生只含一个字的输出序列：chop(<em>k</em>) = 〈<em>k</em>〉。

<a id="b45"></a>

有了 chop 函数，我们就可以为长度为 <em>t</em> 位的输入 <em>k</em> 定义微型散列函数 <em>h</em><sub><em>a</em>,<em>b</em>,<em>t</em>,<em>r</em></sub>(<em>k</em>) 如下：

<a id="b46"></a>

<em>h</em><sub><em>a</em>,<em>b</em>,<em>t</em>,<em>r</em></sub>(<em>k</em>) = WEE(<em>k</em>, <em>a</em>, <em>b</em>, <em>t</em>, <em>r</em>, <em>m</em>)，

<a id="b47"></a>

其中，过程 [WEE](clrs-11-5.md#b49) 依次处理 chop(<em>k</em>) 返回的各个 <em>w</em> 位字，将当前字 <em>k</em><sub><em>i</em></sub> 与迄今算得的散列值相加，对所得的和应用 f<sub>a</sub><sup>r</sup>，最后返回结果对 <em>m</em> 取模所得的值。这个针对变长输入和长输入（多字输入）的定义，是式 (11.7) 中短输入（单字输入）定义的一致扩展。实际使用时，建议将 <em>a</em> 取为随机选定的奇数 <em>w</em> 位字，将 <em>b</em> 取为随机选定的 <em>w</em> 位字，并取 <em>r</em> = 4。

<a id="b48"></a>

注意，wee 散列函数实际上是一个散列函数族，其中的各个散列函数由参数 <em>a</em>, <em>b</em>, <em>t</em>, <em>r</em> 和 <em>m</em> 决定。对于变长输入，wee 散列函数族的（近似）5 重独立性可依据以下两点来论证，一是单字 wee 散列函数为随机预言机这一假设，二是 Bellare 等人 [\[42\]](clrs-bibliography.md#b41) 研究的密码分组链接消息认证码（CBC-MAC）的安全性。这里的情形实际上比文献中研究的情形更简单，因为如果两条消息的长度 <em>t</em> 和 <em>t</em>′ 不同，那么它们的“密钥”也不同，即 <em>a</em> + 2<em>t</em> ≠ <em>a</em> + 2<em>t</em>′。这里省略细节。

<a id="b49"></a>

```
WEE(k, a, b, t, r, m)
1  u = ⌈t/w⌉
2  〈k₁, k₂, …, k_{u}〉 = chop(k)
3  q = b
4  for i = 1 to u
5      q = f_{a+2t}^{(r)}(k_{i} + q)
6  return q mod m
```

<a id="b50"></a>

这里给出的这个受密码学启发的散列函数族的定义力求贴近实际，但仅供说明，仍有许多可能的变体和改进方法。有关建议见本章注记。

<a id="b51"></a>

总之，我们看到，当存储系统具有层次结构时，采用线性探查（双重散列的一种特殊情形）就有了优势，因为相邻的几次探查往往落在同一个高速缓存块中。此外，仅用计算机的高速寄存器就能实现的散列函数效率极高，因此可以设计得相当复杂，甚至可以借鉴密码学的思想，从而提供线性探查达到最高效率所需的高度独立性。

<a id="b52"></a>

### 练习

<a id="b53"></a>

★ 11.5-1 补全以下论证，即对任意正奇整数 <em>a</em> 和任意整数 <em>r</em> ≥ 0，函数 f<sub>a</sub><sup>(r)</sup> 都是一对一的。请使用反证法，并利用函数 <em>f</em><sub><em>a</em></sub> 在模 2<sup><em>w</em></sup> 下运算这一事实。

<a id="b54"></a>

★ 11.5-2 论证随机预言机具有 5 重独立性。

<a id="b55"></a>

★ 11.5-3 对于 <em>r</em> 的不同取值，考虑将输入值 <em>k</em> 的某一位 <em>k</em><sub><em>i</em></sub> 翻转时，f<sub>a</sub><sup>(r)</sup>(k) 的值会发生怎样的变化。用 k = ∑<sub>i=0</sub><sup>w−1</sup> k<sub>i</sub> 2<sup>i</sup> 和 g<sub>a</sub>(k) = ∑<sub>j=0</sub><sup>w−1</sup> b<sub>j</sub> 2<sup>j</sup> 分别定义输入的各位值 <em>k</em><sub><em>i</em></sub>（其中 <em>k</em><sub>0</sub> 为最低有效位）以及 <em>g</em><sub><em>a</em></sub>(<em>k</em>) = (2<em>k</em><sup>2</sup> + <em>ak</em>) mod 2<sup><em>w</em></sup> 的各位值 <em>b</em><sub><em>j</em></sub>（将 <em>g</em><sub><em>a</em></sub>(<em>k</em>) 的高、低两半交换后就得到 <em>f</em><sub><em>a</em></sub>(<em>k</em>)）。假设翻转输入 <em>k</em> 的某一位 <em>k</em><sub><em>i</em></sub> 可能导致 <em>g</em><sub><em>a</em></sub>(<em>k</em>) 中满足 <em>j</em> ≥ <em>i</em> 的任意一位 <em>b</em><sub><em>j</em></sub> 翻转。要使翻转任意一个输入位 <em>k</em><sub><em>i</em></sub> 都可能导致输出 f<sub>a</sub><sup>(r)</sup>(k) 的任意一位翻转，<em>r</em> 的最小值是多少？请解释。
