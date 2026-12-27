# 本章注记

原版第 1291–1292 页 · [English](../en/clrs-32-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Aho、Hopcroft 和 Ullman [\[5\]](clrs-bibliography.md#b4) 讨论了字符串匹配与有限自动机理论的关系。Knuth–Morris–Pratt 算法 [\[267\]](clrs-bibliography-251.md#b16) 是由 Knuth 和 Pratt 一方与 Morris 另一方各自独立发明的，不过他们联合发表了这一成果。Matiyasevich [\[317\]](clrs-bibliography-301.md#b16) 更早发现了一种类似的算法，它只能用于含两个字符的字母表，且是为具有二维纸带的图灵机设计的。Reingold、Urban 和 Gries [\[377\]](clrs-bibliography-351.md#b26) 从另一个角度介绍了 Knuth–Morris–Pratt 算法。Rabin–Karp 算法由 Karp 和 Rabin [\[250\]](clrs-bibliography-201.md#b49) 提出。Galil 和 Seiferas [\[173\]](clrs-bibliography-151.md#b22) 给出了一种有趣的确定性线性时间字符串匹配算法，除了存储模式和文本所需的空间外，它只需 <em>O</em>(1) 的额外空间。

<a id="b1"></a>

[第 32.5 节](clrs-32-5.md)的后缀数组算法出自最早提出后缀数组概念的 Manber 和 Myers [\[312\]](clrs-bibliography-301.md#b11)。这里介绍的计算最长公共前缀数组的线性时间算法出自 Kasai 等人 [\[252\]](clrs-bibliography-251.md#b1)。[思考题 32-2](clrs-32-problems.md#b6) 基于 Kärkkäinen、Sanders 和 Burkhardt [\[245\]](clrs-bibliography-201.md#b44) 的 DC3 算法。有关后缀数组算法的综述，参见 Puglisi、Smyth 和 Turpin [\[370\]](clrs-bibliography-351.md#b19) 的文章。要进一步了解[思考题 32-3](clrs-32-problems.md#b40) 中的 Burrows–Wheeler 变换，可参阅 Burrows 和 Wheeler [\[78\]](clrs-bibliography-51.md#b27) 以及 Manzini [\[314\]](clrs-bibliography-301.md#b13) 的文章。

<a id="b2"></a>

> [<sup>1</sup>](../../original/0.pdf#page=1235) 对于后缀数组，预处理时间 <em>O</em>(<em>n</em> lg <em>n</em>) 来自[第 32.5 节](clrs-32-5.md)介绍的算法。使用[思考题 32-2](clrs-32-problems.md#b6) 中的算法，可以将其降至 Θ(<em>n</em>)。匹配时间中的因子 <em>k</em> 表示模式在文本中出现的次数。

<a id="b3"></a>

> [<sup>2</sup>](../../original/0.pdf#page=1241) 这里写成 Θ(<em>n</em> – <em>m</em> + 1) 而非 Θ(<em>n</em> – <em>m</em>)，是因为 <em>s</em> 有 <em>n</em> − <em>m</em> + 1 个不同的取值。从渐近意义上看，“+1”很重要，因为当 <em>m</em> = <em>n</em> 时，计算唯一的 <em>t</em><sub><em>s</em></sub> 值所需的时间是 Θ(1)，而非 Θ(0)。

<a id="b4"></a>

> [<sup>3</sup>](../../original/0.pdf#page=1271) 非正式地说，字典序就是所用字符集中的“字母顺序”。第 327 页的[思考题 12-2](clrs-12-problems.md#b7) 给出了字典序的一个更精确定义。

<a id="b5"></a>

> [<sup>4</sup>](../../original/0.pdf#page=1277) 为什么总说“长度至多为”？因为给定 <em>l</em> 的值后，从位置 <em>i</em> 开始、长度为 <em>l</em> 的子串是 <em>T</em>\[<em>i</em>:<em>i</em> + <em>l</em> – 1\]。若 <em>i</em> + <em>l</em> − 1 &gt; <em>n</em>，则子串截断于文本末尾。
