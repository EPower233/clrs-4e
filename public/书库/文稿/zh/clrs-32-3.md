# 32.3 用有限自动机进行字符串匹配

原版第 1247–1257 页 · [English](../en/clrs-32-3.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-32-4.md#b0) · [手册](clrs-sup-2-l-32-4.md#b0)

参校 · 中文第 3 版 · 32.3 利用有限自动机进行字符串匹配 · 第 597 页

<a id="b0"></a>

许多字符串匹配算法都要构造一个有限自动机，即一种简单的信息处理机器。它扫描文本串 <em>T</em>，找出模式 <em>P</em> 出现的所有位置。本节介绍一种构造这类自动机的方法。这些字符串匹配自动机效率很高，每个文本字符恰好检查一次，且每次只需常数时间。因此，对模式进行预处理、构造出自动机之后，匹配所用的时间为 Θ(<em>n</em>)。不过，如果 Σ 很大，构造自动机就可能相当耗时。[第 32.4 节](clrs-32-4.md)将介绍一个巧妙的办法来避开这个问题。

<a id="b1"></a>

本节先给出有限自动机的定义，接着考察一种特殊的字符串匹配自动机，并说明如何利用它在文本中查找模式。最后，我们将看到如何为给定的输入模式构造字符串匹配自动机。

<a id="b2"></a>

### 有限自动机

<a id="b3"></a>

如[图 32.5](clrs-32-3.md#b9) 所示，有限自动机 <em>M</em> 是一个五元组 (<em>Q</em>, <em>q</em><sub>0</sub>, <em>A</em>, Σ, <em>δ</em>)，其中

<a id="b4"></a>

- <em>Q</em> 是一个有限状态集合，

<a id="b5"></a>

- <em>q</em><sub>0</sub> ∈ <em>Q</em> 是初始状态，

<a id="b6"></a>

- <em>A</em> ⊆ <em>Q</em> 是一个指定的接受状态集合，

<a id="b7"></a>

- Σ 是有限输入字母表，

<a id="b8"></a>

- <em>δ</em> 是从 <em>Q</em> × Σ 到 <em>Q</em> 的函数，称为 <em>M</em> 的转移函数。

<a id="b9"></a>

<table><caption>(a) 输入</caption><thead><tr><th>状态</th><th>a</th><th>b</th></tr></thead><tbody><tr><td>0</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">1</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td></tr><tr><td>1</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td></tr></tbody></table>

![Automaton (b)](../../assets/credC3/fig-166.svg)

<a id="b10"></a>

<strong>[图 32.5](clrs-32-3.md#b9)</strong> 一个简单的两状态有限自动机，其状态集为 <em>Q</em> = {0, 1}，初始状态为 <em>q</em><sub>0</sub> = 0，输入字母表为 Σ = {`a`, `b`}。(a) 转移函数 <em>δ</em> 的表格表示。(b) 等价的状态转移图。橙色的状态 1 是唯一的接受状态。有向边表示转移。例如，从状态 1 指向状态 0、标号为 b 的边表示 <em>δ</em>(1, `b`) = 0。这个自动机接受末尾连续出现奇数个 a 的串。更确切地说，它接受串 <em>x</em> 当且仅当 <em>x</em> = <em>yz</em>，其中 <em>y</em> = <em>ϵ</em> 或者 <em>y</em> 以 b 结尾，且 <em>z</em> = `a`<sup><em>k</em></sup>，<em>k</em> 为奇数。例如，输入 `abaaa` 时，计入初始状态，自动机依次进入的状态为 〈0, 1, 0, 1, 0, 1〉，因而接受这个输入。输入 `abbaa` 时，自动机依次进入的状态为 〈0, 1, 0, 0, 1, 0〉，因而拒绝这个输入。

<a id="b11"></a>

有限自动机从状态 <em>q</em><sub>0</sub> 出发，每次读入输入串的一个字符。如果自动机处于状态 <em>q</em>，读入的字符为 <em>a</em>，它就从状态 <em>q</em> 转移到状态 <em>δ</em>(<em>q</em>, <em>a</em>)。只要当前状态 <em>q</em> 属于 <em>A</em>，自动机 <em>M</em> 就接受到目前为止所读入的串。未被接受的输入称为被拒绝。

<a id="b12"></a>

有限自动机 <em>M</em> 诱导出一个从 Σ<sup>\*</sup> 到 <em>Q</em> 的函数 <em>ϕ</em>，称为终态函数，其中 <em>ϕ</em>(<em>w</em>) 是 <em>M</em> 读完串 <em>w</em> 后所处的状态。因此，<em>M</em> 接受串 <em>w</em> 当且仅当 <em>ϕ</em>(<em>w</em>) ∈ <em>A</em>。我们用转移函数递归定义函数 <em>ϕ</em> 如下。

<a id="b13"></a>

$$
\begin{aligned}\phi(\epsilon)&=q_0\,,\\\phi(wa)&=\delta(\phi(w),a)\quad\text{其中 }w\in\Sigma^*,\ a\in\Sigma\,.\end{aligned}
$$

<a id="b14"></a>

### 字符串匹配自动机

<a id="b15"></a>

给定模式 <em>P</em>，预处理步骤会构造一个专用于 <em>P</em> 的字符串匹配自动机。随后，自动机在文本串中查找 <em>P</em> 出现的各个位置。[图 32.6](clrs-32-3.md#b18) 给出了模式 <em>P</em> = `ababaca` 的自动机。从现在起，假定 <em>P</em> 固定不变。为简便起见，所用记号将省去对 <em>P</em> 的依赖关系。

<a id="b16"></a>

为了描述与给定模式 <em>P</em>\[1:<em>m</em>\] 对应的字符串匹配自动机，先定义一个辅助函数 <em>σ</em>，称为模式 <em>P</em> 的后缀函数。函数 <em>σ</em> 将 Σ<sup>\*</sup> 映射到 {0, 1, …, <em>m</em>}，<em>σ</em>(<em>x</em>) 是 <em>P</em> 的所有前缀中同时也是 <em>x</em> 的后缀的最长者的长度，即

<a id="b17"></a>

$$
\sigma (x) = \max  \{ k : P[: k] ⊐ x\} .\tag{32.3}
$$

<a id="b18"></a>

![Automaton (a)](../../assets/credC3/fig-167.svg)

<table><caption>(b) 输入</caption><thead><tr><th>状态</th><th>a</th><th>b</th><th>c</th><th><span>P</span></th></tr></thead><tbody><tr><td>0</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">1</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td>a</td></tr><tr><td>1</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">1</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">2</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td>b</td></tr><tr><td>2</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">3</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td>a</td></tr><tr><td>3</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">1</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">4</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td>b</td></tr><tr><td>4</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">5</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td>a</td></tr><tr><td>5</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">1</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">4</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">6</td><td>c</td></tr><tr><td>6</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">7</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td>a</td></tr><tr><td>7</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">1</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">2</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td></td></tr></tbody></table>



<table><caption>(c)</caption><thead><tr><th><span>i</span></th><th>–</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th></tr></thead><tbody><tr><td><span>T[i]</span></td><td>–</td><td>a</td><td>b</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">a</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">b</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">a</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">b</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">a</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">c</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">a</td><td>b</td><td>a</td></tr><tr><td>状态 <span>ϕ(T<sub>i</sub>)</span></td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>4</td><td>5</td><td>6</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">7</td><td>2</td><td>3</td></tr></tbody></table>

<a id="b19"></a>

[图 32.6](clrs-32-3.md#b18) (a) 字符串匹配自动机的状态转移图。这个自动机接受所有以串 `ababaca` 结尾的串。状态 0 是初始状态，状态 7（橙色）是唯一的接受状态。转移函数 <em>δ</em> 由式 (32.4) 定义，从状态 <em>i</em> 指向状态 <em>j</em>、标号为 <em>a</em> 的有向边表示 <em>δ</em>(<em>i</em>, <em>a</em>) = <em>j</em>。向右的蓝色边构成自动机的“主干”，对应于模式字符与输入字符匹配成功的情形。除从状态 7 指向状态 1 和 2 的边外，向左的边都对应于失配。图中省略了部分对应于失配的边。按约定，如果对某个 <em>a</em> ∈ Σ，状态 <em>i</em> 没有标号为 <em>a</em> 的出边，那么 <em>δ</em>(<em>i</em>, <em>a</em>) = 0。(b) 相应的转移函数 <em>δ</em> 和模式串 <em>P</em> = `ababaca`。蓝色表项表示模式字符与输入字符匹配成功。(c) 自动机在文本 <em>T</em> = `abababacaba` 上的运行过程。每个文本字符 <em>T</em>\[<em>i</em>\] 下方标出了自动机处理完前缀 <em>T</em>\[:<em>i</em>\] 后所处的状态 <em>ϕ</em>(<em>T</em>\[:<em>i</em>\])。文本中与模式匹配的子串用蓝色突出显示。自动机找到了模式仅有的一次出现，其结束位置为 9。

<a id="b20"></a>

由于空串 <em>P</em>\[:0\] = <em>ϵ</em> 是每个串的后缀，后缀函数 <em>σ</em> 的定义是完备的。例如，对于模式 <em>P</em> = `ab`，有 <em>σ</em>(<em>ε</em>) = 0, <em>σ</em>(`ccaca`) = 1，且 <em>σ</em>(`ccab`) = 2。对长度为 <em>m</em> 的模式 <em>P</em>，有 <em>σ</em>(<em>x</em>) = <em>m</em> 当且仅当 <em>P</em> ⊐ <em>x</em>。由后缀函数的定义可知，<em>x</em> ⊐ <em>y</em> 蕴含 <em>σ</em>(<em>x</em>) ≤ <em>σ</em>(<em>y</em>)（见[练习 32.3-4](clrs-32-3.md#b62)）。

<a id="b21"></a>

现在可以定义与给定模式 <em>P</em>\[1:<em>m</em>\] 对应的字符串匹配自动机了。

<a id="b22"></a>

- 状态集 <em>Q</em> 为 {0, 1, …, <em>m</em>}。初始状态 <em>q</em><sub>0</sub> 为状态 0，状态 <em>m</em> 是唯一的接受状态。

<a id="b23"></a>

- 对任意状态 <em>q</em> 和字符 <em>a</em>，转移函数 <em>δ</em> 定义为

<a id="b24"></a>

$$
δ(q,\allowbreak  a) = \sigma (P[: q]a).\tag{32.4}
$$

<a id="b25"></a>

自动机逐个读入文本 <em>T</em> 的字符，尝试使模式 <em>P</em> 与刚刚读入的若干个 <em>T</em> 中的字符相匹配。任一时刻，状态编号 <em>q</em> 都给出了 <em>P</em> 中能与刚读入的若干个文本字符相匹配的最长前缀的长度。每当自动机到达状态 <em>m</em>，刚读入的 <em>m</em> 个文本字符就与 <em>P</em> 的前 <em>m</em> 个字符匹配。由于 <em>P</em> 的长度为 <em>m</em>，到达状态 <em>m</em> 就意味着刚读入的 <em>m</em> 个文本字符与整个模式匹配，也就是说，自动机找到了一次匹配。

<a id="b26"></a>

有了对自动机设计思路的直观认识，就可以解释为何要定义 <em>δ</em>(<em>q</em>, <em>a</em>) = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>)。假设自动机读完文本的前 <em>i</em> 个字符后处于状态 <em>q</em>，即 <em>q</em> = <em>ϕ</em>(<em>T</em>\[:<em>i</em>\])。按上述直观想法，<em>q</em> 也应等于 <em>P</em> 中能与 <em>T</em>\[:<em>i</em>\] 的某个后缀匹配的最长前缀的长度，等价地说，<em>q</em> = <em>σ</em>(<em>T</em>\[:<em>i</em>\])。因此，由于 <em>ϕ</em>(<em>T</em>\[:<em>i</em>\]) 和 <em>σ</em>(<em>T</em>\[:<em>i</em>\]) 都等于 <em>q</em>，我们将看到（见第 973 页的[定理 32.4](clrs-32-3.md#b46)），自动机维持着如下不变式。

<a id="b27"></a>

$$
\phi (T[: i]) = \sigma (T[: i]).\tag{32.5}
$$

<a id="b28"></a>

如果自动机处于状态 <em>q</em>，并读入下一个字符 <em>T</em>\[<em>i</em> + 1\] = <em>a</em>，那么它应转移到这样一个状态，该状态对应于 <em>P</em> 的所有前缀中同时也是 <em>T</em>\[:<em>i</em>\]<em>a</em> 的后缀的最长者。这个状态就是 <em>σ</em>(<em>T</em>\[:<em>i</em>\]<em>a</em>)，由式 (32.5) 可得 <em>ϕ</em>(<em>T</em>\[:<em>i</em>\]<em>a</em>) = <em>σ</em>(<em>T</em>\[:<em>i</em>\]<em>a</em>)。由于 <em>P</em>\[:<em>q</em>\] 是 <em>P</em> 的前缀中同时也是 <em>T</em>\[:<em>i</em>\] 的后缀的最长者，因此 <em>P</em> 的前缀中同时也是 <em>T</em>\[:<em>i</em>\]<em>a</em> 的后缀的最长者，其长度既等于 <em>σ</em>(<em>T</em>\[:<em>i</em>\]<em>a</em>)，也等于 <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>)，故 <em>ϕ</em>(<em>T</em>\[:<em>i</em>\]<em>a</em>) = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>)。（第 972 页的[引理 32.3](clrs-32-3.md#b42) 将证明 <em>σ</em>(<em>T</em>\[:<em>i</em>\]<em>a</em>) = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>)。）所以，自动机处于状态 <em>q</em> 时，转移函数 <em>δ</em> 在读入字符 <em>a</em> 后应使自动机转移到状态 <em>δ</em>(<em>q</em>, <em>a</em>) = <em>δ</em>(<em>ϕ</em>(<em>T</em>\[:<em>i</em>\]), <em>a</em>) = <em>ϕ</em>(<em>T</em>\[:<em>i</em>\]<em>a</em>) = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>)（其中最后一个等号由式 (32.5) 得出）。

<a id="b29"></a>

根据下一个字符能否继续与模式匹配，需要分两种情况讨论。第一种情况是 <em>a</em> = <em>P</em>\[<em>q</em> + 1\]，此时字符 <em>a</em> 继续与模式匹配。由于 <em>δ</em>(<em>q</em>, <em>a</em>) = <em>q</em> + 1，这次转移仍沿着自动机的“主干”（[图 32.6](clrs-32-3.md#b18)(a) 中的蓝色边）前进。第二种情况是 <em>a</em> ≠ <em>P</em>\[<em>q</em> + 1\]，此时 <em>a</em> 无法延长已有的匹配。这时需要在 <em>P</em> 的所有前缀中，找出同时也是 <em>T</em>\[:<em>i</em>\]<em>a</em> 的后缀的最长者，其长度至多为 <em>q</em>。预处理阶段在构造字符串匹配自动机时将模式与自身进行匹配，使转移函数能在 <em>P</em> 的这些较短前缀中迅速找出最长者。

<a id="b30"></a>

来看一个例子。考虑[图 32.6](clrs-32-3.md#b18) 中字符串匹配自动机的状态 5。处于状态 5 时，刚从 <em>T</em> 中读入的最后 5 个字符是 `ababa`，它们就是沿自动机主干到达状态 5 时所经过的字符。若 <em>T</em> 的下一个字符是 `c`，则刚从 <em>T</em> 中读入的最后几个字符是 `ababac`，即 <em>P</em> 长度为 6 的前缀。自动机应沿主干继续前进，到达状态 6。

<a id="b31"></a>

这属于第一种情况，匹配得以继续，且 <em>δ</em>(5, `c`) = 6。为了说明第二种情况，假设在状态 5 下，<em>T</em> 的下一个字符是 `b`，那么刚读入的 <em>T</em> 的最后几个字符就是 `ababab`。此时，<em>P</em> 的前缀中，与 <em>T</em> 最后读入的若干字符匹配的最长者（即构成 <em>T</em> 已读部分的后缀的最长者）是 `abab`，长度为 4，所以 <em>δ</em>(5, `b`) = 4。

<a id="b32"></a>

为了说明字符串匹配自动机的工作原理，我们用简单高效的过程 FINITE-AUTOMATON-MATCHER 来模拟这种自动机（用其转移函数 <em>δ</em> 表示）查找长度为 <em>m</em> 的模式 <em>P</em> 在输入文本 <em>T</em>\[1:<em>n</em>\] 中各次出现的过程。与任何针对长度为 <em>m</em> 的模式的字符串匹配自动机一样，其状态集 <em>Q</em> 为 {0, 1, …, <em>m</em>}，初始状态为 0，唯一的接受状态为状态 <em>m</em>。从 FINITE-AUTOMATON-MATCHER 简单的循环结构可以看出，如果每次查询转移函数 <em>δ</em> 只需常数时间，那么对于长度为 <em>n</em> 的文本串，匹配时间为 Θ(<em>n</em>)。不过，这一匹配时间不包括计算转移函数所需的预处理时间。我们先证明过程 FINITE-AUTOMATON-MATCHER 的正确性，随后再讨论这个问题。

<a id="b33"></a>

```
FINITE-AUTOMATON-MATCHER(T, δ, n, m)
1  q = 0
2  for i = 1 to n
3      q = δ(q, T[i])
4      if q == m
5          print “Pattern occurs with shift” i – m
```

<a id="b34"></a>

下面考察自动机如何处理输入文本 <em>T</em>\[1:<em>n</em>\]。我们将证明，读入字符 <em>T</em>\[<em>i</em>\] 之后，自动机处于状态 <em>σ</em>(<em>T</em>\[:<em>i</em>\])。由于 <em>σ</em>(<em>T</em>\[:<em>i</em>\]) = <em>m</em> 当且仅当 <em>P</em> ⊐ <em>T</em>\[:<em>i</em>\]，因此自动机处于接受状态 <em>m</em> 当且仅当它刚好读入了模式 <em>P</em>。先给出关于后缀函数 <em>σ</em> 的两个引理。

<a id="b35"></a>

> 引理 32.2（后缀函数不等式）

<a id="b36"></a>

对任意字符串 <em>x</em> 和字符 <em>a</em>，都有 <em>σ</em>(<em>xa</em>) ≤ <em>σ</em>(<em>x</em>) + 1。

<a id="b37"></a>

![Figure 32.7 An illustration for the proof of Lemma 32.2. The figure shows that r ≤ σ(x)…](../../assets/credC4/fig-32-7.svg)

<a id="b38"></a>

<strong>[图 32.7](clrs-32-3.md#b37)</strong> [引理 32.2](clrs-32-3.md#b35) 的证明示意图。图中表明 <em>r</em> ≤ <em>σ</em>(<em>x</em>) + 1，其中 <em>r</em> = <em>σ</em>(<em>xa</em>)。

<a id="b39"></a>

![Figure 32.8 An illustration for the proof of Lemma 32.3. The figure shows that r = σ(P…](../../assets/credC4/fig-32-8.svg)

<a id="b40"></a>

<strong>[图 32.8](clrs-32-3.md#b39)</strong> [引理 32.3](clrs-32-3.md#b42) 的证明示意图。图中表明 <em>r</em> = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>)，其中 <em>q</em> = <em>σ</em>(<em>x</em>)，<em>r</em> = <em>σ</em>(<em>xa</em>)。

<a id="b41"></a>

证明　参见[图 32.7](clrs-32-3.md#b37)，令 <em>r</em> = <em>σ</em>(<em>xa</em>)。若 <em>r</em> = 0，则由 <em>σ</em>(<em>x</em>) 非负可知，结论 <em>σ</em>(<em>xa</em>) = <em>r</em> ≤ <em>σ</em>(<em>x</em>)+1 显然成立。现在假设 <em>r</em> &gt; 0。由 <em>σ</em> 的定义可得 <em>P</em>\[:<em>r</em>\] ⊐ <em>xa</em>。于是，从 <em>P</em>\[:<em>r</em>\] 和 <em>xa</em> 的末尾各去掉一个 <em>a</em>，便有 <em>P</em>\[:<em>r</em> − 1\] ⊐ <em>x</em>。由于 <em>σ</em>(<em>x</em>) 是满足 <em>P</em>\[:<em>k</em>\] ⊐ <em>x</em> 的最大 <em>k</em>，故 <em>r</em> – 1 ≤ <em>σ</em>(<em>x</em>)，从而 <em>σ</em>(<em>xa</em>) = <em>r</em> ≤ <em>σ</em>(<em>x</em>) + 1。▪

<a id="b42"></a>

> 引理 32.3（后缀函数递归引理）

<a id="b43"></a>

对任意字符串 <em>x</em> 和字符 <em>a</em>，若 <em>q</em> = <em>σ</em>(<em>x</em>)，则 <em>σ</em>(<em>xa</em>) = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>)。

<a id="b44"></a>

证明　由 <em>σ</em> 的定义可知 <em>P</em>\[:<em>q</em>\] ⊐ <em>x</em>。如[图 32.8](clrs-32-3.md#b39) 所示，还有 <em>P</em>\[:<em>q</em>\]<em>a</em> ⊐ <em>xa</em>。令 <em>r</em> = <em>σ</em>(<em>xa</em>)，则 <em>P</em>\[:<em>r</em>\] ⊐ <em>xa</em>，且由[引理 32.2](clrs-32-3.md#b35) 可知 <em>r</em> ≤ <em>q</em> + 1。于是有 |<em>P</em>\[:<em>r</em>\]| = <em>r</em> ≤ <em>q</em> + 1 = |<em>P</em>\[:<em>q</em>\]<em>a</em>|。由于 <em>P</em>\[:<em>q</em>\]<em>a</em> ⊐ <em>xa</em>, <em>P</em>\[:<em>r</em>\] ⊐ <em>xa</em>，且 |<em>P</em>\[:<em>r</em>\]| ≤ |<em>P</em>\[:<em>q</em>\]<em>a</em>|，由第 959 页的[引理 32.1](clrs-32.md#b14) 可知 <em>P</em>\[:<em>r</em>\] ⊐ <em>P</em>\[:<em>q</em>\]<em>a</em>。因此 <em>r</em> ≤ σ(<em>P</em>\[:<em>q</em>\]<em>a</em>)，即 <em>σ</em>(<em>xa</em>) ≤ <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>)。另一方面，由于 <em>P</em>\[:<em>q</em>\]<em>a</em> ⊐ <em>xa</em>，还有 <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>) ≤ <em>σ</em>(<em>xa</em>)。故 <em>σ</em>(<em>xa</em>) = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>)。▪

> 校注　原页在 r ≤ (P\[:q\]a) 处漏印了函数符号。对照紧接着的等价式，应读作 r ≤ σ(P\[:q\]a)。

<a id="b45"></a>

现在可以证明刻画字符串匹配自动机如何处理给定输入文本的主要定理了。如前所述，这个定理表明，自动机每一步只需跟踪模式的各个前缀中同时也是已读文本后缀的最长者。换言之，自动机维持着不变式 (32.5)。

<a id="b46"></a>

> 定理 32.4

<a id="b47"></a>

若 <em>ϕ</em> 是给定模式 <em>P</em> 的字符串匹配自动机的终态函数，<em>T</em>\[1:<em>n</em>\] 是该自动机的输入文本，则

<a id="b48"></a>

$$
\phi (T[:i]) = \sigma (T[:i])
$$

<a id="b49"></a>

$$
\text{对 }i=0,1,\ldots,n\text{ 成立。}
$$

<a id="b50"></a>

证明　对 <em>i</em> 用归纳法证明。当 <em>i</em> = 0 时，由于 <em>T</em>\[:0\] = <em>ε</em>，定理显然成立。此时 <em>ϕ</em>(<em>T</em>\[:0\]) = 0 = <em>σ</em>(<em>T</em>\[:0\])。

<a id="b51"></a>

现在假设 <em>ϕ</em>(<em>T</em>\[:<em>i</em>\]) = <em>σ</em>(<em>T</em>\[:<em>i</em>\])。我们将证明 <em>ϕ</em>(<em>T</em>\[:<em>i</em> + 1\]) = <em>σ</em>(<em>T</em>\[:<em>i</em> + 1\])。用 <em>q</em> 表示 <em>ϕ</em>(<em>T</em>\[:<em>i</em>\])，于是 <em>q</em> = <em>σ</em>(<em>T</em>\[:<em>i</em>\])。再用 <em>a</em> 表示 <em>T</em>\[<em>i</em> + 1\]。则

<a id="b52"></a>

<em>ϕ</em>(<em>T</em>\[:<em>i</em> + 1\]) = <em>ϕ</em>(<em>T</em>\[:<em>i</em>\]<em>a</em>)（由 <em>T</em>\[:<em>i</em> + 1\] 和 <em>a</em> 的定义）= <em>δ</em>(<em>ϕ</em>(<em>T</em>\[:<em>i</em>\]), <em>a</em>)（由 <em>ϕ</em> 的定义）= <em>δ</em>(<em>q</em>, <em>a</em>)（由 <em>q</em> 的定义）= <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>)（由 <em>δ</em> 的定义式 (32.4)）= <em>σ</em>(<em>T</em>\[:<em>i</em>\]<em>a</em>)（由[引理 32.3](clrs-32-3.md#b42)）= σ(<em>T</em>\[:<em>i</em> + 1\])（由 <em>T</em>\[:<em>i</em> + 1\] 的定义）。▪

> 校注　推导的最后一行只印了括号内的串。结合上一行和代换关系，这里应读作 σ(T\[:i + 1\])。

<a id="b53"></a>

根据[定理 32.4](clrs-32-3.md#b46)，若自动机在第 3 行进入状态 <em>q</em>，则 <em>q</em> 是满足 <em>P</em>\[:<em>q</em>\] ⊐ <em>T</em>\[:<em>i</em>\] 的最大值。因此，在第 4 行，<em>q</em> = <em>m</em> 当且仅当自动机刚好读到了模式 <em>P</em> 的一次出现。故 FINITE-AUTOMATON-MATCHER 是正确的。

<a id="b54"></a>

### 计算转移函数

<a id="b55"></a>

过程 [COMPUTE-TRANSITION-FUNCTION](clrs-32-3.md#b56) 根据给定模式 <em>P</em>\[1:<em>m</em>\] 计算转移函数 <em>δ</em>。它直接根据式 (32.4) 中的定义计算 <em>δ</em>(<em>q</em>, <em>a</em>)。分别从第 1 行和第 2 行开始的两层嵌套循环遍历所有状态 <em>q</em> 和所有字符 <em>a</em>，第 3～6 行将 <em>δ</em>(<em>q</em>, <em>a</em>) 置为满足 <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\]<em>a</em> 的最大 <em>k</em>。代码从 <em>k</em> 的最大可能值开始，这个值通常为 <em>q</em>+1，但当 <em>q</em> = <em>m</em> 时，<em>k</em> 不能超过 <em>m</em>。随后，代码不断减小 <em>k</em>，直到 <em>P</em>\[:<em>k</em>\] 是 <em>P</em>\[:<em>q</em>\]<em>a</em> 的后缀为止。由于 <em>P</em>\[:0\] = <em>ε</em> 是每个字符串的后缀，这一条件最终必定成立。

<a id="b56"></a>

```
COMPUTE-TRANSITION-FUNCTION(P, Σ, m)
1  for q = 0 to m
2      for each character a ∈ Σ
3          k = min {m, q + 1}
4          while P[:k] is not a suffix of P[:q]a
5              k = k – 1
6          δ(q, a) = k
7  return δ
```

<a id="b57"></a>

COMPUTE-TRANSITION-FUNCTION 的运行时间为 <em>O</em>(<em>m</em><sup>3</sup> |Σ|)，因为外层循环贡献了一个因子 <em>m</em> |Σ|，内层 <strong>while</strong> 循环至多执行 <em>m</em> + 1 次，而第 4 行判断 <em>P</em>\[:<em>k</em>\] 是否为 <em>P</em>\[:<em>q</em>\]<em>a</em> 的后缀时，最多需要比较 <em>m</em> 个字符。还有快得多的过程。巧妙地计算并利用与模式 <em>P</em> 有关的一些信息（见[练习 32.4-8](clrs-32-4.md#b78)），就能把根据 <em>P</em> 计算 <em>δ</em> 所需的时间缩短到 <em>O</em>(<em>m</em> |Σ|)。利用这种计算 <em>δ</em> 的改进过程，可以在字母表 Σ 上长度为 <em>n</em> 的文本中找出长度为 <em>m</em> 的模式的所有出现位置，所需预处理时间为 <em>O</em>(<em>m</em> |Σ|)，匹配时间为 Θ(<em>n</em>)。

<a id="b58"></a>

### 练习

<a id="b59"></a>

<strong>32.3-1</strong> 画出字母表 Σ = {`a`, `b`} 上模式 <em>P</em> = `aabab` 的字符串匹配自动机的状态转移图，并举例说明该自动机如何处理文本串 <em>T</em> = `aaababaabaababaab`。

[答案](clrs-sup-3-s-32-3-1.md#b0) · [手册](clrs-sup-2-s-32-3-1.md#b0)

<a id="b60"></a>

<strong>32.3-2</strong> 画出字母表 Σ = {`a`, `b`} 上模式 <em>P</em> = `ababbabbababbababbabb` 的字符串匹配自动机的状态转移图。

[答案](clrs-sup-3-s-32-3-2.md#b0) · [手册](clrs-sup-2-s-32-3-2.md#b0)

<a id="b61"></a>

<strong>32.3-3</strong> 若由 <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\] 可推出 <em>k</em> = 0 或 <em>k</em> = <em>q</em>，就称模式 <em>P</em> 是不可重叠的。描述不可重叠模式的字符串匹配自动机的状态转移图。

[答案](clrs-sup-3-s-32-3-3.md#b0) · [手册](clrs-sup-2-s-32-3-3.md#b0)

<a id="b62"></a>

<strong>32.3-4</strong> 设 <em>x</em> 和 <em>y</em> 是模式 <em>P</em> 的前缀。证明由 <em>x</em> ⊐ <em>y</em> 可推出 <em>σ</em>(<em>x</em>) ≤ <em>σ</em>(<em>y</em>)。

[答案](clrs-sup-3-s-32-3-4.md#b0) · [手册](clrs-sup-2-s-32-3-4.md#b0)

<a id="b63"></a>

★ 32.3-5 给定两个模式 <em>P</em> 和 <em>P</em>′，说明如何构造一个有限自动机，找出这两个模式中任意一个的所有出现位置。尽量减少自动机的状态数。

[答案](clrs-sup-3-s-32-3-5.md#b0) · [手册](clrs-sup-2-s-32-3-5.md#b0)

<a id="b64"></a>

<strong>32.3-6</strong> 给定含有间隙字符的模式 <em>P</em>（见[练习 32.1-4](clrs-32-1.md#b13)），说明如何构造一个有限自动机，使其能在 <em>O</em>(<em>n</em>) 的匹配时间内找出 <em>P</em> 在文本 <em>T</em> 中的一次出现，其中 <em>n</em> = |<em>T</em>|。

[答案](clrs-sup-3-s-32-3-6.md#b0) · [手册](clrs-sup-2-s-32-3-6.md#b0)
