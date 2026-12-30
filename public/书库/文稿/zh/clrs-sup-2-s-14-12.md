# 思考题 14-12 解答

原版第 380–382 页 · [English](../en/clrs-sup-2-s-14-12.md) · [目录](../目录.md)

[原题](clrs-14-problems.md#b59)

<a id="b0"></a>

由于为各位置挑选球员的先后顺序无关紧要，可以假设从位置 1 开始，依次决策，直到位置 N。对于每个位置，决定签下一名球员或不签任何球员。假设决定签下打位置 1 的球员 p。那么还剩下 X − p.cost 美元可用于签下位置 2, …, N 的球员。这一观察提示我们如何定义子问题。

<a id="b1"></a>

定义一组球员的费用和 WAR 分别为该组中所有球员的费用之和与 WAR 之和。用 (i, x) 表示如下子问题：“假设只考虑位置 i, i + 1, …, N，且最多可以花费 x 美元。在每个所考虑的位置上至多选择一名球员，选择哪组球员能使 WAR 最大？”对于 (i, x)，合法的球员集合满足以下条件：集合中的每名球员都打 i, i + 1, …, N 中的某个位置，每个位置至多有一名球员，且集合中球员的总费用不超过 x 美元。(i, x) 的最优球员集合是 WAR 最大的合法集合。下面证明该问题具有最优子结构。

<a id="b2"></a>

#### 定理（WAR 最大化问题的最优子结构）

<a id="b3"></a>

设 L = {p<sub>1</sub>, p<sub>2</sub>, …, p<sub>k</sub>} 是子问题 (i, x) 的一个 WAR 最大的球员集合，它可以是空集。

<a id="b4"></a>

1\. 若 i = N，则 L 至多有一名球员。若打位置 N 的所有球员的费用均超过 x，则 L 中没有球员。否则，L = {p<sub>1</sub>}，其中 p<sub>1</sub> 是打位置 N 且费用不超过 x 的球员中 WAR 最大的球员。

<a id="b5"></a>

2\. 若 i &lt; N，且 L 中包含打位置 i 的球员 p，则 L′ = L − {p} 是子问题 (i + 1, x − p.cost) 的一个最优集合。

<a id="b6"></a>

3\. 若 i &lt; N，且 L 中不包含打位置 i 的球员，则 L 是子问题 (i + 1, x) 的一个最优集合。

<a id="b7"></a>

证明　性质 (1) 由问题的描述直接得出。

<a id="b8"></a>

(2) 假设 L′ 不是子问题 (i + 1, x − p.cost) 的最优集合。那么，(i + 1, x − p.cost) 存在另一个合法集合 L′′，其 WAR 大于 L′ 的 WAR。令 L′′′ = L′′ ∪ {p}。由于 L′′ 的费用至多为 x − p.cost，L′′′ 的费用至多为 x。此外，L′′′ 在 i, i + 1, …, N 中的每个位置上至多有一名球员。因此，L′′′ 是 (i, x) 的一个合法集合。但 L′′′ 的 WAR 大于 L 的 WAR，这与 L 是 (i, x) 的 WAR 最大的集合这一假设矛盾。

<a id="b9"></a>

(3) 显然，(i + 1, x) 的任何合法集合也是 (i, x) 的合法集合。若 L 不是 (i + 1, x) 的最优集合，则 (i + 1, x) 存在另一个合法集合 L′，其 WAR 大于 L 的 WAR。集合 L′ 也是 (i, x) 的合法集合，这与 L 是 (i, x) 的 WAR 最大的集合这一假设矛盾。∎

<a id="b10"></a>

这一定理提示我们，当 i &lt; N 时，应考察两个子问题并取两者中较优的结果。用 w\[i, x\] 表示 (i, x) 的最大 WAR，用 S(i, x) 表示打位置 i 且费用至多为 x 的球员的集合。在下面给出的 w\[i, x\] 的递归式中，假设对空集调用 max 函数时返回 −∞：

<a id="b11"></a>

$$
w[i,x]=\begin{cases} \max\{p.\mathit{war}:p\in S(N,x)\}&\text{若 }i=N,\\ \max\{w[i+1,x],&\\ \quad\max\{p.\mathit{war}+w[i+1,x-p.\mathit{cost}]:p\in S(i,x)\}\ \}&\text{若 }i<N. \end{cases}
$$

<a id="b12"></a>

这个递归式很容易直接实现。用 p<sub>ij</sub> 表示打位置 i 的第 j 名球员。

<a id="b13"></a>

```
FREE-AGENT-WAR(p, N, P, X)
  let w[1 : N][0 : X] and who[1 : N][0 : X] be new tables
  for x = 0 to X
    w[N, x] = −∞
    who[N, x] = 0
    for k = 1 to P
      if p_{Nk}.cost ≤ x and p_{Nk}.war > w[N, x]
        w[N, x] = p_{Nk}.war
        who[N, x] = k
  for i = N − 1 downto 1
    for x = 0 to X
      w[i, x] = w[i + 1, x]
      who[i, x] = NIL
      for k = 1 to P
        if p_{ik}.cost ≤ x and w[i + 1, x − p_{ik}.cost] + p_{ik}.war > w[i, x]
          w[i, x] = w[i + 1, x − p_{ik}.cost] + p_{ik}.war
          who[i, x] = k
  print “The maximum value of WAR is ” w[1, X]
  spent = 0
  for i = 1 to N
    k = who[i, X − spent]
    if k ≠ NIL
      print “sign player ” p_{ik}
      spent = spent + p_{ik}.cost
  print “The total money spent is ” spent
```

<a id="b14"></a>

`FREE-AGENT-WAR` 的输入是题目中给出的球员名单 p 以及 N、P 和 X。表项 w\[i, x\] 保存子问题 (i, x) 的最大 WAR。表项 who\[i, x\] 保存重构具体解所需的信息。具体来说，who\[i, x\] 保存应为位置 i 签下的球员的下标，若不应为位置 i 签下任何球员，则保存 `NIL`。第一组嵌套的 <strong>for</strong> 循环对 i = N 的基本情况进行初始化。对于每个金额 x，内层循环只需选出打位置 N 且费用至多为 x 的球员中 WAR 最高的球员。

<a id="b15"></a>

接下来的三重嵌套 <strong>for</strong> 循环完成主要计算。最外层的 <strong>for</strong> 循环从位置 N − 1 递减到 1。这一顺序保证了先求解较小的子问题，再求解较大的子问题。将 w\[i, x\] 初始化为 w\[i + 1, x\] 就处理了决定不签下任何打位置 i 的球员的情况。最内层的 <strong>for</strong> 循环依次尝试签下每一名球员（只要剩余资金足够），并记录所能达到的最大 WAR。

<a id="b16"></a>

整个问题的最大 WAR 最终存放在 w\[1, X\] 中。最后一个 <strong>for</strong> 循环利用表 who 中的信息输出应签下哪些球员。显然，`FREE-AGENT-WAR` 的运行时间为 Θ(NPX)，所用空间为 Θ(NX)。
