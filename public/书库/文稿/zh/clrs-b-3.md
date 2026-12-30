# B.3 函数

原版第 1494–1497 页 · [English](../en/clrs-b-3.md) · [目录](../目录.md)

参校 · 中文第 3 版 · B.3 函数 · 第 697 页

<a id="b0"></a>

给定两个集合 <em>A</em> 和 <em>B</em>，函数 <em>f</em> 是 <em>A</em> 和 <em>B</em> 上满足如下条件的二元关系。对所有 <em>a</em> ∈ <em>A</em>，都恰好存在一个 <em>b</em> ∈ <em>B</em>，使得 (<em>a</em>, <em>b</em>) ∈ <em>f</em>。集合 <em>A</em> 称为 <em>f</em> 的定义域，集合 <em>B</em> 称为 <em>f</em> 的陪域。有时写作 <em>f</em> : <em>A</em> → <em>B</em>。若 (<em>a</em>, <em>b</em>) ∈ <em>f</em>，则写作 <em>b</em> = <em>f</em> (<em>a</em>)，因为选定 <em>a</em> 就唯一确定了 <em>b</em>。

<a id="b1"></a>

直观地说，函数 <em>f</em> 给 <em>A</em> 中的每个元素指派 <em>B</em> 中的一个元素。<em>A</em> 中没有任何元素会被指派 <em>B</em> 中两个不同的元素，但 <em>B</em> 中的同一个元素可以指派给 <em>A</em> 中的两个不同元素。例如，二元关系

<a id="b2"></a>

$$
f=\{(a,b):a,b\in\mathbb N\ \text{且}\ b=a\bmod 2\}
$$

<a id="b3"></a>

是函数 <em>f</em> : → {0, 1}，因为对每个自然数 <em>a</em>，{0, 1} 中恰好有一个值 <em>b</em> 使得 <em>b</em> = <em>a</em> mod 2。在本例中，0 = <em>f</em> (0), 1 = <em>f</em> (1), 0 = <em>f</em> (2), 1 = <em>f</em> (3)，等等。相比之下，二元关系

<a id="b4"></a>

<em>g</em> = {(<em>a</em>, <em>b</em>) : <em>a, b</em> ∈ ℕ 且 <em>a</em> + <em>b</em> 为偶数}

<a id="b5"></a>

不是函数，因为 (1, 3) 和 (1, 5) 都属于 <em>g</em>，因此取 <em>a</em> = 1 时，使 (<em>a</em>, <em>b</em>) ∈ <em>g</em> 成立的 <em>b</em> 不止一个。

<a id="b6"></a>

给定函数 <em>f</em> : <em>A</em> → <em>B</em>，若 <em>b</em> = <em>f</em> (<em>a</em>)，就称 <em>a</em> 是 <em>f</em> 的自变量，<em>b</em> 是 <em>f</em> 在 <em>a</em> 处的值。可以通过指定函数在定义域中每个元素处的值来定义这个函数。

<a id="b7"></a>

例如，可以定义 <em>f</em>(<em>n</em>) = 2<em>n</em>，其中 <em>n</em> ∈ ℕ，这意味着 <em>f</em> = {(<em>n</em>, 2<em>n</em>) : <em>n</em> ∈ ℕ}。若两个函数 <em>f</em> 和 <em>g</em> 有相同的定义域和陪域，且对定义域内所有 <em>a</em> 都有 <em>f</em> (<em>a</em>) = <em>g</em>(<em>a</em>)，就称这两个函数相等。

<a id="b8"></a>

长度为 <em>n</em> 的有限序列是一个函数 <em>f</em>，其定义域是由 <em>n</em> 个整数组成的集合 {0, 1, … , <em>n</em> − 1}。常把有限序列的各个值依次列在尖括号内来表示该序列，即 〈<em>f</em> (0), <em>f</em> (1), … , <em>f</em> (<em>n</em>−1)〉。无限序列是定义域为自然数集 ℕ 的函数。例如，由递归式 (3.31) 定义的斐波那契数列就是无限序列 〈0, 1, 1, 2, 3, 5, 8, 13, 21,…〉。

<a id="b9"></a>

当函数 <em>f</em> 的定义域是笛卡儿积时，我们常省略 <em>f</em> 的自变量外面多出的一层圆括号。例如，对于函数 <em>f</em> : <em>A</em><sub>1</sub> × <em>A</em><sub>2</sub> × … <em>A</em><sub><em>n</em></sub> → <em>B</em>，写成 <em>b</em> = <em>f</em> (<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … <em>a</em><sub><em>n</em></sub>) 而不写成 <em>b</em> = <em>f</em> ((<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … <em>a</em><sub><em>n</em></sub>))。我们也把每个 <em>a</em><sub><em>i</em></sub> 都称为函数 <em>f</em> 的一个自变量，尽管严格说来，<em>f</em> 只有一个自变量，即 <em>n</em> 元组 (<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … <em>a</em><sub><em>n</em></sub>)。

<a id="b10"></a>

如果 <em>f</em> : <em>A</em> → <em>B</em> 是函数且 <em>b</em> = <em>f</em> (<em>a</em>)，有时就称 <em>b</em> 是 <em>a</em> 在 <em>f</em> 下的像。集合 <em>A</em>′ ⊆ <em>A</em> 在 <em>f</em> 下的像定义为

