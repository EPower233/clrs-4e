# ★ 31.8 素性测试

原版第 1215–1229 页 · [English](../en/clrs-31-8.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 31.8 素数的测试 · 第 579 页

<a id="b0"></a>

本节介绍如何寻找大素数。我们先讨论素数的密度，再考察一种看似合理但不够完善的素性测试方法，最后介绍由 Miller 和 Rabin 提出的一种有效的随机化素性测试方法。

<a id="b1"></a>

### 素数的密度

<a id="b2"></a>

密码学等许多应用都需要寻找大的“随机”素数。幸运的是，大素数并不太稀少，因此可以反复测试适当大小的随机整数，直到找到一个素数。素数分布函数 <em>π</em>(<em>n</em>) 给出小于或等于 <em>n</em> 的素数个数。例如，<em>π</em>(10) = 4，因为小于或等于 10 的素数有 4 个，即 2、3、5 和 7。素数定理给出了 <em>π</em>(<em>n</em>) 的一个有用的近似值。

<a id="b3"></a>

> 定理 31.37（素数定理）

<a id="b4"></a>

$$
\lim_{n\to\infty}\frac{\pi(n)}{\frac{n}{\ln n}}=1.
$$

▪

<a id="b5"></a>

即使 <em>n</em> 很小，用 <em>n</em>/ln <em>n</em> 估计 <em>π</em>(<em>n</em>) 也相当准确。例如，当 <em>n</em> = 10<sup>9</sup> 时，<em>π</em>(<em>n</em>) = 50,847,534，而 <em>n</em>/ln <em>n</em> ≈ 48,254,942，误差不到 6%。（在数论学家眼里，10<sup>9</sup> 是个小数目。）

<a id="b6"></a>

随机选取整数 <em>n</em> 并判定它是否为素数的过程，其实就是一次伯努利试验（见 C.4 节）。根据素数定理，试验成功的概率，即 <em>n</em> 为素数的概率，约为 1/ln <em>n</em>。取得一次成功所需的试验次数服从几何分布，由第 1197 页的式 (C.36) 可知，试验次数的期望值约为 ln <em>n</em>。因此，要在 <em>n</em> 附近随机选取整数进行检验，找出一个与 <em>n</em> 等长的素数，预计需要检验约 ln <em>n</em> 个整数。例如，要找到一个 1024 位的素数，预计需对约 ln 2<sup>1024</sup> ≈ 710 个随机选取的 1024 位数做素性测试。（当然，只选奇数就能将这一数目减半。）

<a id="b7"></a>

本节余下的内容将介绍怎样判定一个很大的奇整数 <em>n</em> 是否为素数。为便于记述，设 <em>n</em> 的素因子分解为

<a id="b8"></a>

$$
n = p_{1}^{e_{1}} p_{2}^{e_{2}} \cdots  p_{r}^{e_{r}},\allowbreak
$$

<a id="b9"></a>

其中，<em>r</em> ≥ 1, <em>p</em><sub>1</sub>, <em>p</em><sub>2</sub>，…，<em>p</em><sub><em>r</em></sub> 是 <em>n</em> 的素因子，<em>e</em><sub>1</sub>, <em>e</em><sub>2</sub>，…，<em>e</em><sub><em>r</em></sub> 是正整数。整数 <em>n</em> 是素数当且仅当 <em>r</em> = 1 且 <em>e</em><sub>1</sub> = 1。

<a id="b10"></a>

One simple approach to the problem of testing for primality is <strong><em>trial division</em></strong>: try dividing <em>n</em> by each integer 2, 3, 5, 7, 9, …, ⌊√n⌋, skipping even integers greater than 2. We can conclude that <em>n</em> is prime if and only if none of the trial divisors divides <em>n</em>. Assuming that each trial division takes constant time, the worst-case running time is Θ(√n), which is exponential in the length of <em>n</em>. (Recall that if <em>n</em> is encoded in binary using <em>β</em> bits, then <em>β</em> = ⌈lg(<em>n</em> + 1)⌉, and so √n = Θ(2<sup>β/2</sup>).) Thus, trial division works well only if <em>n</em> is very small or happens to have a small prime factor. When it works, trial division has the advantage that it not only determines whether <em>n</em> is prime or composite, it also determines one of <em>n</em>’s prime factors if <em>n</em> is composite.

<a id="b11"></a>

本节着重讨论如何判定给定的数 <em>n</em> 是否为素数。如果 <em>n</em> 是合数，我们就不再考虑怎样把它分解为素因子的乘积。对一个数做素因子分解的计算代价很高。也许你会感到意外，判定一个给定的数是否为素数，竟然比在它是合数时求出其素因子分解容易得多。

<a id="b12"></a>

### 伪素性测试

<a id="b13"></a>

我们先介绍一种“几乎行得通”的素性测试方法。事实上，对许多实际应用而言，这种方法已经足够好。稍后我们会改进这个方法，消除其小小的缺陷。用 ℤ<sub>n</sub><sup>+</sup> 表示 ℤ<sub><em>n</em></sub> 中非零元素的集合，即

<a id="b14"></a>

$$
\mathbb{Z} _{n}^{+} = \{ 1,\allowbreak  2,\allowbreak  \ldots ,\allowbreak  n - 1\} .
$$

<a id="b15"></a>

如果 <em>n</em> 为素数，则 ℤ<sub>n</sub><sup>+</sup> = ℤ<sub>n</sub><sup>\*</sup>。

<a id="b16"></a>

如果 <em>n</em> 是合数且满足下式，就称 <em>n</em> 为以 a 为底的伪素数。

<a id="b17"></a>

$$
a^{n-1} = 1\quad (\bmod  n).\tag{31.39}
$$

<a id="b18"></a>

由费马定理（第 932 页的[定理 31.31](clrs-31-6.md#b10)）可知，若 <em>n</em> 为素数，则对 ℤ<sub>n</sub><sup>+</sup> 中每个 <em>a</em>，<em>n</em> 都满足式 (31.39)。因此，只要存在一个 a ∈ ℤ<sub>n</sub><sup>+</sup> 使得 <em>n</em> 不满足式 (31.39)，就能断定 <em>n</em> 是合数。令人意外的是，逆命题几乎也成立，因而可以根据这一准则得到一种近乎完美的素性测试。无须尝试 a ∈ ℤ<sub>n</sub><sup>+</sup> 的每一个值，只取 <em>a</em> = 2，检验 <em>n</em> 是否满足式 (31.39)。如果不满足，就返回 COMPOSITE，宣布 <em>n</em> 为合数。否则返回 PRIME，猜测 <em>n</em> 为素数（实际上只知道 <em>n</em> 要么是素数，要么是以 2 为底的伪素数）。

<a id="b19"></a>

下一页的过程 PSEUDOPRIME 就用这种方法来“检验”<em>n</em> 是否为素数。它调用 31.6 节的过程 MODULAR-EXPONENTIATION，并假设输入 <em>n</em> 是大于 2 的奇整数。这个过程可能出错，但只会犯一种错误。具体来说，如果它断定 <em>n</em> 是合数，这一结论就一定正确。如果它断定 <em>n</em> 是素数，那么只有在 <em>n</em> 是以 2 为底的伪素数时才会出错。

<a id="b20"></a>

PSEUDOPRIME 出错的频率有多高？低得出奇。在小于 10,000 的 <em>n</em> 值中，只有 22 个会使它出错，其中最小的 4 个是 341、561、645

<a id="b21"></a>

```
PSEUDOPRIME(n)
1  if MODULAR-EXPONENTIATION(2, n – 1, n) ≠ 1 (mod n)
2      return COMPOSITE   // 确定无疑
3  else return PRIME   // 但愿如此！
```

<a id="b22"></a>

和 1105。对于随机选取的一个 <em>β</em> 位数，当 <em>β</em> 趋于 ∞ 时，这个程序出错的概率趋于 0。这里我们不做证明。Pomerance [\[361\]](clrs-bibliography-351.md#b10) 对给定大小的以 2 为底的伪素数的个数给出了更精确的估计。据此可知，随机选取的一个 512 位数若被 PSEUDOPRIME 判为素数，则它是以 2 为底的伪素数的概率小于 10<sup>20</sup> 分之一。随机选取的一个 1024 位数若被判为素数，则它是以 2 为底的伪素数的概率小于 10<sup>41</sup> 分之一。因此，如果你只是想为某个应用找到一个大素数，那么在实际中，只管随机选取大数，直到有一个使 PSEUDOPRIME 返回 PRIME 为止，几乎不会出错。但如果待测素性的数并非随机选取，可能就需要更好的素性测试方法。我们将看到，只需再加一点巧思，引入一些随机性，就能得到一种对所有输入都有良好效果的素性测试方法。

<a id="b23"></a>

由于 PSEUDOPRIME 只针对 <em>a</em> = 2 检验式 (31.39)，你也许会想，只需再选一个底数，例如 <em>a</em> = 3，再检验一次式 (31.39)，就能消除所有错误。更进一步，还可以对更多的 <em>a</em> 值检验式 (31.39)。遗憾的是，即使检验多个 <em>a</em> 值也不能消除所有错误，因为存在一些称为 Carmichael 数的合数 <em>n</em>，它们对所有 a ∈ ℤ<sub>n</sub><sup>\*</sup> 都满足式 (31.39)。（当 gcd(<em>a</em>, <em>n</em>) &gt; 1，即 a ∉ ℤ<sub>n</sub><sup>\*</sup> 时，这个等式确实不成立，但如果 <em>n</em> 只有很大的素因子，要找到这样的 <em>a</em> 来证明 <em>n</em> 是合数就可能很难。）最小的 3 个 Carmichael 数为 561、1105 和 1729。Carmichael 数极其罕见。例如，小于 100,000,000 的只有 255 个。[练习 31.8-2](clrs-31-8.md#b99) 有助于解释它们为什么如此罕见。

<a id="b24"></a>

下面看看如何改进素性测试，使其不受卡迈克尔数的蒙骗。

<a id="b25"></a>

### Miller–Rabin 随机化素性测试

<a id="b26"></a>

Miller–Rabin 素性测试对简单的 PSEUDOPRIME 过程做了两处改动，克服了它的缺陷。

<a id="b27"></a>

- 随机选取若干个底数 <em>a</em> 逐一试验，不再只试一个底数。

<a id="b28"></a>

- 每次计算模幂时，在最后一系列平方运算中寻找模 <em>n</em> 下 1 的非平凡平方根。一旦找到，就停止并返回 COMPOSITE。31.6 节的[推论 31.35](clrs-31-6.md#b33) 为这样识别合数提供了依据。

<a id="b29"></a>

Miller-Rabin 素性测试的伪代码见过程 MILLER-RABIN 和 WITNESS。MILLER-RABIN 的输入 <em>n</em> &gt; 2 是待测素性的奇数，<em>s</em> 是要从 ℤ<sub>n</sub><sup>+</sup> 中随机选取并尝试的底数个数。代码使用第 129 页介绍的随机数生成器 RANDOM。RANDOM(2, <em>n</em> – 2) 返回随机选取的整数 <em>a</em>，满足 2 ≤ <em>a</em> ≤ <em>n</em> – 2。（这个取值范围避开了 <em>a</em> = ≥1 (mod <em>n</em>) 的情形。）调用辅助过程 WITNESS(<em>a</em>, <em>n</em>) 返回 TRUE 当且仅当 <em>a</em> 是 <em>n</em> 为合数的一个“证据”，也就是说，可以利用 <em>a</em> 证明 <em>n</em> 为合数（稍后会看到具体的证明方式）。PSEUDOPRIME 的基础是取 <em>a</em> = 2 时式 (31.39) 中的检验，WITNESS(<em>a</em>, <em>n</em>) 扩展了这一检验，效果也更好。

<a id="b30"></a>

先来了解 WITNESS 的工作原理，再看 Miller-Rabin 素性测试如何使用它。令 <em>n</em> – 1 = 2<sup><em>t</em></sup><em>u</em>，其中 <em>t</em> ≥ 1 且 <em>u</em> 为奇数。也就是说，<em>n</em> – 1 的二进制表示就是在奇数 <em>u</em> 的二进制表示后面恰好加上 <em>t</em> 个 0。因此，a<sup>n−1</sup> = (a<sup>u</sup>)<sup>2<sup>t</sup></sup>，计算 <em>a</em><sup><em>n</em>−1</sup> mod <em>n</em> 的一种方法是先计算 <em>a</em><sup><em>u</em></sup> mod <em>n</em>，再对结果连续做 <em>t</em> 次平方运算。

<a id="b31"></a>

```
MILLER-RABIN(n, s)   // n > 2 且为奇数
1  for j = 1 to s
2      a = RANDOM(2, n – 2)
3      if WITNESS(a, n)
4          return COMPOSITE   // 确定无疑
5  return PRIME   // 几乎必然
```

<a id="b32"></a>

```
WITNESS(a, n)
1  let t and u be such that t ≥ 1, u is odd, and n – 1 = 2^{t}u
2  x₀ = MODULAR-EXPONENTIATION(a, u, n)
3  for i = 1 to t
4      x_{i} = x_{i−1}² mod n
5      if x_{i} == 1 and x_{i–1} ≠ 1 and x_{i–1} ≠ n – 1
6          return TRUE   // 找到了 1 的一个非平凡平方根
7  if x_{t} ≠ 1
8      return TRUE   // 是合数，与 PSEUDOPRIME 中的情形相同
9  return FALSE
```

<a id="b33"></a>

这段 WITNESS 伪代码先在第 2 行计算 <em>x</em><sub>0</sub> = <em>a</em><sup><em>u</em></sup> mod <em>n</em>，再在第 3～6 行的 <strong>for</strong> 循环中对结果反复做 <em>t</em> 次平方运算，从而算出 <em>a</em><sup><em>n</em>–1</sup> mod <em>n</em>。对 <em>i</em> 用归纳法可知，所算得的值构成的序列 <em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>，…，<em>x</em><sub><em>t</em></sub> 对 <em>i</em> = 0, 1，…，<em>t</em> 满足等式 x<sub>i</sub> = a<sup>2<sup>i</sup>u</sup>，特别地，有 <em>x</em><sub><em>t</em></sub> = <em>a</em><sup><em>n</em>–1</sup> (mod <em>n</em>)。不过，第 4 行完成一次平方运算后，如果第 5～6 行检测到刚刚发现了 1 的一个非平凡平方根，循环就会提前终止。（稍后将解释这些检验。）此时，过程停止并返回 TRUE。如果为 <em>x</em><sub><em>t</em></sub> = <em>a</em><sup><em>n</em>–1</sup> (mod <em>n</em>) 算出的值不等于 1，第 7～8 行就返回 TRUE，正如 PSEUDOPRIME 过程在这种情况下返回 COMPOSITE 一样。如果第 6 行或第 8 行均未返回 TRUE，第 9 行就返回 FALSE。

<a id="b34"></a>

下面的引理证明了 WITNESS 的正确性。

<a id="b35"></a>

> 引理 31.38

<a id="b36"></a>

如果 WITNESS(<em>a</em>, <em>n</em>) 返回 TRUE，就能以 <em>a</em> 为见证，构造出 <em>n</em> 是合数的证明。

<a id="b37"></a>

证明 如果 WITNESS 从第 8 行返回 TRUE，那是因为第 7 行判定 <em>x</em><sub><em>t</em></sub> = <em>a</em><sup><em>n</em>–1</sup> mod <em>n</em> ≠ 1。然而，若 <em>n</em> 为素数，根据费马定理（[定理 31.31](clrs-31-6.md#b10)），对所有 a ∈ ℤ<sub>n</sub><sup>\*</sup> 都有 <em>a</em><sup><em>n</em>–1</sup> = 1 (mod <em>n</em>)。由于 <em>n</em> 为素数时 ℤ<sub>n</sub><sup>+</sup> = ℤ<sub>n</sub><sup>\*</sup>，费马定理也就表明对所有 a ∈ ℤ<sub>n</sub><sup>+</sup> 都有 <em>a</em><sup><em>n</em>–1</sup> = 1 (mod <em>n</em>)。因此，<em>n</em> 不可能是素数，式 <em>a</em><sup><em>n</em>–1</sup> mod <em>n</em> ≠ 1 证明了这一事实。

<a id="b38"></a>

如果 WITNESS 从第 6 行返回 TRUE，那么它就发现 <em>x</em><sub><em>i</em>–1</sub> 是 1 模 <em>n</em> 的一个非平凡平方根，因为 <em>x</em><sub><em>i</em>–1</sub> ≠ ±1 (mod <em>n</em>) 而 x<sub>i</sub> = x<sub>i−1</sub><sup>2</sup> = 1。第 934 页的[推论 31.35](clrs-31-6.md#b33) 指出，只有当 <em>n</em> 为合数时，1 模 <em>n</em> 才可能有非平凡平方根。因此，证明 <em>x</em><sub><em>i</em>–1</sub> 是 1 模 <em>n</em> 的非平凡平方根，就证明了 <em>n</em> 是合数。▪

<a id="b39"></a>

因此，如果调用 WITNESS(<em>a</em>, <em>n</em>) 返回 TRUE，那么 <em>n</em> 一定是合数，见证 <em>a</em> 连同过程返回 TRUE 的原因（从第 6 行还是第 8 行返回？）就构成了 <em>n</em> 是合数的证明。

<a id="b40"></a>

下面换个角度来看 WITNESS 的行为，考察它如何取决于序列 <em>X</em> = 〈<em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>, …, <em>x</em><sub><em>t</em></sub>〉。稍后分析 Miller–Rabin 素性测试的错误率时，这个角度会很有用。注意，如果对某个 0 ≤ <em>i</em> &lt; <em>t</em> 有 <em>x</em><sub><em>i</em></sub> = 1，WITNESS 可能就不会计算序列中的其余项。即使继续计算下去，<em>x</em><sub><em>i</em>+1</sub>, <em>x</em><sub><em>i</em>+2</sub>，…，<em>x</em><sub><em>t</em></sub> 的值也都会是 1，因此可以认为序列 <em>X</em> 中这些位置上的值全是 1。共有 4 种情况。1. <em>X</em> = 〈…, <em>d</em>〉，其中 <em>d</em> ≠ 1，即序列 <em>X</em> 不以 1 结尾。在第 8 行返回 TRUE，因为由费马定理可知，<em>a</em> 是 <em>n</em> 为合数的见证。

<a id="b41"></a>

2\. <em>X</em> = 〈1, 1, …, 1〉，即序列 <em>X</em> 全由 1 组成。返回 FALSE，因为 <em>a</em> 不能作为 <em>n</em> 为合数的见证。

<a id="b42"></a>

3\. <em>X</em> = 〈…, –1, 1, …, 1〉，即序列 <em>X</em> 以 1 结尾，且最后一个不等于 1 的项为 –1。返回 FALSE，因为 <em>a</em> 不能作为 <em>n</em> 为合数的见证。

<a id="b43"></a>

4\. <em>X</em> = 〈…, <em>d</em>, 1, …, 1〉，其中 <em>d</em> ≠ ±1。序列 <em>X</em> 以 1 结尾，但最后一个不等于 1 的数并非 –1。第 6 行返回 TRUE。由于 <em>d</em> 是 1 的非平凡平方根，<em>a</em> 是 <em>n</em> 为合数的见证。

<a id="b44"></a>

现在来看看米勒–拉宾素性测试如何使用 WITNESS 过程。和前面一样，假设 <em>n</em> 是大于 2 的奇整数。

<a id="b45"></a>

过程 MILLER-RABIN 以概率方式寻找 <em>n</em> 是合数的证明。主循环（从第 1 行开始）从 ℤ<sub>n</sub><sup>+</sup> 中除 1 和 <em>n</em> – 1 以外的数中，为 <em>a</em> 随机选取至多 <em>s</em> 个值（第 2 行）。如果选到的某个 <em>a</em> 值是 <em>n</em> 为合数的见证，MILLER-RABIN 就在第 4 行返回 COMPOSITE。由 WITNESS 的正确性可知，这样的结果总是正确的。如果 MILLER-RABIN 在 <em>s</em> 次试验中都没有找到见证，过程就假定没找到见证是因为见证不存在，因而认定 <em>n</em> 为素数。我们将看到，只要 <em>s</em> 足够大，这个结果就很可能是正确的。不过，过程为 <em>a</em> 随机选取 <em>s</em> 个值时仍有极小的概率运气不好，尽管没有找到见证，实际上却至少存在一个见证。

<a id="b46"></a>

为了说明 MILLER-RABIN 的运行过程，取 <em>n</em> 为卡迈克尔数 561，于是 <em>n</em> – 1 = 560 = 2<sup>4</sup> · 35, <em>t</em> = 4，<em>u</em> = 35。如果过程选择 <em>a</em> = 7 作为底数，那么从[图 31.4](clrs-31-6.md#b41)（[第 31.6 节](clrs-31-6.md)）中 <em>b</em> = 35 这一列可以看出，WITNESS 计算出 <em>x</em><sub>0</sub> = <em>a</em><sup>35</sup> = 241 (mod 561)。由 MODULAR-EXPONENTIATION 过程对参数 <em>b</em> 进行递归处理的方式可知，[图 31.4](clrs-31-6.md#b41) 的前四列对应于 560 的因子 2<sup>4</sup>，即 560 的二进制表示中最右边的四个 0，读取顺序为从右到左。于是 WITNESS 计算出序列 <em>X</em> = 〈241, 298, 166, 67, 1〉。接着，在最后一次平方运算中，由于 <em>a</em><sup>280</sup> = 67 (mod <em>n</em>) 且 (<em>a</em><sup>280</sup>)<sup>2</sup> = <em>a</em><sup>560</sup> = 1 (mod <em>n</em>)，WITNESS 发现 <em>a</em><sup>280</sup> 是 1 的一个非平凡平方根。因此，<em>a</em> = 7 是 <em>n</em> 为合数的见证，WITNESS(7, <em>n</em>) 返回 TRUE，MILLER-RABIN 返回 COMPOSITE。

<a id="b47"></a>

如果 <em>n</em> 是一个 <em>β</em> 位数，那么 MILLER-RABIN 需要执行 <em>O</em>(<em>sβ</em>) 次算术运算和 <em>O</em>(<em>sβ</em><sup>3</sup>) 次位运算，因为从渐近意义上看，其工作量至多相当于做 <em>s</em> 次模幂运算。

<a id="b48"></a>

### Miller–Rabin 素性测试的错误率

<a id="b49"></a>

如果 MILLER-RABIN 返回 PRIME，出错的可能性极小。不过，与 PSEUDOPRIME 不同，出错的可能性与 <em>n</em> 无关，这个过程没有特别不利的输入。出错的可能性取决于 <em>s</em> 的大小以及选择底数 <em>a</em> 时的“运气”。此外，由于每次检验都比单纯验证式 (31.39) 更严格，按常理推断，对于随机选取的整数 <em>n</em>，出错率应该很低。下面的定理给出了更精确的论证。

<a id="b50"></a>

> 定理 31.39

<a id="b51"></a>

若 <em>n</em> 是奇合数，则 <em>n</em> 为合数的见证至少有 (<em>n</em> – 1)/2 个。

<a id="b52"></a>

证明　我们将证明非见证的个数至多为 (<em>n</em> – 1)/2，定理即由此得证。

<a id="b53"></a>

我们先断言，任何非见证都必定属于 ℤ<sub>n</sub><sup>\*</sup>。为什么？考虑任意非见证 <em>a</em>。它必定满足 <em>a</em><sup><em>n</em>–1</sup> = 1 (mod <em>n</em>)，或等价地，<em>a</em> · <em>a</em><sup><em>n</em>−2</sup> = 1 (mod <em>n</em>)。因此方程 <em>ax</em> = 1 (mod <em>n</em>) 有解，即 <em>a</em><sup><em>n</em>−2</sup>。由第 924 页的[推论 31.21](clrs-31-4.md#b13)，gcd(<em>a</em>, <em>n</em>) | 1，从而 gcd(<em>a</em>, <em>n</em>) = 1。所以，<em>a</em> 属于 ℤ<sub>n</sub><sup>\*</sup>，所有非见证都属于 ℤ<sub>n</sub><sup>\*</sup>。

<a id="b54"></a>

为了完成证明，我们将说明所有非见证不仅都包含在 ℤ<sub>n</sub><sup>\*</sup> 中，还都包含在 ℤ<sub>n</sub><sup>\*</sup> 的某个真子群 <em>B</em> 中（回顾一下，若 <em>B</em> 是 ℤ<sub>n</sub><sup>\*</sup> 的子群，且 <em>B</em> 不等于 ℤ<sub>n</sub><sup>\*</sup>，就称 <em>B</em> 为 ℤ<sub>n</sub><sup>\*</sup> 的真子群）。于是，由第 921 页的[推论 31.16](clrs-31-3.md#b63)，有 |B| ≤ |ℤ<sub>n</sub><sup>\*</sup>|/2。由于 |ℤ<sub>n</sub><sup>\*</sup>| ≤ n − 1，可得 |<em>B</em>| ≤ (<em>n</em> – 1)/2。因此，如果所有非见证都包含在 ℤ<sub>n</sub><sup>\*</sup> 的某个真子群中，那么非见证的个数至多为 (<em>n</em> – 1)/2，因而见证的个数必定至少为 (<em>n</em> – 1)/2。

<a id="b55"></a>

为了找到 ℤ<sub>n</sub><sup>\*</sup> 中包含所有非见证的一个真子群 <em>B</em>，分两种情形讨论。

<a id="b56"></a>

情形 1　存在 x ∈ ℤ<sub>n</sub><sup>\*</sup>，使得

<a id="b57"></a>

$$
x^{n-1} \ne  1 (\bmod  n).
$$

<a id="b58"></a>

换言之，<em>n</em> 不是卡迈克尔数。如前所述，卡迈克尔数极其罕见，因此情况 1 更为常见（例如，随机选取 <em>n</em> 并对其进行素性测试时）。

<a id="b59"></a>

令 $B=\{b\in\mathbb Z_n^*:b^{n-1}=1$。由于 1 ∈ <em>B</em>，集合 <em>B</em> 必定非空。集合 <em>B</em> 在模 <em>n</em> 乘法下封闭，因此由[定理 31.14](clrs-31-3.md#b56) 可知，<em>B</em> 是 ℤ<sub>n</sub><sup>\*</sup> 的子群。由于非见证 <em>a</em> 满足 <em>a</em><sup><em>n</em>–1</sup> = 1 (mod <em>n</em>)，每个非见证都属于 <em>B</em>。又因为 x ∈ ℤ<sub>n</sub><sup>\*</sup> − B，所以 <em>B</em> 是 ℤ<sub>n</sub><sup>\*</sup> 的真子群。

<a id="b60"></a>

情形 2　对所有 x ∈ ℤ<sub>n</sub><sup>\*</sup>，都有

<a id="b61"></a>

$$
x^{n-1} = 1\quad (\bmod  n).\tag{31.40}
$$

<a id="b62"></a>

换言之，<em>n</em> 是卡迈克尔数。这种情况在实践中极其罕见。不过，我们马上就会看到，与伪素性测试不同，米勒–拉宾测试可以高效地判定卡迈克尔数是合数。

<a id="b63"></a>

在这种情形下，<em>n</em> 不可能是素数的幂。为了说明这一点，反设 <em>n</em> = <em>p</em><sup><em>e</em></sup>，其中 <em>p</em> 是素数，<em>e</em> &gt; 1。下面导出矛盾。由于已假定 <em>n</em> 是奇数，<em>p</em> 也必为奇数。由第 933 页的[定理 31.32](clrs-31-6.md#b16) 可知，ℤ<sub>n</sub><sup>\*</sup> 是循环群，含有一个生成元 <em>g</em>，使得 ord<sub>n</sub>(g) = |ℤ<sub>n</sub><sup>\*</sup>| = ϕ(n) = p<sup>e</sup>(1 − 1/p) = (p − 1)p<sup>e−1</sup>。（<em>ϕ</em>(<em>n</em>) 的公式来自第 920 页的式 (31.21)。）由式 (31.40) 得 <em>g</em><sup><em>n</em>–1</sup> = 1 (mod <em>n</em>)。于是根据离散对数定理（第 933 页的[定理 31.33](clrs-31-6.md#b19)，取 <em>y</em> = 0）可知 <em>n</em> – 1 = 0 (mod ϕ (<em>n</em>))，或写作

<a id="b64"></a>

$$
(p - 1)p^{e-1} | p^{e} - 1 .
$$

<a id="b65"></a>

当 <em>e</em> &gt; 1 时，这就产生了矛盾，因为 (<em>p</em> – 1)<em>p</em><sup><em>e</em>−1</sup> 能被素数 <em>p</em> 整除，而 <em>p</em><sup><em>e</em></sup> – 1 不能。因此 <em>n</em> 不是素数的幂。

<a id="b66"></a>

由于奇合数 <em>n</em> 不是素数的幂，可以将它分解为乘积 <em>n</em><sub>1</sub><em>n</em><sub>2</sub>，其中 <em>n</em><sub>1</sub> 和 <em>n</em><sub>2</sub> 是两个大于 1 且互素的奇数。（<em>n</em> 可能有多种分解方式，任选一种即可。例如，若 n = p<sub>1</sub><sup>e<sub>1</sub></sup> p<sub>2</sub><sup>e<sub>2</sub></sup> ⋯ p<sub>r</sub><sup>e<sub>r</sub></sup>，就可以取 n<sub>1</sub> = p<sub>1</sub><sup>e<sub>1</sub></sup> 和 n<sub>2</sub> = p<sub>2</sub><sup>e<sub>2</sub></sup> p<sub>3</sub><sup>e<sub>3</sub></sup> ⋯ p<sub>r</sub><sup>e<sub>r</sub></sup>。）

<a id="b67"></a>

回顾一下，<em>t</em> 和 <em>u</em> 满足 <em>n</em> – 1 = 2<sup><em>t</em></sup><em>u</em>，其中 <em>t</em> ≥ 1 且 <em>u</em> 为奇数。对于输入 <em>a</em>，过程 WITNESS 计算序列

<a id="b68"></a>

$$
X = \langle a^{u},\allowbreak  a^{2u},\allowbreak  a^{2^{2}u},\allowbreak  \ldots ,\allowbreak  a^{2^{t}u}\rangle
$$

<a id="b69"></a>

其中所有计算都在模 <em>n</em> 下进行。

<a id="b70"></a>

若整数对 (<em>v</em>, <em>j</em>) 满足 v ∈ ℤ<sub>n</sub><sup>\*</sup>, j ∈ {0, 1, …, t}，且满足下式，就称它为可接受的整数对

<a id="b71"></a>

$$
v^{2^{j}u} = -1\quad (\bmod  n).
$$

<a id="b72"></a>

由于 <em>u</em> 是奇数，可接受的整数对必定存在。选取 <em>v</em> = <em>n</em> – 1 和 <em>j</em> = 0，令 <em>u</em> = 2<em>k</em> + 1，于是 v<sup>2<sup>j</sup>u</sup> = (n − 1)<sup>u</sup> = (n − 1)<sup>2k+1</sup>。将这个数对 <em>n</em> 取模，得到 (<em>n</em> – 1)<sup>2<em>k</em>+1</sup> = (<em>n</em> – 1)<sup>2<em>k</em></sup> · (<em>n</em> – 1) = (–1)<sup>2<em>k</em></sup> · –1 = −1 (mod <em>n</em>)。因此，(<em>n</em> – 1, 0) 是可接受的整数对。现在选取尽可能大的 <em>j</em>，使得存在可接受的整数对 (<em>v</em>, <em>j</em>)，并固定一个 <em>v</em>，使得 (<em>v</em>, <em>j</em>) 是可接受的整数对。令

<a id="b73"></a>

$$
B = \{ x \in  \mathbb{Z} _{n}^{*} : x^{2^{j}u} = ±1\quad (\bmod  n)\} .
$$

<a id="b74"></a>

由于 <em>B</em> 在模 <em>n</em> 乘法下封闭，因此它是 ℤ<sub>n</sub><sup>\*</sup> 的子群。于是，由第 921 页的[定理 31.15](clrs-31-3.md#b60) 可知，|<em>B</em>| 整除 |ℤ<sub>n</sub><sup>\*</sup>|。每个非见证都必定属于 <em>B</em>，因为由 <em>j</em> 的最大性可知，非见证产生的序列 <em>X</em> 要么全为 1，要么至迟在第 <em>j</em> 个位置就出现 –1。（若 (<em>a</em>, <em>j</em>′) 是可接受的整数对，其中 <em>a</em> 是非见证，则根据 <em>j</em> 的选取方式，必有 <em>j</em>′ ≤ <em>j</em>。）

<a id="b75"></a>

现在我们利用 <em>v</em> 的存在性来证明存在 w ∈ ℤ<sub>n</sub><sup>\*</sup> − B，进而说明 <em>B</em> 是 ℤ<sub>n</sub><sup>\*</sup> 的真子群。由于 v<sup>2<sup>j</sup>u</sup> = −1  (mod n)，根据中国剩余定理的[推论 31.29](clrs-31-5.md#b26)，还有 v<sup>2<sup>j</sup>u</sup> = −1  (mod n<sub>1</sub>)。由[推论 31.28](clrs-31-5.md#b22)，存在一个 <em>w</em> 同时满足以下方程

<a id="b76"></a>

$$
\begin{aligned}w &= v (\bmod  n_{1}),\allowbreak\\w &= 1 (\bmod  n_{2}).\end{aligned}
$$

<a id="b77"></a>

因此，

<a id="b78"></a>

$$
\begin{aligned}w^{2^{j}u} &= -1\quad (\bmod  n_{1}),\allowbreak\\w^{2^{j}u} &= 1\quad (\bmod  n_{2}).\end{aligned}
$$

<a id="b79"></a>

根据[推论 31.29](clrs-31-5.md#b26)，w<sup>2<sup>j</sup>u</sup> ≠ 1 蕴含 w<sup>2<sup>j</sup>u</sup> ≠ 1，w<sup>2<sup>j</sup>u</sup> ≠ −1 也蕴含 w<sup>2<sup>j</sup>u</sup> ≠ −1  (mod n)。因此可以断定 w<sup>2<sup>j</sup>u</sup> ≠ ±1  (mod n)，从而 <em>w</em> ∉ <em>B</em>。

<a id="b80"></a>

还需证明 w ∈ ℤ<sub>n</sub><sup>\*</sup>。我们先分别在模 <em>n</em><sub>1</sub> 和模 <em>n</em><sub>2</sub> 的意义下讨论。考虑模 <em>n</em><sub>1</sub> 的情形，由于 v ∈ ℤ<sub>n</sub><sup>\*</sup>，有 gcd(<em>v</em>, <em>n</em>) = 1。此外，还有 gcd(<em>v</em>, <em>n</em><sub>1</sub>) = 1，因为若 <em>v</em> 与 <em>n</em> 没有大于 1 的公因子，它与 <em>n</em><sub>1</sub> 当然也没有大于 1 的公因子。由于 <em>w</em> = <em>v</em> (mod <em>n</em><sub>1</sub>)，可知 gcd(<em>w</em>, <em>n</em><sub>1</sub>) = 1。考虑模 <em>n</em><sub>2</sub> 的情形，根据[练习 31.2-3](clrs-31-2.md#b55)，由 <em>w</em> = 1 (mod <em>n</em><sub>2</sub>) 可得 gcd(<em>w</em>, <em>n</em><sub>2</sub>) = 1。由于 gcd(<em>w</em>, <em>n</em><sub>1</sub>) = 1 且 gcd(<em>w</em>, <em>n</em><sub>2</sub>) = 1，根据第 908 页的[定理 31.6](clrs-31-1.md#b51) 可得 gcd(<em>w</em>, <em>n</em><sub>1</sub><em>n</em><sub>2</sub>) = gcd(<em>w</em>, <em>n</em>) = 1。即 w ∈ ℤ<sub>n</sub><sup>\*</sup>。

<a id="b81"></a>

因此，w ∈ ℤ<sub>n</sub><sup>\*</sup> − B。由此可知，在情形 2 中，包含所有非见证的 <em>B</em> 是 ℤ<sub>n</sub><sup>\*</sup> 的真子群，因而其大小至多为 (<em>n</em> – 1)/2。

<a id="b82"></a>

无论在哪种情况下，<em>n</em> 为合数的见证都至少有 (<em>n</em> – 1)/2 个。▪

<a id="b83"></a>

> 定理 31.40

<a id="b84"></a>

对任意奇整数 <em>n</em> &gt; 2 和正整数 <em>s</em>，MILLER-RABIN(<em>n</em>, <em>s</em>) 出错的概率至多为 2<sup>–<em>s</em></sup>。

<a id="b85"></a>

证明　由[定理 31.39](clrs-31-8.md#b50) 可知，若 <em>n</em> 为合数，则 MILLER-RABIN 第 1～4 行的 <strong>for</strong> 循环每执行一次，发现 <em>n</em> 为合数的见证的概率就至少为 1/2。只有当 MILLER-RABIN 运气极差，在主循环的 <em>s</em> 次迭代中每次都未能发现 <em>n</em> 为合数的见证时，才会出错。一连串试验都没发现见证的概率至多为 2<sup>–<em>s</em></sup>。▪

<a id="b86"></a>

如果 <em>n</em> 为素数，MILLER-RABIN 总是报告 PRIME。如果 <em>n</em> 为合数，MILLER-RABIN 报告 PRIME 的概率至多为 2<sup>−<em>s</em></sup>。

<a id="b87"></a>

不过，将 MILLER-RABIN 应用于随机选出的大整数 <em>n</em> 时，为了正确解读 MILLER-RABIN 的结果，还须考虑 <em>n</em> 为素数的先验概率。假设固定位数 <em>β</em>，随机选取一个 <em>β</em> 位整数 <em>n</em> 进行素性测试，于是 <em>β</em> ≈ lg <em>n</em> ≈ 1.443 ln <em>n</em>。用 <em>A</em> 表示 <em>n</em> 为素数这一事件。由素数定理（[定理 31.37](clrs-31-8.md#b3)）可知，<em>n</em> 为素数的概率近似为

<a id="b88"></a>

$$
\Pr \{ A\} ≈ \frac{1}{\ln n}
$$



$$
≈ \frac{1.443}{\beta} .
$$

<a id="b89"></a>

现在令 <em>B</em> 表示 MILLER-RABIN 返回 PRIME 这一事件。我们有 Pr{B̅ | A} = 0（或等价地，Pr{<em>B</em> | <em>A</em>} = 1）和 Pr{B | A̅} ≤ 2<sup>−s</sup>（或等价地，Pr{B̅ | A̅} &gt; 1 − 2<sup>−s</sup>）。

<a id="b90"></a>

那么，已知 MILLER-RABIN 返回了 PRIME，<em>n</em> 为素数的概率 Pr{<em>A</em> | <em>B</em>} 是多少呢？利用贝叶斯定理的另一种形式（第 1189 页的式 (C.20)），并作近似 Pr{B | A̅} by 2<sup>−s</sup>，可得

<a id="b91"></a>

$$
\begin{aligned}\Pr\{A\mid B\}&=\frac{\Pr\{A\}\Pr\{B\mid A\}}{\Pr\{A\}\Pr\{B\mid A\}+\Pr\{\overline A\}\Pr\{B\mid\overline A\}}\\&\approx\frac{\left(\frac{1}{\ln n}\right)\cdot1}{\left(\frac{1}{\ln n}\right)\cdot1+\left(1-\frac{1}{\ln n}\right)\cdot2^{-s}}\\&\approx\frac1{1+2^{-s}(\ln n-1)}.\end{aligned}
$$

<a id="b92"></a>

只有当 <em>s</em> 超过 lg(ln <em>n</em> – 1) 时，这个概率才会超过 1/2。直观地说，开始时需要进行这么多次试验，未能找到 <em>n</em> 为合数的见证所带来的信心才足以抵消先验概率偏向于 <em>n</em> 为合数的影响。对于一个位数为 <em>β</em> = 1024 的数，这一初步检验大约需要

<a id="b93"></a>

$$
\lg (\ln n - 1) ≈ \lg \left(\frac{\beta}{1.443}\right)
$$



$$
≈ 9
$$

<a id="b94"></a>

次试验。无论如何，取 <em>s</em> = 50 应该足以满足几乎所有能想到的应用需求。

<a id="b95"></a>

事实上，情况要好得多。如果你想通过对随机选取的大奇数应用 MILLER-RABIN 来寻找大素数，那么即使 <em>s</em> 取一个较小的值（例如 3），也不大可能得到错误的结果，这里不加证明。原因在于，对于随机选取的奇合数 <em>n</em>，<em>n</em> 为合数的非见证的期望个数很可能远小于 (<em>n</em> – 1)/2。

<a id="b96"></a>

不过，如果整数 <em>n</em> 并非随机选取，那么利用[定理 31.39](clrs-31-8.md#b50) 的一个改进版本，最多也只能证明非见证的个数不超过 (<em>n</em> – 1)/4。而且确实存在这样的整数 <em>n</em>，其非见证的个数恰为 (<em>n</em> – 1)/4。

<a id="b97"></a>

### 练习

<a id="b98"></a>

<strong>31.8-1</strong> 证明，若奇整数 <em>n</em> &gt; 1 既不是素数也不是素数的幂，则在模 <em>n</em> 下，1 存在非平凡平方根。

<a id="b99"></a>

★ 31.8-2 可以把欧拉定理（[定理 31.30](clrs-31-6.md#b7)）稍加增强，写成如下形式

<a id="b100"></a>

$$
a^{\lambda (n)} = 1\quad (\bmod  n) \mathrm{for} \mathrm{all} a \in  \mathbb{Z} _{n}^{*},\allowbreak
$$

<a id="b101"></a>

其中 n = p<sub>1</sub><sup>e<sub>1</sub></sup> ⋯ p<sub>r</sub><sup>e<sub>r</sub></sup>，且 λ(<em>n</em>) 定义如下

<a id="b102"></a>

$$
\lambda (n) = \mathrm{lcm}(\phi (p_{1}^{e_{1}}),\allowbreak  \ldots ,\allowbreak  \phi (p_{r}^{e_{r}})).
$$

<a id="b103"></a>

证明 <em>λ</em>(<em>n</em>) | <em>ϕ</em>(<em>n</em>)。若 <em>λ</em>(<em>n</em>) | <em>n</em> – 1，则合数 <em>n</em> 是卡迈克尔数。最小的卡迈克尔数是 561 = 3 · 11 · 17，此时 <em>λ</em>(<em>n</em>) = 1 cm(2, 10, 16) = 80，它整除 560。证明卡迈克尔数必定既“无平方因子”（不能被任何素数的平方整除），又是至少三个素数的乘积。（正因如此，卡迈克尔数并不常见。）

<a id="b104"></a>

<strong>31.8-3</strong> Prove that if <em>x</em> is a nontrivial square root of 1, modulo <em>n</em>, then gcd(<em>x</em> − 1, <em>n</em>) and gcd(<em>x</em> + 1, <em>n</em>) are both nontrivial divisors of <em>n</em>.
