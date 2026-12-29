# 32.2 Rabin–Karp 算法

原版第 1240–1247 页 · [English](../en/clrs-32-2.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-32-3.md#b0) · [手册](clrs-sup-2-l-32-3.md#b0)

参校 · 中文第 3 版 · 32.2 Rabin-Karp算法 · 第 594 页

<a id="b0"></a>

Rabin 和 Karp 提出了一种字符串匹配算法，在实践中表现良好，还可以推广为求解二维模式匹配等相关问题的算法。Rabin–Karp 算法的预处理时间为 Θ(<em>m</em>)，最坏情况运行时间为 Θ((<em>n</em>−<em>m</em>+1)<em>m</em>)。不过，在某些假设下，它的平均情况运行时间更好。

<a id="b1"></a>

该算法用到初等数论中的一些概念，例如两个数关于第三个数同余。有关定义可参阅[第 31.1 节](clrs-31-1.md)。

<a id="b2"></a>

为便于说明，假设 Σ = {`0`, `1`, `2`, …, `9`}，因而每个字符都是一个十进制数字。（在一般情况下，可以假设每个字符都是 <em>d</em> 进制表示中的一个数字，取值范围是 0 到 <em>d</em> – 1，其中 <em>d</em> = |Σ|。）这样，就可以把由 <em>k</em> 个连续字符组成的串看成一个 <em>k</em> 位十进制数。例如，字符串 `31415` 对应于十进制数 31,415。由于输入字符在这里既是图形符号又是数字，本节为方便起见，用正文字体的数字表示它们。

<a id="b3"></a>

给定模式 <em>P</em>\[1:<em>m</em>\]，用 <em>p</em> 表示它对应的十进制数值。类似地，给定文本 <em>T</em>\[1:<em>n</em>\]，对于 <em>s</em> = 0, 1，…，<em>n</em> – <em>m</em>，用 <em>t</em><sub><em>s</em></sub> 表示长度为 <em>m</em> 的子串 <em>T</em>\[<em>s</em> + 1:<em>s</em> + <em>m</em>\] 的十进制数值。显然，<em>t</em><sub><em>s</em></sub> = <em>p</em> 当且仅当 <em>T</em> \[<em>s</em> + 1:<em>s</em> + <em>m</em>\] = <em>P</em>\[1:<em>m</em>\]，因而 <em>s</em> 是有效偏移当且仅当 <em>t</em><sub><em>s</em></sub> = <em>p</em>。若能在 Θ(<em>m</em>) 时间内算出 <em>p</em>，并在总共 Θ(<em>n</em> – <em>m</em> + 1) 时间内算出所有 <em>t</em><sub><em>s</em></sub> 值，[<sup>2</sup>](clrs-32-notes.md#b3) 那么逐一比较 <em>p</em> 与各个 <em>t</em><sub><em>s</em></sub> 值，就能在 Θ(<em>m</em>)+Θ(<em>n</em> − <em>m</em> + 1) = Θ(<em>n</em>) 时间内确定所有有效偏移 <em>s</em>。（暂且不考虑 <em>p</em> 和各个 <em>t</em><sub><em>s</em></sub> 值可能非常大这一问题。）

<a id="b4"></a>

事实上，用霍纳法则（见[思考题 2-3](clrs-2-problems.md#b16)）可以在 Θ(<em>m</em>) 时间内算出 <em>p</em>：

<a id="b5"></a>

$$
p = P[m] + 10 (P[m - 1] + 10(P[m - 2] + \cdots  + 10(P[2] + 10P[1]) \cdots )).
$$

<a id="b6"></a>

同样，可以在 Θ(<em>m</em>) 时间内由 <em>T</em>\[1:<em>m</em>\] 算出 <em>t</em><sub>0</sub>。

<a id="b7"></a>

要在 Θ(<em>n</em> – <em>m</em>) 时间内算出其余各值 <em>t</em><sub>1</sub>, <em>t</em><sub>2</sub>，…，<em>t</em><sub><em>n</em>–<em>m</em></sub>，只需注意，可以在常数时间内由 <em>t</em><sub><em>s</em></sub> 算出 <em>t</em><sub><em>s</em>+1</sub>，因为

<a id="b8"></a>

$$
t_{s+1} = 10 (t_{s} - 10^{m-1}T[s + 1]) + T[s + m + 1].\tag{32.1}
$$

<a id="b9"></a>

减去 10<sup><em>m</em>−1</sup><em>T</em> \[<em>s</em> + 1\] 就从 <em>t</em><sub><em>s</em></sub> 中去掉了最高位，将所得结果乘以 10 便把这个数向左移了一位，再加上 <em>T</em>\[<em>s</em> + <em>m</em> + 1\] 就引入了正确的最低位。例如，假设 <em>m</em> = 5, <em>t</em><sub><em>s</em></sub> = 31415，新的最低位为 <em>T</em>\[<em>s</em> + 5 + 1\] = 2。要去掉的最高位为 <em>T</em>\[<em>s</em> + 1\] = 3，因此

<a id="b10"></a>

$$
\begin{aligned}t_{s+1} &= 10 (31415 - 10000 \cdot  3) + 2\\&= 14152.\end{aligned}
$$

<a id="b11"></a>

如果预先算出常数 10<sup><em>m</em>−1</sup>（利用[第 31.6 节](clrs-31-6.md)的技术可以在 <em>O</em>(lg <em>m</em>) 时间内完成，不过对本应用而言，直接使用耗时 <em>O</em>(<em>m</em>) 的方法就足够了），那么每次执行式 (32.1) 都只需做常数次算术运算。这样，可以在 Θ(<em>m</em>) 时间内算出 <em>p</em>，并在 Θ(<em>n</em> − <em>m</em> + 1) 时间内算出全部的 <em>t</em><sub>0</sub>, <em>t</em><sub>1</sub>，…，<em>t</em><sub><em>n</em>−<em>m</em></sub>。因此，只需 Θ(<em>m</em>) 的预处理时间和 Θ(<em>n</em> − <em>m</em> + 1) 的匹配时间，就能找出模式 <em>P</em>\[1:<em>m</em>\] 在文本 <em>T</em>\[1: <em>n</em>\] 中的所有出现位置。

<a id="b12"></a>

若 <em>P</em> 足够短且字母表 Σ 足够小，使得对 <em>p</em> 和 <em>t</em><sub><em>s</em></sub> 的算术运算都能在常数时间内完成，这个方案的效果就很好。但如果 <em>P</em> 很长，或者 Σ 的大小使得式 (32.1) 中的 10 的幂必须换成更大的数的幂（例如，扩展 ASCII 字符集要用 256 的幂），又该怎么办呢？这时，<em>p</em> 和 <em>t</em><sub><em>s</em></sub> 的值可能大到无法在常数时间内处理。幸运的是，如[图 32.4](clrs-32-2.md#b14) 所示，可以选取适当的模数 <em>q</em>，在模该数的意义下计算 <em>p</em> 和各个 <em>t</em><sub><em>s</em></sub> 值，从而解决这个问题。可以在 Θ(<em>m</em>) 时间内计算 <em>p</em> 模 <em>q</em> 的值，在 Θ(<em>n</em> − <em>m</em> + 1) 时间内计算所有 <em>t</em><sub><em>s</em></sub> 模 <em>q</em> 的值。当 |Σ| = 10 时，若选择一个素数作为模数 <em>q</em>，使 10<em>q</em> 恰好能用一个机器字表示，那么所需的全部计算都可以用单精度算术完成。一般来说，对于 <em>d</em> 元字母表 {0, 1, …, <em>d</em> – 1}，应选择 <em>q</em> 使 <em>dq</em> 能用一个机器字表示，并调整递归式 (32.1)，使之在模 <em>q</em> 下运算，从而得到

<a id="b13"></a>

$$
t_{s+1} = (d(t_{s} - T[s + 1]h) + T[s + m + 1]) \bmod  q,\allowbreak \tag{32.2}
$$

<a id="b14"></a>

<table><tbody><tr><td>2</td><td>3</td><td>5</td><td>9</td><td>0</td><td>2</td><td>3</td><td>1</td><td>4</td><td>1</td><td>5</td><td>2</td><td>6</td><td>7</td><td>3</td><td>9</td><td>9</td><td>2</td><td>1</td></tr><tr><td colspan="6"></td><td colspan="5">↓</td><td colspan="3">mod 13</td><td colspan="5"></td></tr><tr><td colspan="8"></td><td>7</td><td colspan="10"></td></tr></tbody></table>

(a)

<table><thead><tr><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4</th><th scope="col">5</th><th scope="col">6</th><th scope="col">7</th><th scope="col">8</th><th scope="col">9</th><th scope="col">10</th><th scope="col">11</th><th scope="col">12</th><th scope="col">13</th><th scope="col">14</th><th scope="col">15</th><th scope="col">16</th><th scope="col">17</th><th scope="col">18</th><th scope="col">19</th></tr></thead><tbody><tr><td>2</td><td>3</td><td>5</td><td>9</td><td>0</td><td>2</td><td>3</td><td>1</td><td>4</td><td>1</td><td>5</td><td>2</td><td>6</td><td>7</td><td>3</td><td>9</td><td>9</td><td>2</td><td>1</td></tr><tr><td colspan="6"></td><td colspan="5">↓</td><td></td><td colspan="5">↓</td><td colspan="2">mod 13</td></tr><tr><td colspan="2"></td><td>↓</td><td>↓</td><td colspan="3">…</td><td colspan="2"></td><td colspan="3">…</td><td colspan="3"></td><td colspan="3">…</td><td></td></tr><tr><td colspan="2"></td><td>8</td><td>9</td><td>3</td><td>11</td><td>0</td><td>1</td><td>7</td><td>8</td><td>4</td><td>5</td><td>10</td><td>11</td><td>7</td><td>9</td><td>11</td><td colspan="2"></td></tr><tr><td colspan="7"></td><td colspan="3">有效匹配</td><td colspan="3"></td><td colspan="3">伪命中</td><td colspan="3"></td></tr></tbody></table>

(b)

<table><tbody><tr><th scope="col" colspan="3">原最高位<br>↓</th><th scope="col" colspan="3">新最低位<br>↓</th></tr><tr><td>3</td><td>1</td><td>4</td><td>1</td><td>5</td><td>2</td></tr><tr><td colspan="5">↓</td><td></td></tr><tr><td></td><td colspan="5">↓</td></tr><tr><td colspan="2"></td><td>7</td><td>8</td><td colspan="2"></td></tr></tbody></table>

$\begin{aligned}14152&=(31415-\overset{\text{原最高位}\;\downarrow}{3}\cdot10000)\cdot\overset{\text{移位}\;\downarrow}{10}+\overset{\text{新最低位}\;\downarrow}{2}\pmod{13}\\&=(7-3\cdot3)\cdot10+2\pmod{13}\\&=8\pmod{13}\end{aligned}$(c)

<a id="b15"></a>

<strong>[图 32.4](clrs-32-2.md#b14)</strong> Rabin–Karp 算法。每个字符都是一个十进制数字。所有数值都按模 13 计算。(a) 一个文本串。蓝色阴影标出一个长度为 5 的窗口。蓝色区域中的数对 13 取模，得到 7。(b) 同一个文本串，图中给出了长度为 5 的窗口在每个可能位置处的数值模 13 的结果。假设模式为 <em>P</em> = 31415，由于 31415 = 7 (mod 13)，因此要寻找模 13 的值为 7 的窗口。算法找到了两个这样的窗口，图中用蓝色阴影标出。第一个窗口从文本位置 7 开始，确实是模式的一次出现。第二个窗口从文本位置 13 开始，是一次伪命中。(c) 已知前一个窗口的值，如何在常数时间内算出下一个窗口的值。第一个窗口的值为 31415。去掉最高位 3，左移一位（乘以 10），再加上最低位 2，就得到新值 14152。由于所有计算均按模 13 进行，第一个窗口的值为 7，新窗口的值为 8。

<a id="b16"></a>

其中，<em>h</em> = <em>d</em><sup><em>m</em>−1</sup> mod <em>q</em> 是数字“1”位于 <em>m</em> 位文本窗口的最高位时所代表的值。

<a id="b17"></a>

不过，模 <em>q</em> 运算的办法并不完美，因为 <em>t</em><sub><em>s</em></sub> = <em>p</em> (mod <em>q</em>) 并不一定意味着 <em>t</em><sub><em>s</em></sub> = <em>p</em>。另一方面，如果 <em>t</em><sub><em>s</em></sub> ≠ <em>p</em> (mod <em>q</em>)，就可以断定 <em>t</em><sub><em>s</em></sub> ≠ <em>p</em>，因而偏移 <em>s</em> 无效。因此，可以把 <em>t</em><sub><em>s</em></sub> = <em>p</em> (mod <em>q</em>) 作为一种快速的启发式检验，借以排除无效偏移。如果 <em>t</em><sub><em>s</em></sub> = <em>p</em> (mod <em>q</em>)，即出现一次命中，就要进一步检验 <em>s</em> 究竟是有效偏移，还是仅仅出现了一次伪命中。为此，需要直接检查条件 <em>P</em>\[1:<em>m</em>\] = <em>T</em>\[<em>s</em> + 1:<em>s</em> + <em>m</em>\] 是否成立。只要 <em>q</em> 足够大，就有希望让伪命中出现得足够少，从而使额外的检查开销很低。

<a id="b18"></a>

过程 [RABIN-KARP-MATCHER](clrs-32-2.md#b23) 给出了上述思路的精确表述。过程的输入包括文本 <em>T</em>、模式 <em>P</em>、二者各自的长度 <em>n</em> 和 <em>m</em>、所用的基数 <em>d</em>（通常取 |Σ|）以及所用的素数 <em>q</em>。过程的工作原理如下。所有字符都视作 <em>d</em> 进制数字。给 <em>t</em> 加上下标只是为了表述清楚，即使去掉所有这些下标，过程仍能正确运行。第 1 行将 <em>h</em> 初始化为 <em>m</em> 位窗口中最高位的位权。第 2～6 行计算 <em>P</em>\[1:<em>m</em>\] mod <em>q</em> 的值并赋给 <em>p</em>，再计算 <em>T</em>\[1:<em>m</em>\] mod <em>q</em> 的值并赋给 <em>t</em><sub>0</sub>。第 7～12 行的 <strong>for</strong> 循环遍历所有可能的偏移 <em>s</em>，并维持如下不变式。

<a id="b19"></a>

每次执行第 8 行时，都有 <em>t</em><sub><em>s</em></sub> = <em>T</em>\[<em>s</em> + 1:<em>s</em> + <em>m</em>\] mod <em>q</em>。

<a id="b20"></a>

如果第 8 行中 <em>p</em> = <em>t</em><sub><em>s</em></sub> 成立，出现一次命中，那么第 9 行就通过检验 <em>P</em>\[1:<em>m</em>\] == <em>T</em>\[<em>s</em> +1:<em>s</em> +<em>m</em>\] 来判定 <em>s</em> 是有效偏移，还是这次命中属于伪命中。第 10 行打印找到的每个有效偏移。如果 <em>s</em> &lt; <em>n</em> – <em>m</em>（由第 11 行检查），那么 <strong>for</strong> 循环至少还要迭代一次，因此要先执行第 12 行，确保循环不变式在下一次迭代开始时成立。第 12 行直接利用式 (32.2)，在常数时间内由 <em>t</em><sub><em>s</em></sub> mod <em>q</em> 的值算出 <em>t</em><sub><em>s</em>+1</sub> mod <em>q</em> 的值。

<a id="b21"></a>

RABIN-KARP-MATCHER 的预处理时间为 Θ(<em>m</em>)，最坏情况下的匹配时间为 Θ((<em>n</em> − <em>m</em> + 1)<em>m</em>)，因为 Rabin-Karp 算法与朴素字符串匹配算法一样，要逐一核实每个有效偏移。如果 <em>P</em> = `a`<sup><em>m</em></sup> 且 <em>T</em> = `a`<sup><em>n</em></sup>，那么所有 <em>n</em>−<em>m</em>+1 个可能的偏移都有效，因此核实工作需要 Θ((<em>n</em>−<em>m</em>+1)<em>m</em>) 时间。

<a id="b22"></a>

在很多应用中，预计有效偏移很少，可能只有常数 <em>c</em> 个。在这些应用中，算法的期望匹配时间仅为 <em>O</em>((<em>n</em>−<em>m</em>+1)+<em>cm</em>) = <em>O</em>(<em>n</em>+<em>m</em>) 加上处理伪命中所需的时间。我们可以做一个启发式分析，假定取模 <em>q</em> 的运算相当于从 Σ<sup>\*</sup> 到 ℤ<sub><em>q</em></sub> 的随机映射。于是，伪命中的期望次数为 <em>O</em>(<em>n</em>/<em>q</em>)，因为可以估计任意一个 <em>t</em><sub><em>s</em></sub> 与 <em>p</em> 模 <em>q</em> 同余的概率为 1/<em>q</em>。第 8 行的检验在 <em>O</em>(<em>n</em>) 个位置上不通过（实际上至多有 <em>n</em> − <em>m</em> + 1 个这样的位置），而第 9 行检查每次命中需要 <em>O</em>(<em>m</em>) 时间，因此 Rabin-Karp 算法的期望匹配时间为

<a id="b23"></a>

```
RABIN-KARP-MATCHER(T, P, n, m, d, q)
 1  h = d^{m−1} mod q
 2  p = 0
 3  t₀ = 0
 4  for i = 1 to m   // 预处理
 5      p = (dp + P[i]) mod q
 6      t₀ = (dt₀ + T[i]) mod q
 7  for s = 0 to n – m   // 匹配——尝试所有可能的偏移量
 8      if p == t_{s}   // 是否命中？
 9          if P[1:m] == T[s + 1:s + m]   // 偏移量是否有效？
10              print “Pattern occurs with shift” s
11      if s < n – m
12          t_{s+1} = (d(t_{s} − T[s + 1]h) + T[s + m + 1]) mod q
```

<a id="b24"></a>

$$
O(n) + O\left(m\left(v + \frac{n}{q}\right)\right) ,
$$

<a id="b25"></a>

其中，<em>v</em> 是有效偏移的个数。如果 <em>v</em> = <em>O</em>(1)，且选取 <em>q</em> ≥ <em>m</em>，那么运行时间为 <em>O</em>(<em>n</em>)。也就是说，如果有效偏移的期望个数很少 (<em>O</em>(1))，且选取的素数 <em>q</em> 大于模式的长度，那么 Rabin-Karp 过程的期望匹配时间就只有 <em>O</em>(<em>n</em> + <em>m</em>)。由于 <em>m</em> ≤ <em>n</em>，这一期望匹配时间为 <em>O</em>(<em>n</em>)。

<a id="b26"></a>

### 练习

<a id="b27"></a>

<strong>32.2-1</strong> 采用模 <em>q</em> = 11 运算时，Rabin-Karp 匹配器在文本 <em>T</em> = 3141592653589793 中查找模式 <em>P</em> = 26 会遇到多少次伪命中？

<a id="b28"></a>

<strong>32.2-2</strong> 说明如何扩展 Rabin-Karp 方法，在文本串中查找给定的 <em>k</em> 个模式中的任意一个。先假定这 <em>k</em> 个模式等长，再将你的解法推广到各模式长度可以不同的情形。

[答案](clrs-sup-3-s-32-2-2.md#b0) · [手册](clrs-sup-2-s-32-2-2.md#b0)

<a id="b29"></a>

<strong>32.2-3</strong> 说明如何扩展 Rabin-Karp 方法，在一个 <em>n</em> × <em>n</em> 的字符数组中查找给定的 <em>m</em> × <em>m</em> 模式。（模式可以上下左右平移，但不能旋转。）

[答案](clrs-sup-3-s-32-2-3.md#b0) · [手册](clrs-sup-2-s-32-2-3.md#b0)

<a id="b30"></a>

<strong>32.2-4</strong> Alice 有一份很长的 <em>n</em> 位文件 <em>A</em> = 〈<em>a</em><sub><em>n</em>–1</sub>, <em>a</em><sub><em>n</em>–2</sub>, …, <em>a</em><sub>0</sub>〉，Bob 也有一份 <em>n</em> 位文件 <em>B</em> = 〈<em>b</em><sub><em>n</em>–1</sub>, <em>b</em><sub><em>n</em>–2</sub>, …, <em>b</em><sub>0</sub>〉。两人想知道各自的文件是否完全相同。为了避免传送整个文件 <em>A</em> 或 <em>B</em>，他们采用如下快速的概率检验。两人共同选定一个素数 <em>q</em> &gt; 1000<em>n</em>，再从 {0, 1, …, <em>q</em> – 1} 中随机选取一个整数 <em>x</em>。令

[答案](clrs-sup-3-s-32-2-4.md#b0) · [手册](clrs-sup-2-s-32-2-4.md#b0)

<a id="b31"></a>

$$
A(x)=\left(\sum_{i=0}^{n-1}a_i x^i\right)\bmod q\quad\text{和}\quad B(x)=\left(\sum_{i=0}^{n-1}b_i x^i\right)\bmod q,
$$

<a id="b32"></a>

Alice 计算 <em>A</em>(<em>x</em>)，Bob 计算 <em>B</em>(<em>x</em>)。证明如果 <em>A</em> ≠ <em>B</em>，那么 <em>A</em>(<em>x</em>) = <em>B</em>(<em>x</em>) 的概率至多为千分之一，而如果两个文件相同，<em>A</em>(<em>x</em>) 就一定等于 <em>B</em>(<em>x</em>)。（提示：见[练习 31.4-4](clrs-31-4.md#b52)。）
