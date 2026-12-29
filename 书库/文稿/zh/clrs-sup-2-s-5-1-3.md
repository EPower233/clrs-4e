# 练习 5.1-3 解答

原版第 113 页 · [English](../en/clrs-sup-2-s-5-1-3.md) · [目录](../目录.md)

[原题](clrs-5-1.md#b22)

<a id="b0"></a>

若只能调用 `BIASED-RANDOM`，要得到一个无偏随机比特，可连续调用 `BIASED-RANDOM` 两次。反复这样做，直到两次调用返回不同的值，此时返回两个比特中的第一个：

<a id="b1"></a>

```
UNBIASED-RANDOM()
  while TRUE
    x = BIASED-RANDOM()
    y = BIASED-RANDOM()
    if x ≠ y
      return x
```

<a id="b2"></a>

为说明 `UNBIASED-RANDOM` 返回 0 和 1 的概率均为 1/2，注意到给定一次迭代，它返回 0 的概率为

<a id="b3"></a>

Pr {x = 0 且 y = 1} = (1 − p)p,

<a id="b4"></a>

而给定一次迭代，它返回 1 的概率为

<a id="b5"></a>

Pr {x = 1 且 y = 0} = p(1 − p).

<a id="b6"></a>

（这里用到了 `BIASED-RANDOM` 返回的各个比特相互独立这一条件。）因此，给定一次迭代，它返回 0 的概率与返回 1 的概率相等。由于 `UNBIASED-RANDOM` 没有其他返回值的途径，它返回 0 和 1 的概率均为 1/2。

<a id="b7"></a>

假设每次迭代耗时 O(1)，则 `UNBIASED-RANDOM` 的期望运行时间与期望迭代次数成线性关系。可以将每次迭代看作一次伯努利试验，其中“成功”指该次迭代返回了一个值。成功概率等于返回 0 的概率加上返回 1 的概率，即 2p(1 − p)。直至首次成功所需的试验次数服从几何分布，由式 (C.36) 可知，此时的期望试验次数为 1/(2p(1 − p))。因此，`UNBIASED-RANDOM` 的期望运行时间为 Θ(1/(2p(1 − p))。
