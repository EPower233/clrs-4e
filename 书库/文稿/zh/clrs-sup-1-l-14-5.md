# 最优二叉搜索树

原版第 163–168 页 · [English](../en/clrs-sup-1-l-14-5.md) · [目录](../目录.md)

<a id="b0"></a>

- 给定由 n 个互不相同且已排序的键构成的序列 K = ⟨k<sub>1</sub>, k<sub>2</sub>, …, k<sub>n</sub>⟩（k<sub>1</sub> &lt; k<sub>2</sub> &lt;

<a id="b1"></a>

⋯ &lt; k<sub>n</sub>).

<a id="b2"></a>

- 希望用这些键构造一棵二叉搜索树。

<a id="b3"></a>

- 对每个键 k<sub>i</sub>，一次查找的目标是 k<sub>i</sub> 的概率为 p<sub>i</sub>。

<a id="b4"></a>

- 希望得到期望查找代价最小的二叉搜索树（BST）。

<a id="b5"></a>

- 实际代价 = 所检查的元素个数。

<a id="b6"></a>

对键 k<sub>i</sub>，代价 = depth<sub>T</sub>(k<sub>i</sub>) + 1，其中 depth<sub>T</sub>(k<sub>i</sub>) = k<sub>i</sub> 在二叉搜索树 T 中的深度。

<a id="b7"></a>

E \[ 查找代价，所用的树为 T\]

<a id="b8"></a>

$$
=\sum^{n}_{i=1}(\text{depth}_{T}(k_{i})+1)\cdot p_{i}
$$

<a id="b9"></a>

$$
=\sum^{n}_{i=1}\text{depth}_{T}(k_{i})\cdot p_{i}+\sum^{n}_{i=1}p_{i}
$$

<a id="b10"></a>

$\displaystyle =1+\sum^{n}_{i=1}$ depth<sub>T</sub>(k<sub>i</sub>) ⋅ p<sub>i</sub>（因为各概率之和为 1）（∗）

<a id="b11"></a>

> ［在黑板上保留式 (∗)。］

<a id="b12"></a>

> ［这个问题与教材中的最优二叉搜索树问题类似，但这里做了简化，假设所有查找都成功。教材还考虑了所查的键落在树中各键之间的概率。］

<a id="b13"></a>

#### 例

<a id="b14"></a>

| i | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| p<sub>i</sub> | .25 | .2 | .05 | .2 | .3 |

<a id="b15"></a>

![Diagram from Optimal binary search trees](../../assets/supfig/c060.svg)

<a id="b16"></a>

| i | depth<sub>T</sub>(k<sub>i</sub>) | depth<sub>T</sub>(k<sub>i</sub>) ⋅ p<sub>i</sub> |
| --- | --- | --- |
| 1 | 1 | .25 |
| 2 | 0 | 0 |
| 3 | 2 | .1 |
| 4 | 1 | .2 |
| 5 | 2 | .6 |
|   |   | 1.15 |

<a id="b17"></a>

因此，E \[ 查找代价\] = 2.15。

<a id="b18"></a>

![Diagram from Optimal binary search trees](../../assets/supfig/c061.svg)

<a id="b19"></a>

| i | depth<sub>T</sub>(k<sub>i</sub>) | depth<sub>T</sub>(k<sub>i</sub>) ⋅ p<sub>i</sub> |
| --- | --- | --- |
| 1 | 1 | .25 |
| 2 | 0 | 0 |
| 3 | 3 | .15 |
| 4 | 2 | .4 |
| 5 | 1 | .3 |
|   |   | 1.10 |

<a id="b20"></a>

因此，E \[ 查找代价\] = 2.10，结果表明这是最优值。

<a id="b21"></a>

#### 观察结果

<a id="b22"></a>

- 最优二叉搜索树未必具有最小高度。

<a id="b23"></a>

- 最优二叉搜索树的根未必是查找概率最高的键。

<a id="b24"></a>

能否通过穷举构造？

<a id="b25"></a>

- 构造每一棵含 n 个结点的二叉搜索树。

<a id="b26"></a>

- 将各个键填入每棵树中。

<a id="b27"></a>

- 然后计算期望查找代价。

<a id="b28"></a>

- 但是，含 n 个结点的不同二叉搜索树共有 Ω(4<sup>n</sup>/n<sup>3/2</sup>) 棵。

<a id="b29"></a>

### 步骤 1 最优二叉搜索树的结构

<a id="b30"></a>

考虑一棵二叉搜索树的任意子树。它包含的键构成一个连续区间 k<sub>i</sub>, …, k<sub>j</sub>，其中 1 ≤ i ≤ j ≤ n。

<a id="b31"></a>

![Diagram from Optimal binary search trees](../../assets/supfig/c062.svg)

<a id="b32"></a>

若 T 是一棵最优二叉搜索树，且 T 包含一棵键为 k<sub>i</sub>, …, k<sub>j</sub> 的子树 T′，则 T′ 必定是键 k<sub>i</sub>, …, k<sub>j</sub> 的一棵最优二叉搜索树。

