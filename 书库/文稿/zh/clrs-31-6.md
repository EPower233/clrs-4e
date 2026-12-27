# 31.6 元素的幂

原版第 1201–1206 页 · [English](../en/clrs-31-6.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 31.6 元素的幂](../../references/clrs.pdf#page=572)

<a id="b0"></a>

除了考察给定元素 <em>a</em> 模 <em>n</em> 的各个倍数，我们还常常考察 <em>a</em> 模 <em>n</em> 的幂序列，其中 a ∈ ℤ<sub>n</sub><sup>\*</sup>，即

<a id="b1"></a>

<em>a</em><sup>0</sup>, <em>a</em><sup>1</sup>, <em>a</em><sup>2</sup>, <em>a</em><sup>3</sup>, …,

<a id="b2"></a>

各项都对 <em>n</em> 取模。若从 0 开始编号，这个序列的第 0 项为 <em>a</em><sup>0</sup> mod <em>n</em> = 1，第 <em>i</em> 项为 <em>a</em><sup><em>i</em></sup> mod <em>n</em>。例如，3 模 7 的各次幂为

<a id="b3"></a>

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | ⋯ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3<sup>i</sup> mod 7 | 1 | 3 | 2 | 6 | 4 | 5 | 1 | 3 | 2 | 6 | 4 | 5 | ⋯ |

<a id="b4"></a>

而 2 模 7 的各次幂为

<a id="b5"></a>

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | ⋯ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2<sup>i</sup> mod 7 | 1 | 2 | 4 | 1 | 2 | 4 | 1 | 2 | 4 | 1 | 2 | 4 | ⋯ |

<a id="b6"></a>

本节用 〈<em>a</em>〉 表示 ℤ<sub>n</sub><sup>\*</sup> 中由 <em>a</em> 通过反复相乘生成的子群，用 ord<sub><em>n</em></sub>(<em>a</em>)（读作“<em>a</em> 模 <em>n</em> 的阶”）表示 <em>a</em> 在 ℤ<sub>n</sub><sup>\*</sup> 中的阶。例如，在 ℤ<sub>7</sub><sup>\*</sup> 中，〈2〉 = {1, 2, 4}，且 ord<sub>7</sub>(2) = 3。根据欧拉函数 <em>ϕ</em>(<em>n</em>) 定义为 ℤ<sub>n</sub><sup>\*</sup> 的大小（见[第 31.3 节](clrs-31-3.md)），现在将[推论 31.19](clrs-31-3.md#b85) 用 ℤ<sub>n</sub><sup>\*</sup> 的记号改写，得到欧拉定理，再将它用于 ℤ<sub>p</sub><sup>\*</sup>（其中 <em>p</em> 是素数）这一特例，就得到费马定理。

<a id="b7"></a>

> 定理 31.30（欧拉定理）

<a id="b8"></a>

对于任意整数 <em>n</em> &gt; 1，

<a id="b9"></a>

a<sup>ϕ(n)</sup> = 1 (mod n) for all a ∈ ℤ<sub>n</sub><sup>\*</sup>. ▪

<a id="b10"></a>

> 定理 31.31（费马小定理）

<a id="b11"></a>

若 <em>p</em> 为素数，则

<a id="b12"></a>

a<sup>p−1</sup> = 1 (mod p) for all a ∈ ℤ<sub>p</sub><sup>\*</sup>.

<a id="b13"></a>

证明　若 <em>p</em> 为素数，则由式 (31.22), <em>ϕ</em>(<em>p</em>) = <em>p</em> – 1。▪

<a id="b14"></a>

由于 0 ∉ ℤ<sub>p</sub><sup>\*</sup>，费马定理适用于 ℤ<sub><em>p</em></sub> 中除 0 以外的所有元素。不过，如果 <em>p</em> 为素数，则对所有 <em>a</em> ∈ ℤ<sub><em>p</em></sub> 都有 <em>a</em><sup><em>p</em></sup> = <em>a</em> (mod <em>p</em>)。

<a id="b15"></a>

如果 ord<sub>n</sub>(g) = |ℤ<sub>n</sub><sup>\*</sup>|，那么 ℤ<sub>n</sub><sup>\*</sup> 中每个元素都是 <em>g</em> 模 <em>n</em> 的某个幂，称 <em>g</em> 为 ℤ<sub>n</sub><sup>\*</sup> 的原根或生成元。例如，3 是模 7 的原根，而 2 不是模 7 的原根。如果 ℤ<sub>n</sub><sup>\*</sup> 有原根，那么群 ℤ<sub>n</sub><sup>\*</sup> 是循环群。下面的定理由 Niven 和 Zuckerman [\[345\]](clrs-bibliography-301.md#b44) 给出了证明，这里从略。

<a id="b16"></a>

> 定理 31.32

<a id="b17"></a>

使 ℤ<sub>n</sub><sup>\*</sup> 成为循环群的整数 <em>n</em> &gt; 1 的所有可能取值为 2、4, <em>p</em><sup><em>e</em></sup> 和 2<em>p</em><sup><em>e</em></sup>，其中 <em>p</em> &gt; 2 可取任意满足此条件的素数，<em>e</em> 可取任意正整数。▪

<a id="b18"></a>

如果 <em>g</em> 是 ℤ<sub>n</sub><sup>\*</sup> 的一个原根，<em>a</em> 是 ℤ<sub>n</sub><sup>\*</sup> 的任意元素，那么存在 <em>z</em> 使得 <em>g</em><sup><em>z</em></sup> = <em>a</em> (mod <em>n</em>)。称这个 <em>z</em> 为 <em>a</em> 模 <em>n</em> 以 <em>g</em> 为底的离散对数或指标。将这个值记为 ind<sub><em>n</em>,<em>g</em></sub>(<em>a</em>)。

<a id="b19"></a>

> 定理 31.33（离散对数定理）

<a id="b20"></a>

如果 <em>g</em> 是 ℤ<sub>n</sub><sup>\*</sup> 的一个原根，那么等式 <em>g</em><sup><em>x</em></sup> = <em>g</em><sup><em>y</em></sup> (mod <em>n</em>) 成立当且仅当等式 <em>x</em> = <em>y</em> (mod <em>ϕ</em>(<em>n</em>)) 成立。

<a id="b21"></a>

证明　先假设 <em>x</em> = <em>y</em> (mod <em>ϕ</em>(<em>n</em>))。于是，对某个整数 <em>k</em> 有 <em>x</em> = <em>y</em> + <em>kϕ</em>(<em>n</em>)，因而

<a id="b22"></a>

<em>g</em><sup><em>x</em></sup> = <em>g</em><sup><em>y</em>+<em>kϕ</em>(<em>n</em>)</sup> (mod <em>n</em>) <br> = <em>g</em><sup><em>y</em></sup> · (<em>g</em><sup><em>ϕ</em>(<em>n</em>)</sup>)<sup><em>k</em></sup> (mod <em>n</em>) <br> = <em>g</em><sup><em>y</em></sup> · 1<sup><em>k</em></sup> (mod <em>n</em>) （由欧拉定理）<br> = <em>g</em><sup><em>y</em></sup> (mod <em>n</em>)。

<a id="b23"></a>

反过来，假设 <em>g</em><sup><em>x</em></sup> = <em>g</em><sup><em>y</em></sup> (mod <em>n</em>)。由于 <em>g</em> 的幂序列生成 〈<em>g</em>〉 中的每一个元素，且 |〈<em>g</em>〉| = <em>ϕ</em>(<em>n</em>)，由[推论 31.18](clrs-31-3.md#b82) 可知，<em>g</em> 的幂序列是周期性的，周期为 <em>ϕ</em>(<em>n</em>)。因此，若 <em>g</em><sup><em>x</em></sup> = <em>g</em><sup><em>y</em></sup> (mod <em>n</em>)，则必有 <em>x</em> = <em>y</em> (mod <em>ϕ</em>(<em>n</em>))。▪

<a id="b24"></a>

现在将注意力转向以素数幂为模时 1 的平方根。以下性质将有助于论证[第 31.8 节](clrs-31-8.md)的素性测试算法的正确性。

<a id="b25"></a>

> 定理 31.34

<a id="b26"></a>

若 <em>p</em> 为奇素数且 <em>e</em> ≥ 1，则方程

<a id="b27"></a>

x<sup>2</sup> = 1 (mod p<sup>e</sup>)  (31.33)

<a id="b28"></a>

只有两个解，即 <em>x</em> = 1 和 <em>x</em> = −1。

<a id="b29"></a>

证明　根据[练习 31.6-2](clrs-31-6.md#b47)，方程 (31.33) 等价于

<a id="b30"></a>

<em>p</em><sup><em>e</em></sup> | (<em>x</em> − 1)(<em>x</em> + 1).

<a id="b31"></a>

由于 <em>p</em> &gt; 2，<em>p</em> | (<em>x</em> − 1) 和 <em>p</em> | (<em>x</em> + 1) 可以有一个成立，但不能同时成立。（否则，由性质 (31.3), <em>p</em> 也会整除它们的差 (<em>x</em> + 1) – (<em>x</em> − 1) = 2。）若 <em>p</em> ∤ (<em>x</em> – 1)，则 gcd(<em>p</em><sup><em>e</em></sup>, <em>x</em> − 1) = 1，由[推论 31.5](clrs-31-1.md#b46) 可得 <em>p</em><sup><em>e</em></sup> | (<em>x</em> + 1)，即 <em>x</em> = −1 (mod <em>p</em><sup><em>e</em></sup>)。对称地，若 <em>p</em> ∤ (<em>x</em> + 1)，则 gcd(<em>p</em><sup><em>e</em></sup>, <em>x</em> + 1) = 1，由[推论 31.5](clrs-31-1.md#b46) 可知 <em>p</em><sup><em>e</em></sup> | (<em>x</em> − 1)，因而 <em>x</em> = 1 (mod <em>p</em><sup><em>e</em></sup>)。因此，要么 <em>x</em> = −1 (mod <em>p</em><sup><em>e</em></sup>)，要么 <em>x</em> = 1 (mod <em>p</em><sup><em>e</em></sup>)。▪

<a id="b32"></a>

若数 <em>x</em> 满足方程 <em>x</em><sup>2</sup> = 1 (mod <em>n</em>)，但 <em>x</em> 模 <em>n</em> 与 1 和 −1 这两个“平凡”平方根都不同余，就称它是 1 模 n 的非平凡平方根。例如，6 是 1 模 35 的一个非平凡平方根。[第 31.8 节](clrs-31-8.md)将利用下面这个[定理 31.34](clrs-31-6.md#b25) 的推论来证明 Miller-Rabin 素性测试过程的正确性。

<a id="b33"></a>

> 推论 31.35

<a id="b34"></a>

若存在 1 模 <em>n</em> 的非平凡平方根，则 <em>n</em> 为合数。

<a id="b35"></a>

证明　由[定理 31.34](clrs-31-6.md#b25) 的逆否命题可知，若存在 1 模 <em>n</em> 的非平凡平方根，则 <em>n</em> 既不可能是奇素数，也不可能是奇素数的幂。<em>n</em> 也不可能是 2，因为若 <em>x</em><sup>2</sup> = 1 (mod 2)，则 <em>x</em> = 1 (mod 2)，因而 1 模 2 的所有平方根都是平凡的。因此，<em>n</em> 不可能是素数。最后，要使 1 的非平凡平方根存在，必定有 <em>n</em> &gt; 1。所以 <em>n</em> 必为合数。▪

<a id="b36"></a>

### 用反复平方法求幂

<a id="b37"></a>

数论计算中的一种常见运算是求一个数的幂对另一个数取模的结果，也称为模幂运算。更确切地说，我们希望找到一种高效计算 <em>a</em><sup><em>b</em></sup> mod <em>n</em> 的方法，其中 <em>a</em> 和 <em>b</em> 是非负整数，<em>n</em> 是正整数。模幂运算是许多素性测试过程和 RSA 公钥密码体制中的基本运算。反复平方法可以高效地解决这个问题。

<a id="b38"></a>

反复平方法基于以下公式，用来计算非负整数 <em>a</em> 和 <em>b</em> 所确定的幂 <em>a</em><sup><em>b</em></sup>

<a id="b39"></a>

$$
a^b=\begin{cases}1&\text{若 }b=0,\\(a^{b/2})^2&\text{若 }b>0\text{ 且 }b\text{ 为偶数},\\a\cdot a^{b-1}&\text{若 }b>0\text{ 且 }b\text{ 为奇数}.\end{cases}\tag{31.34}
$$

<a id="b40"></a>

最后一种情形，即 <em>b</em> 为奇数时，可以归约为前两种情形之一，因为若 <em>b</em> 为奇数，<em>b</em> − 1 就是偶数。下一页的递归过程 MODULAR-EXPONENTIATION 使用式 (31.34) 计算 <em>a</em><sup><em>b</em></sup> mod <em>n</em>，但所有计算都在模 <em>n</em> 的意义下进行。“反复平方”这个名称来自第 5 行对中间结果 <em>d</em> = <em>a</em><sup><em>b</em>/2</sup> 求平方的操作。[图 31.4](clrs-31-6.md#b41) 展示了调用 MODULAR-EXPONENTIATION(7,560,561) 时，参数 <em>b</em> 和局部变量 <em>d</em> 在每层递归中的值以及该层的返回值。此次调用返回的结果是 1。

<a id="b41"></a>

| b | 560 | 280 | 140 | 70 | 35 | 34 | 17 | 16 | 8 | 4 | 2 | 1 | 0 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| d | 67 | 166 | 298 | 241 | 355 | 160 | 103 | 526 | 157 | 49 | 7 | 1 | – |
| 返回值 | 1 | 67 | 166 | 298 | 241 | 355 | 160 | 103 | 526 | 157 | 49 | 7 | 1 |

<a id="b42"></a>

<strong>[图 31.4](clrs-31-6.md#b41)</strong> 以 <em>a</em> = 7, <em>b</em> = 560 和 <em>n</em> = 561 为参数值调用 MODULAR-EXPONENTIATION 时，各次递归调用中的参数 <em>b</em>、局部变量 <em>d</em> 的值以及返回值。每次递归调用返回的值都直接赋给 <em>d</em>。以 <em>a</em> = 7, <em>b</em> = 560 和 <em>n</em> = 561 为参数值进行调用的结果为 1。

<a id="b43"></a>

```
MODULAR-EXPONENTIATION(a, b, n)
1  if b == 0
2      return 1
3  elseif b mod 2 == 0
4      d = MODULAR-EXPONENTIATION(a, b/2, n)   // b 为偶数
5      return (d · d) mod n
6  else d = MODULAR-EXPONENTIATION(a, b − 1, n)   // b 为奇数
7      return (a · d) mod n
```

<a id="b44"></a>

递归调用的总次数取决于 <em>b</em> 的位数和各位的值。假设 <em>b</em> &gt; 0，且 <em>b</em> 的最高有效位为 1。每个 0 产生一次递归调用（第 4 行），每个 1 产生两次递归调用（先在第 6 行调用一次，接着在第 4 行再调用一次，因为若 <em>b</em> 为奇数，则 <em>b</em> − 1 为偶数）。若输入 <em>a</em>, <em>b</em> 和 <em>n</em> 都是 <em>β</em> 位数，则递归调用总次数介于 <em>β</em> 和 2<em>β</em> − 1 之间，所需算术运算的总次数为 <em>O</em>(<em>β</em>)，所需位运算的总次数为 <em>O</em>(<em>β</em><sup>3</sup>)。

<a id="b45"></a>

### 练习

<a id="b46"></a>

<strong>31.6-1</strong> 列表给出 ℤ<sub>11</sub><sup>\*</sup> 中每个元素的阶。选出最小的原根 <em>g</em>，计算并列表给出所有 x ∈ ℤ<sub>11</sub><sup>\*</sup> 的 ind<sub>11,<em>g</em></sub>(<em>x</em>)。

<a id="b47"></a>

<strong>31.6-2</strong> 证明 <em>x</em><sup>2</sup> = 1 (mod <em>p</em><sup><em>e</em></sup>) 等价于 <em>p</em><sup><em>e</em></sup> | (<em>x</em> − 1)(<em>x</em> + 1)。

<a id="b48"></a>

<strong>31.6-3</strong> 改写 MODULAR-EXPONENTIATION 的第三种情形，即 <em>b</em> 为奇数的情形，使得如果 <em>b</em> 有 <em>β</em> 位且最高有效位为 1，就总是恰好进行 <em>β</em> 次递归调用。

<a id="b49"></a>

<strong>31.6-4</strong> 给出 MODULAR-EXPONENTIATION 的一个非递归（即迭代）版本。

<a id="b50"></a>

<strong>31.6-5</strong> 假设已知 <em>ϕ</em>(<em>n</em>)，说明如何利用过程 MODULAR-EXPONENTIATION 对任意 a ∈ ℤ<sub>n</sub><sup>\*</sup> 计算 <em>a</em><sup>−1</sup> mod <em>n</em>。
