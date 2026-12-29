# 活动选择

原版第 383–387 页 · [English](../en/clrs-sup-2-l-15-2.md) · [目录](../目录.md)

[教材](clrs-15-1.md#b0)

<a id="b0"></a>

有 n 个活动，每个活动都需要独占同一种公共资源。例如，安排一间教室的使用时间。

<a id="b1"></a>

活动集合为 S = {a<sub>1</sub>, …, a<sub>n</sub>}。

<a id="b2"></a>

a<sub>i</sub> 在时间段 \[s<sub>i</sub>, f<sub>i</sub>) 内需要使用资源。这个时间段是半开区间，其中 s<sub>i</sub> = 开始时间，f<sub>i</sub> = 结束时间。

<a id="b3"></a>

#### 目标

<a id="b4"></a>

选出一个包含尽可能多的互不重叠（彼此兼容）活动的集合。

<a id="b5"></a>

也可以有许多其他目标。

<a id="b6"></a>

- 让教室的使用时间尽可能长。

<a id="b7"></a>

- 让租金收入尽可能高。

<a id="b8"></a>

假设活动已按结束时间排序，即 f<sub>1</sub> ≤ f<sub>2</sub> ≤ f<sub>3</sub> ≤ ⋯ ≤ f<sub>n−1</sub> ≤ f<sub>n</sub>。

<a id="b9"></a>

#### 例

<a id="b10"></a>

按结束时间排序后的 S 如下。\[保留在黑板上\]

<a id="b11"></a>

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| s<sub>i</sub> | 1 | 2 | 4 | 1 | 5 | 8 | 9 | 11 | 13 |
| f<sub>i</sub> | 3 | 5 | 7 | 8 | 9 | 10 | 11 | 14 | 16 |

<a id="b12"></a>

![Diagram from Activity selection](../../assets/supfig/c068.svg)

<a id="b13"></a>

一个规模最大的相互兼容活动集合为 {a<sub>1</sub>, a<sub>3</sub>, a<sub>6</sub>, a<sub>8</sub>}。

<a id="b14"></a>

这样的集合并不唯一，还有 {a<sub>1</sub>, a<sub>3</sub>, a<sub>6</sub>, a<sub>9</sub>}、{a<sub>1</sub>, a<sub>3</sub>, a<sub>7</sub>, a<sub>8</sub>}、{a<sub>1</sub>, a<sub>3</sub>, a<sub>7</sub>, a<sub>9</sub>}、{a<sub>1</sub>, a<sub>5</sub>, a<sub>7</sub>, a<sub>8</sub>}，

<a id="b15"></a>

$$
\{ a_{1},\allowbreak  a_{5},\allowbreak  a_{7},\allowbreak  a_{9}\} ,  \{ a_{2},\allowbreak  a_{5},\allowbreak  a_{7},\allowbreak  a_{8}\} ,  \{ a_{2},\allowbreak  a_{5},\allowbreak  a_{7},\allowbreak  a_{9}\} .
$$

<a id="b16"></a>

### 活动选择问题的最优子结构

<a id="b17"></a>

S<sub>ij</sub> = {a<sub>k</sub> ∈ S: f<sub>i</sub> ≤ s<sub>k</sub> &lt; f<sub>k</sub> ≤ s<sub>j</sub>} \[保留在黑板上\]

<a id="b18"></a>

= 在 a<sub>i</sub> 结束后开始且在 a<sub>j</sub> 开始前结束的活动 .

<a id="b19"></a>

![Diagram from Activity selection](../../assets/supfig/c069.svg)

<a id="b20"></a>

S<sub>ij</sub> 中的活动与以下活动兼容。

<a id="b21"></a>

- 所有不晚于 f<sub>i</sub> 结束的活动，以及

<a id="b22"></a>

- 所有不早于 s<sub>j</sub> 开始的活动。

<a id="b23"></a>

设 A<sub>ij</sub> 为 S<sub>ij</sub> 中一个规模最大的相互兼容活动集合。

<a id="b24"></a>

从 A<sub>ij</sub> 中任取一个活动 a<sub>k</sub> ∈ A<sub>ij</sub>。于是有两个子问题。

<a id="b25"></a>

- 在 S<sub>ik</sub> 中找出彼此兼容的活动（这些活动在 a<sub>i</sub> 结束后开始，在 a<sub>k</sub> 开始前结束）。

<a id="b26"></a>

- 在 S<sub>kj</sub> 中找出彼此兼容的活动（这些活动在 a<sub>k</sub> 结束后开始，在 a<sub>j</sub> 开始前结束）。

<a id="b27"></a>

令

<a id="b28"></a>

A<sub>ik</sub> = A<sub>ij</sub> ∩ S<sub>ik</sub> = A<sub>ij</sub> 中在 a<sub>k</sub> 开始前结束的活动 ,

<a id="b29"></a>

A<sub>kj</sub> = A<sub>ij</sub> ∩ S<sub>kj</sub> = A<sub>ij</sub> 中在 a<sub>k</sub> 结束后开始的活动 .

<a id="b30"></a>

于是 A<sub>ij</sub> = A<sub>ik</sub> ∪ {a<sub>k</sub>} ∪ A<sub>kj</sub>

<a id="b31"></a>

$$
⇒ |A_{ij}| = |A_{ik}| + |A_{kj}| + 1 .
$$

<a id="b32"></a>

#### 断言

<a id="b33"></a><a id="b34"></a>

最优解 A<sub>ij</sub> 必须包含以下两个子问题的最优解，两个子问题分别对应 S<sub>ik</sub> 和 S<sub>kj</sub>。

<a id="b35"></a>

断言的证明　用通常的剪切粘贴法。下面证明关于 S<sub>kj</sub> 的断言，关于 S<sub>ik</sub> 的证明与之对称。

<a id="b36"></a>

假设在 S<sub>kj</sub> 中能找到一个相互兼容的活动集合 A′<sub>kj</sub>，满足 |A′<sub>kj</sub>| &gt; |A<sub>kj</sub>|。那么在求解 S<sub>ij</sub> 对应的子问题时，用 A′<sub>kj</sub> 替换 A<sub>kj</sub>。所得的相互兼容活动集合的规模为 |A<sub>ik</sub>| + |A′<sub>kj</sub>| + 1 &gt; |A<sub>ik</sub>| + |A<sub>kj</sub>| + 1 = |A|。这与 A<sub>ij</sub> 是最优解的假设矛盾。（断言证毕）∎

<a id="b37"></a>

### 一种递归解法

<a id="b38"></a>

既然最优解 A<sub>ij</sub> 必须包含 S<sub>ik</sub> 和 S<sub>kj</sub> 对应子问题的最优解，就可以用动态规划求解。

<a id="b39"></a>

令 c\[i, j\] = S<sub>ij</sub> 的最优解的规模。于是

<a id="b40"></a>

$$
c[i,\allowbreak  j] = c[i,\allowbreak  k] + c[k,\allowbreak  j] + 1.
$$

<a id="b41"></a>

但我们不知道该选哪个活动 a<sub>k</sub>，因此必须逐一尝试。

<a id="b42"></a>

$$
c[i,j]=\begin{cases}0&\text{若 }S_{ij}=\emptyset,\\\max\{c[i,k]+c[k,j]+1:a_k\in S_{ij}\}&\text{若 }S_{ij}\ne\emptyset.\end{cases}
$$

<a id="b43"></a>

接下来可以设计递归算法并为它加上记忆化机制，也可以设计自底向上的算法，逐项填表。

<a id="b44"></a>

这里我们来考察一种贪心方法。

<a id="b45"></a>

### 作出贪心选择

<a id="b46"></a>

在求解子问题之前，先选一个活动加入最优解。对于活动选择问题，只考虑贪心选择就够了。也就是说，要选一个能让尽可能多的其他活动仍有机会使用资源的活动。

<a id="b47"></a>

哪个活动能为最多的其他活动留下使用资源的机会？答案是最早结束的活动。（若有多个活动的结束时间同为最早，可以任选一个。）

<a id="b48"></a>

既然活动已按结束时间排序，直接选择活动 a<sub>1</sub> 即可。

<a id="b49"></a>

这样只剩一个子问题，即在 a<sub>1</sub> 结束后才开始的活动中，找出一个规模最大的相互兼容活动集合。（不必考虑在 a<sub>1</sub> 开始前结束的活动，因为 s<sub>1</sub> &lt; f<sub>1</sub>，且没有活动 a<sub>i</sub> 的结束时间满足 f<sub>i</sub> &lt; f<sub>1</sub> ⇒ 没有活动 a<sub>i</sub> 满足 f<sub>i</sub> ≤ s<sub>1</sub>。）

<a id="b50"></a>

既然只需求解一个子问题，就可以简化记号。

<a id="b51"></a>

S<sub>k</sub> = {a<sub>i</sub> ∈ S: s<sub>i</sub> ≥ f<sub>k</sub>} = 在 a<sub>k</sub> 结束后开始的活动 .

<a id="b52"></a>

做出贪心选择 a<sub>1</sub> ⇒ S<sub>1</sub> 成为唯一剩下的待解子问题。\[这里稍微放宽了记号的用法，S<sub>k</sub> 既表示活动集合，也表示由这些活动构成的子问题。\]

<a id="b53"></a>

根据最优子结构，如果某个最优解包含 a<sub>1</sub>，那么用 a<sub>1</sub> 加上 S<sub>1</sub> 的一个最优解中的全部活动，就能组成原问题的一个最优解。

<a id="b54"></a>

但还需要证明，总存在一个包含 a<sub>1</sub> 的最优解。

<a id="b55"></a>

#### 定理

<a id="b56"></a>

若 S<sub>k</sub> 非空，且 a<sub>m</sub> 是 S<sub>k</sub> 中最早结束的活动，则某个最优解包含 a<sub>m</sub>。

<a id="b57"></a>

证明　设 A<sub>k</sub> 是 S<sub>k</sub> 的一个最优解，a<sub>j</sub> 是 A<sub>k</sub> 中最早结束的活动。若 a<sub>j</sub> = a<sub>m</sub>，则证毕。否则，令 A′<sub>k</sub> = A<sub>k</sub> − {a<sub>j</sub>} ∪ {a<sub>m</sub>}，即在 A<sub>k</sub> 中用 a<sub>m</sub> 替换 a<sub>j</sub>。

<a id="b58"></a>

#### 断言

<a id="b59"></a>

A′<sub>k</sub> 中的活动互不重叠。

<a id="b60"></a>

断言的证明　A<sub>k</sub> 中的活动互不重叠，a<sub>j</sub> 是 A<sub>k</sub> 中最早结束的活动，并且 f<sub>m</sub> ≤ f<sub>j</sub>。（断言证毕）∎

<a id="b61"></a>

由于 |A′<sub>k</sub>| = |A<sub>k</sub>|，可知 A′<sub>k</sub> 是 S<sub>k</sub> 的一个最优解，且包含 a<sub>m</sub>。（定理证毕）∎

<a id="b62"></a>

因此，不必用到动态规划的全部手段，也不必自底向上求解。

<a id="b63"></a>

只要选出最早结束的活动，保留其余活动中与之兼容的那些活动，重复这一过程，直到没有活动剩下。

<a id="b64"></a>

可以自顶向下求解，先做出选择，再求解子问题，无须在做选择之前先解子问题。

<a id="b65"></a>

### 递归贪心算法

<a id="b66"></a>

开始时间和结束时间分别用数组 s 和 f 表示，假设 f 已按单调递增顺序排好。

<a id="b67"></a>

首先加入一个虚拟活动 a<sub>0</sub>，令 f<sub>0</sub> = 0，这样就有 S<sub>0</sub> = S，即整个活动集合。

<a id="b68"></a>

过程 `RECURSIVE-ACTIVITY-SELECTOR` 的参数包括数组 s 和 f、当前子问题的下标 k，以及原问题中的活动总数 n。

<a id="b69"></a>

```
RECURSIVE-ACTIVITY-SELECTOR(s, f, k, n)
  m = k + 1
  while m ≤ n and s[m] < f [k]  // 找出 S_{k} 中最先结束的活动
    m = m + 1
  if m ≤ n
    return {a_{m}} ∪ RECURSIVE-ACTIVITY-SELECTOR(s, f, m, n)
  else return ∅
```

<a id="b70"></a>

#### 初始调用

<a id="b71"></a>

`RECURSIVE-ACTIVITY-SELECTOR`(s, f, 0, n).

<a id="b72"></a>

#### 思路

<a id="b73"></a>

<strong>while</strong> 循环依次检查 a<sub>k +1</sub>, a<sub>k +2</sub>, …, a<sub>n</sub>，直到找到一个与 a<sub>k</sub> 兼容的活动 a<sub>m</sub>（需满足 s<sub>m</sub> ≥ f<sub>k</sub>）。

<a id="b74"></a>

- 如果循环因为找到 a<sub>m</sub> 而终止（m ≤ n），就递归求解 S<sub>m</sub>，并将所得的解连同 a<sub>m</sub> 一起返回。

<a id="b75"></a>

- 如果循环始终找不到兼容的 a<sub>m</sub>（m &gt; n），就返回空集。

<a id="b76"></a>

演示前面给出的例子。应该得到 {a<sub>1</sub>, a<sub>3</sub>, a<sub>6</sub>, a<sub>8</sub>}。

<a id="b77"></a>

#### 时间

<a id="b78"></a>

时间为 Θ(n)。假设活动已经按结束时间排好序，每个活动都恰好被检查一次。

<a id="b79"></a>

### 迭代贪心算法

<a id="b80"></a>

可以把递归算法改写成迭代算法。它已经非常接近尾递归了。

<a id="b81"></a>

```
GREEDY-ACTIVITY-SELECTOR(s, f, n)
  A = {a₁}
  k = 1
  for m = 2 to n
    if s[m] ≥ f [k]  // is a_{m} in S_{k}?
      A = A ∪ {a_{m}}  // 是，选取该活动
      k = m  // 然后从那里继续
  return A
```

<a id="b82"></a>

演示前面给出的例子。应该再次得到 {a<sub>1</sub>, a<sub>3</sub>, a<sub>6</sub>, a<sub>8</sub>}。

<a id="b83"></a>

#### 时间

<a id="b84"></a>

若活动已按结束时间排好序，则时间为 Θ(n)。

<a id="b85"></a>

如果需要对活动排序，递归算法和迭代算法都要额外花费 O(n lg n) 时间。