<a id="b33"></a>

证明　使用剪切粘贴法。∎

<a id="b34"></a>

利用最优子结构，由各子问题的最优解构造原问题的一个最优解：

<a id="b35"></a>

- 给定键 k<sub>i</sub>, …, k<sub>j</sub>（原问题）。

<a id="b36"></a>

- 其中必有一个键 k<sub>r</sub> 是根，这里 i ≤ r ≤ j。

<a id="b37"></a>

- k<sub>r</sub> 的左子树包含 k<sub>i</sub>, …, k<sub>r −1</sub>。

<a id="b38"></a>

- k<sub>r</sub> 的右子树包含 k<sub>r +1</sub>, …, k<sub>j</sub>。

<a id="b39"></a>

![Diagram from Optimal binary search trees](../../assets/supfig/c063.svg)

<a id="b40"></a>

- 如果

<a id="b41"></a>

- 若考察所有满足 i ≤ r ≤ j 的候选根 k<sub>r</sub>，并且

<a id="b42"></a>

- 找出包含 k<sub>i</sub>, …, k<sub>r −1</sub> 的所有最优二叉搜索树，以及包含下列键的所有最优二叉搜索树：

<a id="b43"></a>

$$
k_{r +1},\allowbreak  \ldots ,\allowbreak  k_{j} ,
$$

<a id="b44"></a>

就一定能找到键 k<sub>i</sub>, …, k<sub>j</sub> 的一棵最优二叉搜索树。

<a id="b45"></a>

### 步骤 2：递归解法

<a id="b46"></a>

子问题的范围：

<a id="b47"></a>

- 找出键 k<sub>i</sub>, …, k<sub>j</sub> 的一棵最优二叉搜索树，其中 i ≥ 1, j ≤ n, j ≥ i − 1。

<a id="b48"></a>

- 当 j = i − 1 时，该树为空。

<a id="b49"></a>

定义 e\[i, j\] = 键 k<sub>i</sub>, …, k<sub>j</sub> 的最优二叉搜索树的期望查找代价。

<a id="b50"></a>

若 j = i − 1，则 e\[i, j\] = 0。

<a id="b51"></a>

若 j ≥ i，

<a id="b52"></a>

- 选择一个根 k<sub>r</sub>，其中 i ≤ r ≤ j。

<a id="b53"></a>

- 用 k<sub>i</sub>, …, k<sub>r −1</sub> 构造一棵最优二叉搜索树作为左子树。

<a id="b54"></a>

- 用 k<sub>r +1</sub>, …, k<sub>j</sub> 构造一棵最优二叉搜索树作为右子树。

<a id="b55"></a>

- 注意：当 r = i 时，左子树对应的键为 k<sub>i</sub>, …, k<sub>i −1</sub>。当 r = j 时，右子树对应的键为 k<sub>j +1</sub>, …, k<sub>j</sub>。这些子树都是空树。

<a id="b56"></a>

将一棵子树接到某个结点下面时：

<a id="b57"></a>

- 子树中每个结点的深度都增加 1。

<a id="b58"></a>

- 期望查找代价的增量为

<a id="b59"></a>

$$
w(i,j)=\sum_{l=i}^{j}p_l\qquad\text{（参见式 }(\ast)\text{）。}
$$

<a id="b60"></a>

若 k<sub>r</sub> 是键 k<sub>i</sub>, …, k<sub>j</sub> 的一棵最优二叉搜索树的根，则

<a id="b61"></a>

$$
e[i,\allowbreak  j] = p_{r} + (e[i,\allowbreak  r - 1] + w(i,\allowbreak  r - 1)) + (e[r + 1,\allowbreak  j] + w(r + 1,\allowbreak  j)).
$$

<a id="b62"></a>

但 w(i, j) = w(i, r − 1) + p<sub>r</sub> + w(r + 1, j)。

<a id="b63"></a>

因此，e\[i, j\] = e\[i, r − 1\] + e\[r + 1, j\] + w(i, j)。

<a id="b64"></a>

这个等式假设我们已经知道哪个键是 k<sub>r</sub>。

<a id="b65"></a>

实际上我们并不知道。

<a id="b66"></a>

尝试所有候选根，选出最好的一个：

<a id="b67"></a>

$$
e[i,j]=\begin{cases}0&\text{若 }j=i-1,\\\min\{e[i,r-1]+e[r+1,j]+w(i,j):i\le r\le j\}&\text{若 }i\le j.\end{cases}
$$

<a id="b68"></a>

可以写出一个递归算法……

<a id="b69"></a>

### 步骤 3 计算最优二叉搜索树的期望查找代价

<a id="b70"></a>

和“往常”一样，将各个值存入表中：

<a id="b71"></a>

$$
e[\underbrace{1:n+1},\underbrace{0:n}]
$$

<a id="b72"></a>

可以存储　可以存储

<a id="b73"></a>

