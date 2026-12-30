# 矩阵链乘法

原版第 327–330 页 · [English](../en/clrs-sup-2-l-14-3.md) · [目录](../目录.md)

[教材](clrs-14-2.md#b0)

<a id="b0"></a>

问题　给定由 n 个矩阵组成的序列（链）⟨A<sub>1</sub>, A<sub>2</sub>, …, A<sub>n</sub>⟩，用标准矩阵乘法（不使用 Strassen 方法）计算乘积 A<sub>1</sub>A<sub>2</sub> ⋯ A<sub>n</sub>，并使标量乘法的次数最少。

<a id="b1"></a>

如何给乘积加括号，才能使标量乘法的次数最少？

<a id="b2"></a>

假设要把矩阵 A 和 B 相乘，即 C = A ⋅ B。\[教材给出了计算 C = C + A ⋅ B 的过程，但在课堂上直接用 C = A ⋅ B 更简单。\]矩阵的维度必须相容，即 A 的列数等于 B 的行数。如果 A 的维度为 p × q，B 的维度为 q × r，那么 C 的维度为 p × r，计算时需要做 pqr 次标量乘法。

<a id="b3"></a><a id="b4"></a>

例如，设 A<sub>1</sub>: 10 × 100，A<sub>2</sub>: 100 × 5，A<sub>3</sub>: 5 × 50。计算 A<sub>1</sub>A<sub>2</sub>A<sub>3</sub>，结果为 $10 \times  50$。

<a id="b5"></a>

- 试用加括号方式 ((A<sub>1</sub>A<sub>2</sub>)A<sub>3</sub>)。先做 10 ⋅ 100 ⋅ 5 = 5000 次乘法，再做 10 ⋅ 5 ⋅ 50 = 2500 次，共 7500 次。

<a id="b6"></a>

- 试用加括号方式 (A<sub>1</sub>(A<sub>2</sub>A<sub>3</sub>))。先做 100 ⋅ 5 ⋅ 50 = 25,000 次乘法，再做 10 ⋅ 100 ⋅ 50 = 50,000 次，共 75,000 次。

<a id="b7"></a>

- 第一种方式的速度是第二种的 10 倍。

<a id="b8"></a>

问题的输入　设 A<sub>i</sub> 的维度为 p<sub>i −1</sub> × p<sub>i</sub>。输入为如下维度序列。

<a id="b9"></a>

$$
\langle p_{0},\allowbreak  p_{1},\allowbreak  p_{2},\allowbreak  \ldots ,\allowbreak  p_{n}\rangle .
$$

<a id="b10"></a>

注意，这里并不实际做矩阵乘法，只确定代价最低的相乘次序。

<a id="b11"></a>

### 计算加括号方案的数量

<a id="b12"></a>

令 P(n) 表示对 n 个矩阵的乘积加括号的方式数。

<a id="b13"></a>

$$
P(1) = 1 .
$$

<a id="b14"></a>

当 n ≥ 2 时，对于 k = 1, 2, …, n − 1 中的任意一个值，都可以在 A<sub>k</sub> 和 A<sub>k +1</sub> 之间分开，然后还需要划分各个子乘积。于是得到

<a id="b15"></a>

$$
P(n)=\begin{cases}1&\text{若 }n=1,\\\displaystyle\sum_{k=1}^{n-1}P(k)P(n-k)&\text{若 }n\ge 2.\end{cases}
$$

<a id="b16"></a>

解为 P(n) = Ω(4<sup>n</sup>/n<sup>3/2</sup>)。\[教材没有证明这个递归式的解。\]因此，穷举不是好办法。

<a id="b17"></a>

### 步骤 1：最优解的结构

<a id="b18"></a>

令 A<sub>i:j</sub> 表示矩阵乘积 A<sub>i</sub>A<sub>i +1</sub> ⋯ A<sub>j</sub>。

<a id="b19"></a>

若 i &lt; j，则必定在 A<sub>k</sub> 与 A<sub>k +1</sub> 之间分开，其中 i ≤ k &lt; j ⇒ 先计算 A<sub>i:k</sub> 和 A<sub>k +1:j</sub>，再将两者相乘。代价为

<a id="b20"></a>

计算下式的代价 A<sub>i:k</sub> + 计算下式的代价 A<sub>k +1:j</sub> + 将两者相乘的代价 .

<a id="b21"></a>

最优子结构　假设 A<sub>i:j</sub> 的最优加括号方式在 A<sub>k</sub> 和 A<sub>k +1</sub> 之间分开。那么 A<sub>i:k</sub> 的加括号方式也必须是最优的。否则，如果存在代价更低的加括号方式，采用它就能得到 A<sub>i:j</sub> 的一种代价更低的加括号方式。对 A<sub>k +1:j</sub> 同理。

<a id="b22"></a>

因此，为了构造 A<sub>i:j</sub> 的最优解，先把它划分为如何给 A<sub>i:k</sub> 和 A<sub>k +1:j</sub> 最优地加括号这两个子问题，分别求出最优解，再将两个最优解合并。必须考虑所有可能的分割点。

<a id="b23"></a>

### 步骤 2 递归求解

<a id="b24"></a>

利用子问题的最优解，递归地定义最优解的代价。

<a id="b25"></a>

设 m\[i, j\] 为计算 A<sub>i:j</sub> 所需的最少标量乘法次数。对于整个问题，要求的是 m\[1, n\]。

<a id="b26"></a>

如果 i = j，则仅有一个矩阵 ⇒ m\[i, i\] = 0，其中 i = 1, 2, …, n。

<a id="b27"></a>

如果 i &lt; j，假设最优分割点位于 A<sub>k</sub> 和 A<sub>k +1</sub> 之间，其中 i ≤ k &lt; j。那么 m\[i, j\] = m\[i, k\] + m\[k + 1, j\] + p<sub>i −1</sub>p<sub>i</sub>p<sub>j</sub>。

> 校注　此处给出了分割点 k。左右子链分别以 k 结尾和从 k + 1 开始，原页最后一项把 pₖ 印成了 pᵢ。可对照本页下方递推式。

<a id="b28"></a>

但这是假设已经知道了 k 的值。必须尝试所有可能的取值，再选出最好的一个，因此

<a id="b29"></a>

$$
m[i,j]=\begin{cases}0&\text{若 }i=j,\\\min\{m[i,k]+m[k+1,j]+p_{i-1}p_kp_j:i\le k<j\}&\text{若 }i<j.\end{cases}
$$

<a id="b30"></a>

这个公式给出了最优解的代价，却没有告诉我们如何构造最优解。定义 s\[i, j\] 为在最优加括号方式中划分 A<sub>i:j</sub> 的某个 k 值。于是有 s\[i, j\] = k，且 m\[i, j\] = m\[i, k\] + m\[k<sub>1</sub>, j\] + p<sub>i −1</sub>p<sub>k</sub>p<sub>j</sub>。

> 校注　此处将右子问题的起点印成 k₁。根据上方的分割定义，右子问题应为 m\[k + 1, j\]。

<a id="b31"></a>

### 步骤 3：计算最优代价

<a id="b32"></a>

可以根据上面关于 m\[i, j\] 的等式实现递归算法。问题是，该算法需要指数时间。

<a id="b33"></a>

子问题其实并不多。每一对满足 1 ≤ i ≤ j ≤ n 的 i, j 只对应一个子问题，共有 $\binom{n}{2}+n=\Theta(n^2)$ 个。因此，递归算法会反复求解相同的子问题。

<a id="b34"></a>

换言之，这个问题具有重叠子问题。

<a id="b35"></a>

下面给出一种用表格自底向上求解的方法。它按链长递增的顺序求解各个子问题。变量 l = j − i + 1 表示链长。

<a id="b36"></a>

```
MATRIX-CHAIN-ORDER(p, n)
  let m[1 : n, 1 : n] and s[1 : n − 1, 2 : n] be new tables
  for i = 1 to n  // 链长为 1
    m[i, i] = 0
  for l = 2 to n  // l 是矩阵链的长度
    for i = 1 to n − l + 1  // 链始于 A_{i}
      j = i + l − 1  // 链止于 A_{j}
      m[i, j] = ∞
      m[i, j] = ∞
      for k = i to j − 1
        q = m[i, k] + m[k + 1, j] + p_{i −1}p_{k}p_{j}
        if q < m[i, j]
          m[i, j] = q  // 记录这个代价
          s[i, j] = k  // 记录这个下标
  return m and s
```

<a id="b37"></a>

先初始化全部 n 条长度为 1 的链，使得对于 i = 1, 2, …, n 均有 m\[i, i\] = 0。然后计算 n − 1 条长度为 2 的链，再计算 n − 2 条长度为 3 的链，依此类推，直到最后 1 条长度为 n 的链。

<a id="b38"></a>

> \[这里不给出例子，因为学生很难当场跟上这些算术运算。\]

<a id="b39"></a>

由三重嵌套循环可知，运行时间为 O(n<sup>3</sup>)。同时又有 Ω(n<sup>3</sup>) ⇒ Θ(n<sup>3</sup>)。

<a id="b40"></a>

### 步骤 4：构造一个最优解

<a id="b41"></a>

填好 s 表后，就可以递归地输出一个最优解。

<a id="b42"></a>

```
PRINT-OPTIMAL-PARENS(s, i, j)
  if i == j
    print “A”_{i}
  else print “(”
    PRINT-OPTIMAL-PARENS(s, i, s[i, j])
    PRINT-OPTIMAL-PARENS(s, s[i, j] + 1, j)
    print “)”
```

<a id="b43"></a>

初始调用为 `PRINT-OPTIMAL-PARENS`(s, 1, n)