<a id="b11"></a>

<em>f</em> (<em>A</em>′) = {<em>b</em> ∈ <em>B</em> : <em>b</em> = <em>f</em> (<em>a</em>)，其中 <em>a</em> ∈ <em>A</em>′ 为某个元素}。

<a id="b12"></a>

<em>f</em> 的值域是其定义域的像，即 <em>f</em> (<em>A</em>)。例如，由 <em>f</em> (<em>n</em>) = 2<em>n</em> 定义的函数 <em>f</em> : ℕ → ℕ 的值域为 <em>f</em>(ℕ) = {<em>m</em> : <em>m</em> = 2<em>n</em>，其中 <em>n</em> ∈ ℕ 为某个自然数}，也就是所有非负偶数的集合。

<a id="b13"></a>

一个函数的值域若等于其陪域，就称它为满射。例如，函数 <em>f</em> (<em>n</em>) = ⌊<em>n</em>/2⌋ 是从 ℕ 到 ℕ 的满射，因为 ℕ 中的每个元素都是 <em>f</em> 在某个自变量处的值。相反，函数 <em>f</em> (<em>n</em>) = 2<em>n</em> 不是从 ℕ 到 ℕ 的满射，因为 <em>f</em> 的自变量无论取何值，函数值都不可能是奇自然数。不过，函数 <em>f</em> (<em>n</em>) = 2<em>n</em> 是从自然数集到偶数集的满射。对于满射 <em>f</em> : <em>A</em> → <em>B</em>，有时也说它把 <em>A</em> 映满 <em>B</em>。说 <em>f</em> 是映满的，就是说它是满射。

<a id="b14"></a>

若给 <em>f</em> 不同的自变量就得到不同的函数值，即 <em>a</em> ≠ <em>a</em>′ 蕴含 <em>f</em> (<em>a</em>) ≠ <em>f</em> (<em>a</em>′)，就称函数 <em>f</em> : <em>A</em> → <em>B</em> 为单射。例如，函数 <em>f</em> (<em>n</em>) = 2<em>n</em> 是从 ℕ 到 ℕ 的单射，因为对每个偶数 <em>b</em>，定义域中至多有一个元素在 <em>f</em> 下的像是它，这个元素就是 <em>b</em>/2。函数 <em>f</em> (<em>n</em>) = ⌊<em>n</em>/2⌋ 不是单射，因为有两个自变量都能得到函数值 1，即 <em>f</em> (2) = 1 和 <em>f</em> (3) = 1。单射有时也称为一对一函数。

<a id="b15"></a>

函数 <em>f</em> : <em>A</em> → <em>B</em> 若既是单射又是满射，就称为双射。例如，函数 <em>f</em> (<em>n</em>) = (−1)<sup><em>n</em></sup>⌈<em>n</em>/2⌉ 是从 ℕ 到 ℤ 的双射

<a id="b16"></a>

$$
0→ 0,\allowbreak  1→ -1,\allowbreak  2→ 1,\allowbreak  3→ -2,\allowbreak  4→ 2,\allowbreak  ⋮
$$

<a id="b17"></a>

该函数是单射，因为 ℤ 中没有哪个元素是 ℕ 中多个元素的像。它也是满射，因为 ℤ 中的每个元素都是 ℕ 中某个元素的像。因此，该函数是双射。双射把定义域与陪域中的元素配对，所以有时也称为一一对应。从集合 <em>A</em> 到它自身的双射有时称为置换。

<a id="b18"></a>

当函数 <em>f</em> 是双射时，我们把它的反函数 <em>f</em><sup>−1</sup> 定义为

<a id="b19"></a>

<em>f</em> <sup>−1</sup>(<em>b</em>) = <em>a</em> 当且仅当 <em>f</em> (<em>a</em>) = <em>b</em>。

<a id="b20"></a>

例如，函数 <em>f</em> (<em>n</em>) = (−1)<sup><em>n</em></sup>⌈<em>n</em>/2⌉ 的反函数为

<a id="b21"></a>

$$
f^{-1}(m)=\begin{cases}2m&\text{若 }m\ge0,\\-2m-1&\text{若 }m<0.\end{cases}
$$

<a id="b22"></a>

### 练习

<a id="b23"></a>

<strong>B.3-1</strong> 设 <em>A</em> 和 <em>B</em> 是有限集，<em>f</em> : <em>A</em> → <em>B</em> 是一个函数。证明以下结论。

<a id="b24"></a>

a. 若 <em>f</em> 是单射，则 |<em>A</em>| ≤ |<em>B</em>|。

<a id="b25"></a>

b. 若 <em>f</em> 是满射，则 |<em>A</em>| ≥ |<em>B</em>|。

<a id="b26"></a>

<strong>B.3-2</strong> 当定义域和陪域均为集合 ℕ 时，函数 <em>f</em> (<em>x</em>) = <em>x</em> + 1 是双射吗？当定义域和陪域均为集合 ℤ 时，它是双射吗？

<a id="b27"></a>

<strong>B.3-3</strong> 给出二元关系的逆的一种自然定义，使得如果一个关系恰好是双射函数，那么它作为关系的逆就是它作为函数的反函数。

<a id="b28"></a>

★ B.3-4 给出一个从 ℤ 到 ℤ × ℤ 的双射。