$$
e[n + 1,\allowbreak  n] e[1,\allowbreak  0]
$$

<a id="b74"></a>

- 只使用满足 j ≥ i − 1 的表项 e\[i, j\]。

<a id="b75"></a>

- 还将计算

<a id="b76"></a>

root\[i, j\] = 以 k<sub>i</sub>, …, k<sub>j</sub> 为键的子树的根，其中 1 ≤ i ≤ j ≤ n.

<a id="b77"></a>

还需要一张表：无须每次用到 w(i, j) 时都从头计算它。（那样需要做 Θ(j − i) 次加法。）

<a id="b78"></a>

可以这样做：

<a id="b79"></a>

- 表 w\[1: n + 1, 0: n\]

<a id="b80"></a>

- w\[i, i − 1\] = 0，其中 1 ≤ i ≤ n

<a id="b81"></a>

- w\[i, j\] = w\[i, j − 1\] + p<sub>j</sub>，其中 1 ≤ i ≤ j ≤ n

<a id="b82"></a>

全部 Θ(n<sup>2</sup>) 个值，每个都只需 O(1) 时间即可算出。

<a id="b83"></a>

```
OPTIMAL-BST(p, q, n)
  let e[1 : n + 1, 0 : n], w[1 : n + 1, 0 : n], and root[1 : n, 1 : n] be new tables
  for i = 1 to n + 1  // 基本情形
    e[i, i − 1] = 0
    w[i, i − 1] = 0
  for l = 1 to n
    for i = 1 to n − l + 1
      j = i + l − 1
      e[i, j] = ∞
      w[i, j] = w[i, j − 1] + p_{j}
      for r = i to j  // 尝试所有可能的根 r
        t = e[i, r − 1] + e[r + 1, j] + w[i, j]
        if t < e[i, j]  // 是新的最小值吗？
          e[i, j] = t
          root[i, j] = r
  return e and root
```

<a id="b84"></a>

第一个 <strong>for</strong> 循环初始化表 e, w 中对应于含 0 个键的子树的各个表项。

<a id="b85"></a>

主 <strong>for</strong> 循环：

<a id="b86"></a>

- 循环变量取值为 l 的那次迭代处理含 l 个键的子树。

<a id="b87"></a>

- 思路：按子树规模从小（1 个键）到大（n 个键）的顺序计算。

<a id="b88"></a>

以开头的例子为例：

<a id="b89"></a>

| e\[i, j\] | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0 | <strong>.25</strong> | .65 | .8 | 1.25 | 2.10 |
| 2 |   | 0 | <strong>.2</strong> | .3 | .75 | 1.35 |
| 3 |   |   | 0 | <strong>.05</strong> | .3 | .85 |
| 4 |   |   |   | 0 | <strong>.2</strong> | .7 |
| 5 |   |   |   |   | 0 | <strong>.3</strong> |
| 6 |   |   |   |   |   | 0 |

<a id="b90"></a>

e\[i, i\] = p<sub>i</sub>

<a id="b91"></a>

| w\[i, j\] | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0 | .25 | .45 | .5 | .7 | 1.0 |
| 2 |   | 0 | .2 | .25 | .45 | .75 |
| 3 |   |   | 0 | .05 | .25 | .55 |
| 4 |   |   |   | 0 | .2 | .5 |
| 5 |   |   |   |   | 0 | .3 |
| 6 |   |   |   |   |   | 0 |

<a id="b92"></a>

| root\[i, j\] | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 1 | 2 | 2 |
| 2 |   | 2 | 2 | 2 | 4 |
| 3 |   |   | 3 | 4 | 5 |
| 4 |   |   |   | 4 | 5 |
| 5 |   |   |   |   | 5 |

<a id="b93"></a>

#### 时间

<a id="b94"></a>

O(n<sup>3</sup>)：for 循环嵌套了 3 层，每个循环下标的取值个数 ≤ n。还可以证明下界为 Ω(n<sup>3</sup>)。因此，运行时间为 Θ(n<sup>3</sup>)。

<a id="b95"></a>

### 步骤 4：构造一棵最优二叉搜索树

<a id="b96"></a>

> ［[练习 14.5-1](clrs-14-5.md#b43) 要求写出这段伪代码。］

<a id="b97"></a>

```
CONSTRUCT-OPTIMAL-BST(root)
  r = root[1, n]
  print “k”_{r} “is the root”
  CONSTRUCT-OPT-SUBTREE(1, r − 1, r, “left”, root)
  CONSTRUCT-OPT-SUBTREE(r + 1, n, r, “right”, root)
```

<a id="b98"></a>

```
CONSTRUCT-OPT-SUBTREE(i, j, r, dir, root)
  if i ≤ j
    t = root[i, j]
    print “k”_{t} “is” dir “child of k”_{r}
    CONSTRUCT-OPT-SUBTREE(i, t − 1, t, “left”, root)
    CONSTRUCT-OPT-SUBTREE(t + 1, j, t, “right”, root)
```
