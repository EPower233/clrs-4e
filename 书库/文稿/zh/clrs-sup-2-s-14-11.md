# 思考题 14-11 解答

原版第 377–380 页 · [English](../en/clrs-sup-2-s-14-11.md) · [目录](../目录.md)

[原题](clrs-14-problems.md#b56)

<a id="b0"></a>

我们把子问题 (k, s) 表述为「若在第 k 个月开始前有 s 台库存，怎样才能以最低成本满足第 k, …, n 个月的所有需求？」子问题 (k, s) 的一个方案要指定第 k, …, n 个月中每个月应生产的机器数量，以满足需求。

<a id="b1"></a>

考虑子问题 (k, s) 的某个最优方案 P。设 P′ 为 P 中对应第 k + 1, …, n 个月的部分，s′ 为第 k 个月结束后（即第 k + 1 个月开始时）的库存量。我们断言，P′ 是子问题 (k + 1, s′) 的最优方案。为什么？假设 P′ 不是最优方案，并设 P′′ 是 (k + 1, s′) 的一个最优方案。若修改方案 P，将 P′ 剪去并贴入 P′′（即在第 k + 1, …, n 个月采用方案 P′′），就会得到 (k, s) 的另一个方案，其成本低于方案 P。这与方案 P 最优的假设矛盾。

<a id="b2"></a>

第 k 个月的机器生产数量有如下的下界和上界。

<a id="b3"></a>

- 下界。生产的机器加上库存 s，至少要足以满足第 k 个月的需求。用 L(k, s) 表示这个下界，则有

<a id="b4"></a>

$$
L(k,\allowbreak  s) = \max  \{ d_{k} - s,\allowbreak  0\} .
$$

<a id="b5"></a>

- 上界。生产的机器至多只需足够满足此后所有月份的需求。用 U(k, s) 表示这个上界，则有

<a id="b6"></a>

$$
U(k,s)=\left(\sum_{i=k}^n d_i\right)-s.
$$

<a id="b7"></a>

最后一个月，公司只需生产满足需求所必需的最少台数，即 L(n, s) = max {d<sub>n</sub> − s, 0}。还知道进入第 1 个月时，库存量为 0。

<a id="b8"></a>

现在来看如何计算第 k 个月的成本，设该月初有 s 台机器的库存。假设公司在第 k 个月生产 q 台机器。生产 q 台机器的成本为 c ⋅ max {q − m, 0}。还必须考虑库存持有成本。公司月初有 s 台机器的库存，又生产了 q 台，并卖出 d<sub>k</sub> 台，因此第 k + 1 个月初的库存量为 s + q − d<sub>k</sub> 台，相应的持有成本为 h(s + q − d<sub>k</sub>)。

<a id="b9"></a>

现在可以写出子问题 (k, s) 的最优方案成本 cost\[k, s\] 的递归式。已经知道，公司在第 n 个月应生产 L(n, s) = max {d<sub>n</sub> − s, 0} 台机器。对于其余任意一个月 k，逐一尝试 q 从 L(k, s) 到 U(k, s) 的所有可能取值，并计入剩余子问题的成本，得到递归式

<a id="b10"></a>

$$
\mathit{cost}[k,s]=\begin{cases} c\cdot\max\{L(n,s)-m,0\}+h(s+L(n,s)-d_n)&\text{若 }k=n,\\ \min\{\mathit{cost}[k+1,s+q-d_k]+c\cdot\max\{q-m,0\}&\\ \qquad{}+h(s+q-d_k):L(k,s)\le q\le U(k,s)\}&\text{若 }1\le k<n. \end{cases}
$$

<a id="b11"></a>

这个递归式提示我们如何自底向上构造一个最优方案。下面给出构造最优方案的过程。

<a id="b12"></a>

```
INVENTORY-PLANNING(d, n, m, c, h)
  compute D=\sum^{n}_{i=1}d_{i}
  let cost[1 : n, 0 : D] and make[1 : n, 0 : D] be new tables
  // 计算 cost[n, 0 : D] 和 make[n, 0 : D]。
  for s = 0 to D
    q = max {d_{n} − s, 0}
    cost[n, s] = c ⋅ max {q − m, 0)} + h(s + q − d_{n})
    make[n, s] = q
  // 计算 cost[1 : n − 1, 0 : D] 和 make[1 : n − 1, 0 : D]。
  U = d_{n}
  for k = n − 1 downto 1
    U = U + d_{k}
    for s = 0 to D
      cost[k, s] = ∞
      for q = max {d_{k} − s, 0} to U − s
        val = cost[k + 1, s + q − d_{k}] + c ⋅ max {q − m, 0}
            + h(s + q − d_{k})
        if val < cost[k, s]
          cost[k, s] = val
          make[k, s] = q
  print cost[1, 0]
  PRINT-PLAN(make, d, n)
```

<a id="b13"></a>

```
PRINT-PLAN(make, d, n)
  s = 0
  for k = 1 to n
    print “For month ” k “ manufacture ” make[k, s] “ machines”
    s = s + make[k, s] − d_{k}
```

<a id="b14"></a>

`INVENTORY-PLANNING` 过程从第 n 个月开始，倒推至第 1 个月，逐月构造解。首先，对最后一个月的所有库存量求解相应子问题。然后，对于每个月及进入该月时的每个可能库存量，根据已求解的下个月的子问题，算出满足该月需求的最低成本方案。

<a id="b15"></a>

- q 是第 k 个月可能生产的机器台数。

<a id="b16"></a>

- cost\[k, s\] 存放第 k 个月初库存为 s 台机器时，满足第 k, …, n 个月需求的最低成本方案。

<a id="b17"></a>

- make\[k, s\] 存放在第 k 个月、库存量为 s 时，最优方案要生产的机器台数。过程 `PRINT-PLAN` 借助这个表重建一个最优方案。

<a id="b18"></a>

将每个月的需求量相加得到总需求量 D，并分配 cost 和 make 两个表后，过程初始化基本情形，即第 n 个月以库存量 s 开始的情形，其中 s = 0, …, D。若 d<sub>n</sub> &gt; s，生产 d<sub>n</sub> − s 台机器就够了，因为第 n 个月结束后不再需要库存。若 d<sub>n</sub> ≤ s，第 n 个月就无须生产任何机器。

<a id="b19"></a>

接着，过程将雇用额外劳动力的成本 c ⋅ max {q − m, 0} 与剩余库存的成本 h(s + q − d<sub>n</sub>) 相加，算出第 n 个月的总成本。若月初库存很大，剩余库存的成本就可能非零。如前所述，对于第 n 个月，产量 q 就是 max {d<sub>n</sub> − s, 0}。

<a id="b20"></a>

下一段代码的外层 <strong>for</strong> 循环从第 n − 1 个月倒推到第 1 个月，从而保证在考虑第 k 个月时，已经求解了第 k + 1 个月的子问题。

<a id="b21"></a>

接下来的内层 <strong>for</strong> 循环遍历 q 的所有可能取值。对于给定的第 k 个月和 q 的每一种选择，子问题 (k, s) 的总成本等于额外劳动力成本（若有）、库存成本（若有剩余库存）和子问题 (k + 1, s + q − d<sub>k</sub>) 的成本之和。过程检查并更新这一数值。

<a id="b22"></a>

最后，所求的答案就是子问题 (1, 0) 的答案，存放在 cost\[1, 0\] 中。也就是说，这是在初始库存为 0 时，满足第 1, …, n 个月全部需求的最低成本方案。

<a id="b23"></a>

过程 `PRINT-PLAN` 利用 make 表打印出每个月应生产的最优机器台数。它随时跟踪库存量 s，以便在第 k 个月查阅相应的表项 make\[k, s\]。

<a id="b24"></a>

显然，`INVENTORY-PLANNING` 的运行时间为 O(nD<sup>2</sup>)。（由于 U ≤ D，最内层的 <strong>for</strong> 循环至多运行 D + 1 次。）所需空间为 O(nD)。
